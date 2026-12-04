/* Sermo course: Italian (standard Italian, with notes on spoken and regional usage). */
SERMO.defineCourse({
  code: 'it',
  name: 'Italian',
  nativeName: 'Italiano',
  emblem: '🇮🇹',
  script: 'latin',
  dir: 'ltr',
  locale: 'it-IT',
  voices: ['it-IT-IsabellaNeural', 'it-IT-DiegoNeural'],
  chars: ['à', 'è', 'é', 'ì', 'ò', 'ù', '«', '»'],
  compare: { accents: 'lenient', equivalents: [], typoTolerance: true },
  levels: [
    { id: 'A1', title: 'Beginner', blurb: 'Greetings, people, the bar, the city, the home, shopping: the essentials, fast.' },
    { id: 'A2', title: 'Elementary', blurb: 'Talking about the past and the future, pronouns, commands, polite requests.' },
    { id: 'B1', title: 'Intermediate', blurb: 'The congiuntivo, combined pronouns, ci and ne, hypotheses, bureaucracy, spoken Italian.' },
    { id: 'B2', title: 'Upper intermediate', blurb: 'Passato remoto, passive and si constructions, reported speech, gerund and participle, work, health, humour.' },
    { id: 'C1', title: 'Advanced', blurb: 'Nuance and register: concordanza dei tempi, written style, news and debate, regional Italy, idiom.' }
  ],
  about: 'Standard Italian as spoken and written across Italy today, with the colloquial forms you actually hear (the passato prossimo for the spoken past, the passato remoto for reading) and notes on regional colour. Nouns are learnt with their article, verbs with full tables, and the course moves quickly through the basics to spend its effort on the congiuntivo, the periodo ipotetico, pronouns and particles, register and idiom.',
  credits: 'Content written for Sermo. Grammar terminology follows the usage of Italian school grammars (Serianni, Dardano–Trifone).'
});
