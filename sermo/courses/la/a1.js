/* Latin course, level A1. Generated content: units for SERMO.addUnits. */
SERMO.addUnits('la', [
  {
    id: 'la.a1.01',
    level: 'A1',
    title: 'Roma et Italia',
    intro: 'Your first Latin sentences, in the manner of Familia Romana: where things are, how big they are, and how to ask. You meet nouns of the first and second declension and the two most useful words in the language, est and sunt.',
    grammar: [
      {
        id: 'la.g.nom-decl-1-2',
        title: 'Nouns of the first and second declension',
        body: 'Latin has no articles: **īnsula** means "island", "an island" or "the island" depending on context. Every noun belongs to a declension (a pattern of endings) and has a gender. The first declension ends in **-a** and is mostly feminine; the second ends in **-us** (masculine) or **-um** (neuter).\n\n| | 1st (f) | 2nd (m) | 2nd (n) |\n|---|---|---|---|\n| singular | īnsul**a** | fluvi**us** | oppid**um** |\n| plural | īnsul**ae** | fluvi**ī** | oppid**a** |\n\nAdjectives such as **magnus, magna, magnum** take the ending of the gender and number of their noun: **īnsula magna, fluvius magnus, oppidum magnum; īnsulae magnae, fluviī magnī, oppida magna**.\n\n> A macron (ā, ē, ī, ō, ū) marks a long vowel. It is not a stress mark; it tells you to hold the vowel twice as long. Final **-a** of the nominative is short; the **-ā** after **in** (in Ītali**ā**) is long and belongs to the ablative case, which you will meet properly in unit 4.'
      },
      {
        id: 'la.g.est-sunt',
        title: 'est and sunt; word order',
        body: '**est** means "is" or "there is", **sunt** "are" or "there are". The verb usually stands at the end of a Latin sentence, but it can go anywhere: **Rōma in Ītaliā est** and **Rōma est in Ītaliā** are both correct. Word order carries emphasis, not grammar.\n\n- **Sicilia īnsula est.** Sicily is an island.\n- **In Ītaliā multa oppida sunt.** There are many towns in Italy.\n\n**in** with the ablative (**-ā**, **-ō**) means "in" or "on": **in Ītaliā, in oppidō, in imperiō Rōmānō**. Negation is **nōn** placed before the word it denies: **Rōma nōn in Graeciā est, sed in Ītaliā.**'
      },
      {
        id: 'la.g.questions-ne',
        title: 'Asking questions: -ne, ubi, quid',
        body: 'A yes/no question is made by attaching **-ne** to the first word, usually the verb: **Estne Rōma in Ītaliā?** "Is Rome in Italy?" Latin has no single word for "yes"; the natural answer repeats the verb: **Est.** / **Nōn est.**\n\n- **Ubi est Rōma?** Where is Rome?\n- **Quid est Sicilia?** What is Sicily? — **Sicilia īnsula est.**\n\n**quoque** ("also") follows the word it belongs to: **Sicilia quoque īnsula est.**'
      }
    ],
    items: [
      { id: 'la.roma', l2: 'Roma', show: 'Rōma', l1: 'Rome', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'Rōma', 'gen. sg.': 'Rōmae', 'abl. sg.': 'Rōmā' }, formsTitle: '1st declension' },
      { id: 'la.italia', l2: 'Italia', show: 'Ītalia', l1: 'Italy', pos: 'n', gender: 'f', note: 'The first vowel is long: Ītalia.' },
      { id: 'la.graecia', l2: 'Graecia', show: 'Graecia', l1: 'Greece', pos: 'n', gender: 'f' },
      { id: 'la.sicilia', l2: 'Sicilia', show: 'Sicilia', l1: 'Sicily', pos: 'n', gender: 'f' },
      { id: 'la.imperium', l2: 'imperium', show: 'imperium', l1: 'empire; command, power', pos: 'n', gender: 'n', forms: { 'nom. sg.': 'imperium', 'nom. pl.': 'imperia', 'gen. sg.': 'imperiī' }, note: 'Originally the power to command held by a magistrate or general; "the Roman empire" is imperium Rōmānum.' },
      { id: 'la.insula', l2: 'insula', show: 'īnsula', l1: 'island', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'īnsula', 'nom. pl.': 'īnsulae', 'gen. sg.': 'īnsulae' }, formsTitle: '1st declension', note: 'In the city an īnsula is also a block of flats, an apartment building.' },
      { id: 'la.oppidum', l2: 'oppidum', show: 'oppidum', l1: 'town', pos: 'n', gender: 'n', forms: { 'nom. sg.': 'oppidum', 'nom. pl.': 'oppida', 'gen. sg.': 'oppidī' }, formsTitle: '2nd declension neuter', note: 'A walled town; Rome itself is called urbs, "the city".' },
      { id: 'la.fluvius', l2: 'fluvius', show: 'fluvius', l1: 'river', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'fluvius', 'nom. pl.': 'fluviī', 'gen. sg.': 'fluviī' }, formsTitle: '2nd declension masculine' },
      { id: 'la.provincia', l2: 'provincia', show: 'prōvincia', l1: 'province', pos: 'n', gender: 'f' },
      { id: 'la.romanus', l2: 'Romanus', show: 'Rōmānus', l1: 'Roman', pos: 'adj', forms: { 'm': 'Rōmānus', 'f': 'Rōmāna', 'n': 'Rōmānum' }, note: 'Also a noun: Rōmānī, the Romans.' },
      { id: 'la.graecus', l2: 'Graecus', show: 'Graecus', l1: 'Greek', pos: 'adj', forms: { 'm': 'Graecus', 'f': 'Graeca', 'n': 'Graecum' } },
      { id: 'la.magnus', l2: 'magnus', show: 'magnus', l1: 'big; great, large', pos: 'adj', forms: { 'm': 'magnus', 'f': 'magna', 'n': 'magnum', 'm pl.': 'magnī', 'f pl.': 'magnae', 'n pl.': 'magna' }, formsTitle: 'nominative' },
      { id: 'la.parvus', l2: 'parvus', show: 'parvus', l1: 'small; little', pos: 'adj', forms: { 'm': 'parvus', 'f': 'parva', 'n': 'parvum' } },
      { id: 'la.multi', l2: 'multi', show: 'multī', l1: 'many', pos: 'adj', forms: { 'm pl.': 'multī', 'f pl.': 'multae', 'n pl.': 'multa' }, note: 'Singular multus, -a, -um means "much": multa aqua, much water.' },
      { id: 'la.est', l2: 'est', show: 'est', l1: 'is; there is', pos: 'v', note: 'Third person singular of sum, "to be". The whole verb is taught in unit 6.' },
      { id: 'la.sunt', l2: 'sunt', show: 'sunt', l1: 'are; there are', pos: 'v' },
      { id: 'la.in', l2: 'in', show: 'in', l1: 'in, on (+ ablative); into, onto (+ accusative)', pos: 'prep', alt1: ['in', 'on', 'into'], note: 'With the ablative it says where something is; with the accusative, where it is going.' },
      { id: 'la.et', l2: 'et', show: 'et', l1: 'and', pos: 'conj', note: 'et ... et ... means "both ... and ...".' },
      { id: 'la.sed', l2: 'sed', show: 'sed', l1: 'but', pos: 'conj' },
      { id: 'la.non', l2: 'non', show: 'nōn', l1: 'not', pos: 'adv', note: 'Stands directly before the word it denies. Long ō.' },
      { id: 'la.ubi', l2: 'ubi', show: 'ubi', l1: 'where?', pos: 'adv', alt1: ['where'], note: 'Also "where" as a relative ("the place where"), and "when" in narrative.' },
      { id: 'la.quid', l2: 'quid', show: 'quid', l1: 'what?', pos: 'pron', alt1: ['what'] },
      { id: 'la.ne', l2: '-ne', show: '-ne', l1: 'question particle (yes/no question)', pos: 'part', alt1: ['question particle'], note: 'Attached to the first word of the sentence: Estne ...? Suntne ...?' },
      { id: 'la.quoque', l2: 'quoque', show: 'quoque', l1: 'also, too', pos: 'adv', alt1: ['also', 'too'], note: 'Follows the word it refers to: Sicilia quoque, Sicily too.' }
    ],
    sentences: [
      { id: 'la.a1.01.s01', l2: 'Roma in Italia est.', show: 'Rōma in Ītaliā est.', l1: 'Rome is in Italy.', alt1: ['Rome is located in Italy.'], words: ['la.roma', 'la.italia', 'la.in', 'la.est'], gap: 'est', grammar: 'la.g.est-sunt' },
      { id: 'la.a1.01.s02', l2: 'Sicilia insula est.', show: 'Sicilia īnsula est.', l1: 'Sicily is an island.', words: ['la.sicilia', 'la.insula', 'la.est'], gap: 'insula', gapHint: 'nominative singular', grammar: 'la.g.nom-decl-1-2' },
      { id: 'la.a1.01.s03', l2: 'Estne Roma in Graecia?', show: 'Estne Rōma in Graeciā?', l1: 'Is Rome in Greece?', words: ['la.ne', 'la.roma', 'la.graecia'], gap: 'Estne', gapHint: 'est + question particle', grammar: 'la.g.questions-ne' },
      { id: 'la.a1.01.s04', l2: 'Roma in Graecia non est, sed in Italia.', show: 'Rōma in Graeciā nōn est, sed in Ītaliā.', l1: 'Rome is not in Greece, but in Italy.', alt1: ['Rome is not in Greece but in Italy.'], words: ['la.non', 'la.sed', 'la.graecia', 'la.italia'], gap: 'non', grammar: 'la.g.est-sunt' },
      { id: 'la.a1.01.s05', l2: 'Roma oppidum magnum est.', show: 'Rōma oppidum magnum est.', l1: 'Rome is a big town.', alt1: ['Rome is a large town.'], words: ['la.roma', 'la.oppidum', 'la.magnus'], gap: 'magnum', gapHint: 'agrees with oppidum', grammar: 'la.g.nom-decl-1-2' },
      { id: 'la.a1.01.s06', l2: 'Ubi est Sicilia?', show: 'Ubi est Sicilia?', l1: 'Where is Sicily?', words: ['la.ubi', 'la.sicilia'], gap: 'Ubi', grammar: 'la.g.questions-ne' },
      { id: 'la.a1.01.s07', l2: 'Sicilia et Graecia in imperio Romano sunt.', show: 'Sicilia et Graecia in imperiō Rōmānō sunt.', l1: 'Sicily and Greece are in the Roman empire.', words: ['la.et', 'la.imperium', 'la.romanus', 'la.sunt'], gap: 'sunt', gapHint: 'plural of est', grammar: 'la.g.est-sunt' },
      { id: 'la.a1.01.s08', l2: 'Quid est Sicilia? Sicilia insula est.', show: 'Quid est Sicilia? Sicilia īnsula est.', l1: 'What is Sicily? Sicily is an island.', words: ['la.quid', 'la.insula'], gap: 'Quid', grammar: 'la.g.questions-ne' },
      { id: 'la.a1.01.s09', l2: 'In Italia multa oppida sunt.', show: 'In Ītaliā multa oppida sunt.', l1: 'There are many towns in Italy.', alt1: ['In Italy there are many towns.', 'Many towns are in Italy.'], words: ['la.multi', 'la.oppidum', 'la.sunt'], gap: 'oppida', gapHint: 'neuter plural', grammar: 'la.g.nom-decl-1-2' },
      { id: 'la.a1.01.s10', l2: 'In Italia fluvii multi sunt.', show: 'In Ītaliā fluviī multī sunt.', l1: 'In Italy there are many rivers.', alt1: ['There are many rivers in Italy.'], words: ['la.fluvius', 'la.multi'], gap: 'fluvii', gapHint: 'masculine plural', grammar: 'la.g.nom-decl-1-2' },
      { id: 'la.a1.01.s11', l2: 'Roma non parva, sed magna est.', show: 'Rōma nōn parva, sed magna est.', l1: 'Rome is not small, but big.', alt1: ['Rome is not small but large.'], words: ['la.parvus', 'la.magnus', 'la.sed'], gap: 'magna', gapHint: 'feminine, agrees with Rōma' },
      { id: 'la.a1.01.s12', l2: 'Sicilia quoque in imperio Romano est.', show: 'Sicilia quoque in imperiō Rōmānō est.', l1: 'Sicily too is in the Roman empire.', alt1: ['Sicily is also in the Roman empire.'], words: ['la.quoque', 'la.imperium', 'la.romanus'], gap: 'quoque' },
      { id: 'la.a1.01.s13', l2: 'Suntne in Graecia multae insulae?', show: 'Suntne in Graeciā multae īnsulae?', l1: 'Are there many islands in Greece?', words: ['la.ne', 'la.sunt', 'la.insula', 'la.multi'], gap: 'insulae', gapHint: 'feminine plural', grammar: 'la.g.nom-decl-1-2' },
      { id: 'la.a1.01.s14', l2: 'Imperium Romanum magnum est.', show: 'Imperium Rōmānum magnum est.', l1: 'The Roman empire is great.', alt1: ['The Roman empire is big.', 'The Roman empire is large.'], words: ['la.imperium', 'la.romanus', 'la.magnus'], gap: 'Romanum', gapHint: 'neuter, agrees with imperium' },
      { id: 'la.a1.01.s15', l2: 'Graecia provincia Romana est.', show: 'Graecia prōvincia Rōmāna est.', l1: 'Greece is a Roman province.', words: ['la.provincia', 'la.romanus', 'la.graecia'], gap: 'provincia' },
      { id: 'la.a1.01.s16', l2: 'Ubi sunt oppida Graeca?', show: 'Ubi sunt oppida Graeca?', l1: 'Where are the Greek towns?', words: ['la.ubi', 'la.oppidum', 'la.graecus'], gap: 'Graeca', gapHint: 'neuter plural' },
      { id: 'la.a1.01.s17', l2: 'Estne Italia insula? Italia insula non est.', show: 'Estne Ītalia īnsula? Ītalia īnsula nōn est.', l1: 'Is Italy an island? Italy is not an island.', words: ['la.ne', 'la.italia', 'la.insula', 'la.non'], gap: 'non', grammar: 'la.g.questions-ne' },
      { id: 'la.a1.01.s18', l2: 'Oppidum parvum in insula est.', show: 'Oppidum parvum in īnsulā est.', l1: 'The small town is on the island.', alt1: ['There is a small town on the island.', 'A small town is on the island.'], words: ['la.oppidum', 'la.parvus', 'la.insula', 'la.in'], gap: 'parvum' }
    ],
    dialogue: [
      { who: 'Marcus', l2: 'Ubi est Roma?', l1: 'Where is Rome?' },
      { who: 'Iulia', l2: 'Roma in Italia est.', l1: 'Rome is in Italy.' },
      { who: 'Marcus', l2: 'Estne Roma insula?', l1: 'Is Rome an island?' },
      { who: 'Iulia', l2: 'Non est. Roma oppidum magnum est.', l1: 'It is not. Rome is a big town.' },
      { who: 'Marcus', l2: 'Et Sicilia? Quid est Sicilia?', l1: 'And Sicily? What is Sicily?' },
      { who: 'Iulia', l2: 'Sicilia insula est. Sicilia quoque in imperio Romano est.', l1: 'Sicily is an island. Sicily too is in the Roman empire.' }
    ]
  },
]);
