/* Sermo course: French (fr). Content only; the engine builds the exercises. */
SERMO.defineCourse({
  code: 'fr',
  name: 'French',
  nativeName: 'Français',
  emblem: '🇫🇷',
  script: 'latin',
  dir: 'ltr',
  locale: 'fr-FR',
  voices: ['fr-FR-DeniseNeural', 'fr-FR-HenriNeural'],
  chars: ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'ù', 'û', 'ô', 'î', 'ï', 'œ', 'æ', '«', '»'],
  compare: {
    accents: 'lenient',
    equivalents: [['œ', 'oe'], ['æ', 'ae']],
    typoTolerance: true
  },
  levels: [
    { id: 'A1', title: 'Beginner', blurb: 'Greetings, family, cafés, numbers and time, finding your way, home and shopping. Brisk revision of the basics, with être, avoir, aller, faire and the -er verbs.' },
    { id: 'A2', title: 'Elementary', blurb: 'Talking about the past (passé composé, imparfait), plans (futur proche and futur simple), travel, food, health, and the object pronouns that make speech flow.' },
    { id: 'B1', title: 'Intermediate', blurb: 'Relative pronouns, the conditional, the subjunctive, reported speech, cause and consequence, and French as it is actually spoken: on, familiar register, dropped ne.' },
    { id: 'B2', title: 'Upper intermediate', blurb: 'The subjunctive in depth, the passé simple for reading, the passive, discourse connectors, regrets and hypotheses, idiom, the francophone world and formal writing.' },
    { id: 'C1', title: 'Advanced', blurb: 'Argument and nuance, registers from soutenu to argot, public debate, literature and the arts, and the idioms and proverbs educated speakers use without thinking.' }
  ],
  about: "Standard metropolitan French as spoken and written in France today, with notes on Belgian, Swiss, Québécois and African usage where they differ. Sentences are written in standard French (the full ne ... pas, nous rather than on), while the notes explain what you will actually hear: on for nous, dropped ne, familiar vocabulary and the tu/vous choice. Typography follows French convention: a space before ? ! ; : and « » with spaces inside. Nouns are listed with their article; verbs as infinitives with conjugation tables.",
  credits: 'Content written for Sermo. Grammar descriptions follow Le Bon Usage (Grevisse) and the Bescherelle conjugation tables; frequency ordering is informed by the Lexique and the Routledge Frequency Dictionary of French.'
});
