# Merge Wiktionary (English glosses, forms), Bindoni (Trevisan → Italian) and Boerio (Venetian → Italian) into one lexicon.
import json, re, sys, unicodedata, collections
SRC = '/home/user/trevisan-src/'
W = json.load(open(SRC + 'wk.json')); B = json.load(open(SRC + 'bindoni.json')); O = json.load(open(SRC + 'boerio.json'))
def strip_acc(s): return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')
def norm(s):
    s = strip_acc(s.lower().replace('ł', 'l').replace('’', "'"))
    s = re.sub(r"[^a-z' ]+", ' ', s); s = re.sub(r'\s+', ' ', s).strip()
    return s
def loose(k):  # looser key for spelling variants: x/z/s/ss, c/ch, double consonants
    k = k.replace('x', 's').replace('z', 's').replace('ss', 's').replace("'", '')
    k = re.sub(r'([bcdfglmnprstv])\1', r'\1', k); k = k.replace('j', 'i').replace('ch', 'c').replace('gh', 'g')
    return k
POSW = {'noun': 'n', 'verb': 'v', 'adj': 'adj', 'adv': 'adv', 'pron': 'pron', 'prep': 'prep', 'conj': 'conj', 'intj': 'intj', 'num': 'num', 'name': 'name', 'article': 'art', 'contraction': 'contr', 'phrase': 'phr'}
POSO = {'s.m.': ('n', 'm'), 's.f.': ('n', 'f'), 's.m.ef.': ('n', 'mf'), 's.m.pl.': ('n', 'm'), 's.f.pl.': ('n', 'f'), 'v.': ('v', None), 'v.n.': ('v', None), 'v.a.': ('v', None), 'add.': ('adj', None), 'add.m.': ('adj', None), 'agg.': ('adj', None), 'avv.': ('adv', None), 'prep.': ('prep', None), 'interj.': ('intj', None), 'pron.': ('pron', None), 'cong.': ('conj', None), 'num.': ('num', None), 'part.': ('adj', None)}
entries = {}  # nk -> entry
CORE = []
src = open('/home/user/trevisan-app/content/core-vocab.js', encoding='utf-8').read()
import ast
body = src[src.index('[', src.index('var CORE_VOCAB')):src.index('];', src.index('var CORE_VOCAB')) + 1]
body = re.sub(r'//[^\n]*', '', body).replace('null', 'None')
CORE = ast.literal_eval(body)
def get(nk, hw, pos):
    e = entries.get(nk)
    if not e:
        e = {'hw': hw, 'nk': nk, 'pos': pos, 'g': None, 'en': [], 'it': [], 'src': {}, 'f': None, 'v': None, 'ety': None, 'ex': []}
        entries[nk] = e
    return e
def guess_pos(hw):
    if ' ' in hw: return 'phr'
    if re.search(r'(ar|er|ir|arse|erse|irse)$', hw) and len(hw) > 3: return 'v'
    return 'n'
def guess_gender(hw, pos):
    if pos != 'n': return None
    if hw.endswith('a'): return 'f'
    if hw.endswith(('o', 'on', 'or', 'al', 'el', 'er', 'in')): return 'm'
    return None
# ---- core vocabulary
for hw, pos, g, en, it, note in CORE:
    nk = norm(hw); e = get(nk, hw, pos); e['src']['core'] = True; e['g'] = g
    if en not in e['en']: e['en'].insert(0, en)
    if it not in e['it']: e['it'].insert(0, it)
    if note: e['note'] = note
    if pos == 'v': e['v'] = {'cls': 1 if nk.replace('se', '').endswith('ar') else 3 if nk.replace('se', '').endswith('ir') else 2, 'irr': False}
# ---- Wiktionary
for w in W:
    hw = w['w']; nk = norm(hw)
    if not nk: continue
    pos = POSW.get(w['pos'], w['pos'])
    e = get(nk, hw, pos)
    e['src']['wk'] = True
    if w['g'] and not e['g'] and e['pos'] == 'n': e['g'] = {'m': 'm', 'f': 'f', 'm-p': 'm', 'f-p': 'f', 'mf': 'mf'}[w['g']]
    for s in w['senses']:
        g = s['g'] if not s.get('tags') else s['g'] + ' (' + ', '.join(s['tags']) + ')'
        if g not in e['en'] and not any(g.startswith(x + ' (') for x in e['en']): e['en'] = [x for x in e['en'] if not x.startswith(g + ' (')] + [g]
        for x in (s.get('ex') or []): 
            if x and len(e['ex']) < 3 and x not in e['ex']: e['ex'].append(x)
    if w['forms']: e['f'] = w['forms']
    if w['pos'] == 'verb':
        m = re.search(r'conjugation-(\d)', w['conj'] or ''); irr = 'irregular' in (w['conj'] or '')
        e['v'] = {'cls': int(m.group(1)) if m else (1 if nk.endswith('ar') else 3 if nk.endswith('ir') else 2), 'irr': irr}
        if w['irr']: e['v'].update({k: v for k, v in w['irr'].items() if k in ('pp', 'ger', 'aux')})
    if w['ety'] and not e['ety']: e['ety'] = w['ety']
# ---- Bindoni (Trevisan)
def bindoni_head(tv):
    t = tv.strip(' —-')
    t = re.split(r'\s[-—]\s|\. |, Altr|\(|; ', t)[0].strip(' .,')
    t = re.sub(r'\s+(o|ovvero)\s+.*$', '', t)   # "Braghe o Braghesse" -> first form
    return t
for b in B:
    if not b['it'] or b['p'] < 6: continue
    hw = bindoni_head(b['tv']); 
    if not hw or len(hw) > 40: continue
    hw = hw[0].lower() + hw[1:] if not hw.isupper() else hw.lower()
    nk = norm(hw)
    if not nk or len(nk) < 2: continue
    gloss = re.sub(r'\s*\(.*?\)\s*', ' ', b['it']).strip()
    gloss = re.split(r'\.\s|\s-\s', gloss)[0].strip(' .')
    if not gloss: continue
    pos = guess_pos(nk)
    e = get(nk, hw, pos)
    e['src']['bi'] = b['tv'] + ' — ' + b['it']
    if gloss not in e['it']: e['it'].append(gloss)
    if not e['g']: e['g'] = guess_gender(nk, e['pos'])
# ---- Boerio (Venetian)
def boerio_head(hw):
    h = hw.replace("'", "'").lower()
    h = strip_acc(h)  # OCR accents on capitals are unreliable; keep plain
    return h.split(' ')[0] if ' ' in h and len(h.split(' ')[0]) > 2 else h
for o in O:
    hw = boerio_head(o['hw']); nk = norm(hw)
    if not nk or len(nk) < 3 or not re.fullmatch(r"[a-z']+", nk): continue
    txt = o['text']
    if len(txt) < 8: continue
    pos, g = POSO.get(o['pos'], (None, None))
    gloss = re.split(r'[.;:,]\s|\s—\s|\s-\s', txt)[0].strip(' ,.')
    gloss = re.sub(r'\s*\(.*?\)\s*', ' ', gloss).strip()
    if not re.fullmatch(r"[A-ZÀ-Ú][a-zà-ú' ]{2,40}", gloss) or gloss.startswith('V ') or gloss.split()[0].lower() in ('voce', 'dicesi', 'lo', 'detto', 'termine'): gloss = ''
    e = entries.get(nk)
    if not e: e = get(nk, hw, pos or guess_pos(nk))
    if 'bo' in e['src']: e['src']['bo'] += '\n\n' + o['hw'] + ' ' + o['pos'] + ' ' + txt
    else: e['src']['bo'] = o['hw'] + ' ' + o['pos'] + ' ' + txt
    if g and not e['g'] and e['pos'] == 'n': e['g'] = g
    if gloss and gloss not in e['it'] and len(e['it']) < 3: e['it'].append(gloss)
    if not e['g']: e['g'] = guess_gender(nk, e['pos'])
# ---- verbs from Bindoni/Boerio without class
for e in entries.values():
    if e['pos'] == 'v' and not e['v']:
        k = e['nk']; base = re.sub(r'se$', '', k)
        e['v'] = {'cls': 1 if base.endswith('ar') else 3 if base.endswith('ir') else 2, 'irr': False}
    e['src'] = {k: v for k, v in e['src'].items()}
# ---- ids, letters, indexes
ids = sorted(entries.values(), key=lambda e: e['nk'])
for i, e in enumerate(ids): e['id'] = i
by_letter = collections.defaultdict(list)
for e in ids: by_letter[e['nk'][0] if e['nk'][0].isalpha() else '_'].append(e)
import os
OUT = '/home/user/trevisan-app/web/data/'; os.makedirs(OUT, exist_ok=True)
for L, arr in by_letter.items(): json.dump(arr, open(OUT + L + '.json', 'w'), ensure_ascii=False, separators=(',', ':'))
# reverse indexes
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
# loose-key map and id→letter for lookups
bounds = {L: [arr[0]['id'], arr[-1]['id']] for L, arr in by_letter.items()}
srcn = {k: sum(1 for e in ids if k in e['src']) for k in ('core', 'wk', 'bi', 'bo')}
json.dump({'n': len(ids), 'letters': sorted(by_letter), 'bounds': bounds, 'sources': srcn, 'built': __import__('datetime').date.today().isoformat()}, open(OUT + 'meta.json', 'w'))
lk = collections.defaultdict(list)
for e in ids: lk[loose(e['nk'])].append(e['id'])
json.dump({k: v for k, v in lk.items() if len(k) > 1}, open(OUT + 'loose.json', 'w'), separators=(',', ':'))
print('entries', len(ids), 'sources', collections.Counter(tuple(sorted(e['src'])) for e in ids).most_common(8))
print('pos', collections.Counter(e['pos'] for e in ids).most_common(10))
print('en index', len(en), 'it index', len(it))
for k in ['parlar', 'casa', 'gato', 'can', 'brazzo', 'magnar', 'zente', 'tosat', 'tosa', 'putel', 'schei', 'ciao', 'esser', 'ocio']:
    e = entries.get(k); print(k, '->', e and (e['hw'], e['pos'], e['g'], e['en'][:2], e['it'][:2], sorted(e['src'])))
