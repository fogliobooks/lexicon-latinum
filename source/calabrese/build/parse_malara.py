# Malara, Vocabolario dialettale calabro-reggino-italiano (1909), from the archive.org OCR text.
# Entries: "Headword[, Variant], pos. Italian gloss || more || p.p. xxx." ; cross references "Headword, V. Other."
import re, json, sys
lines = open(sys.argv[1], encoding='utf-8', errors='ignore').read().split('\n')
POS = r"(s\.\s*(?:m|f|vi|ni|w)\.(?:\s*(?:e|o)\s*f\.)?|s\.\s*(?:m|f)\.\s*pl\.|tr\.(?:\s*e\s*(?:rifl|intr)\.)?|intr\.(?:\s*e\s*(?:rifl|tr)\.)?|rifl\.|ag\.(?:\s*(?:m|f|vi|ni)\.)?(?:\s*e\s*s\.\s*(?:m|f|vi)\.)?|avv\.|prep\.|cong\.|pron\.|interj\.|n\.\s*pr\.|num\.|part\.|v\.\s*tr\.|v\.\s*intr\.|V\.|Y\.|v\.)"
HEAD = re.compile(r"^([A-ZÀ-Ý’'][a-zà-ÿ’'\-]+(?:\s*,\s*[A-ZÀ-Ý’'][a-zà-ÿ’'\-]+){0,2})\s*,\s*" + POS + r"\s*(.*)$")
def clean(t):
    t = re.sub(r'\s*¬\s*', '', t); t = re.sub(r'-\s*\n\s*', '', t); t = re.sub(r'\s+', ' ', t).strip()
    t = t.replace('’', "'").replace('1 1', '||').replace('| |', '||').replace('[|', '||').replace('|]', '||').replace('||', ' || ')
    return re.sub(r'\s+', ' ', t)
entries = []; cur = None; start = 1287
for i, raw in enumerate(lines[start:], start):
    l = raw.strip()
    if not l: continue
    if re.fullmatch(r'[A-Z]{1,3}|[\divxlc]+|[A-Z]{3}\s+[A-Z]{3}.*', l): continue  # running heads, page numbers
    m = HEAD.match(l)
    if m and len(m.group(1)) < 60:
        if cur: entries.append(cur)
        heads = [h.strip() for h in m.group(1).split(',')]
        cur = {'hw': heads[0], 'alt': heads[1:], 'pos': m.group(2), 'body': [m.group(3)], 'line': i}
    elif cur:
        cur['body'].append(l)
if cur: entries.append(cur)
out = []
for e in entries:
    body = clean(' '.join(e['body']))
    pos = re.sub(r'\s+', '', e['pos']).replace('vi.', 'm.').replace('ni.', 'm.').replace('w.', 'm.').replace('Y.', 'V.')
    if pos == 'V.':
        m = re.match(r"([A-ZÀ-Ý][a-zà-ÿ’'\-]+)", body); out.append({'hw': e['hw'], 'alt': e['alt'], 'pos': 'V.', 'ref': m.group(1) if m else None, 'line': e['line']}); continue
    segs = [s.strip(' .,;') for s in body.split('||')]
    pp = None; senses = []; exs = []
    for s in segs:
        if not s: continue
        mpp = re.match(r"p\.\s*p\.\s*(?:e\s*ag\.\s*)?([a-zà-ÿ’'\-]+)", s)
        if mpp: pp = mpp.group(1); continue
        if re.match(r"(rifl|intr|tr|ag|s\.\s*[mf])\.\s", s): s = re.sub(r"^(rifl|intr|tr|ag|s\.\s*[mf])\.\s*", '', s)
        if len(senses) < 4: senses.append(s)
    out.append({'hw': e['hw'], 'alt': e['alt'], 'pos': pos, 'it': senses, 'pp': pp, 'line': e['line']})
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print('entries', len(out), 'refs', sum(1 for e in out if e['pos'] == 'V.'))
import collections; print(collections.Counter(e['pos'] for e in out).most_common(25))
for e in out[2000:2012]: print(e)
