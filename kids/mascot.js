/* Gigi, a round orange cat. mood: 'happy' | 'cheer' | 'think' | 'sleepy' */
window.Mascot = function (mood, size) {
  mood = mood || 'happy'; size = size || 160;
  const eyes = mood === 'cheer' ? `<path d="M62 78 q10 -12 20 0" class="ln"/><path d="M98 78 q10 -12 20 0" class="ln"/>`
    : mood === 'sleepy' ? `<path d="M62 80 q10 6 20 0" class="ln"/><path d="M98 80 q10 6 20 0" class="ln"/>`
    : `<ellipse cx="72" cy="78" rx="9" ry="11" fill="#2B2D42"/><ellipse cx="108" cy="78" rx="9" ry="11" fill="#2B2D42"/><circle cx="75" cy="74" r="3.2" fill="#fff"/><circle cx="111" cy="74" r="3.2" fill="#fff"/>`;
  const mouth = mood === 'cheer' ? `<path d="M76 98 q14 20 28 0 z" fill="#C8102E"/><path d="M82 104 q8 8 16 0 z" fill="#FF8FA3"/>`
    : mood === 'think' ? `<path d="M82 100 q8 -4 16 0" class="ln"/>`
    : `<path d="M80 96 q5 7 10 0 q5 7 10 0" class="ln"/>`;
  const brows = mood === 'think' ? `<path d="M62 62 l18 -4" class="ln"/><path d="M118 60 l-18 2" class="ln"/>` : '';
  const paw = mood === 'cheer' ? `<g class="paw"><ellipse cx="146" cy="110" rx="14" ry="12" fill="#F7A54A" stroke="#2B2D42" stroke-width="3"/></g>`
    : `<ellipse cx="140" cy="150" rx="14" ry="11" fill="#F7A54A" stroke="#2B2D42" stroke-width="3"/>`;
  return `<svg class="gigi ${mood}" viewBox="0 0 180 180" width="${size}" height="${size}" aria-hidden="true">
<style>.ln{fill:none;stroke:#2B2D42;stroke-width:4;stroke-linecap:round}</style>
<path d="M120 150 q40 10 42 -30 q2 -24 -22 -18" class="ln" stroke-width="8"/>
<path d="M120 150 q40 10 42 -30 q2 -24 -22 -18" fill="none" stroke="#F7A54A" stroke-width="5"/>
<ellipse cx="90" cy="150" rx="50" ry="26" fill="#F7A54A" stroke="#2B2D42" stroke-width="3"/>
<path d="M46 60 l-8 -34 l32 16 z" fill="#F7A54A" stroke="#2B2D42" stroke-width="3" stroke-linejoin="round"/>
<path d="M134 60 l8 -34 l-32 16 z" fill="#F7A54A" stroke="#2B2D42" stroke-width="3" stroke-linejoin="round"/>
<path d="M50 56 l-4 -20 l18 9 z" fill="#FFC8DD"/><path d="M130 56 l4 -20 l-18 9 z" fill="#FFC8DD"/>
<circle cx="90" cy="88" r="48" fill="#F7A54A" stroke="#2B2D42" stroke-width="3"/>
<path d="M70 46 q6 10 0 20 M90 42 q6 10 0 20 M110 46 q6 10 0 20" class="ln" stroke="#D9822B"/>
<ellipse cx="90" cy="104" rx="26" ry="18" fill="#FFF1D6"/>
${brows}${eyes}
<path d="M84 90 l12 0 l-6 6 z" fill="#F28482" stroke="#2B2D42" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M90 96 v4" class="ln"/>
${mouth}
<path d="M36 92 l22 2 M36 104 l22 -3 M144 92 l-22 2 M144 104 l-22 -3" class="ln" stroke-width="2.5"/>
<ellipse cx="58" cy="94" rx="8" ry="5" fill="#FFB5C2" opacity=".7"/><ellipse cx="122" cy="94" rx="8" ry="5" fill="#FFB5C2" opacity=".7"/>
${paw}
<ellipse cx="60" cy="166" rx="14" ry="8" fill="#F7A54A" stroke="#2B2D42" stroke-width="3"/>
<ellipse cx="100" cy="168" rx="14" ry="8" fill="#F7A54A" stroke="#2B2D42" stroke-width="3"/>
</svg>`;
};
