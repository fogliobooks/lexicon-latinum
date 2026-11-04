/* Calabrian (southern, Reggio–Catanzaro type) morphology: conjugation, noun and adjective forms, and a form analyser.
   Model: Malara, Vocabolario dialettale calabro-reggino-italiano (1909), grammar pp. IX–XX; Scerbo, Sul dialetto calabro (1886). */
var TM = (function () {
  const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const norm = s => strip(String(s).toLowerCase().replace(/[ḍɖ]/g, 'd').replace(/ḍḍ|ddh|ddhr/g, 'dd').replace(/’/g, "'")).replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const PERS = ['eu', 'tu', 'iddu / idda', 'nui', 'vui', 'iddi'];
  const CLIT = ['', '', '', '', '', ''];
  const TENSES = [['pres', 'Present'], ['impf', 'Imperfect'], ['perf', 'Past (passato remoto)'], ['cond', 'Conditional'], ['subj', 'Present subjunctive (mu + …)'], ['isubj', 'Imperfect subjunctive']];
  /* endings: cls 1 = -ari; 2 = -iri with the stress on the stem (vìdiri, mèttiri); 3 = -ìri with -isc- (finìri); '3b' = -ìri without (partìri, durmìri) */
  const E = {
    1: { pres: ['u', 'i', 'a', 'amu', 'ati', 'anu'], impf: ['ava', 'avi', 'ava', 'àvamu', 'àvavu', 'àvanu'], perf: ['ai', 'asti', 'au', 'ammu', 'àstivu', 'aru'], cond: ['irìa', 'irissi', 'irìa', 'irìssimu', 'irìssivu', 'irìanu'], isubj: ['assi', 'assi', 'assi', 'àssimu', 'àssivu', 'àssiru'], imp: ['a', 'amu', 'ati'], ger: 'andu', pp: 'atu', ppf: 'ata', ppm: 'ati', ppfp: 'ati' },
    2: { pres: ['u', 'i', 'i', 'imu', 'iti', 'inu'], impf: ['ìa', 'ivi', 'ìa', 'ìamu', 'ìavu', 'ìanu'], perf: ['ìa', 'isti', 'ìu', 'immu', 'ìstivu', 'iru'], cond: ['irìa', 'irissi', 'irìa', 'irìssimu', 'irìssivu', 'irìanu'], isubj: ['issi', 'issi', 'issi', 'ìssimu', 'ìssivu', 'ìssiru'], imp: ['i', 'imu', 'iti'], ger: 'endu', pp: 'utu', ppf: 'uta', ppm: 'uti', ppfp: 'uti' },
    3: { pres: ['isciu', 'isci', 'isci', 'imu', 'iti', 'ìsciunu'], impf: ['ìa', 'ivi', 'ìa', 'ìamu', 'ìavu', 'ìanu'], perf: ['ìa', 'isti', 'ìu', 'immu', 'ìstivu', 'iru'], cond: ['irìa', 'irissi', 'irìa', 'irìssimu', 'irìssivu', 'irìanu'], isubj: ['issi', 'issi', 'issi', 'ìssimu', 'ìssivu', 'ìssiru'], imp: ['isci', 'imu', 'iti'], ger: 'endu', pp: 'utu', ppf: 'uta', ppm: 'uti', ppfp: 'uti' },
    '3b': { pres: ['u', 'i', 'i', 'imu', 'iti', 'inu'], impf: ['ìa', 'ivi', 'ìa', 'ìamu', 'ìavu', 'ìanu'], perf: ['ìa', 'isti', 'ìu', 'immu', 'ìstivu', 'iru'], cond: ['irìa', 'irissi', 'irìa', 'irìssimu', 'irìssivu', 'irìanu'], isubj: ['issi', 'issi', 'issi', 'ìssimu', 'ìssivu', 'ìssiru'], imp: ['i', 'imu', 'iti'], ger: 'endu', pp: 'utu', ppf: 'uta', ppm: 'uti', ppfp: 'uti' },
  };
  /* irregular verbs: st = stressed stem (present 1/2/3 sg, 3 pl, imperative sg), su = unstressed stem; tenses listed in full override the regular ones */
  const IRR = {
    essiri: { inf: 'essiri', cls: 2, aux: 'aviri', gloss: 'to be', pres: ['sugnu', 'si', 'è', 'simu', 'siti', 'sunnu'], impf: ['era', 'eri', 'era', 'èramu', 'èravu', 'èranu'], perf: ['fui', 'fusti', 'fu', 'fummu', 'fùstivu', 'furu'], cond: ['sarìa', 'sarissi', 'sarìa', 'sarìssimu', 'sarìssivu', 'sarìanu'], isubj: ['fussi', 'fussi', 'fussi', 'fùssimu', 'fùssivu', 'fùssiru'], imp: ['', 'simu', 'siti'], ger: 'essendu', pp: 'statu', ppf: 'stata', ppm: 'stati', ppfp: 'stati' },
    aviri: { inf: 'aviri', cls: 2, aux: 'aviri', gloss: 'to have', pres: ['haju', 'hai', 'havi', 'avimu', 'aviti', 'hannu'], impf: ['avìa', 'avivi', 'avìa', 'avìamu', 'avìavu', 'avìanu'], perf: ['appi', 'avisti', 'appi', 'àppimu', 'avìstivu', 'àppiru'], cond: ['avirrìa', 'avirrissi', 'avirrìa', 'avirrìssimu', 'avirrìssivu', 'avirrìanu'], isubj: ['avissi', 'avissi', 'avissi', 'avìssimu', 'avìssivu', 'avìssiru'], imp: ['', 'avimu', 'aviti'], ger: 'avendu', pp: 'avutu', ppf: 'avuta', ppm: 'avuti', ppfp: 'avuti' },
    jiri: { inf: 'jiri', cls: 2, gloss: 'to go', pres: ['vaju', 'vai', 'va', 'jamu', 'jati', 'vannu'], impf: ['jiva', 'jivi', 'jiva', 'jìvamu', 'jìvavu', 'jìvanu'], perf: ['jivi', 'jisti', 'jiu', 'jimmu', 'jìstivu', 'jiru'], cond: ['jirrìa', 'jirrissi', 'jirrìa', 'jirrìssimu', 'jirrìssivu', 'jirrìanu'], isubj: ['jissi', 'jissi', 'jissi', 'jìssimu', 'jìssivu', 'jìssiru'], imp: ['va', 'jamu', 'jati'], ger: 'jendu', pp: 'jutu', ppf: 'juta', ppm: 'juti', ppfp: 'juti' },
    fari: { inf: 'fari', cls: 2, gloss: 'to do, to make', pres: ['fazzu', 'fai', 'faci', 'facimu', 'faciti', 'fannu'], impf: ['facìa', 'facivi', 'facìa', 'facìamu', 'facìavu', 'facìanu'], perf: ['fici', 'facisti', 'fici', 'fìcimu', 'facìstivu', 'fìciru'], cond: ['farrìa', 'farrissi', 'farrìa', 'farrìssimu', 'farrìssivu', 'farrìanu'], isubj: ['facissi', 'facissi', 'facissi', 'facìssimu', 'facìssivu', 'facìssiru'], imp: ['fa', 'facimu', 'faciti'], ger: 'facendu', pp: 'fattu', ppf: 'fatta', ppm: 'fatti', ppfp: 'fatti' },
    diri: { inf: 'diri', cls: 2, gloss: 'to say', pres: ['dicu', 'dici', 'dici', 'dicimu', 'diciti', 'dìcinu'], impf: ['dicìa', 'dicivi', 'dicìa', 'dicìamu', 'dicìavu', 'dicìanu'], perf: ['dissi', 'dicisti', 'dissi', 'dìssimu', 'dicìstivu', 'dìssiru'], cond: ['dirrìa', 'dirrissi', 'dirrìa', 'dirrìssimu', 'dirrìssivu', 'dirrìanu'], isubj: ['dicissi', 'dicissi', 'dicissi', 'dicìssimu', 'dicìssivu', 'dicìssiru'], imp: ["di'", 'dicimu', 'diciti'], ger: 'dicendu', pp: 'dittu', ppf: 'ditta', ppm: 'ditti', ppfp: 'ditti' },
    dari: { inf: 'dari', cls: 1, gloss: 'to give', pres: ['dugnu', 'dai', 'duna', 'damu', 'dati', 'dùnanu'], perf: ['detti', 'dasti', 'detti', 'dèttimu', 'dàstivu', 'dèttiru'], cond: ['darrìa', 'darrissi', 'darrìa', 'darrìssimu', 'darrìssivu', 'darrìanu'], imp: ['duna', 'damu', 'dati'], st: 'd', su: 'd' },
    stari: { inf: 'stari', cls: 1, gloss: 'to stay, to be (in a place or state)', pres: ['staju', 'stai', 'sta', 'stamu', 'stati', 'stannu'], perf: ['stetti', 'stasti', 'stetti', 'stèttimu', 'stàstivu', 'stèttiru'], cond: ['starrìa', 'starrissi', 'starrìa', 'starrìssimu', 'starrìssivu', 'starrìanu'], imp: ['sta', 'stamu', 'stati'], st: 'st', su: 'st' },
    putiri: { inf: 'putiri', cls: 2, gloss: 'can, to be able', pres: ['pozzu', 'poi', "po'", 'putimu', 'putiti', 'pònnu'], perf: ['potti', 'putisti', 'potti', 'pòttimu', 'putìstivu', 'pòttiru'], cond: ['putirrìa', 'putirrissi', 'putirrìa', 'putirrìssimu', 'putirrìssivu', 'putirrìanu'], imp: ['', '', ''], st: 'pot', su: 'put' },
    vuliri: { inf: 'vuliri', cls: 2, gloss: 'to want', pres: ['vogghiu', 'voi', 'voli', 'vulimu', 'vuliti', 'vònnu'], perf: ['vosi', 'vulisti', 'vosi', 'vòsimu', 'vulìstivu', 'vòsiru'], cond: ['vurrìa', 'vurrissi', 'vurrìa', 'vurrìssimu', 'vurrìssivu', 'vurrìanu'], imp: ['', '', ''], st: 'vol', su: 'vul' },
    sapiri: { inf: 'sapiri', cls: 2, gloss: 'to know (a fact), to know how', pres: ['sacciu', 'sai', 'sapi', 'sapimu', 'sapiti', 'sannu'], perf: ['sappi', 'sapisti', 'sappi', 'sàppimu', 'sapìstivu', 'sàppiru'], cond: ['sapirrìa', 'sapirrissi', 'sapirrìa', 'sapirrìssimu', 'sapirrìssivu', 'sapirrìanu'], imp: ['sappi', 'sapimu', 'sapiti'], st: 'sap', su: 'sap' },
    veniri: { inf: 'veniri', cls: 2, gloss: 'to come', pres: ['vegnu', 'veni', 'veni', 'vinimu', 'viniti', 'vènunu'], perf: ['vinni', 'vinisti', 'vinni', 'vìnnimu', 'vinìstivu', 'vìnniru'], imp: ['veni', 'vinimu', 'viniti'], pp: 'vinutu', ppf: 'vinuta', ppm: 'vinuti', ppfp: 'vinuti', st: 'ven', su: 'vin' },
    vidiri: { inf: 'vidiri', cls: 2, gloss: 'to see', pres: ['viju', 'vidi', 'vidi', 'vidimu', 'viditi', 'vìdinu'], perf: ['vitti', 'vidisti', 'vitti', 'vìttimu', 'vidìstivu', 'vìttiru'], pp: 'vistu', ppf: 'vista', ppm: 'visti', ppfp: 'visti', st: 'vid', su: 'vid' },
    teniri: { inf: 'teniri', cls: 2, gloss: 'to hold, to keep', pres: ['tegnu', 'teni', 'teni', 'tinimu', 'tiniti', 'tènunu'], perf: ['tinni', 'tinisti', 'tinni', 'tìnnimu', 'tinìstivu', 'tìnniru'], st: 'ten', su: 'tin' },
    mettiri: { inf: 'mettiri', cls: 2, gloss: 'to put', perf: ['misi', 'mittisti', 'misi', 'mìsimu', 'mittìstivu', 'mìsiru'], pp: 'misu', ppf: 'misa', ppm: 'misi', ppfp: 'misi', st: 'mett', su: 'mitt' },
    moriri: { inf: 'moriri', cls: 2, gloss: 'to die', pp: 'mortu', ppf: 'morta', ppm: 'morti', ppfp: 'morti', st: 'mor', su: 'mur' },
    scriviri: { inf: 'scriviri', cls: 2, gloss: 'to write', perf: ['scrissi', 'scrivisti', 'scrissi', 'scrìssimu', 'scrivìstivu', 'scrìssiru'], pp: 'scrittu', ppf: 'scritta', ppm: 'scritti', ppfp: 'scritti', st: 'scriv', su: 'scriv' },
    leggiri: { inf: 'leggiri', cls: 2, gloss: 'to read', perf: ['lessi', 'liggisti', 'lessi', 'lèssimu', 'liggìstivu', 'lèssiru'], pp: 'lettu', ppf: 'letta', ppm: 'letti', ppfp: 'letti', st: 'legg', su: 'ligg' },
    ridiri: { inf: 'ridiri', cls: 2, gloss: 'to laugh', perf: ['risi', 'ridisti', 'risi', 'rìsimu', 'ridìstivu', 'rìsiru'], pp: 'risu', ppf: 'risa', ppm: 'risi', ppfp: 'risi', st: 'rid', su: 'rid' },
    chiudiri: { inf: 'chiudiri', cls: 2, gloss: 'to close', perf: ['chiusi', 'chiudisti', 'chiusi', 'chiùsimu', 'chiudìstivu', 'chiùsiru'], pp: 'chiusu', ppf: 'chiusa', ppm: 'chiusi', ppfp: 'chiusi', st: 'chiud', su: 'chiud' },
  };
  /* verbs with a stem-vowel change (o/u, e/i) or a fixed class, but otherwise regular */
  const ALT = {
    purtari: { inf: 'purtari', cls: 1, gloss: 'to carry, to bring', st: 'port', su: 'purt' },
    cuntari: { inf: 'cuntari', cls: 1, gloss: 'to tell, to count', st: 'cunt', su: 'cunt' },
    truvari: { inf: 'truvari', cls: 1, gloss: 'to find', st: 'trov', su: 'truv' },
    pinsari: { inf: 'pinsari', cls: 1, gloss: 'to think', st: 'pens', su: 'pins' },
    jucari: { inf: 'jucari', cls: 1, gloss: 'to play', st: 'joc', su: 'juc' },
    sunari: { inf: 'sunari', cls: 1, gloss: 'to play (an instrument), to ring', st: 'son', su: 'sun' },
    tuccari: { inf: 'tuccari', cls: 1, gloss: 'to touch', st: 'tocc', su: 'tucc' },
    pruvari: { inf: 'pruvari', cls: 1, gloss: 'to try', st: 'prov', su: 'pruv' },
    vulari: { inf: 'vulari', cls: 1, gloss: 'to fly', st: 'vol', su: 'vul' },
    cumprari: { inf: 'cumprari', cls: 1, gloss: 'to buy', st: 'compr', su: 'cumpr' },
    sentiri: { inf: 'sentiri', cls: '3b', gloss: 'to hear, to feel', st: 'sent', su: 'sint' },
    dormiri: { inf: 'dormiri', cls: '3b', gloss: 'to sleep', st: 'dorm', su: 'durm' },
    partiri: { inf: 'partiri', cls: '3b', gloss: 'to leave', st: 'part', su: 'part' },
    finiri: { inf: 'finiri', cls: 3, gloss: 'to finish', st: 'fin', su: 'fin' },
    grapiri: { inf: 'grapiri', cls: '3b', gloss: 'to open', st: 'grap', su: 'grap' },
    canusciri: { inf: 'canusciri', cls: 2, gloss: 'to know (a person or place)', st: 'canusc', su: 'canusc' },
    biviri: { inf: 'biviri', cls: 2, gloss: 'to drink', perf: ['bippi', 'bivisti', 'bippi', 'bìppimu', 'bivìstivu', 'bìppiru'], st: 'biv', su: 'biv' },
    chianciri: { inf: 'chianciri', cls: 2, gloss: 'to cry, to weep', st: 'chianc', su: 'chianc' },
    nesciri: { inf: 'nesciri', cls: 2, gloss: 'to go out', st: 'nesc', su: 'nisc' },
    trasiri: { inf: 'trasiri', cls: 2, gloss: 'to go in, to enter', st: 'tras', su: 'tras' },
    chioviri: { inf: 'chioviri', cls: 2, gloss: 'to rain', pres: ['', '', 'chiovi', '', '', ''], impf: ['', '', 'chiuvìa', '', '', ''], perf: ['', '', 'chiuvìu', '', '', ''], cond: ['', '', 'chiuvirrìa', '', '', ''], isubj: ['', '', 'chiuvissi', '', '', ''], imp: ['', '', ''], st: 'chiov', su: 'chiuv' },
  };
  function classOf(k) { if (/ari$/.test(k)) return 1; if (/iri$/.test(k)) return 2; return 2; }
  function stemOf(hw, cls) { return hw.replace(/(ari|iri|ìri)$/, '').replace(/si$/, ''); }
  function stressMark(stem) { return stem; }
  function join(stem, end) {
    // stem-final i/gi/ci before a/u/e: mangi+u → mangiu (keep), mangi+i → mangi; pigghi+amu → pigghiamu
    if (/i$/.test(stem) && /^[ìi]/.test(end)) return stem + end.slice(1);
    if (/c$/.test(stem) && /^[eiì]/.test(end) && !/sc$/.test(stem)) return stem + end;   // c before e/i reads soft, like Italian
    return stem + end;
  }
  function conjugate(hw, opts) {
    opts = opts || {}; const key = norm(hw).replace(/\s.*$/, ''); const base = key.replace(/si$/, '');
    const refl = /si$/.test(key) && key.length > 5 && !IRR[key] && /(ari|iri)si$/.test(key);
    const irr = IRR[base] || ALT[base] || null;
    const cls = (irr && irr.cls) || opts.cls || (opts.irr && opts.irr.cls) || classOf(base);
    const T = E[cls] || E[2];
    const plain = strip(refl ? hw.replace(/si$/, '') : hw);
    const su = irr && irr.su != null ? irr.su : stemOf(plain, cls);
    const st = irr && irr.st != null ? irr.st : su;
    const out = { inf: hw, cls, refl, irregular: !!IRR[base], aux: 'aviri', tenses: {}, persons: PERS, imp: null, ger: '', pp: '' };
    const stemFor = (t, i) => (t === 'pres' && (i === 0 || i === 1 || i === 2 || i === 5)) ? st : su;
    for (const [t] of TENSES) {
      if (t === 'subj') continue;
      out.tenses[t] = irr && irr[t] ? irr[t].slice() : T[t].map((e, i) => join(stemFor(t, i), e));
    }
    out.tenses.subj = out.tenses.pres.map(f => (f ? 'mu ' + f : ''));
    out.imp = irr && irr.imp ? irr.imp.slice() : T.imp.map((e, i) => join(i === 0 ? st : su, e));
    out.ger = (irr && irr.ger) || join(su, T.ger);
    const ppO = opts.irr && opts.irr.pp && opts.irr.pp[0];
    out.pp = (irr && irr.pp) || ppO || join(su, T.pp);
    out.ppForms = irr && irr.ppf ? [irr.pp, irr.ppf, irr.ppm, irr.ppfp] : ppO ? [ppO] : [join(su, T.pp), join(su, T.ppf), join(su, T.ppm), join(su, T.ppfp)];
    out.tenses.pperf = IRR.aviri.pres.map(a => a + ' ' + out.pp);
    out.gloss = irr && irr.gloss;
    if (refl) { const R = ['mi ', 'ti ', 'si ', 'ndi ', 'vi ', 'si ']; for (const t in out.tenses) if (t !== 'subj') out.tenses[t] = out.tenses[t].map((f, i) => (f ? R[i] + f : '')); out.tenses.subj = out.tenses.pres.map(f => (f ? 'mu ' + f : '')); out.imp = out.imp.map((f, i) => f ? f + ['ti', 'ndi', 'vi'][i] : ''); }
    return out;
  }
  function withClitics(forms) { return forms.slice(); }
  /* noun / adjective forms: masculine -u → -i, feminine -a → -i; velar stems keep the sound (focu → fochi, vacca → vacchi) */
  function plural(hw, g) {
    const k = hw;
    if (/[cg]u$/.test(k)) return k.slice(0, -1) + 'hi';
    if (/[cg]a$/.test(k) && !/[cg]ia$/.test(k)) return k.slice(0, -1) + 'hi';
    if (/cia$|gia$|iu$/.test(k)) return k.slice(0, -2) + 'i';
    if (/[ua]$/.test(k)) return k.slice(0, -1) + 'i';
    if (/i$/.test(k)) return k;
    if (/[àèìòù]$/.test(k)) return k;
    return k;
  }
  function adjForms(hw) {
    if (/u$/.test(hw)) { const s = hw.slice(0, -1); return [hw, s + 'a', plural(hw), plural(s + 'a')]; }
    if (/i$/.test(hw)) return [hw, hw, hw, hw];
    if (/a$/.test(hw)) return [hw, hw, plural(hw), plural(hw)];
    return [hw, hw, hw, hw];
  }
  /* analyse an inflected form: returns candidate dictionary keys with a description, for the app to verify against the lexicon */
  const CLITICS = ['mi', 'ti', 'lu', 'la', 'li', 'ci', 'nci', 'ndi', 'si', 'vi', 'ni', 'cci', 'ndu', 'mu'];
  const PN = ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'];
  const TNAME = { pres: 'present', impf: 'imperfect', perf: 'past', cond: 'conditional', isubj: 'imperfect subjunctive' };
  let FORMS = null;
  function irrForms() {
    if (FORMS) return FORMS; FORMS = {};
    const add = (f, k, d, pos) => { f = norm(f); if (!f) return; (FORMS[f] = FORMS[f] || []).push({ key: k, desc: d, pos: pos || 'v' }); };
    for (const k of [...Object.keys(IRR), ...Object.keys(ALT)]) {
      const c = conjugate(k);
      for (const t in c.tenses) if (t !== 'subj' && t !== 'pperf') c.tenses[t].forEach((f, i) => add(f, k, TNAME[t] + ' ' + PN[i]));
      c.imp.forEach((f, i) => add(f, k, 'imperative ' + ['2sg', '1pl', '2pl'][i]));
      add(c.ger, k, 'gerund'); c.ppForms.forEach((f, i) => add(f, k, 'past participle' + (i ? ' (' + ['fem.', 'masc. pl.', 'fem. pl.'][i - 1] + ')' : '')));
    }
    for (const [f, k, d] of [['da', 'dari', 'imperative 2sg'], ['di', 'diri', 'imperative 2sg'], ['va', 'jiri', 'imperative 2sg'], ['fa', 'fari', 'imperative 2sg'], ['sta', 'stari', 'imperative 2sg'], ['esti', 'essiri', 'present 3sg'], ['iu', 'eu', 'pronoun']]) add(f, k, d, k === 'eu' ? 'pron' : 'v');
    return FORMS;
  }
  function analyze(form, depth) {
    const f = norm(form); const out = []; const seen = new Set();
    const push = (key, desc, pos) => { const k = key + '|' + desc; if (!seen.has(k) && key && key.length > 1) { seen.add(k); out.push({ key, desc, pos }); } };
    const F = irrForms(); if (F[f]) for (const c of F[f]) push(c.key, c.desc, c.pos);
    // enclitic pronouns on imperatives, infinitives and gerunds: dammi, vattindi, purtalu, dicendunci
    if (!depth || depth < 2) for (const cl of CLITICS) if (f.length > cl.length + 1 && f.endsWith(cl)) {
      const base = f.slice(0, -cl.length); for (const b of [base, base.endsWith(cl[0]) ? base.slice(0, -1) : null].filter(Boolean)) for (const c of analyze(b, (depth || 0) + 1)) if (c.pos === 'v') push(c.key, c.desc + ' + ' + cl, 'v');
    }
    // regular verb endings
    for (const cls of [1, 2, 3, '3b']) {
      const T = E[cls]; const inf = cls === 1 ? 'ari' : 'iri';
      for (const t in T) {
        if (t === 'imp' || typeof T[t] === 'string') continue;
        T[t].forEach((e, i) => { const en = strip(e); if (f.length > en.length + 1 && f.endsWith(en)) { const stem = f.slice(0, -en.length); push(stem + inf, TNAME[t] + ' ' + PN[i], 'v'); if (/^(mang|pigg|trav)/.test(stem) || /gh$|c$|g$/.test(stem)) push(stem + 'i' + inf, TNAME[t] + ' ' + PN[i], 'v'); } });
      }
      T.imp.forEach((e, i) => { const en = strip(e); if (f.length > en.length + 1 && f.endsWith(en)) push(f.slice(0, -en.length) + inf, 'imperative ' + ['2sg', '1pl', '2pl'][i], 'v'); });
      for (const [k, d] of [['ger', 'gerund'], ['pp', 'past participle'], ['ppf', 'past participle (fem.)'], ['ppm', 'past participle (pl.)']]) { const en = strip(T[k]); if (f.length > en.length + 1 && f.endsWith(en)) push(f.slice(0, -en.length) + inf, d, 'v'); }
    }
    // stressed-stem alternations: o → u, e → i in the unstressed stem (porta → purtari, veni → viniri)
    const alt = f.replace(/o([^aeiou]+)(u|i|a|anu|inu|unu)$/, 'u$1$2').replace(/e([^aeiou]+)(u|i|a|anu|inu|unu)$/, 'i$1$2');
    if (alt !== f && !depth) for (const c of analyze(alt, 1)) if (c.pos === 'v') push(c.key, c.desc, 'v');
    // nouns and adjectives
    if (/i$/.test(f) && f.length > 2) {
      const s = f.slice(0, -1);
      if (/[cg]h$/.test(s)) { push(s.slice(0, -1) + 'u', 'plural', 'n'); push(s.slice(0, -1) + 'a', 'plural', 'n'); }
      else { push(s + 'u', 'plural', 'n'); push(s + 'a', 'plural', 'n'); push(s + 'u', 'plural', 'adj'); }
    }
    if (/a$/.test(f) && f.length > 2) push(f.slice(0, -1) + 'u', 'feminine', 'adj');
    // apocopated infinitives: mangià, parrà, vidì
    if (/[àì]$/.test(form)) push(f + 'ri', 'infinitive (shortened)', 'v');
    return out;
  }
  return { conjugate, withClitics, plural, adjForms, analyze, norm, strip, IRR, ALT, PERS, TENSES, E, CLITICS, classOf };
})();
if (typeof module === 'object' && module.exports) module.exports = TM;
