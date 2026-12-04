/* Latin course for Sermo: metadata, levels and typing helpers. Content in a1.js ... c1.js. */
SERMO.defineCourse({
  code: 'la',
  name: 'Latin',
  nativeName: 'Lingua Latina',
  emblem: '🏛️',
  script: 'latin',
  dir: 'ltr',
  locale: 'la',
  voices: ['it-IT-IsabellaNeural', 'it-IT-DiegoNeural'],
  chars: ['ā', 'ē', 'ī', 'ō', 'ū', 'ȳ'],
  compare: {
    accents: 'ignore',
    equivalents: [['v', 'u'], ['j', 'i']],
    typoTolerance: true
  },
  display: {
    showField: 'show',
    showLabel: 'Show macrons'
  },
  levels: [
    { id: 'A1', title: 'Familia Romana', blurb: 'The Roman family, the house and the town: the first three declensions, the present tense of every conjugation, questions and simple commands.' },
    { id: 'A2', title: 'Elementary', blurb: 'All five declensions, adjectives of both classes, pronouns, comparison, and the full indicative in the active and passive.' },
    { id: 'B1', title: 'Intermediate', blurb: 'The perfect system, deponents, irregular verbs, participles and the ablative absolute, indirect statement, the subjunctive and its clauses, conditionals.' },
    { id: 'B2', title: 'Upper intermediate', blurb: 'Case usage in depth and adapted then genuine passages from Caesar, Cicero, Catullus, Vergil, Ovid, Martial, Seneca, the Vulgate and the Middle Ages, plus spoken Latin for daily life.' },
    { id: 'C1', title: 'Reading the authors', blurb: 'Historians, philosophers and poets at full stretch, the Latin of inscriptions, law and science, and conversational Latin for active use.' }
  ],
  about: 'This course teaches Classical Latin in the spelling used by modern editions: u and v are distinguished (via, uva), there is no letter j (iam, Iulius), and capital V is written as V. Pronunciation follows the restored Classical system: c is always hard as in cat, g as in get, v sounds like English w, ae like the vowel of high, and every long vowel is held for twice the length of a short one. Macrons marking long vowels are shown by default (toggle "Show macrons" to hide them); you may type answers with or without them. Sentences begin in the manner of Familia Romana and Roma Aeterna, then move to adapted and finally genuine passages of Caesar, Cicero, Catullus, Vergil, Ovid, Martial, Seneca, the Vulgate and medieval authors, with conversational Latin for active use in the upper levels.',
  credits: 'Vocabulary order follows the Dickey and Diederich frequency lists. Quotations are from public-domain texts (Caesar, Cicero, Catullus, Vergil, Ovid, Martial, Seneca, the Vulgate, Carmina Burana and others), lightly adapted at B1 and given verbatim from B2 onward.'
});
