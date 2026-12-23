"""Voice every Italian word and sentence (normal and slow) and the English helper lines with edge-tts.
Idempotent: existing clips are kept. Writes kids/audio/manifest.json  { it: {text: file}, 'it-slow': {...}, en: {...} }"""
import asyncio, hashlib, json, pathlib, subprocess, sys, random
import edge_tts
root = pathlib.Path(__file__).resolve().parents[2]
lang = sys.argv[1] if len(sys.argv) > 1 else 'it'
data = json.loads(subprocess.run(['node', str(root / 'source/kids/dump.js'), lang], capture_output=True, text=True, check=True).stdout)
VOICE = {'it': 'it-IT-IsabellaNeural'}[lang]
HELPER = [l.strip() for l in (root / 'source/kids/helper-en.txt').read_text().splitlines() if l.strip()]

texts = {'it': set(), 'it-slow': set(), 'en': set(HELPER)}
for t in data['topics']:
    texts['it'].add(t['it'])
    for w in t['words']: texts['it'].add(w['it']); texts['it-slow'].add(w['it'])
    for s in t.get('sentences', []): texts['it'].add(s['it']); texts['it-slow'].add(s['it'])
for p in data['praise'] + data['again'] + data.get('extra', []): texts['it'].add(p)
for c in data.get('characters', {}).values(): texts['it'].add(c['it'])
for st in data.get('stories', []):
    texts['it'].add(st['title'])
    for pg in st['pages']: texts['it'].add(pg['it']); texts['it-slow'].add(pg['it']); texts['en'].add(pg['en'])

EN_VERSION = 'en-v2'  # slower, warmer helper voice
def fname(kind, text): return hashlib.sha1(((EN_VERSION + ':') if kind == 'en' else '') .encode() + text.encode()).hexdigest()[:12] + '.mp3'
def params(kind):
    if kind == 'it': return VOICE, '-8%'
    if kind == 'it-slow': return VOICE, '-40%'
    return 'en-US-AvaNeural', '-22%'

async def make(sem, kind, text, path):
    voice, rate = params(kind)
    async with sem:
        for attempt in range(6):
            try:
                await edge_tts.Communicate(text, voice, rate=rate, pitch=('+6Hz' if kind == 'en' else '+0Hz')).save(str(path))
                if path.stat().st_size > 1000: return True
            except Exception as e:
                err = e
            await asyncio.sleep(2 + attempt * 3 + random.random())
        print('  failed:', kind, text[:40]); return False

async def main():
    sem = asyncio.Semaphore(4); jobs = []; manifest = {}
    for kind, ts in texts.items():
        d = root / 'kids/audio' / kind; d.mkdir(parents=True, exist_ok=True); manifest[kind] = {}
        for t in sorted(ts):
            p = d / fname(kind, t); manifest[kind][t] = fname(kind, t)
            if not p.exists() or p.stat().st_size < 1000: jobs.append(make(sem, kind, t, p))
    print({k: len(v) for k, v in texts.items()}, 'to make:', len(jobs))
    res = await asyncio.gather(*jobs)
    missing = sum(1 for r in res if not r)
    (root / 'kids/audio/manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=0))
    size = sum(p.stat().st_size for p in (root / 'kids/audio').rglob('*.mp3'))
    print(f'done, {missing} missing, {size/1e6:.1f} MB')
asyncio.run(main())
