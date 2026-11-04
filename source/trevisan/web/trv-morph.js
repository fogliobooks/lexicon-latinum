/* Trevisan (Venetian) morphology: verb conjugation in three classes with the subject clitics, irregular verbs,
   noun and adjective plurals, and an analyser that maps an inflected form back to its dictionary word. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(); else root.TM = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  const PERS = ['mi', 'ti te', 'lu el / ela la', 'noaltri', 'voaltri', 'lori i / lore le'];
  const CLIT = ['', 'te ', 'el ', '', '', 'i '];
  const CLITF = ['', 'te ', 'la ', '', '', 'le '];
  const TENSES = [['pres', 'Present'], ['impf', 'Imperfect'], ['fut', 'Future'], ['cond', 'Conditional'], ['subj', 'Present subjunctive'], ['isubj', 'Imperfect subjunctive']];
  const E = {
    1: { pres: ['o', 'i', 'a', 'emo', 'é', 'a'], impf: ['ava', 'avi', 'ava', 'àvimo', 'avi', 'ava'], fut: ['arò', 'arà', 'arà', 'aremo', 'aré', 'arà'], cond: ['aria', 'aressi', 'aria', 'aréssimo', 'aressi', 'aria'], subj: ['a', 'i', 'a', 'emo', 'é', 'a'], isubj: ['asse', 'assi', 'asse', 'àssimo', 'assi', 'asse'], imp: ['a', 'é'], ger: 'ando', pp: 'à', ppf: 'ada', ppm: 'adi', ppfp: 'ade' },
    2: { pres: ['o', 'i', 'e', 'emo', 'é', 'e'], impf: ['eva', 'evi', 'eva', 'évimo', 'evi', 'eva'], fut: ['arò', 'arà', 'arà', 'aremo', 'aré', 'arà'], cond: ['aria', 'aressi', 'aria', 'aréssimo', 'aressi', 'aria'], subj: ['a', 'i', 'a', 'emo', 'é', 'a'], isubj: ['esse', 'essi', 'esse', 'éssimo', 'essi', 'esse'], imp: ['i', 'é'], ger: 'endo', pp: 'esto', ppf: 'esta', ppm: 'esti', ppfp: 'este' },
    3: { pres: ['isso', 'issi', 'isse', 'imo', 'ì', 'isse'], impf: ['iva', 'ivi', 'iva', 'ìvimo', 'ivi', 'iva'], fut: ['irò', 'irà', 'irà', 'iremo', 'iré', 'irà'], cond: ['iria', 'iressi', 'iria', 'iréssimo', 'iressi', 'iria'], subj: ['issa', 'issi', 'issa', 'imo', 'ì', 'issa'], isubj: ['isse', 'issi', 'isse', 'ìssimo', 'issi', 'isse'], imp: ['issi', 'ì'], ger: 'indo', pp: 'ìo', ppf: 'ìa', ppm: 'ìi', ppfp: 'ìe' },
    '3b': { pres: ['o', 'i', 'e', 'imo', 'ì', 'e'], impf: ['iva', 'ivi', 'iva', 'ìvimo', 'ivi', 'iva'], fut: ['irò', 'irà', 'irà', 'iremo', 'iré', 'irà'], cond: ['iria', 'iressi', 'iria', 'iréssimo', 'iressi', 'iria'], subj: ['a', 'i', 'a', 'imo', 'ì', 'a'], isubj: ['isse', 'issi', 'isse', 'ìssimo', 'issi', 'isse'], imp: ['i', 'ì'], ger: 'indo', pp: 'ìo', ppf: 'ìa', ppm: 'ìi', ppfp: 'ìe' },
  };
  // -ir verbs that take no -iss- infix
  const NOINFIX = new Set(['sentir', 'dormir', 'partir', 'vestir', 'morir', 'vegnir', 'servir', 'seguir', 'fuzir', 'scampir', 'bolir', 'cusir', 'avrir', 'coprir', 'scoprir', 'ofrir', 'sofrir', 'inpir', 'sortir', 'mentir', 'sgrir', 'vegner']);
  // irregular verbs: full present, plus any tense that departs from the rule; others are built from the stem given in 'st'
  const IRR = {
    'esser': { inf: 'èsser', alt: ['èser', 'èssar'], pres: ['son', 'si', 'ze', 'semo', 'sì', 'ze'], impf: ['ero', 'eri', 'era', 'èrimo', 'eri', 'era'], fut: ['sarò', 'sarà', 'sarà', 'saremo', 'saré', 'sarà'], cond: ['saria', 'saressi', 'saria', 'saréssimo', 'saressi', 'saria'], subj: ['sia', 'sii', 'sia', 'semo', 'sié', 'sia'], isubj: ['fusse', 'fussi', 'fusse', 'fùssimo', 'fussi', 'fusse'], imp: ['sii', 'sié'], ger: 'essendo', pp: 'stà', ppf: 'stada', ppm: 'stadi', ppfp: 'stade', aux: 'esser', gloss: 'to be' },
    'aver': { inf: 'aver', alt: ['gaver'], pres: ['go', 'ga', 'ga', 'gavemo', 'gavé', 'ga'], impf: ['gavea', 'gavevi', 'gavea', 'gavévimo', 'gavevi', 'gavea'], fut: ['gavarò', 'gavarà', 'gavarà', 'gavaremo', 'gavaré', 'gavarà'], cond: ['gavaria', 'gavaressi', 'gavaria', 'gavaréssimo', 'gavaressi', 'gavaria'], subj: ['gabia', 'gabi', 'gabia', 'gavemo', 'gavé', 'gabia'], isubj: ['gavesse', 'gavessi', 'gavesse', 'gavéssimo', 'gavessi', 'gavesse'], imp: ['gabi', 'gavé'], ger: 'gavendo', pp: 'vù', ppf: 'vuda', ppm: 'vudi', ppfp: 'vude', aux: 'aver', gloss: 'to have' },
    'andar': { inf: 'andar', alt: ["'ndar", 'nar'], pres: ['vago', 'va', 'va', 'andemo', 'andé', 'va'], impf: ['andava', 'andavi', 'andava', 'andàvimo', 'andavi', 'andava'], fut: ['andarò', 'andarà', 'andarà', 'andaremo', 'andaré', 'andarà'], cond: ['andaria', 'andaressi', 'andaria', 'andaréssimo', 'andaressi', 'andaria'], subj: ['vaga', 'vaghi', 'vaga', 'andemo', 'andé', 'vaga'], isubj: ['andasse', 'andassi', 'andasse', 'andàssimo', 'andassi', 'andasse'], imp: ['va', 'andé'], ger: 'andando', pp: 'andà', ppf: 'andada', ppm: 'andadi', ppfp: 'andade', aux: 'esser', gloss: 'to go' },
    'far': { inf: 'far', pres: ['fago', 'fa', 'fa', 'femo', 'fé', 'fa'], impf: ['fava', 'favi', 'fava', 'fàvimo', 'favi', 'fava'], fut: ['farò', 'farà', 'farà', 'faremo', 'faré', 'farà'], cond: ['faria', 'faressi', 'faria', 'faréssimo', 'faressi', 'faria'], subj: ['fassa', 'fassi', 'fassa', 'femo', 'fé', 'fassa'], isubj: ['fasse', 'fassi', 'fasse', 'fàssimo', 'fassi', 'fasse'], imp: ['fa', 'fé'], ger: 'fando', pp: 'fato', ppf: 'fata', ppm: 'fati', ppfp: 'fate', aux: 'aver', gloss: 'to do, to make' },
    'dar': { inf: 'dar', pres: ['dago', 'da', 'da', 'demo', 'dé', 'da'], impf: ['dava', 'davi', 'dava', 'dàvimo', 'davi', 'dava'], fut: ['darò', 'darà', 'darà', 'daremo', 'daré', 'darà'], cond: ['daria', 'daressi', 'daria', 'daréssimo', 'daressi', 'daria'], subj: ['daga', 'daghi', 'daga', 'demo', 'dé', 'daga'], isubj: ['dasse', 'dassi', 'dasse', 'dàssimo', 'dassi', 'dasse'], imp: ['da', 'dé'], ger: 'dando', pp: 'dà', ppf: 'dada', ppm: 'dadi', ppfp: 'dade', aux: 'aver', gloss: 'to give' },
    'star': { inf: 'star', pres: ['stago', 'sta', 'sta', 'stemo', 'sté', 'sta'], impf: ['stava', 'stavi', 'stava', 'stàvimo', 'stavi', 'stava'], fut: ['starò', 'starà', 'starà', 'staremo', 'staré', 'starà'], cond: ['staria', 'staressi', 'staria', 'staréssimo', 'staressi', 'staria'], subj: ['staga', 'staghi', 'staga', 'stemo', 'sté', 'staga'], isubj: ['stasse', 'stassi', 'stasse', 'stàssimo', 'stassi', 'stasse'], imp: ['sta', 'sté'], ger: 'stando', pp: 'stà', ppf: 'stada', ppm: 'stadi', ppfp: 'stade', aux: 'esser', gloss: 'to stay, to be (somewhere)' },
    'dir': { inf: 'dir', pres: ['digo', 'disi', 'dise', 'disemo', 'disé', 'dise'], impf: ['disea', 'disevi', 'disea', 'disévimo', 'disevi', 'disea'], fut: ['dirò', 'dirà', 'dirà', 'diremo', 'diré', 'dirà'], cond: ['diria', 'diressi', 'diria', 'diréssimo', 'diressi', 'diria'], subj: ['diga', 'dighi', 'diga', 'disemo', 'disé', 'diga'], isubj: ['disesse', 'disessi', 'disesse', 'diséssimo', 'disessi', 'disesse'], imp: ['di', 'disé'], ger: 'disendo', pp: 'dito', ppf: 'dita', ppm: 'diti', ppfp: 'dite', aux: 'aver', gloss: 'to say, to tell' },
    'poder': { inf: 'poder', alt: ['podér'], pres: ['posso', 'pol', 'pol', 'podemo', 'podé', 'pol'], impf: ['podea', 'podevi', 'podea', 'podévimo', 'podevi', 'podea'], fut: ['podarò', 'podarà', 'podarà', 'podaremo', 'podaré', 'podarà'], cond: ['podaria', 'podaressi', 'podaria', 'podaréssimo', 'podaressi', 'podaria'], subj: ['possa', 'possi', 'possa', 'podemo', 'podé', 'possa'], isubj: ['podesse', 'podessi', 'podesse', 'podéssimo', 'podessi', 'podesse'], imp: null, ger: 'podendo', pp: 'podesto', ppf: 'podesta', ppm: 'podesti', ppfp: 'podeste', aux: 'aver', gloss: 'to be able, can' },
    'voler': { inf: 'voler', alt: ['volér', 'vołer'], pres: ['vojo', 'vol', 'vol', 'volemo', 'volé', 'vol'], impf: ['volea', 'volevi', 'volea', 'volévimo', 'volevi', 'volea'], fut: ['vorò', 'vorà', 'vorà', 'voremo', 'voré', 'vorà'], cond: ['voria', 'voressi', 'voria', 'voréssimo', 'voressi', 'voria'], subj: ['voja', 'voji', 'voja', 'volemo', 'volé', 'voja'], isubj: ['volesse', 'volessi', 'volesse', 'voléssimo', 'volessi', 'volesse'], imp: null, ger: 'volendo', pp: 'volesto', ppf: 'volesta', ppm: 'volesti', ppfp: 'voleste', aux: 'aver', gloss: 'to want' },
    'saver': { inf: 'saver', alt: ['savér'], pres: ['so', 'sa', 'sa', 'savemo', 'savé', 'sa'], impf: ['savea', 'savevi', 'savea', 'savévimo', 'savevi', 'savea'], fut: ['savarò', 'savarà', 'savarà', 'savaremo', 'savaré', 'savarà'], cond: ['savaria', 'savaressi', 'savaria', 'savaréssimo', 'savaressi', 'savaria'], subj: ['sapia', 'sapi', 'sapia', 'savemo', 'savé', 'sapia'], isubj: ['savesse', 'savessi', 'savesse', 'savéssimo', 'savessi', 'savesse'], imp: ['sapi', 'savé'], ger: 'savendo', pp: 'savesto', ppf: 'savesta', ppm: 'savesti', ppfp: 'saveste', aux: 'aver', gloss: 'to know' },
    'dover': { inf: 'dover', alt: ['dovér'], pres: ['devo', 'devi', 'deve', 'dovemo', 'dové', 'deve'], impf: ['dovea', 'dovevi', 'dovea', 'dovévimo', 'dovevi', 'dovea'], fut: ['dovarò', 'dovarà', 'dovarà', 'dovaremo', 'dovaré', 'dovarà'], cond: ['dovaria', 'dovaressi', 'dovaria', 'dovaréssimo', 'dovaressi', 'dovaria'], subj: ['deva', 'devi', 'deva', 'dovemo', 'dové', 'deva'], isubj: ['dovesse', 'dovessi', 'dovesse', 'dovéssimo', 'dovessi', 'dovesse'], imp: null, ger: 'dovendo', pp: 'dovesto', ppf: 'dovesta', ppm: 'dovesti', ppfp: 'doveste', aux: 'aver', gloss: 'to have to, must' },
    'vegner': { inf: 'vegner', alt: ['vegnir', 'vegnar'], pres: ['vegno', 'vien', 'vien', 'vegnimo', 'vegnì', 'vien'], impf: ['vegniva', 'vegnivi', 'vegniva', 'vegnìvimo', 'vegnivi', 'vegniva'], fut: ['vegnarò', 'vegnarà', 'vegnarà', 'vegnaremo', 'vegnaré', 'vegnarà'], cond: ['vegnaria', 'vegnaressi', 'vegnaria', 'vegnaréssimo', 'vegnaressi', 'vegnaria'], subj: ['vegna', 'vegni', 'vegna', 'vegnimo', 'vegnì', 'vegna'], isubj: ['vegnisse', 'vegnissi', 'vegnisse', 'vegnìssimo', 'vegnissi', 'vegnisse'], imp: ['vien', 'vegnì'], ger: 'vegnendo', pp: 'vegnù', ppf: 'vegnuda', ppm: 'vegnudi', ppfp: 'vegnude', aux: 'esser', gloss: 'to come' },
    'tor': { inf: 'tor', alt: ['tior', 'tòr'], pres: ['tojo', 'tol', 'tol', 'tolemo', 'tolé', 'tol'], impf: ['tolea', 'tolevi', 'tolea', 'tolévimo', 'tolevi', 'tolea'], fut: ['torò', 'torà', 'torà', 'toremo', 'toré', 'torà'], cond: ['toria', 'toressi', 'toria', 'toréssimo', 'toressi', 'toria'], subj: ['toja', 'toji', 'toja', 'tolemo', 'tolé', 'toja'], isubj: ['tolesse', 'tolessi', 'tolesse', 'toléssimo', 'tolessi', 'tolesse'], imp: ['tol', 'tolé'], ger: 'tolendo', pp: 'tolto', ppf: 'tolta', ppm: 'tolti', ppfp: 'tolte', aux: 'aver', gloss: 'to take' },
    'veder': { inf: 'veder', alt: ['vedar', 'védar'], pres: ['vedo', 'vedi', 'vede', 'vedemo', 'vedé', 'vede'], pp: 'visto', ppf: 'vista', ppm: 'visti', ppfp: 'viste', st: 'ved', cls: 2, aux: 'aver', gloss: 'to see' },
    'bever': { inf: 'bever', alt: ['bevar'], pres: ['bevo', 'bevi', 'beve', 'bevemo', 'bevé', 'beve'], pp: 'bevù', ppf: 'bevuda', ppm: 'bevudi', ppfp: 'bevude', st: 'bev', cls: 2, aux: 'aver', gloss: 'to drink' },
    'meter': { inf: 'meter', alt: ['métar'], pp: 'messo', ppf: 'messa', ppm: 'messi', ppfp: 'messe', st: 'met', cls: 2, aux: 'aver', gloss: 'to put' },
    'tegner': { inf: 'tegner', alt: ['tegnir'], pres: ['tegno', 'tien', 'tien', 'tegnimo', 'tegnì', 'tien'], subj: ['tegna', 'tegni', 'tegna', 'tegnimo', 'tegnì', 'tegna'], imp: ['tien', 'tegnì'], pp: 'tegnù', ppf: 'tegnuda', ppm: 'tegnudi', ppfp: 'tegnude', st: 'tegn', cls: '3b', aux: 'aver', gloss: 'to hold, to keep' },
    'morir': { inf: 'morir', pres: ['moro', 'mori', 'more', 'morimo', 'morì', 'more'], pp: 'morto', ppf: 'morta', ppm: 'morti', ppfp: 'morte', st: 'mor', cls: '3b', aux: 'esser', gloss: 'to die' },
    'avrir': { inf: 'avrir', alt: ['verzer', 'vèrzar'], pp: 'verto', ppf: 'verta', ppm: 'verti', ppfp: 'verte', st: 'avr', cls: '3b', aux: 'aver', gloss: 'to open' },
    'scrivar': { inf: 'scrivar', alt: ['scriver'], pp: 'scrito', ppf: 'scrita', ppm: 'scriti', ppfp: 'scrite', st: 'scriv', cls: 2, aux: 'aver', gloss: 'to write' },
    'lezar': { inf: 'lezar', alt: ['lèzer'], pp: 'leto', ppf: 'leta', ppm: 'leti', ppfp: 'lete', st: 'lez', cls: 2, aux: 'aver', gloss: 'to read' },
    'rider': { inf: 'rider', alt: ['rìdar'], pp: 'ridesto', ppf: 'ridesta', ppm: 'ridesti', ppfp: 'rideste', st: 'rid', cls: 2, aux: 'aver', gloss: 'to laugh' },
    'cognosser': { inf: 'cognosser', alt: ['conosser'], pp: 'cognossù', ppf: 'cognossuda', ppm: 'cognossudi', ppfp: 'cognossude', st: 'cognoss', cls: 2, aux: 'aver', gloss: 'to know (a person)' },
    'piaser': { inf: 'piaser', alt: ['piàser'], pres: ['piaso', 'piasi', 'piase', 'piasemo', 'piasé', 'piase'], pp: 'piasesto', ppf: 'piasesta', ppm: 'piasesti', ppfp: 'piaseste', st: 'pias', cls: 2, aux: 'esser', gloss: 'to please, to be liked' },
    'cascar': { inf: 'cascar', st: 'casc', cls: 1, aux: 'esser', gloss: 'to fall' },
    'rivar': { inf: 'rivar', st: 'riv', cls: 1, aux: 'esser', gloss: 'to arrive' },
    'tornar': { inf: 'tornar', st: 'torn', cls: 1, aux: 'esser', gloss: 'to return' },
    'restar': { inf: 'restar', st: 'rest', cls: 1, aux: 'esser', gloss: 'to stay, to remain' },
    'nasser': { inf: 'nasser', alt: ['nàssar'], pp: 'nato', ppf: 'nata', ppm: 'nati', ppfp: 'nate', st: 'nass', cls: 2, aux: 'esser', gloss: 'to be born' },
    'partir': { inf: 'partir', st: 'part', cls: '3b', aux: 'esser', gloss: 'to leave' },
    'sentir': { inf: 'sentir', st: 'sent', cls: '3b', aux: 'aver', gloss: 'to hear, to feel' },
    'dormir': { inf: 'dormir', st: 'dorm', cls: '3b', aux: 'aver', gloss: 'to sleep' },
  };
  const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const norm = s => strip((s || '').toLowerCase().replace(/ł/g, 'l').replace(/’/g, "'")).replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  function classOf(inf) { const b = inf.replace(/se$/, ''); return b.endsWith('ar') ? 1 : b.endsWith('ir') ? (NOINFIX.has(b) ? '3b' : 3) : 2; }
  function stemOf(inf, cls) { const b = inf.replace(/se$/, ''); return b.slice(0, -2); }
  // Put the stress accent where the rule drops it: stems keep their own accents; endings carry theirs.
  function join(stem, end) { return stem + end; }
  /* conjugate(headword, opts) -> table. opts: {cls, irr:{pp:[..],ger,aux}, refl:boolean} */
  function conjugate(hw, opts) {
    opts = opts || {}; const key = norm(hw).replace(/\s.*$/, ''); const base = key.replace(/se$/, '');
    const refl = /se$/.test(key) && key.length > 4 && !IRR[key];
    const irr = IRR[base] || null;
    const cls = (irr && irr.cls) || opts.cls || classOf(base);
    const T = E[cls] || E[2]; const stem = irr && irr.st ? irr.st : stemOf(hw, cls);
    const out = { inf: hw, cls, refl, irregular: !!irr, aux: (irr && irr.aux) || (opts.irr && opts.irr.aux) || (refl ? 'esser' : 'aver'), tenses: {}, persons: PERS, imp: null, ger: '', pp: '' };
    const su = strip(stem); const stressedStem = (t, i) => ((t === 'pres' || t === 'subj') && (i === 0 || i === 1 || i === 2 || i === 5)) ? stem : su;
    for (const [t] of TENSES) {
      let forms = irr && irr[t] ? irr[t].slice() : T[t].map((e, i) => join(stressedStem(t, i), e));
      out.tenses[t] = forms;
    }
    out.imp = irr && 'imp' in irr ? irr.imp : T.imp.map((e, i) => join(i === 0 ? stem : su, e));
    out.ger = (irr && irr.ger) || (opts.irr && opts.irr.ger) || join(su, T.ger);
    const ppOverride = opts.irr && opts.irr.pp && opts.irr.pp[0];
    out.pp = (irr && irr.pp) || ppOverride || join(su, T.pp);
    out.ppForms = irr && irr.ppf ? [irr.pp, irr.ppf, irr.ppm, irr.ppfp] : ppOverride ? [ppOverride] : [join(su, T.pp), join(su, T.ppf), join(su, T.ppm), join(su, T.ppfp)];
    // compound past (passato prossimo): aver / esser + participle
    const auxT = conjugate_aux(out.aux);
    out.tenses.perf = auxT.map((a, i) => a + ' ' + (out.aux === 'esser' && !refl ? (i === 3 || i === 4 || i === 5 ? out.ppForms[2] || out.pp : out.pp) : out.pp));
    out.gloss = irr && irr.gloss;
    if (refl) { const R = ['me ', 'te ', 'se ', 'se ', 've ', 'se ']; for (const t in out.tenses) out.tenses[t] = out.tenses[t].map((f, i) => R[i] + f); }
    return out;
  }
  function conjugate_aux(aux) { return aux === 'esser' ? IRR.esser.pres : IRR.aver.pres; }
  const clitic = (i, fem) => (fem ? CLITF : CLIT)[i];
  function withClitics(forms, fem) { return forms.map((f, i) => (f ? clitic(i, fem) + f : '')); }
  /* noun / adjective forms */
  function plural(hw, g) {
    const k = hw;
    if (/[aeiouàèéìòóù]$/.test(k)) {
      if (/a$/.test(k)) return k.slice(0, -1) + 'e';
      if (/o$/.test(k)) return k.slice(0, -1) + 'i';
      if (/e$/.test(k)) return k.slice(0, -1) + 'i';
      return k;
    }
    if (/[nlr]$/.test(k)) return k + 'i';   // can → cani, capel → capei (Trevisan: capeli / capei)
    return k;
  }
  function adjForms(hw) {
    if (/o$/.test(hw)) { const s = hw.slice(0, -1); return [hw, s + 'a', s + 'i', s + 'e']; }
    if (/e$/.test(hw)) { const s = hw.slice(0, -1); return [hw, hw, s + 'i', s + 'i']; }
    if (/[nlr]$/.test(hw)) return [hw, hw + 'a', hw + 'i', hw + 'e'];
    return [hw, hw, hw, hw];
  }
  /* analyse an inflected form: returns candidate dictionary keys with a description, for the app to verify against the lexicon */
  const CLITICS = ['te', 'el', 'la', 'i', 'le', 'me', 'se', 've', 'ghe', 'ne', 'mi', 'ti', 'lu', 'ela', 'lori', 'lore', 'noaltri', 'voaltri', 'no'];
  const PN = ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'];
  const TNAME = { pres: 'present', impf: 'imperfect', fut: 'future', cond: 'conditional', subj: 'present subjunctive', isubj: 'imperfect subjunctive' };
  const QFORMS = { vutu: ['voler', 'present 2sg (question form)'], vuto: ['voler', 'present 2sg (question form)'], vustu: ['voler', 'present 2sg (question form)'], gatu: ['aver', 'present 2sg (question form)'], ghetu: ['aver', 'present 2sg (question form)'], galo: ['aver', 'present 3sg (question form)'], gala: ['aver', 'present 3sg (question form)'], gali: ['aver', 'present 3pl (question form)'], zelo: ['esser', 'present 3sg (question form)'], zela: ['esser', 'present 3sg (question form)'], zeli: ['esser', 'present 3pl (question form)'], zele: ['esser', 'present 3pl (question form)'], xelo: ['esser', 'present 3sg (question form)'], xela: ['esser', 'present 3sg (question form)'], sontu: ['esser', 'present 1sg (question form)'], semoi: ['esser', 'present 1pl (question form)'], seu: ['esser', 'present 2pl (question form)'], sastu: ['saver', 'present 2sg (question form)'], salo: ['saver', 'present 3sg (question form)'], polo: ['poder', 'present 3sg (question form)'], postu: ['poder', 'present 2sg (question form)'], distu: ['dir', 'present 2sg (question form)'], diselo: ['dir', 'present 3sg (question form)'], vienlo: ['vegner', 'present 3sg (question form)'], vientu: ['vegner', 'present 2sg (question form)'] };
  const QENC = [['tu', '2sg'], ['lo', '3sg'], ['la', '3sg'], ['li', '3pl'], ['le', '3pl'], ['u', '2pl'], ['i', '1pl'], ['e', '2pl']];
  function analyze(form, depth) {
    const f = norm(form); const out = []; const seen = new Set();
    if (!depth && QFORMS[f]) { const [k, d] = QFORMS[f]; out.push({ key: IRR[k] ? IRR[k].inf : k, desc: d, pos: 'v' }); seen.add(k + '|' + d); }
    if (!depth) for (const [enc, pn] of QENC) { if (f.length > enc.length + 1 && f.endsWith(enc)) { const base = f.slice(0, -enc.length); const bases = [base]; if (/e$/.test(base) && enc !== 'tu') bases.unshift(base.slice(0, -1) + 'a'); for (const b of bases) for (const c of analyze(b, 1)) if (c.pos === 'v' && c.desc.endsWith(' ' + pn)) { const k = c.key + '|q' + enc; if (!seen.has(k)) { seen.add(k); out.push({ key: c.key, desc: c.desc + ' (question form, -' + enc + ')', pos: 'v' }); } } } }
    const push = (key, desc, pos) => { const k = key + '|' + desc; if (!seen.has(k)) { seen.add(k); out.push({ key, desc, pos }); } };
    // irregular verb forms
    for (const k in IRR) {
      const v = IRR[k]; const all = [];
      for (const t of ['pres', 'impf', 'fut', 'cond', 'subj', 'isubj']) if (v[t]) v[t].forEach((x, i) => all.push([x, TNAME[t] + ' ' + PN[i]]));
      if (v.imp) v.imp.forEach((x, i) => all.push([x, 'imperative ' + (i ? '2pl' : '2sg')]));
      if (v.ger) all.push([v.ger, 'gerund']); for (const p of ['pp', 'ppf', 'ppm', 'ppfp']) if (v[p]) all.push([v[p], 'past participle']);
      for (const [x, d] of all) if (norm(x) === f) push(v.inf, d, 'v');
      if (v.alt) for (const a of v.alt) if (norm(a) === f) push(v.inf, 'infinitive (variant)', 'v');
    }
    // regular verb endings
    for (const cls of [1, 2, 3, '3b']) {
      const T = E[cls]; const infEnd = cls === 1 ? 'ar' : cls === 2 ? 'er' : 'ir';
      const tryEnd = (end, desc) => { const e = norm(end); if (e && f.endsWith(e) && f.length > e.length + 1) push(f.slice(0, -e.length) + infEnd, desc, 'v'); };
      for (const t of ['pres', 'impf', 'fut', 'cond', 'subj', 'isubj']) T[t].forEach((e, i) => tryEnd(e, TNAME[t] + ' ' + PN[i]));
      T.imp.forEach((e, i) => tryEnd(e, 'imperative ' + (i ? '2pl' : '2sg')));
      tryEnd(T.ger, 'gerund'); for (const p of ['pp', 'ppf', 'ppm', 'ppfp']) tryEnd(T[p], 'past participle');
      if (cls === 2) tryEnd('u', 'past participle'); if (cls === 2) tryEnd('uda', 'past participle'); if (cls === 2) tryEnd('udi', 'past participle');
      if (f.endsWith(infEnd)) push(f, 'infinitive', 'v');
    }
    // nouns and adjectives
    if (f.endsWith('i') && f.length > 2) { push(f.slice(0, -1) + 'o', 'plural (of -o)', 'n'); push(f.slice(0, -1) + 'e', 'plural (of -e)', 'n'); push(f.slice(0, -1), 'plural', 'n'); push(f.slice(0, -1) + 'o', 'masculine plural', 'adj'); }
    if (f.endsWith('e') && f.length > 2) { push(f.slice(0, -1) + 'a', 'plural (of -a)', 'n'); push(f.slice(0, -1) + 'o', 'feminine plural', 'adj'); push(f.slice(0, -1), 'feminine plural', 'adj'); }
    if (f.endsWith('a') && f.length > 2) { push(f.slice(0, -1) + 'o', 'feminine', 'adj'); push(f.slice(0, -1), 'feminine', 'adj'); }
    push(f, 'dictionary form', null);
    return out;
  }
  return { conjugate, withClitics, plural, adjForms, analyze, norm, strip, IRR, PERS, TENSES, E, CLITICS, classOf };
}));
