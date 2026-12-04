/* Sermo course: German (standard Hochdeutsch). Content only; the engine builds the exercises. */
SERMO.defineCourse({
  code: 'de',
  name: 'German',
  nativeName: 'Deutsch',
  emblem: '🇩🇪',
  script: 'latin',
  dir: 'ltr',
  locale: 'de-DE',
  voices: ['de-DE-KatjaNeural', 'de-DE-ConradNeural'],
  chars: ['ä', 'ö', 'ü', 'ß', '„', '“'],
  compare: {
    accents: 'strict',
    equivalents: [['ß', 'ss'], ['ä', 'ae'], ['ö', 'oe'], ['ü', 'ue']],
    typoTolerance: true
  },
  levels: [
    { id: 'A1', title: 'Beginner', blurb: 'Greetings, family, numbers, food, daily routine, the city. Gender, the accusative, verb-second order, separable and modal verbs.' },
    { id: 'A2', title: 'Elementary', blurb: 'Talking about the past, travel, the home, opinions, health, work. Perfekt, the dative, two-way prepositions, subordinate clauses, comparison, reflexive verbs.' },
    { id: 'B1', title: 'Intermediate', blurb: 'Describing, narrating, arguing. Adjective endings, Präteritum, the genitive, relative clauses, Konjunktiv II, the passive, infinitive clauses, word order.' },
    { id: 'B2', title: 'Upper intermediate', blurb: 'Formal and informal register, news, bureaucracy, science. Nominal style, past conditionals, passive variants, reported speech, verbs with prepositions, word formation, idiom.' },
    { id: 'C1', title: 'Advanced', blurb: 'Argumentation, administrative and literary German, modal particles, abstract vocabulary for society and ethics.' }
  ],
  about: 'This course teaches standard German (Hochdeutsch) as written and spoken in Germany, with notes on Austrian and Swiss usage where it matters. It assumes some school German and moves briskly through the basics, then treats systematically the things that apps tend to skip: gender and plurals, the four cases with full article and adjective tables, verb position (verb-second and clause-final), separable and modal verbs, Perfekt and Präteritum, Konjunktiv II and I, the passive, relative clauses, prepositions by case, word order and register. Nouns are always learned with their article and plural; strong and irregular verbs carry their forms.',
  credits: 'Grammar follows Duden and the Goethe-Institut level descriptions; vocabulary selection follows frequency lists and the Goethe-Zertifikat word lists.'
});
