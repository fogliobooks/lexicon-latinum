/* FSRS-5 scheduler (Free Spaced Repetition Scheduler). Pure functions, no DOM.
   A card: { s: stability in days, d: difficulty 1..10, due: ms, last: ms, reps, lapses, state }
   state: 0 new, 1 learning, 2 review, 3 relearning. Grades: 1 again, 2 hard, 3 good, 4 easy. */
(function (root) {
  'use strict';
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const DECAY = -0.5, FACTOR = 19 / 81;
  const DAY = 86400000;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const retrievability = (elapsedDays, s) => s <= 0 ? 0 : Math.pow(1 + FACTOR * elapsedDays / s, DECAY);
  const nextInterval = (s, retention) => Math.max(1, Math.round((s / FACTOR) * (Math.pow(retention, 1 / DECAY) - 1)));
  const initStability = g => Math.max(0.1, W[g - 1]);
  const initDifficulty = g => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
  function nextDifficulty(d, g) {
    const delta = -W[6] * (g - 3);
    const dp = d + delta * (10 - d) / 9;              // linear damping
    const target = initDifficulty(4);
    return clamp(W[7] * target + (1 - W[7]) * dp, 1, 10);   // mean reversion
  }
  const recallStability = (d, s, r, g) => s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
  const forgetStability = (d, s, r) => Math.min(W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)), s);
  const shortTermStability = (s, g) => s * Math.exp(W[17] * (g - 3 + W[18]));

  function newCard(now) { return { s: 0, d: 0, due: now || Date.now(), last: 0, reps: 0, lapses: 0, state: 0 }; }

  /* Apply a review. retention is the desired recall probability (0.8–0.97). Returns a new card object. */
  function review(card, grade, now, retention) {
    now = now == null ? Date.now() : now; retention = retention || 0.9;
    const c = Object.assign({}, card);
    const elapsed = c.last ? (now - c.last) / DAY : 0;
    let interval;
    if (c.state === 0 || !c.last) {
      c.d = initDifficulty(grade); c.s = initStability(grade);
      interval = grade === 1 ? 0 : grade === 2 ? 0 : grade === 3 ? nextInterval(c.s, retention) : Math.max(nextInterval(c.s, retention), 2);
      c.state = grade >= 3 ? 2 : 1;
    } else if (c.state === 1 || c.state === 3) {
      // same-day or short learning steps: short-term stability formula when seen again within a day
      c.d = nextDifficulty(c.d, grade);
      c.s = elapsed < 1 ? shortTermStability(c.s, grade) : (grade === 1 ? forgetStability(c.d, c.s, retrievability(elapsed, c.s)) : recallStability(c.d, c.s, retrievability(elapsed, c.s), grade));
      if (grade === 1) { interval = 0; c.state = c.state === 3 ? 3 : 1; }
      else { interval = nextInterval(c.s, retention); c.state = 2; }
    } else {
      const r = retrievability(elapsed, c.s);
      c.d = nextDifficulty(c.d, grade);
      if (grade === 1) { c.s = forgetStability(c.d, c.s, r); c.lapses++; c.state = 3; interval = 0; }
      else { c.s = elapsed < 1 ? shortTermStability(c.s, grade) : recallStability(c.d, c.s, r, grade); c.state = 2; interval = nextInterval(c.s, retention); }
    }
    c.reps++; c.last = now;
    // 0 interval: due again in 10 minutes (handled inside the session) or tomorrow if the session ends
    c.due = interval === 0 ? now + 10 * 60000 : now + interval * DAY;
    return c;
  }

  /* Mark a card as already known without a review (placement / "I know this"): stable enough to
     come back for verification after a few weeks, staggered so they trickle in. */
  function knownCard(now, spreadDays) {
    now = now || Date.now();
    const s = 21 + Math.random() * 14;
    return { s, d: 4, due: now + (7 + Math.random() * (spreadDays || 21)) * DAY, last: now, reps: 1, lapses: 0, state: 2, known: 1 };
  }

  /* 0..1 how strongly the card is held right now (retrievability × maturity), for progress bars. */
  function strength(card, now) {
    if (!card || card.state === 0 || !card.last) return 0;
    const r = retrievability((now || Date.now()) - card.last > 0 ? ((now || Date.now()) - card.last) / DAY : 0, card.s);
    const maturity = Math.min(1, Math.log1p(card.s) / Math.log1p(60));
    return clamp(0.35 * r + 0.65 * maturity * r, 0, 1);
  }
  /* Classification used in progress panels. */
  function status(card, now) {
    if (!card || card.state === 0) return 'new';
    if (card.suspended) return 'suspended';
    if (card.s >= 21 && card.lapses <= Math.max(2, card.reps / 4)) return 'known';
    return 'learning';
  }
  function isDue(card, now) { return card && card.state !== 0 && !card.suspended && card.due <= (now || Date.now()); }
  /* A "weak" score: higher = more in need of practice. */
  function weakness(card, now) {
    if (!card || card.state === 0 || card.suspended) return 0;
    now = now || Date.now();
    const r = retrievability(Math.max(0, now - card.last) / DAY, card.s);
    return (card.d / 10) * 2 + card.lapses * 0.8 + (1 - r) * 1.5 + (card.s < 3 ? 1 : 0);
  }

  root.FSRS = { W, review, newCard, knownCard, retrievability, nextInterval, strength, status, isDue, weakness, DAY };
})(typeof window !== 'undefined' ? window : globalThis);
