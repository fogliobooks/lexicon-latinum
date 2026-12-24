"""Photos for the kids app, from Wikimedia Commons (freely licensed, credited).
  candidates  one batched Wikidata query for the representative photos of each word's Wikipedia topics, then
              gentle downloads of 500px thumbnails into a work folder
  sheets      contact sheets (square-cropped, labelled) for choosing by eye
  finalize    for the choices in source/kids/photo_choices.json: 480px square JPEGs into kids/photo/, credits
Usage: python3 source/kids/photos.py <step> <workdir>"""
import sys, json, time, hashlib, pathlib, urllib.request, urllib.parse, io, re, html
from PIL import Image, ImageDraw, ImageOps
root = pathlib.Path(__file__).resolve().parents[2]
UA = 'KidsPictureFetcher/1.0 (educational picture app; python-urllib)'
WORDS = json.loads((root / 'source/kids/photo_words.json').read_text())
PER = 4   # candidates per word

def fetch(url, data=None, headers=None, tries=6, binary=False):
    """Polite fetch: one request at a time, and when the server says 'too many requests' wait as long as it asks."""
    for i in range(tries):
        try:
            req = urllib.request.Request(url, data=data, headers=dict({'User-Agent': UA}, **(headers or {})))
            raw = urllib.request.urlopen(req, timeout=60).read()
            return raw if binary else json.loads(raw)
        except Exception as e:
            asked = getattr(e, 'headers', None) and e.headers.get('Retry-After')
            if getattr(e, 'code', 0) in (400, 404): return b'' if binary else None
            time.sleep(max(12, int(asked) + 2 if asked and asked.isdigit() else 12) + 4 * i)
    return None

def thumb_url(name, width):
    name = name.replace(' ', '_'); h = hashlib.md5(name.encode()).hexdigest()
    q = urllib.parse.quote(name)
    if not width: return f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}'
    return f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{width}px-{q}' + ('' if name.lower().endswith(('.jpg', '.jpeg', '.png')) else '.jpg')

def square(im, size):
    im = ImageOps.exif_transpose(im).convert('RGB'); w, h = im.size; s = min(w, h)
    left = (w - s) // 2; top = (h - s) // 2 if w >= h else int((h - s) * 0.35)  # tall pictures: keep the upper part
    return im.crop((left, top, left + s, top + s)).resize((size, size), Image.LANCZOS)

def photo(name):
    """960px rendition; smaller originals fall back to 500px, then to the file itself."""
    for width in (960, 500, 0):
        raw = fetch(thumb_url(name, width), binary=True, tries=6)
        if raw: return raw
        if raw is None: return None      # throttled out, try again on a later run
        time.sleep(2.5)
    return None

def candidates(work, rounds=PER):
    titles = sorted({t for ts in WORDS.values() for t in ts})
    values = ' '.join('"%s"@en' % t.replace('"', '\\"') for t in titles)
    q = 'SELECT ?title ?image WHERE { VALUES ?title { %s } ?article schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> ; schema:name ?title . ?item wdt:P18 ?image }' % values
    d = fetch('https://query.wikidata.org/sparql', data=urllib.parse.urlencode({'query': q}).encode(), headers={'Accept': 'application/sparql-results+json'})
    by = {}
    for b in d['results']['bindings']:
        name = urllib.parse.unquote(b['image']['value'].split('Special:FilePath/')[1])
        by.setdefault(b['title']['value'], []).append(name)
    meta = {}
    for wid, ts in WORDS.items():
        names = []          # one representative photo per topic first, for variety; then second photos
        for rank in (0, 1):
            for t in ts:
                ns = [n for n in by.get(t, []) if n.lower().endswith(('.jpg', '.jpeg', '.png'))]
                if len(ns) > rank and ns[rank] not in names: names.append(ns[rank])
        meta[wid] = names[:PER]
    (work / 'candidates.json').write_text(json.dumps(meta, ensure_ascii=False, indent=1))
    print('titles', len(titles), 'matched', len(by), 'words without candidates:', [w for w, n in meta.items() if not n])
    n = 0
    for i in range(int(rounds)):            # every word gets its first candidate before anyone gets a second
        for wid, names in meta.items():
            if i >= len(names): continue
            p = work / 'cand' / f'{wid}-{i}.jpg'; p.parent.mkdir(exist_ok=True)
            if p.exists(): continue
            raw = photo(names[i])
            if raw:
                try:
                    im = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert('RGB'); im.thumbnail((960, 960)); im.save(p, quality=85); n += 1
                except Exception as e: print('  bad image', names[i], e)
            else: print('  gave up', wid, i, flush=True)
            if n % 20 == 0: print('  ..', n, flush=True)
            time.sleep(2.5)
    print('downloaded', n)

def sheets(work):
    meta = json.loads((work / 'candidates.json').read_text()); ids = list(meta); per = 6; cell = 190
    (work / 'sheets').mkdir(exist_ok=True)
    for s in range(0, len(ids), per):
        sheet = Image.new('RGB', (110 + 6 * cell, per * cell), 'white'); d = ImageDraw.Draw(sheet)
        for r, wid in enumerate(ids[s:s + per]):
            d.text((6, r * cell + 80), wid, fill='black')
            for i in range(len(meta[wid])):
                p = work / 'cand' / f'{wid}-{i}.jpg'
                if not p.exists(): continue
                sheet.paste(square(Image.open(p), cell - 8), (110 + i * cell, r * cell + 4)); d.rectangle((110 + i * cell, r * cell + 4, 110 + i * cell + 22, r * cell + 24), fill='yellow'); d.text((116 + i * cell, r * cell + 8), str(i), fill='black')
        sheet.save(work / 'sheets' / f'sheet-{s // per:02d}.jpg', quality=80)
    print('sheets', (len(ids) + per - 1) // per)

def finalize(work):
    meta = json.loads((work / 'candidates.json').read_text()); choices = json.loads((root / 'source/kids/photo_choices.json').read_text())
    out = root / 'kids/photo'; out.mkdir(exist_ok=True); chosen = {}
    for wid, c in choices.items():
        name = c if isinstance(c, str) else meta[wid][c]; chosen[wid] = name
        p = out / f'{wid}.jpg'
        if p.exists(): continue
        src = work / 'cand' / f'{wid}-{c}.jpg' if isinstance(c, int) else None
        if src and src.exists(): im = Image.open(src)
        else:
            raw = photo(name)
            if not raw: print('  FAILED', wid, name); continue
            im = Image.open(io.BytesIO(raw)); time.sleep(2.5)
        square(im, 480).save(p, quality=82, optimize=True)
    # author and licence for every chosen file (batched)
    credits_p = root / 'kids/photo/credits.json'; credits = json.loads(credits_p.read_text()) if credits_p.exists() else {}
    need = [w for w in chosen if w not in credits or credits[w].get('file') != chosen[w]]
    strip = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s or ''))).strip()
    for i in range(0, len(need), 25):
        batch = need[i:i + 25]
        d = fetch('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'titles': '|'.join('File:' + chosen[w] for w in batch), 'prop': 'imageinfo', 'iiprop': 'extmetadata', 'iiextmetadatafilter': 'Artist|LicenseShortName|LicenseUrl|Credit'}), tries=8)
        if not d: print('  credits batch failed'); continue
        norm = {n['to']: n['from'] for n in d['query'].get('normalized', [])}
        for pg in d['query']['pages'].values():
            title = norm.get(pg['title'], pg['title'])[5:]; em = (pg.get('imageinfo') or [{}])[0].get('extmetadata', {})
            for w in batch:
                if chosen[w].replace('_', ' ') == title.replace('_', ' '):
                    credits[w] = {'file': chosen[w], 'author': strip(em.get('Artist', {}).get('value'))[:120] or 'Unknown', 'licence': strip(em.get('LicenseShortName', {}).get('value')) or 'see file page', 'licenceUrl': em.get('LicenseUrl', {}).get('value', ''), 'page': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(chosen[w].replace(' ', '_'))}
        time.sleep(3)
    credits_p.write_text(json.dumps(credits, ensure_ascii=False, indent=1))
    print('photos', len(list(out.glob('*.jpg'))), 'credits', len(credits), 'missing credits', [w for w in chosen if w not in credits])

if __name__ == '__main__':
    work = pathlib.Path(sys.argv[2]); work.mkdir(parents=True, exist_ok=True)
    {'candidates': candidates, 'sheets': sheets, 'finalize': finalize}[sys.argv[1]](work, *sys.argv[3:])
