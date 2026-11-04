# Wiktionary (kaikki.org) Venetan extract, CC BY-SA. Keeps lemmas with glosses, gender, plural/feminine forms, verb class and irregular forms.
import json, sys, re
out = []
for line in open(sys.argv[1], encoding='utf-8'):
    d = json.loads(line)
    w = d.get('word'); pos = d.get('pos')
    if not w or pos in ('character', 'prefix') or ' ' in w and pos != 'phrase': continue
    senses = []
    for s in d.get('senses', []):
        g = s.get('glosses') or s.get('raw_glosses')
        if not g: continue
        tags = s.get('tags', [])
        if 'form-of' in tags or 'alt-of' in tags: continue
        senses.append({'g': g[-1], 'tags': [t for t in tags if t in ('vulgar', 'archaic', 'dated', 'rare', 'figuratively', 'colloquial', 'dialectal', 'obsolete', 'slang')] or None, 'ex': [x.get('text') for x in s.get('examples', [])][:2] or None})
    if not senses: continue
    head = (d.get('head_templates') or [{}])[0]
    args = head.get('args', {})
    gender = args.get('g') or args.get('2') if pos == 'noun' else None
    if gender not in ('m', 'f', 'm-p', 'f-p', 'mf'): gender = None
    forms = {}; conj = None; irregular = {}
    for f in d.get('forms', []):
        tags = f.get('tags', []); form = f['form']
        if 'table-tags' in tags: conj = form; continue
        if 'inflection-template' in tags: continue
        if pos == 'noun' and tags == ['plural']: forms.setdefault('pl', form)
        if pos == 'adj':
            if 'feminine' in tags and 'singular' in tags: forms.setdefault('f', form)
            if 'masculine' in tags and 'plural' in tags: forms.setdefault('mp', form)
            if 'feminine' in tags and 'plural' in tags: forms.setdefault('fp', form)
        if pos == 'verb':
            if 'participle' in tags: irregular.setdefault('pp', []).append(form)
            if 'gerund' in tags: irregular.setdefault('ger', form)
            if 'auxiliary' in tags: irregular.setdefault('aux', form)
            if 'alternative' in tags: forms.setdefault('alt', []).append(form)
        if 'alternative' in tags and pos != 'verb': forms.setdefault('alt', []).append(form)
    ety = d.get('etymology_text')
    out.append({'w': w, 'pos': pos, 'g': gender, 'senses': senses, 'forms': forms or None, 'conj': conj, 'irr': irregular or None, 'ety': ety[:300] if ety else None})
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print('lemmas', len(out)); import collections; print(collections.Counter(e['conj'] for e in out if e['pos'] == 'verb'))
