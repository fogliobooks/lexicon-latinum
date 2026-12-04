/* Answer comparison. Returns { verdict: 'right' | 'almost' | 'wrong', expected, note } where
   'almost' means accepted with a correction shown (accent slip, one-letter typo, missing article). */
(function (root) {
  'use strict';
  const ARTICLES = {
    fr: ['le', 'la', 'les', "l'", 'un', 'une', 'des', 'du', 'de la', "de l'"],
    de: ['der', 'die', 'das', 'ein', 'eine', 'den', 'dem', 'des'],
    it: ['il', 'lo', 'la', 'i', 'gli', 'le', "l'", 'un', 'uno', 'una', "un'"],
    es: ['el', 'la', 'los', 'las', 'un', 'una'], pt: ['o', 'a', 'os', 'as', 'um', 'uma'],
    en: ['the', 'a', 'an']
  };
  const EN_CONTRACTIONS = [[/\bi'm\b/g, 'i am'], [/\byou're\b/g, 'you are'], [/\bhe's\b/g, 'he is'], [/\bshe's\b/g, 'she is'], [/\bit's\b/g, 'it is'], [/\bwe're\b/g, 'we are'], [/\bthey're\b/g, 'they are'], [/\bi've\b/g, 'i have'], [/\byou've\b/g, 'you have'], [/\bwe've\b/g, 'we have'], [/\bthey've\b/g, 'they have'], [/\bi'll\b/g, 'i will'], [/\byou'll\b/g, 'you will'], [/\bhe'll\b/g, 'he will'], [/\bshe'll\b/g, 'she will'], [/\bwe'll\b/g, 'we will'], [/\bthey'll\b/g, 'they will'], [/\bit'll\b/g, 'it will'], [/\bi'd\b/g, 'i would'], [/\byou'd\b/g, 'you would'], [/\bhe'd\b/g, 'he would'], [/\bshe'd\b/g, 'she would'], [/\bwe'd\b/g, 'we would'], [/\bthey'd\b/g, 'they would'], [/\bdon't\b/g, 'do not'], [/\bdoesn't\b/g, 'does not'], [/\bdidn't\b/g, 'did not'], [/\bcan't\b/g, 'cannot'], [/\bcan not\b/g, 'cannot'], [/\bcouldn't\b/g, 'could not'], [/\bwon't\b/g, 'will not'], [/\bwouldn't\b/g, 'would not'], [/\bshouldn't\b/g, 'should not'], [/\bisn't\b/g, 'is not'], [/\baren't\b/g, 'are not'], [/\bwasn't\b/g, 'was not'], [/\bweren't\b/g, 'were not'], [/\bhasn't\b/g, 'has not'], [/\bhaven't\b/g, 'have not'], [/\bhadn't\b/g, 'had not'], [/\blet's\b/g, 'let us'], [/\bthat's\b/g, 'that is'], [/\bthere's\b/g, 'there is'], [/\bwhat's\b/g, 'what is'], [/\bwhere's\b/g, 'where is'], [/\bwho's\b/g, 'who is'], [/\bok\b/g, 'okay'], [/\bmum\b/g, 'mom'], [/\bcolour/g, 'color'], [/\bfavourite/g, 'favorite'], [/\bgrey\b/g, 'gray'], [/\bneighbour/g, 'neighbor'], [/\btravelling\b/g, 'traveling'], [/\bcentre\b/g, 'center'], [/\btheatre\b/g, 'theater'], [/\bprogramme\b/g, 'program'], [/\bpractise\b/g, 'practice'], [/\bapologise\b/g, 'apologize'], [/\brealise\b/g, 'realize'], [/\borganise\b/g, 'organize'], [/\brecognise\b/g, 'recognize']];

  const stripMarks = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
  function base(s) {
    return String(s == null ? '' : s).normalize('NFC').toLowerCase()
      .replace(/[’‘ʼ`´]/g, "'").replace(/[“”„«»]/g, '"').replace(/[‐‑–—]/g, '-')
      .replace(/ | /g, ' ')
      .replace(/[.,;:!?¿¡"()\[\]…]/g, ' ')          // punctuation becomes space
      .replace(/\s*-\s*/g, '-').replace(/\s+'/g, "'").replace(/'\s+/g, "'")
      .replace(/\s+/g, ' ').trim();
  }
  function applyEquivalents(s, eq) { for (const [a, b] of eq || []) s = s.split(a).join(b); return s; }
  function normalize(s, cfg, mode) {
    let t = base(s);
    t = applyEquivalents(t, cfg.equivalents);
    if (mode === 'ignore') t = stripMarks(t);
    return t;
  }
  // Damerau-Levenshtein (optimal string alignment)
  function dist(a, b, max) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const m = a.length, n = b.length; let prev2, prev = [], cur = [];
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      cur = [i]; let rowMin = i;
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
        cur[j] = v; if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      prev2 = prev; prev = cur;
    }
    return prev[n];
  }
  const dropArticles = (s, arts) => { if (!arts || !arts.length) return s; let t = ' ' + s + ' '; for (const a of arts) t = t.split(' ' + a + (a.endsWith("'") ? '' : ' ')).join(' '); return t.replace(/\s+/g, ' ').trim(); };

  /* answer: learner's text. accepted: array of acceptable strings (first = canonical).
     cfg: { accents: 'strict'|'lenient'|'ignore', equivalents: [[a,b]], typoTolerance: bool, articles: [...], lang: 'fr' }
     Returns { verdict, expected } */
  function compare(answer, accepted, cfg) {
    cfg = cfg || {}; accepted = (accepted || []).filter(x => x != null && String(x).trim() !== '');
    const mode = cfg.accents || 'lenient';
    const arts = cfg.articles || ARTICLES[cfg.lang] || [];
    const canon = accepted[0] || '';
    const a0 = base(answer);
    if (!a0) return { verdict: 'wrong', expected: canon };
    const aStrict = normalize(answer, cfg, mode === 'ignore' ? 'ignore' : 'strict');
    // 1. exact under the course's own rules
    for (const x of accepted) { if (normalize(x, cfg, mode === 'ignore' ? 'ignore' : 'strict') === aStrict) return { verdict: 'right', expected: x }; }
    // 2. accent slip (lenient) -> almost
    const aLoose = stripMarks(aStrict);
    if (mode === 'lenient') for (const x of accepted) { if (stripMarks(normalize(x, cfg, 'strict')) === aLoose) return { verdict: 'almost', expected: x, note: 'Accents' }; }
    // 3. article missing or different -> almost
    for (const x of accepted) { const xs = normalize(x, cfg, 'ignore'); if (arts.length && dropArticles(stripMarks(xs), arts) === dropArticles(aLoose, arts) && dropArticles(aLoose, arts).length > 1) return { verdict: 'almost', expected: x, note: 'Check the article' }; }
    // 4. one-letter slip -> almost (never for very short answers)
    if (cfg.typoTolerance !== false) {
      let best = null, bestD = 99;
      for (const x of accepted) {
        const xs = stripMarks(normalize(x, cfg, 'strict'));
        const allowed = xs.length >= 5 ? (xs.length >= 24 ? 2 : 1) : 0;
        if (!allowed) continue;
        const d = dist(aLoose, xs, allowed);
        if (d <= allowed && d < bestD) { bestD = d; best = x; }
      }
      if (best) return { verdict: 'almost', expected: best, note: 'Spelling' };
    }
    return { verdict: 'wrong', expected: canon };
  }
  /* English-side comparison: contractions, British/American spelling, optional articles, typos. */
  function compareEnglish(answer, accepted) {
    const en = s => { let t = base(s); for (const [re, rep] of EN_CONTRACTIONS) t = t.replace(re, rep); return t.replace(/\s+/g, ' ').trim(); };
    accepted = (accepted || []).filter(Boolean);
    const a = en(answer); if (!a) return { verdict: 'wrong', expected: accepted[0] || '' };
    for (const x of accepted) if (en(x) === a) return { verdict: 'right', expected: x };
    const arts = ARTICLES.en;
    for (const x of accepted) if (dropArticles(en(x), arts) === dropArticles(a, arts) && dropArticles(a, arts).length > 2) return { verdict: 'almost', expected: x, note: 'Articles' };
    let best = null, bestD = 99;
    for (const x of accepted) { const xs = en(x); const allowed = xs.length >= 5 ? (xs.length >= 20 ? 2 : 1) : 0; if (!allowed) continue; const d = dist(a, xs, allowed); if (d <= allowed && d < bestD) { bestD = d; best = x; } }
    if (best) return { verdict: 'almost', expected: best, note: 'Spelling' };
    return { verdict: 'wrong', expected: accepted[0] || '' };
  }
  /* Word-level diff for feedback: returns [[word, status]] over the expected text; status 'ok' | 'miss'. */
  function diffWords(answer, expected) {
    const a = base(answer).split(' '), e = base(expected).split(' '); const set = new Set(a.map(stripMarks));
    return e.map(w => [w, set.has(stripMarks(w)) ? 'ok' : 'miss']);
  }
  root.Check = { compare, compareEnglish, base, stripMarks, dist, diffWords, ARTICLES };
})(typeof window !== 'undefined' ? window : globalThis);
