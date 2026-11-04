# Merge the core vocabulary, Malara (Reggio 1909), Scerbo (Catanzaro 1886), Marzano (Laureana 1928) and Sicilian cognates from Wiktionary into one lexicon.
import json, re, sys, unicodedata, collections, os, ast
SRC = '/home/user/calabrese-src/'; APP = '/home/user/calabrese-app/'
ML = json.load(open(SRC + 'malara.json')); SC = json.load(open(SRC + 'scerbo.json')); MZ = json.load(open(SRC + 'marzano.json'))
def strip_acc(s): return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')
def norm(s):
    s = s.lower().replace('’', "'").replace('ḍḍ', 'dd').replace('ddh', 'dd')
    s = strip_acc(s); s = re.sub(r"[^a-z' ]+", ' ', s); s = re.sub(r'\s+', ' ', s).strip()
    return s
def loose(k):  # spelling variants across Calabria: j/i/g, dd/ll/ddh, b/v, ch/c, z/s, doubles, final o/u e/i, initial n-/m- before consonant
    k = k.replace("'", '').replace('ddh', 'dd').replace('ll', 'dd').replace('j', 'i').replace('gh', 'g').replace('ch', 'c').replace('b', 'v').replace('z', 's')
    k = re.sub(r'([bcdfglmnprstv])\1', r'\1', k); k = re.sub(r'o$', 'u', k); k = re.sub(r'e$', 'i', k); k = re.sub(r'^[nm](?=[bcdfgpstv])', '', k)
    return k
# ---- Italian → English (Wiktionary, compact extract)
ITEN = {}
for line in open(SRC + 'it-en.jsonl', encoding='utf-8'):
    d = json.loads(line); ITEN.setdefault(d['w'].lower(), []).append(d)
POSIT = {'n': ('noun', 'name'), 'v': ('verb',), 'adj': ('adj',), 'adv': ('adv',), 'prep': ('prep',), 'conj': ('conj',), 'pron': ('pron',), 'intj': ('intj',), 'num': ('num', 'adj'), 'name': ('name', 'noun')}
def en_from_it(gloss, pos):
    g = re.sub(r'\([^)]*\)', ' ', gloss); g = re.sub(r'\s+', ' ', g).strip(' .,;:')
    out = []
    for item in re.split(r'\s*[,;]\s*', g)[:3]:
        w = item.strip().lower()
        if not w or (' ' in w and len(w.split()) > 2): continue
        cands = ITEN.get(w) or (ITEN.get(w.split()[-1]) if ' ' in w else None)
        if not cands: continue
        want = POSIT.get(pos, ())
        pick = next((c for c in cands if c['p'] in want), None) or (cands[0] if not want else None)
        if not pick: continue
        e = pick['gl'][0]; e = re.sub(r'\([^)]*\)', '', e).split(';')[0].strip(' .,')
        if pos == 'v' and not e.startswith('to ') and ' ' not in e: e = 'to ' + e
        if e and e not in out and len(e) < 60: out.append(e)
        if len(out) >= 2: break
    return out
entries = {}
src = open(APP + 'content/core-vocab.js', encoding='utf-8').read()
body = src[src.index('[', src.index('var CORE_VOCAB')):src.index('];', src.index('var CORE_VOCAB')) + 1]
body = re.sub(r'//[^\n]*', '', body).replace('null', 'None')
CORE = ast.literal_eval(body)
NOISC = set('partiri dormiri sentiri serviri vestiri grapiri apriri moriri fujiri cusiri nesciri trasiri sintiri durmiri siguiri offriri suffriri copriri scopriri veniri'.split())
def vclass(hw, nk):
    if nk.endswith('ari') or nk.endswith('arisi'): return 1
    base = nk[:-2] if nk.endswith('irisi') else nk
    if re.search(r'[ìí]ri(si)?$', hw): return '3b' if base in NOISC else 3
    return 2
def get(nk, hw, pos):
    e = entries.get(nk)
    if not e:
        e = {'hw': hw, 'nk': nk, 'pos': pos, 'g': None, 'en': [], 'it': [], 'src': {}, 'f': None, 'v': None, 'ety': None, 'ex': []}
        entries[nk] = e
    return e
def guess_gender(hw, pos):
    if pos != 'n': return None
    if hw.endswith('a'): return 'f'
    if hw.endswith('u'): return 'm'
    return None
def clean_hw(h):
    h = h.replace('’', "'").strip(' .,')
    return h[0].lower() + h[1:] if not h[:2].isupper() else h
def add_alt(e, a):
    if norm(a) == e['nk']: return
    e['f'] = e['f'] or {}; e['f'].setdefault('alt', [])
    if a not in e['f']['alt'] and len(e['f']['alt']) < 4: e['f']['alt'].append(a)
# ---- core vocabulary
for hw, pos, g, en, it, note in CORE:
    nk = norm(hw); e = get(nk, hw, pos); e['src']['core'] = True
    if g: e['g'] = g
    if en not in e['en']: e['en'].insert(0, en)
    if it not in e['it']: e['it'].insert(0, it)
    if note: e['note'] = note
    if pos == 'v': e['v'] = {'cls': vclass(hw, nk), 'irr': False}
# ---- Malara (Reggio)
POSML = {'s.m.': ('n', 'm'), 's.f.': ('n', 'f'), 's.m.ef.': ('n', 'mf'), 's.m.pl.': ('n', 'm'), 's.f.pl.': ('n', 'f'), 'tr.': ('v', None), 'intr.': ('v', None), 'rifl.': ('v', None), 'tr.eintr.': ('v', None), 'tr.erifl.': ('v', None), 'intr.erifl.': ('v', None), 'intr.etr.': ('v', None), 'v.': ('v', None), 'v.tr.': ('v', None), 'v.intr.': ('v', None), 'ag.': ('adj', None), 'ag.m.': ('adj', None), 'ag.f.': ('adj', None), 'ag.es.m.': ('adj', None), 'avv.': ('adv', None), 'prep.': ('prep', None), 'cong.': ('conj', None), 'pron.': ('pron', None), 'interj.': ('intj', None), 'n.pr.': ('name', None), 'num.': ('num', None), 'part.': ('adj', None)}
refs = []
for m in ML:
    hw = clean_hw(m['hw']); nk = norm(hw)
    if not nk or len(nk) < 2 or not re.fullmatch(r"[a-z' ]+", nk): continue
    if m['pos'] == 'V.':
        if m.get('ref'): refs.append((hw, nk, clean_hw(m['ref'])))
        continue
    pos, g = POSML.get(m['pos'], (None, None))
    if not pos: continue
    gl = [re.sub(r'\s+', ' ', x).strip(' .,;:') for x in m['it'] if x]
    gl = [re.sub(r'^(dim|accr|pegg|vezz)\.\s*(di\s+\S+\s*)?', '', x).strip(' ,') for x in gl]
    gl = [x for x in gl if x and not re.match(r'^(fig|met|prov|agr|mar|bot|zool|anat)\.', x)]
    first = gl[0] if gl else ''
    first = re.split(r'\s[|]\s|\s:\s', first)[0]
    e = entries.get(nk) or get(nk, hw, pos)
    e['src']['ml'] = m['hw'] + (', ' + ', '.join(m['alt']) if m['alt'] else '') + ', ' + m['pos'] + ' ' + ' || '.join(m['it']) + (' || p.p. ' + m['pp'] if m['pp'] else '')
    if not e['src'].get('core'): e['pos'] = pos
    if g and not e['g'] and e['pos'] == 'n': e['g'] = g
    if first and len(first) < 120 and first not in e['it'] and len(e['it']) < 3: e['it'].append(first)
    for alt in m['alt']: add_alt(e, clean_hw(alt))
    if e['pos'] == 'v' and not e['v']: e['v'] = {'cls': vclass(hw, nk), 'irr': False}
    if m['pp'] and e['pos'] == 'v' and e['v']: e['v']['pp'] = [m['pp']]
    if not e['g']: e['g'] = guess_gender(nk, e['pos'])
# ---- Scerbo (Catanzaro area)
for s in SC:
    hw = clean_hw(s['hw']); nk = norm(hw)
    if not nk or len(nk) < 3 or not re.fullmatch(r"[a-z']+", nk): continue
    it = s['it'].strip(' .,;:')
    if not it or len(it) > 120 or not re.match(r"^[a-zà-ú]", it, re.I): continue
    pos = 'v' if re.search(r'(are|ere|ire|arsi|ersi|irsi)$', nk) else 'n'
    e = entries.get(nk)
    if not e:
        alt = re.sub(r'are$', 'ari', re.sub(r'(ere|ire)$', 'iri', nk))
        e = entries.get(alt) if alt != nk else None
        if e: add_alt(e, hw)
        else: e = get(nk, hw, pos)
    e['src']['sc'] = s['hw'] + (' (' + s['alt'] + ')' if s['alt'] else '') + ', ' + s['it'] + ('. ' + s['ety'] if s['ety'] else '')
    if it not in e['it'] and len(e['it']) < 3: e['it'].append(it[0].upper() + it[1:])
    if s['ety'] and not e['ety']: e['ety'] = 'Scerbo: ' + s['ety']
    if e['pos'] == 'v' and not e['v']: e['v'] = {'cls': vclass(hw, nk), 'irr': False}
    if not e['g']: e['g'] = guess_gender(nk, e['pos'])
# ---- Marzano (Laureana di Borrello)
POSMZ = {'v.tr.': 'v', 'v.intr.': 'v', 'v.rifl.': 'v', 'v.ausil.': 'v', 's.m.': 'n', 's.f.': 'n', 'agg.': 'adj', 'avv.': 'adv', 'prep.': 'prep', 'pron.': 'pron', 'cong.': 'conj', 'inter.': 'intj', 'interj.': 'intj', 'n.pr.': 'name', 'num.': 'num'}
for z in MZ:
    hw = clean_hw(z['hw']); nk = norm(hw)
    if not nk or len(nk) < 3 or not re.fullmatch(r"[a-z']+", nk): continue
    pos = POSMZ.get(z['pos'], 'n'); it = z['it'].strip(' .,;:')
    if not it or len(it) > 120: continue
    e = entries.get(nk) or get(nk, hw, pos)
    e['src']['mz'] = z['hw'] + ', ' + z['pos'] + ' ' + z['it'] + ('; dal ' + z['ety'] if z['ety'] else '')
    if it not in e['it'] and len(e['it']) < 3: e['it'].append(it)
    if z['ety'] and not e['ety']: e['ety'] = 'Marzano: dal ' + z['ety']
    if z['ex'] and len(e['ex']) < 2: e['ex'].append(z['ex']['t'] + ' (' + z['ex']['src'] + ')')
    if z['pos'] == 's.m.' and not e['g']: e['g'] = 'm'
    if z['pos'] == 's.f.' and not e['g']: e['g'] = 'f'
    if e['pos'] == 'v' and not e['v']: e['v'] = {'cls': vclass(hw, nk), 'irr': False}
    if not e['g']: e['g'] = guess_gender(nk, e['pos'])
# ---- Sicilian cognates (Wiktionary): English glosses for identical headwords
POSW = {'noun': 'n', 'verb': 'v', 'adj': 'adj', 'adv': 'adv', 'pron': 'pron', 'prep': 'prep', 'conj': 'conj', 'intj': 'intj', 'num': 'num', 'name': 'name', 'article': 'art'}
nscn = 0
for line in open(SRC + 'scn.jsonl', encoding='utf-8'):
    w = json.loads(line); nk = norm(w['word']); pos = POSW.get(w.get('pos'))
    if not nk or not pos: continue
    senses = [s for s in w.get('senses', []) if s.get('glosses') and not any(t in ('form-of', 'alt-of') for t in s.get('tags', []))]
    if not senses: continue
    e = entries.get(nk)
    if not e: continue
    if e['pos'] != pos and not (e['pos'] in ('n', 'adj') and pos in ('n', 'adj')): continue
    added = False
    for s in senses[:2]:
        g = re.sub(r'\([^)]*\)', '', s['glosses'][-1]).strip(' .,;')
        if g and g not in e['en'] and len(e['en']) < 3: e['en'].append(g); added = True
    if added: e['src']['scn'] = True; nscn += 1
for hw, nk, ref in refs:
    t = entries.get(norm(ref))
    if t: add_alt(t, hw)
ntr = 0
for e in entries.values():
    if not e['en'] and e['it']:
        for g in e['it'][:2]:
            for x in en_from_it(g, e['pos']):
                if x not in e['en']: e['en'].append(x)
            if e['en']: break
        if e['en']: e['src']['tr'] = True; ntr += 1
    if e['pos'] == 'v' and not e['v']: e['v'] = {'cls': vclass(e['hw'], e['nk']), 'irr': False}
ids = sorted(entries.values(), key=lambda e: e['nk'])
for i, e in enumerate(ids): e['id'] = i
by_letter = collections.defaultdict(list)
for e in ids: by_letter[e['nk'][0] if e['nk'][0].isalpha() else '_'].append(e)
OUT = APP + 'web/data/'; os.makedirs(OUT, exist_ok=True)
for L, arr in by_letter.items(): json.dump(arr, open(OUT + L + '.json', 'w'), ensure_ascii=False, separators=(',', ':'))
STOP = set('the a an of to in on at for and or with by from as is be it its that this one who which someone something'.split())
STOPIT = set('il lo la i gli le un uno una di a da in con su per tra fra e o che si del della dei delle al alla ai alle'.split())
def words(t, stop): return [w for w in re.findall(r"[a-zàèéìòóù']+", strip_acc(t.lower()) if stop is STOP else t.lower()) if w not in stop and len(w) > 1]
en = collections.defaultdict(list); it = collections.defaultdict(list)
for e in ids:
    for gi, g in enumerate(e['en']):
        for w in set(words(g, STOP)): en[w].append([e['id'], gi])
    for gi, g in enumerate(e['it']):
        for w in set(words(strip_acc(g), STOPIT)): it[w].append([e['id'], gi])
json.dump(en, open(OUT + 'en.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(it, open(OUT + 'it.json', 'w'), ensure_ascii=False, separators=(',', ':'))
bounds = {L: [arr[0]['id'], arr[-1]['id']] for L, arr in by_letter.items()}
srcn = {k: sum(1 for e in ids if k in e['src']) for k in ('core', 'ml', 'sc', 'mz', 'scn', 'tr')}
json.dump({'n': len(ids), 'letters': sorted(by_letter), 'bounds': bounds, 'sources': srcn, 'built': __import__('datetime').date.today().isoformat()}, open(OUT + 'meta.json', 'w'))
lk = collections.defaultdict(list)
for e in ids: lk[loose(e['nk'])].append(e['id'])
json.dump({k: v for k, v in lk.items() if len(k) > 1}, open(OUT + 'loose.json', 'w'), separators=(',', ':'))
print('entries', len(ids), 'sources', srcn, 'with english', sum(1 for e in ids if e['en']), 'scn', nscn, 'tr', ntr)
print('pos', collections.Counter(e['pos'] for e in ids).most_common(10))
for k in ['casa', 'jiri', 'beddu', 'figghiu', 'abbandunari', 'accattari', 'picciriddu', 'cavaddu', 'mu', 'vucca', 'catarra', 'nduja', 'chianciri', 'tintu', 'abbiliri']:
    e = entries.get(k); print(k, '->', e and (e['hw'], e['pos'], e['g'], e['en'][:2], e['it'][:2], sorted(e['src']), e['v'], e['f']))
