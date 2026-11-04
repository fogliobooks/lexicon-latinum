# Scerbo, Sul dialetto calabro (1886), part II dictionary: "Headword, gloss. Etymology/notes."  Dialect of Marcellinara (Catanzaro).
import re, json, sys
lines = open(sys.argv[1], encoding='utf-8', errors='ignore').read().split('\n')
start = [i for i, l in enumerate(lines) if l.strip() == 'PARTE SECONDA'][0]
HEAD = re.compile(r"^([A-ZÀ-Ý][a-zà-ÿ’'\-]{1,30})\s*(?:\(([^)]*)\))?\s*,\s+(.*)$")
entries = []; cur = None
for i, raw in enumerate(lines[start:], start):
    l = raw.strip()
    if not l or re.fullmatch(r'[-—\s\d]+', l): continue
    m = HEAD.match(l)
    if m and not re.match(r'^(Lat|Sic|Cf|Nap|Gr|Fr|Sp|Ted|Ar|Cat|Prov|Vedi|Riti|Rifl|Intr|Sost|Agg|Avv|Pl|Metaf|Forse|Anche|Cos|Cosent|Bov|Reg|Dim|Accr|Fig|Cal|Ital|It|Lo|La|Il|In|Per|Di|Da|Con|Se|Ma|Non|Una|Un|Ora|Vale|Dicesi|Si)$', m.group(1)):
        if cur: entries.append(cur)
        cur = {'hw': m.group(1), 'alt': m.group(2), 'body': [m.group(3)], 'line': i}
    elif cur: cur['body'].append(l)
if cur: entries.append(cur)
out = []
for e in entries:
    body = re.sub(r'\s*¬\s*', '', ' '.join(e['body'])); body = re.sub(r'\s+', ' ', body).strip()
    # gloss up to the first sentence end or etymology marker
    gl = re.split(r'\.\s|:\s|;\s(?=Lat|Sic|Cf|Gr|Nap|Fr|Sp|Ted|Cat)|\s(?=Lat\.|Sic\.|Cf\.|Gr\.|Nap\.|Fr\.|Sp\.|Ted\.|Cat\.|Vedi|Rifl\.|Intr\.|Sost\.|Agg\.|Metaf\.)', body)[0].strip(' .,;:')
    if not gl or len(gl) > 160: continue
    ety = None
    m = re.search(r'\b(Lat|Gr|Fr|Sp|Ted|Cat|Ar|Sic|Nap)\.\s+([^.;]{2,60})', body)
    if m: ety = m.group(1) + '. ' + m.group(2).strip()
    out.append({'hw': e['hw'], 'alt': e['alt'], 'it': gl, 'ety': ety, 'line': e['line']})
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print('entries', len(out))
for x in out[400:412]: print(x)
