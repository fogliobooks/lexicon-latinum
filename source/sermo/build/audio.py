#!/usr/bin/env python3
"""Sermo audio pipeline.

Reads the merged course JSON written by validate.js (source/sermo/build/out/<code>.json) and makes
sure every word, sentence, form and dialogue line has an MP3 under sermo/audio/<code>/<key>.mp3,
where key = FNV-1a 64-bit hex of "<code>\n<text>" (the same hash the app computes).

Sources, in order of preference:
  1. Lingua Libre (lingualibre.org): native-speaker word recordings on Wikimedia Commons, CC BY-SA 4.0.
  2. Tatoeba: native-speaker sentence recordings with a reusable licence (exact text match only).
  3. Neural text-to-speech, cached: 'edge' (free Microsoft Edge voices, default), 'azure', 'google',
     'elevenlabs' (keys from the environment: AZURE_SPEECH_KEY+AZURE_SPEECH_REGION, GOOGLE_TTS_KEY,
     ELEVENLABS_API_KEY).
  Latin has no voice anywhere; it is read by an Italian voice from a Classical-pronunciation respelling
  (see latin_respell) so c/g are always hard, v is /w/, ae/oe are diphthongs and stress follows the
  penultimate rule using the macrons in the display form.

usage: python3 source/sermo/build/audio.py [--provider edge] [--only fr,de] [--no-human] [--limit N] [--workers 4]
Idempotent: existing clips are kept; the manifest sermo/audio/<code>/index.json is rebuilt from disk + sidecar metadata.
"""
import argparse, asyncio, hashlib, json, os, re, shutil, ssl, subprocess, sys, time, unicodedata, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent / 'out'
AUDIO = ROOT / 'sermo' / 'audio'
CACHE = Path(os.environ.get('SERMO_AUDIO_CACHE', str(Path(__file__).resolve().parent / 'cache')))
UA = 'sermo-audio-pipeline/0.2 (static language course builder; https://github.com/fogliobooks/lexicon-latinum)'
CA = os.environ.get('SSL_CERT_FILE') or ('/root/.ccr/ca-bundle.crt' if os.path.exists('/root/.ccr/ca-bundle.crt') else None)
CTX = ssl.create_default_context(cafile=CA) if CA else ssl.create_default_context()
LL_LANG = {'fr': 'Q21', 'de': 'Q24', 'ru': 'Q129', 'it': 'Q385', 'la': 'Q384', 'el': 'Q205', 'he': 'Q397', 'ja': 'Q389'}
TATOEBA_LANG = {'fr': 'fra', 'de': 'deu', 'ru': 'rus', 'it': 'ita', 'la': 'lat', 'el': 'ell', 'he': 'heb', 'ja': 'jpn'}
REUSABLE = {'CC0 1.0', 'CC BY 4.0', 'CC BY-SA 4.0', 'CC BY 2.0 FR', 'CC BY-NC 4.0', 'CC BY-NC-ND 3.0'}  # NC accepted: this is a personal, non-commercial site
BITRATE = '40k'

def fnv64(s: str) -> str:
    h = 0xcbf29ce484222325
    for b in s.encode('utf-8'):
        h ^= b; h = (h * 0x100000001b3) & 0xffffffffffffffff
    return '%016x' % h
def norm(s: str) -> str: return re.sub(r'\s+', ' ', unicodedata.normalize('NFC', s or '')).strip()
def key_for(code, text): return fnv64(code + '\n' + norm(text))
def log(*a): print(*a, file=sys.stderr, flush=True)
class RateLimited(Exception): pass

def http(url, headers=None, data=None, timeout=60, retries=4):
    hdr = {'User-Agent': UA}; hdr.update(headers or {})
    for i in range(retries):
        try:
            req = urllib.request.Request(url, headers=hdr, data=data)
            with urllib.request.urlopen(req, context=CTX, timeout=timeout) as r:
                return r.read(), r.headers
        except urllib.error.HTTPError as e:
            if e.code == 429 and 'robot policy' in str(e.reason): raise RateLimited(url)
            if e.code in (429, 503, 502, 500) and i < retries - 1: time.sleep(2 * (i + 1) + (3 if e.code == 429 else 0)); continue
            if e.code == 404: return None, None
            if e.code == 429: raise RateLimited(url)
            raise
        except Exception:
            if i < retries - 1: time.sleep(1.5 * (i + 1)); continue
            raise
    return None, None

# ---------------- texts ----------------
def collect_texts(data):
    """All (text, kind, extra) to voice for a course. kind: word | sentence | form | dialogue | letter."""
    code = data['course']['code']; seen = {}; order = []
    def add(text, kind, show=None, tts=None):
        text = norm(text)
        if not text: return
        k = key_for(code, text)
        if k in seen: return
        seen[k] = {'text': text, 'kind': kind, 'show': norm(show) if show else None, 'tts': norm(tts) if tts else None}; order.append(k)
    sf = (data['course'].get('display') or {}).get('showField')
    for u in data['units']:
        for it in u.get('items', []):
            add(it['l2'], 'word', it.get(sf) if sf else None, it.get('tts'))
            for f in (it.get('forms') or {}).values(): add(f, 'form', f if sf else None)
        for s in u.get('sentences', []): add(s['l2'], 'sentence', s.get(sf) if sf else None, s.get('tts'))
        for d in u.get('dialogue', []) or []: add(d['l2'], 'dialogue', d.get(sf) if sf else None)
    for v in data.get('vocab', []) or []:
        for it in v.get('words', []):
            add(it['l2'], 'word', it.get(sf) if sf else None, it.get('tts'))
            for f in (it.get('forms') or {}).values(): add(f, 'form', f if sf else None)
    return order, seen

# ---------------- Lingua Libre ----------------
def sparql(q):
    url = 'https://lingualibre.org/bigdata/namespace/wdq/sparql?' + urllib.parse.urlencode({'query': q, 'format': 'json'})
    body, _ = http(url, {'Accept': 'application/sparql-results+json'}, timeout=120)
    return json.loads(body)['results']['bindings'] if body else []
def ll_lookup_batch(code, words):
    """words -> {word: [(fileurl, speaker)]} via one VALUES query."""
    if code not in LL_LANG or not words: return {}
    vals = ' '.join('"%s"' % w.replace('\\', '\\\\').replace('"', '\\"') for w in words)
    q = '''SELECT ?w ?file ?speakerLabel WHERE { VALUES ?w { %s } ?r prop:P2 entity:Q2 ; prop:P4 entity:%s ; prop:P7 ?w ; prop:P3 ?file ; prop:P5 ?speaker . ?speaker rdfs:label ?speakerLabel FILTER(LANG(?speakerLabel) = "en") }''' % (vals, LL_LANG[code])
    out = {}
    try:
        for b in sparql(q): out.setdefault(b['w']['value'], []).append((b['file']['value'], b.get('speakerLabel', {}).get('value', '')))
    except Exception as e: log('  lingualibre query failed:', str(e)[:120])
    return out
def commons_mp3(filepath_url):
    name = urllib.parse.unquote(filepath_url.rsplit('/', 1)[1]).replace(' ', '_')
    h = hashlib.md5(name.encode('utf-8')).hexdigest(); q = urllib.parse.quote(name)
    return 'https://upload.wikimedia.org/wikipedia/commons/transcoded/%s/%s/%s/%s.mp3' % (h[0], h[:2], q, q), 'https://upload.wikimedia.org/wikipedia/commons/%s/%s/%s' % (h[0], h[:2], q), name
def fetch_ll(code, text, cands, dest):
    """Try candidate recordings; prefer speakers with most recordings in this batch (passed in order). Returns meta or None."""
    for fileurl, speaker in cands:
        mp3, wav, name = commons_mp3(fileurl)
        tmp = dest.with_suffix('.src')
        try:
            body, _ = http(mp3, timeout=60, retries=2)
            if body is None: body, _ = http(wav, timeout=90, retries=2)
        except RateLimited: raise
        except Exception as e: log('  commons fetch failed', str(e)[:80]); body = None
        if not body: continue
        tmp.write_bytes(body)
        if encode(tmp, dest):
            tmp.unlink(missing_ok=True)
            return {'src': 'll', 'by': speaker, 'lic': 'CC BY-SA 4.0', 'url': 'https://commons.wikimedia.org/wiki/File:' + name}
        tmp.unlink(missing_ok=True)
    return None

# ---------------- Tatoeba ----------------
_tat = {}
def tatoeba_index(code):
    """Exact-text index {normalized sentence: (id, username, licence)} for a language, built from the exports if present in cache."""
    if code in _tat: return _tat[code]
    lang = TATOEBA_LANG.get(code); idx = {}
    sent = CACHE / 'tatoeba' / ('%s_sentences.tsv' % lang); audio = CACHE / 'tatoeba' / 'sentences_with_audio.csv'
    if lang and not sent.exists():
        try:
            (CACHE / 'tatoeba').mkdir(parents=True, exist_ok=True)
            body, _ = http('https://downloads.tatoeba.org/exports/per_language/%s/%s_sentences.tsv.bz2' % (lang, lang), timeout=300)
            if body:
                import bz2; sent.write_bytes(bz2.decompress(body))
        except Exception as e: log('  tatoeba sentences download failed', e)
    if not audio.exists():
        try:
            body, _ = http('https://downloads.tatoeba.org/exports/sentences_with_audio.tar.bz2', timeout=600)
            if body:
                import tarfile, io
                with tarfile.open(fileobj=io.BytesIO(body), mode='r:bz2') as t:
                    for m in t.getmembers():
                        if m.name.endswith('.csv'): audio.write_bytes(t.extractfile(m).read())
        except Exception as e: log('  tatoeba audio index download failed', e)
    if sent.exists() and audio.exists():
        ids = {}
        with open(sent, encoding='utf-8') as f:
            for line in f:
                p = line.rstrip('\n').split('\t')
                if len(p) >= 3: ids[p[0]] = norm(p[2])
        with open(audio, encoding='utf-8') as f:
            for line in f:
                p = line.rstrip('\n').split('\t')
                if len(p) < 4: continue
                sid = p[1]
                if sid in ids and p[3] in REUSABLE:
                    k = ids[sid].lower()
                    if k not in idx: idx[k] = (sid, p[2], p[3])
    _tat[code] = idx; return idx
def fetch_tatoeba(code, text, dest):
    idx = tatoeba_index(code); hit = idx.get(norm(text).lower())
    if not hit: return None
    sid, user, lic = hit
    body, _ = http('https://audio.tatoeba.org/sentences/%s/%s.mp3' % (TATOEBA_LANG[code], sid), timeout=60, retries=2)
    if not body: return None
    tmp = dest.with_suffix('.src'); tmp.write_bytes(body)
    ok = encode(tmp, dest); tmp.unlink(missing_ok=True)
    return {'src': 'tatoeba', 'by': user, 'lic': lic, 'url': 'https://tatoeba.org/en/sentences/show/%s' % sid} if ok else None

# ---------------- Latin respelling for an Italian voice ----------------
LONG = 'āēīōūȳ'
def latin_respell(show):
    """Classical pronunciation approximated with Italian orthography plus explicit stress accents.
    c/g always hard, ae/oe diphthongs, h silent, y = i, x = cs; v is kept as Italian v (a small
    compromise: /w/ cannot be written reliably for an Italian voice). Stress: penult if heavy, else
    antepenult, using the macrons of the display form for vowel length."""
    parts = re.split(r'(\s+|[,.;:!?()«»"\u2014\u2013-]+)', show)
    return ''.join(respell_word(w) if re.search(r'[A-Za-z\u0100-\u017f]', w or '') else (w or '') for w in parts)
def vowel_groups(low):
    """[(start, end, heavy)] over the macron-marked lowercase word."""
    groups = []; i = 0; n = len(low); V = 'aeiouy' + LONG
    while i < n:
        ch = low[i]
        if ch in V:
            if ch == 'u' and i > 0 and low[i - 1] in 'qg' and i + 1 < n and low[i + 1] in V: i += 1; continue   # qu, gu + vowel
            j = i + 1
            if low[i:i + 2] in ('ae', 'oe', 'au'): j = i + 2
            # consonants until next vowel
            k = j
            while k < n and low[k] not in V: k += 1
            cons = low[j:k].replace('h', '')
            heavy = (j - i == 2) or ch in LONG or len(cons) >= 2 or 'x' in cons or 'z' in cons
            groups.append((i, j, heavy)); i = k
        else: i += 1
    return groups
def respell_word(w):
    low = w.lower()
    if len(low) <= 1: return w                                     # abbreviations like 'H. S. E.': let the voice spell the letter
    g = vowel_groups(low)
    stress = None
    if len(g) >= 3: stress = len(g) - 2 if g[-2][2] else len(g) - 3
    elif len(g) == 2: stress = 0
    t = low
    if stress is not None:
        s, e, _ = g[stress]; t = t[:s + 1] + '*' + t[s + 1:]          # sentinel after the first vowel of the stressed group
    t = t.replace('ch', 'k').replace('ph', 'f').replace('th', 't').replace('rh', 'r')
    t = re.sub(r'c(?=\*?[eēiīyȳ])', 'ch', t)                        # Italian ch = /k/
    t = re.sub(r'g(?=\*?[eēiīyȳ])', 'gh', t)
    t = t.replace('x', 'cs').replace('ȳ', 'ī').replace('y', 'i')
    t = re.sub(r'(?<=[aeiouāēīōū*])h(?=[aeiouāēīōū])', '', t); t = re.sub(r'^h', '', t)
    t = re.sub(r'a(\*?)e', r'a\1i', t); t = re.sub(r'o(\*?)e', r'o\1i', t)
    t = t.translate(str.maketrans('āēīōū', 'aeiou'))
    acc = {'a': 'à', 'e': 'è', 'i': 'ì', 'o': 'ò', 'u': 'ù'}
    t = re.sub(r'([aeiou])\*', lambda m: acc[m.group(1)], t)
    t = t.replace('*', '')
    if not t: return w
    if w[0].isupper(): t = t[0].upper() + t[1:]
    return t

# ---------------- TTS providers ----------------
async def edge_tts_many(jobs, voice_for, workers):
    import edge_tts
    sem = asyncio.Semaphore(workers)
    async def one(job):
        text, dest, voice = job
        async with sem:
            for attempt in range(4):
                try:
                    tmp = dest.with_suffix('.edge.mp3')
                    comm = edge_tts.Communicate(text, voice, rate='-5%')
                    await comm.save(str(tmp))
                    if tmp.stat().st_size < 400: raise RuntimeError('empty audio')
                    if encode(tmp, dest): tmp.unlink(missing_ok=True); return True
                    tmp.unlink(missing_ok=True); return False
                except Exception as e:
                    await asyncio.sleep(1.5 * (attempt + 1))
                    if attempt == 3: log('  edge failed:', text[:40], str(e)[:80]); return False
    return await asyncio.gather(*[one(j) for j in jobs])
def azure_tts(text, dest, voice, ipa=None):
    key = os.environ.get('AZURE_SPEECH_KEY'); region = os.environ.get('AZURE_SPEECH_REGION', 'westeurope')
    if not key: return False
    lang = voice[:5]
    body = text if not ipa else ipa
    ssml = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="%s"><voice name="%s"><prosody rate="-5%%">%s</prosody></voice></speak>' % (lang, voice, body)
    data, _ = http('https://%s.tts.speech.microsoft.com/cognitiveservices/v1' % region, {'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3'}, data=ssml.encode('utf-8'))
    if not data: return False
    tmp = dest.with_suffix('.azure.mp3'); tmp.write_bytes(data); ok = encode(tmp, dest); tmp.unlink(missing_ok=True); return ok
def google_tts(text, dest, voice):
    key = os.environ.get('GOOGLE_TTS_KEY')
    if not key: return False
    lang = voice[:5]
    payload = json.dumps({'input': {'text': text}, 'voice': {'languageCode': lang, 'name': voice}, 'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': 0.95}}).encode()
    data, _ = http('https://texttospeech.googleapis.com/v1/text:synthesize?key=' + key, {'Content-Type': 'application/json'}, data=payload)
    if not data: return False
    import base64; tmp = dest.with_suffix('.g.mp3'); tmp.write_bytes(base64.b64decode(json.loads(data)['audioContent'])); ok = encode(tmp, dest); tmp.unlink(missing_ok=True); return ok
def elevenlabs_tts(text, dest, voice, lang):
    key = os.environ.get('ELEVENLABS_API_KEY')
    if not key: return False
    payload = json.dumps({'text': text, 'model_id': os.environ.get('ELEVENLABS_MODEL', 'eleven_multilingual_v2'), 'language_code': lang[:2]}).encode()
    data, _ = http('https://api.elevenlabs.io/v1/text-to-speech/%s?output_format=mp3_44100_64' % voice, {'xi-api-key': key, 'Content-Type': 'application/json'}, data=payload)
    if not data: return False
    tmp = dest.with_suffix('.el.mp3'); tmp.write_bytes(data); ok = encode(tmp, dest); tmp.unlink(missing_ok=True); return ok

def encode(src: Path, dest: Path) -> bool:
    """Normalise loudness, trim silence, mono 24 kHz MP3."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(src), '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,loudnorm=I=-18:TP=-1.5:LRA=11,apad=pad_dur=0.12', '-ac', '1', '-ar', '24000', '-b:a', BITRATE, str(dest)]
    r = subprocess.run(cmd, capture_output=True)
    if r.returncode != 0 or not dest.exists() or dest.stat().st_size < 300:
        if dest.exists(): dest.unlink()
        return False
    return True

# ---------------- main ----------------
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--provider', default='edge', choices=['edge', 'azure', 'google', 'elevenlabs', 'none'])
    ap.add_argument('--only', default='')
    ap.add_argument('--no-human', action='store_true', help='skip Lingua Libre and Tatoeba')
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--workers', type=int, default=4)
    ap.add_argument('--manifest-only', action='store_true')
    ap.add_argument('--upgrade-human', action='store_true', help='also try to replace synthetic clips with human recordings')
    a = ap.parse_args()
    codes = [p.stem for p in sorted(OUT.glob('*.json'))]
    if a.only: codes = [c for c in codes if c in a.only.split(',')]
    for code in codes:
        data = json.loads((OUT / (code + '.json')).read_text(encoding='utf-8'))
        course = data['course']; voices = course.get('voices') or []
        order, texts = collect_texts(data)
        adir = AUDIO / code; adir.mkdir(parents=True, exist_ok=True)
        metaf = adir / 'meta.json'
        meta = json.loads(metaf.read_text()) if metaf.exists() else {}
        todo = [k for k in order if not (adir / (k + '.mp3')).exists()]
        if a.limit: todo = todo[:a.limit]
        log('== %s: %d texts, %d to make' % (code, len(order), len(todo)))
        if not a.manifest_only and todo:
            # 1. human recordings for single words (Lingua Libre)
            if not a.no_human and code in LL_LANG:
                words = [k for k in todo if texts[k]['kind'] in ('word', 'form') and ' ' not in texts[k]['text']]
                if a.upgrade_human: words += [k for k in order if k not in todo and texts[k]['kind'] in ('word', 'form') and ' ' not in texts[k]['text'] and (meta.get(k) or {}).get('src') not in ('ll', 'tatoeba')]
                got = 0
                try:
                  for i in range(0, len(words), 60):
                    batch = words[i:i + 60]
                    res = ll_lookup_batch(code, [texts[k]['text'] for k in batch])
                    # prefer prolific speakers: count occurrences across this batch
                    cnt = {}
                    for cands in res.values():
                        for _, sp in cands: cnt[sp] = cnt.get(sp, 0) + 1
                    for k in batch:
                        cands = res.get(texts[k]['text'])
                        if not cands: continue
                        cands = sorted(cands, key=lambda c: -cnt.get(c[1], 0))[:3]
                        m = fetch_ll(code, texts[k]['text'], cands, adir / (k + '.mp3'))
                        if m: meta[k] = m; got += 1
                        time.sleep(1.0)
                    time.sleep(1.0)
                except RateLimited as e:
                  log('  lingualibre: Wikimedia is rate-limiting this address; skipping human word recordings for now (re-run later with --upgrade-human). %s' % str(e)[:80])
                log('  lingualibre: %d/%d words' % (got, len(words)))
            # 2. Tatoeba for sentences
            if not a.no_human and code in TATOEBA_LANG:
                sents = [k for k in todo if texts[k]['kind'] in ('sentence', 'dialogue') and not (adir / (k + '.mp3')).exists()]
                if a.upgrade_human: sents += [k for k in order if k not in todo and texts[k]['kind'] in ('sentence', 'dialogue') and (meta.get(k) or {}).get('src') not in ('ll', 'tatoeba')]
                got = 0
                idx = tatoeba_index(code)
                for k in sents:
                    if norm(texts[k]['text']).lower() in idx:
                        try: m = fetch_tatoeba(code, texts[k]['text'], adir / (k + '.mp3'))
                        except Exception as e: log('  tatoeba fetch failed', str(e)[:80]); m = None
                        if m: meta[k] = m; got += 1; time.sleep(0.3)
                log('  tatoeba: %d/%d sentences (index %d)' % (got, len(sents), len(idx)))
            # 3. TTS for the rest
            rest = [k for k in todo if not (adir / (k + '.mp3')).exists()]
            if a.provider != 'none' and rest and voices:
                def voice_for(k):
                    # words and forms: first voice; sentences alternate deterministically for variety
                    if texts[k]['kind'] in ('word', 'form', 'letter') or len(voices) == 1: return voices[0]
                    return voices[int(k[-1], 16) % len(voices)]
                def tts_text(k):
                    t = texts[k]['tts'] or texts[k]['text']
                    if code == 'la': return latin_respell(texts[k]['show'] or t)
                    return t
                if a.provider == 'edge':
                    jobs = [(tts_text(k), adir / (k + '.mp3'), voice_for(k)) for k in rest]
                    oks = asyncio.run(edge_tts_many(jobs, voice_for, a.workers))
                    n = 0
                    for k, ok in zip(rest, oks):
                        if ok: meta[k] = {'src': 'edge', 'by': voice_for(k).split('-')[-1].replace('Neural', ''), 'lic': 'synthetic'}; n += 1
                    log('  edge-tts: %d/%d' % (n, len(rest)))
                else:
                    n = 0
                    for k in rest:
                        v = voice_for(k); t = tts_text(k); d = adir / (k + '.mp3'); ok = False
                        if a.provider == 'azure': ok = azure_tts(t, d, v)
                        elif a.provider == 'google': ok = google_tts(t, d, os.environ.get('GOOGLE_VOICE_' + code.upper(), v))
                        elif a.provider == 'elevenlabs': ok = elevenlabs_tts(t, d, os.environ.get('ELEVENLABS_VOICE_' + code.upper(), ''), course.get('locale', code))
                        if ok: meta[k] = {'src': a.provider, 'by': v, 'lic': 'synthetic'}; n += 1
                    log('  %s: %d/%d' % (a.provider, n, len(rest)))
        # manifest from disk
        manifest = {}
        for p in sorted(adir.glob('*.mp3')):
            k = p.stem; m = meta.get(k) or {'src': 'edge', 'lic': 'synthetic'}
            manifest[k] = {x: m[x] for x in ('src', 'by', 'lic', 'url') if m.get(x)}
        metaf.write_text(json.dumps(meta, ensure_ascii=False, sort_keys=True))
        (adir / 'index.json').write_text(json.dumps(manifest, ensure_ascii=False, separators=(',', ':'), sort_keys=True))
        missing = [k for k in order if k not in manifest]
        by = {}
        for m in manifest.values(): by[m['src']] = by.get(m['src'], 0) + 1
        log('  manifest: %d clips %s, %d missing, %.1f MB' % (len(manifest), by, len(missing), sum(p.stat().st_size for p in adir.glob('*.mp3')) / 1e6))

if __name__ == '__main__':
    main()
