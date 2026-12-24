/* Little synthesized sounds: no files, no latency. */
window.Sfx = (() => {
  let own = null;
  /* one audio output shared with the voices */
  const ac = () => { if (window.Voice) return Voice.wake(); if (!own) { try { own = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { own = null; } } if (own && own.state === 'suspended') own.resume(); return own; };
  function tone(f, t0, dur, type, gain) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, c.currentTime + t0);
    g.gain.setValueAtTime(0.0001, c.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.18, c.currentTime + t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t0 + dur);
    o.connect(g).connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + 0.05);
  }
  return {
    unlock() { ac(); },
    tap() { tone(660, 0, 0.08, 'triangle', 0.08); },
    good() { tone(660, 0, 0.12, 'sine'); tone(880, 0.1, 0.14, 'sine'); tone(1320, 0.2, 0.25, 'sine'); },
    bad() { tone(220, 0, 0.18, 'triangle', 0.12); tone(180, 0.15, 0.25, 'triangle', 0.1); },
    pop() { tone(900, 0, 0.06, 'square', 0.06); tone(500, 0.03, 0.08, 'sine', 0.08); },
    flip() { tone(500, 0, 0.07, 'triangle', 0.06); },
    fanfare() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.3, 'sine', 0.16)); tone(1319, 0.5, 0.6, 'sine', 0.14); }
  };
})();
