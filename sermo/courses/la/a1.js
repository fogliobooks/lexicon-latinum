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
        body: 'Latin has no words for "a" or "the": **īnsula** is "island", "an island" or "the island". Every noun follows a pattern of endings called a declension. First-declension nouns end in **-a** and are mostly feminine; second-declension nouns end in **-us** (masculine) or **-um** (neuter).\n\n| | 1st (f) | 2nd (m) | 2nd (n) |\n|---|---|---|---|\n| singular | īnsul**a** | fluvi**us** | oppid**um** |\n| plural | īnsul**ae** | fluvi**ī** | oppid**a** |\n\nAdjectives take the ending that matches their noun:\n\n- **īnsula magna** a big island\n- **fluvius magnus** a big river\n- **oppida magna** big towns\n\n> A macron (ā, ē, ī, ō, ū) marks a long vowel: hold it a little longer.',
        checks: [
          { q: 'Which is the plural of "oppidum"?', options: ['oppidī', 'oppida', 'oppidae'], answer: 1, why: 'Neuter nouns in -um make their plural in -a.' },
          { q: 'Pick the right form: "fluviī ___" (big rivers).', options: ['magnī', 'magna', 'magnae'], answer: 0, why: 'fluviī is masculine plural, so the adjective takes -ī.' },
          { q: 'What does "īnsula" mean?', options: ['the island', 'an island', 'both are possible'], answer: 2, why: 'Latin has no words for "a" or "the".' }
        ]
      },
      {
        id: 'la.g.est-sunt',
        title: 'est and sunt; word order',
        body: '**est** means "is" or "there is", **sunt** "are" or "there are". The verb usually stands at the end of a Latin sentence, but it can go anywhere: **Rōma in Ītaliā est** and **Rōma est in Ītaliā** are both correct. Word order carries emphasis, not grammar.\n\n- **Sicilia īnsula est.** Sicily is an island.\n- **In Ītaliā multa oppida sunt.** There are many towns in Italy.\n\n**in** with the ablative (**-ā**, **-ō**) means "in" or "on": **in Ītaliā, in oppidō, in imperiō Rōmānō**. Negation is **nōn** placed before the word it denies: **Rōma nōn in Graeciā est, sed in Ītaliā.**',
        checks: [
          { q: '"In Ītaliā multa oppida ___."', options: ['est', 'sunt'], answer: 1, why: 'oppida is plural, so the verb is sunt, "there are".' },
          { q: '"Rome is not in Greece": where does nōn go?', options: ['Rōma nōn in Graeciā est', 'Rōma in Graeciā est nōn'], answer: 0, why: 'nōn stands before the word it denies, never at the end.' },
          { q: 'Is "Rōma est in Ītaliā" correct Latin?', options: ['No, est must come last', 'Yes, word order is free'], answer: 1, why: 'The verb is usually last but may stand anywhere.' }
        ]
      },
      {
        id: 'la.g.questions-ne',
        title: 'Asking questions: -ne, ubi, quid',
        body: 'A yes/no question is made by attaching **-ne** to the first word, usually the verb: **Estne Rōma in Ītaliā?** "Is Rome in Italy?" Latin has no single word for "yes"; the natural answer repeats the verb: **Est.** / **Nōn est.**\n\n- **Ubi est Rōma?** Where is Rome?\n- **Quid est Sicilia?** What is Sicily? — **Sicilia īnsula est.**\n\n**quoque** ("also") follows the word it belongs to: **Sicilia quoque īnsula est.**',
        checks: [
          { q: 'How do you ask "Is Sicily an island?"', options: ['Sicilia īnsula est?', 'Estne Sicilia īnsula?', 'Ne Sicilia īnsula est?'], answer: 1, why: '-ne is attached to the first word, usually the verb.' },
          { q: 'What does "Ubi est Rōma?" mean?', options: ['What is Rome?', 'Is Rome an island?', 'Where is Rome?'], answer: 2, why: 'ubi asks "where"; quid asks "what".' },
          { q: 'Where does "quoque" go in "Sicily is also an island"?', options: ['Sicilia quoque īnsula est', 'Quoque Sicilia īnsula est'], answer: 0, why: 'quoque follows the word it belongs to.' }
        ]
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
  {
    id: 'la.a1.02',
    level: 'A1',
    title: 'Familia Romana',
    intro: 'The household of Iulius and Aemilia: parents, children, slaves. You learn to say who belongs to whom with the genitive case, to say "I am" and "you are", and to ask "who?".',
    grammar: [
      {
        id: 'la.g.genitive-1-2',
        title: 'The genitive: whose?',
        body: 'The genitive case answers **cuius?** "whose?" and corresponds to English "of" or the possessive **-\'s**: **fīlius Iūliī** "the son of Iulius, Iulius\' son". It needs no preposition.\n\n| | 1st | 2nd m | 2nd n |\n|---|---|---|---|\n| nom. sg. | puella | servus | oppidum |\n| gen. sg. | puell**ae** | serv**ī** | oppid**ī** |\n| nom. pl. | puellae | servī | oppida |\n| gen. pl. | puell**ārum** | serv**ōrum** | oppid**ōrum** |\n\nThe genitive usually follows its noun (**fīlia Aemiliae**) but may precede it for emphasis (**Iūliī fīlia**). A few masculine nouns of the second declension have no **-us**: **puer** (gen. **puerī**), **vir** (gen. **virī**).',
        checks: [
          { q: 'Which form says "of the girl"?', options: ['puellam', 'puellae', 'puellā'], answer: 1, why: 'The genitive singular of the first declension ends in -ae.' },
          { q: 'Translate "the master of the slaves".', options: ['dominus servōrum', 'dominus servī', 'dominus servōs'], answer: 0, why: '-ōrum is the genitive plural of the second declension.' },
          { q: 'What is the genitive of "puer"?', options: ['puerus', 'puerī'], answer: 1, why: 'puer has no -us, but its genitive is regular: puerī.' }
        ]
      },
      {
        id: 'la.g.sum-ego-tu',
        title: 'ego sum, tu es; meus and tuus',
        body: 'The verb **sum** "I am" is irregular. Because the ending already shows the person, the pronouns **ego** and **tū** are added only for emphasis or contrast.\n\n| | singular | plural |\n|---|---|---|\n| 1st | **sum** I am | **sumus** we are |\n| 2nd | **es** you are | **estis** you are |\n| 3rd | **est** he/she/it is | **sunt** they are |\n\n**meus, -a, -um** "my" and **tuus, -a, -um** "your" are adjectives: they agree with the thing possessed, not with the owner. **fīlius meus** my son, **fīlia mea** my daughter, **servī tuī** your slaves.\n\n> **-que** attached to a word means "and" joining it to what precedes: **pater māterque** = **pater et māter**.',
        checks: [
          { q: '"Who are you?" — "___ Mārcus."', options: ['Es', 'Est', 'Sum'], answer: 2, why: 'The answer is "I am": sum.' },
          { q: 'Pick the right form: "fīlia ___" (my daughter).', options: ['meus', 'mea', 'meum'], answer: 1, why: 'meus agrees with fīlia, which is feminine.' },
          { q: 'What does "pater māterque" mean?', options: ['father and mother', 'father or mother'], answer: 0, why: '-que attached to a word means "and".' }
        ]
      }
    ],
    items: [
      { id: 'la.familia', l2: 'familia', show: 'familia', l1: 'household; family', pos: 'n', gender: 'f', note: 'The Roman familia includes the slaves of the house, not only the relatives.' },
      { id: 'la.pater', l2: 'pater', show: 'pater', l1: 'father', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'pater', 'gen. sg.': 'patris', 'nom. pl.': 'patrēs' }, formsTitle: '3rd declension (unit 5)' },
      { id: 'la.mater', l2: 'mater', show: 'māter', l1: 'mother', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'māter', 'gen. sg.': 'mātris', 'nom. pl.': 'mātrēs' }, formsTitle: '3rd declension (unit 5)' },
      { id: 'la.filius', l2: 'filius', show: 'fīlius', l1: 'son', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'fīlius', 'gen. sg.': 'fīliī', 'nom. pl.': 'fīliī', 'gen. pl.': 'fīliōrum' } },
      { id: 'la.filia', l2: 'filia', show: 'fīlia', l1: 'daughter', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'fīlia', 'gen. sg.': 'fīliae', 'nom. pl.': 'fīliae', 'gen. pl.': 'fīliārum' } },
      { id: 'la.puer', l2: 'puer', show: 'puer', l1: 'boy', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'puer', 'gen. sg.': 'puerī', 'nom. pl.': 'puerī', 'gen. pl.': 'puerōrum' }, note: 'Second declension without -us. Also "child" of either sex in the plural, puerī.' },
      { id: 'la.puella', l2: 'puella', show: 'puella', l1: 'girl', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'puella', 'gen. sg.': 'puellae', 'nom. pl.': 'puellae', 'gen. pl.': 'puellārum' }, formsTitle: '1st declension' },
      { id: 'la.vir', l2: 'vir', show: 'vir', l1: 'man; husband', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'vir', 'gen. sg.': 'virī', 'nom. pl.': 'virī', 'gen. pl.': 'virōrum' }, note: 'Man as opposed to woman, or husband. "Human being" is homō.' },
      { id: 'la.femina', l2: 'femina', show: 'fēmina', l1: 'woman', pos: 'n', gender: 'f' },
      { id: 'la.servus', l2: 'servus', show: 'servus', l1: 'slave (male)', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'servus', 'gen. sg.': 'servī', 'nom. pl.': 'servī', 'gen. pl.': 'servōrum' }, formsTitle: '2nd declension', alt1: ['slave'] },
      { id: 'la.ancilla', l2: 'ancilla', show: 'ancilla', l1: 'slave girl, maidservant', pos: 'n', gender: 'f', alt1: ['female slave', 'maid'] },
      { id: 'la.dominus', l2: 'dominus', show: 'dominus', l1: 'master (of a household)', pos: 'n', gender: 'm', alt1: ['master'], note: 'The owner of the slaves; his wife is the domina. Later "lord".' },
      { id: 'la.nomen', l2: 'nomen', show: 'nōmen', l1: 'name', pos: 'n', gender: 'n', forms: { 'nom. sg.': 'nōmen', 'gen. sg.': 'nōminis', 'nom. pl.': 'nōmina' }, formsTitle: '3rd declension neuter (unit 5)' },
      { id: 'la.ego', l2: 'ego', show: 'ego', l1: 'I', pos: 'pron', note: 'Used only for emphasis or contrast; the verb ending already says "I".' },
      { id: 'la.tu', l2: 'tu', show: 'tū', l1: 'you (singular)', pos: 'pron', alt1: ['you'] },
      { id: 'la.sum', l2: 'sum', show: 'sum', l1: 'I am', pos: 'v', forms: { 'ego': 'sum', 'tū': 'es', 'is/ea': 'est', 'nōs': 'sumus', 'vōs': 'estis', 'eī/eae': 'sunt' }, formsTitle: 'sum, esse: present', note: 'The infinitive is esse, "to be".' },
      { id: 'la.es', l2: 'es', show: 'es', l1: 'you are (singular)', pos: 'v', alt1: ['you are'] },
      { id: 'la.quis', l2: 'quis', show: 'quis', l1: 'who?', pos: 'pron', alt1: ['who'], forms: { 'nom.': 'quis', 'gen.': 'cuius', 'acc.': 'quem' } },
      { id: 'la.cuius', l2: 'cuius', show: 'cuius', l1: 'whose?', pos: 'pron', alt1: ['whose'], note: 'Genitive of quis. Does not change for gender or number.' },
      { id: 'la.meus', l2: 'meus', show: 'meus', l1: 'my, mine', pos: 'adj', alt1: ['my'], forms: { 'm': 'meus', 'f': 'mea', 'n': 'meum' }, note: 'Agrees with the thing owned: fīlia mea, my daughter.' },
      { id: 'la.tuus', l2: 'tuus', show: 'tuus', l1: 'your (singular owner), yours', pos: 'adj', alt1: ['your'], forms: { 'm': 'tuus', 'f': 'tua', 'n': 'tuum' } },
      { id: 'la.que', l2: '-que', show: '-que', l1: 'and (attached to the following word)', pos: 'conj', alt1: ['and'], note: 'pater māterque = pater et māter. Never stands alone.' }
    ],
    sentences: [
      { id: 'la.a1.02.s01', l2: 'Iulius pater Marci est.', show: 'Iūlius pater Mārcī est.', l1: 'Iulius is the father of Marcus.', alt1: ["Iulius is Marcus' father."], words: ['la.pater', 'la.est'], gap: 'Marci', gapHint: 'genitive singular', grammar: 'la.g.genitive-1-2' },
      { id: 'la.a1.02.s02', l2: 'Aemilia mater Marci et Quinti et Iuliae est.', show: 'Aemilia māter Mārcī et Quīntī et Iūliae est.', l1: 'Aemilia is the mother of Marcus, Quintus and Iulia.', alt1: ['Aemilia is the mother of Marcus and Quintus and Iulia.'], words: ['la.mater', 'la.et'], gap: 'Iuliae', gapHint: 'genitive, 1st declension', grammar: 'la.g.genitive-1-2' },
      { id: 'la.a1.02.s03', l2: 'Marcus et Quintus filii Iulii sunt.', show: 'Mārcus et Quīntus fīliī Iūliī sunt.', l1: 'Marcus and Quintus are the sons of Iulius.', alt1: ["Marcus and Quintus are Iulius' sons."], words: ['la.filius', 'la.sunt'], gap: 'filii', gapHint: 'nominative plural', grammar: 'la.g.nom-decl-1-2' },
      { id: 'la.a1.02.s04', l2: 'Iulia filia Iulii et Aemiliae est.', show: 'Iūlia fīlia Iūliī et Aemiliae est.', l1: 'Iulia is the daughter of Iulius and Aemilia.', words: ['la.filia'], gap: 'filia' },
      { id: 'la.a1.02.s05', l2: 'Quis est Marcus? Marcus puer Romanus est.', show: 'Quis est Mārcus? Mārcus puer Rōmānus est.', l1: 'Who is Marcus? Marcus is a Roman boy.', words: ['la.quis', 'la.puer', 'la.romanus'], gap: 'Quis', grammar: 'la.g.questions-ne' },
      { id: 'la.a1.02.s06', l2: 'Cuius filia est Iulia? Iulia filia Aemiliae est.', show: 'Cuius fīlia est Iūlia? Iūlia fīlia Aemiliae est.', l1: "Whose daughter is Iulia? Iulia is Aemilia's daughter.", alt1: ['Whose daughter is Iulia? Iulia is the daughter of Aemilia.'], words: ['la.cuius', 'la.filia'], gap: 'Cuius', grammar: 'la.g.genitive-1-2' },
      { id: 'la.a1.02.s07', l2: 'Ego sum Iulius. Tu quis es?', show: 'Ego sum Iūlius. Tū quis es?', l1: 'I am Iulius. Who are you?', words: ['la.ego', 'la.sum', 'la.tu', 'la.es', 'la.quis'], gap: 'sum', grammar: 'la.g.sum-ego-tu' },
      { id: 'la.a1.02.s08', l2: 'Ego Romana sum, non Graeca.', show: 'Ego Rōmāna sum, nōn Graeca.', l1: 'I am Roman, not Greek. (said by a woman)', alt1: ['I am a Roman woman, not a Greek one.'], words: ['la.ego', 'la.sum', 'la.romanus', 'la.graecus'], gap: 'Romana', gapHint: 'feminine: the speaker is a woman', grammar: 'la.g.sum-ego-tu' },
      { id: 'la.a1.02.s09', l2: 'In familia Iulii multi servi et multae ancillae sunt.', show: 'In familiā Iūliī multī servī et multae ancillae sunt.', l1: "In Iulius' household there are many slaves and many slave girls.", alt1: ['There are many male and female slaves in the household of Iulius.'], words: ['la.familia', 'la.servus', 'la.ancilla', 'la.multi'], gap: 'servi', gapHint: 'nominative plural', grammar: 'la.g.nom-decl-1-2' },
      { id: 'la.a1.02.s10', l2: 'Medus servus Iulii est; Delia ancilla Aemiliae est.', show: 'Mēdus servus Iūliī est; Dēlia ancilla Aemiliae est.', l1: "Medus is Iulius' slave; Delia is Aemilia's slave girl.", alt1: ['Medus is the slave of Iulius; Delia is the maid of Aemilia.'], words: ['la.servus', 'la.ancilla'], gap: 'ancilla' },
      { id: 'la.a1.02.s11', l2: 'Iulius dominus servorum est.', show: 'Iūlius dominus servōrum est.', l1: 'Iulius is the master of the slaves.', words: ['la.dominus', 'la.servus'], gap: 'servorum', gapHint: 'genitive plural', grammar: 'la.g.genitive-1-2' },
      { id: 'la.a1.02.s12', l2: 'Puer parvus filius meus est.', show: 'Puer parvus fīlius meus est.', l1: 'The little boy is my son.', alt1: ['The small boy is my son.'], words: ['la.puer', 'la.parvus', 'la.filius', 'la.meus'], gap: 'meus', grammar: 'la.g.sum-ego-tu' },
      { id: 'la.a1.02.s13', l2: 'Estne Syra filia tua? Non est; Syra ancilla mea est.', show: 'Estne Sȳra fīlia tua? Nōn est; Sȳra ancilla mea est.', l1: 'Is Syra your daughter? She is not; Syra is my slave girl.', alt1: ['Is Syra your daughter? No, Syra is my maid.'], words: ['la.tuus', 'la.meus', 'la.ancilla', 'la.ne'], gap: 'tua', gapHint: 'feminine, agrees with fīlia', grammar: 'la.g.sum-ego-tu' },
      { id: 'la.a1.02.s14', l2: 'Iulius vir Romanus est; Aemilia femina Romana est.', show: 'Iūlius vir Rōmānus est; Aemilia fēmina Rōmāna est.', l1: 'Iulius is a Roman man; Aemilia is a Roman woman.', words: ['la.vir', 'la.femina', 'la.romanus'], gap: 'femina' },
      { id: 'la.a1.02.s15', l2: 'Pater materque Marci in Italia sunt.', show: 'Pater māterque Mārcī in Ītaliā sunt.', l1: "Marcus' father and mother are in Italy.", alt1: ['The father and mother of Marcus are in Italy.'], words: ['la.pater', 'la.mater', 'la.que'], gap: 'materque', gapHint: 'māter + -que', grammar: 'la.g.sum-ego-tu' },
      { id: 'la.a1.02.s16', l2: 'Quid est nomen tuum? Nomen meum Quintus est.', show: 'Quid est nōmen tuum? Nōmen meum Quīntus est.', l1: 'What is your name? My name is Quintus.', words: ['la.nomen', 'la.tuus', 'la.meus', 'la.quid'], gap: 'nomen' },
      { id: 'la.a1.02.s17', l2: 'Familia Romana magna est: pater, mater, filii filiaeque, servi et ancillae.', show: 'Familia Rōmāna magna est: pater, māter, fīliī fīliaeque, servī et ancillae.', l1: 'A Roman household is large: father, mother, sons and daughters, slaves and slave girls.', words: ['la.familia', 'la.filius', 'la.filia', 'la.que'], gap: 'filiaeque', gapHint: 'fīliae + -que' },
      { id: 'la.a1.02.s19', l2: 'Puella parva filia mea est.', show: 'Puella parva fīlia mea est.', l1: 'The little girl is my daughter.', alt1: ['The small girl is my daughter.'], words: ['la.puella', 'la.parvus', 'la.filia', 'la.meus'], gap: 'Puella', grammar: 'la.g.nom-decl-1-2' },
      { id: 'la.a1.02.s18', l2: 'Cuius servi sunt Medus et Davus? Servi Iulii sunt.', show: 'Cuius servī sunt Mēdus et Dāvus? Servī Iūliī sunt.', l1: "Whose slaves are Medus and Davus? They are Iulius' slaves.", alt1: ['Whose slaves are Medus and Davus? They are the slaves of Iulius.'], words: ['la.cuius', 'la.servus', 'la.sunt'], gap: 'Iulii', gapHint: 'genitive singular', grammar: 'la.g.genitive-1-2' }
    ],
    dialogue: [
      { who: 'Medus', l2: 'Quis es tu, puer?', l1: 'Who are you, boy?' },
      { who: 'Marcus', l2: 'Ego sum Marcus, filius Iulii. Et tu quis es?', l1: 'I am Marcus, the son of Iulius. And who are you?' },
      { who: 'Medus', l2: 'Medus sum, servus Iulii. Iulius dominus meus est.', l1: 'I am Medus, a slave of Iulius. Iulius is my master.' },
      { who: 'Marcus', l2: 'Estne Delia filia tua?', l1: 'Is Delia your daughter?' },
      { who: 'Medus', l2: 'Non est. Delia ancilla est, non filia mea.', l1: 'She is not. Delia is a slave girl, not my daughter.' },
      { who: 'Marcus', l2: 'Cuius ancilla est Delia?', l1: 'Whose slave girl is Delia?' },
      { who: 'Medus', l2: 'Delia ancilla Aemiliae est, matris tuae.', l1: "Delia is Aemilia's slave girl, your mother's." }
    ]
  },
  {
    id: 'la.a1.03',
    level: 'A1',
    title: 'Puer improbus',
    intro: 'Marcus hits his sister, Iulia cries, Quintus laughs, and their mother comes to ask why. You learn the accusative case for the object of a verb, the third person of the present tense in all four conjugations, and how to ask and answer "why?".',
    grammar: [
      {
        id: 'la.g.accusative-1-2',
        title: 'The accusative: the object',
        body: 'The person or thing the action is done to stands in the accusative. The ending shows the role, so word order is free; the verb usually comes last.\n\n| | 1st | 2nd m | 2nd n |\n|---|---|---|---|\n| nom. sg. | puella | servus | oppidum |\n| acc. sg. | puell**am** | serv**um** | oppid**um** |\n| nom. pl. | puellae | servī | oppida |\n| acc. pl. | puell**ās** | serv**ōs** | oppid**a** |\n\n- **Mārcus Iūliam pulsat.** Marcus hits Iulia.\n- **Iūlia Mārcum pulsat.** Iulia hits Marcus.\n- **Mārcum Iūlia pulsat.** It is Marcus that Iulia hits.\n\nNeuter nouns look the same as subject and object. Adjectives match their noun: **puerum improbum**, **puellās laetās**.',
        checks: [
          { q: 'Who is hit in "Iūliam Mārcus pulsat"?', options: ['Marcus', 'Iulia'], answer: 1, why: 'Iūliam is accusative, the object; word order does not decide.' },
          { q: 'Choose the object: "Puella ___ videt." (the slaves)', options: ['servī', 'servōrum', 'servōs'], answer: 2, why: 'The accusative plural of the second declension is -ōs.' },
          { q: 'Pick the accusative of "oppidum".', options: ['oppidum', 'oppidam', 'oppidō'], answer: 0, why: 'Neuters have the same form as subject and object.' }
        ]
      },
      {
        id: 'la.g.present-3rd-person',
        title: 'The present tense: he/she/it and they',
        body: 'The ending **-t** means "he, she or it ...s", and **-nt** means "they ...". No pronoun is needed. The vowel before the ending depends on the verb\'s conjugation (its class), which you can see in the infinitive.\n\n| conjugation | infinitive | he/she | they |\n|---|---|---|---|\n| 1st (ā) | cant**āre** | cant**at** | cant**ant** |\n| 2nd (ē) | rīd**ēre** | rīd**et** | rīd**ent** |\n| 3rd | dīc**ere** | dīc**it** | dīc**unt** |\n| 4th (ī) | dorm**īre** | dorm**it** | dorm**iunt** |\n\n- **Puella cantat.** The girl sings / is singing.\n- **Puerī rīdent.** The boys laugh.\n\n> Learn each verb with its infinitive: **amō, amāre; videō, vidēre; veniō, venīre**.',
        checks: [
          { q: 'What does "puerī rīdent" mean?', options: ['The boy laughs', 'The boys laugh', 'The boys are sleeping'], answer: 1, why: '-nt means "they"; rīdēre is "to laugh".' },
          { q: '"The girls are sleeping": puellae ___.', options: ['dormit', 'dormant', 'dormiunt'], answer: 2, why: 'dormīre is 4th conjugation: the they-form is -iunt.' },
          { q: 'Which infinitive goes with "videt"?', options: ['vidāre', 'vidēre', 'vidīre'], answer: 1, why: 'videō is 2nd conjugation: infinitive in -ēre.' }
        ]
      },
      {
        id: 'la.g.cur-quia',
        title: 'cur? and quia',
        body: '**Cūr** asks "why?"; the answer begins with **quia** "because".\n\n- **Cūr Iūlia plōrat?** Why is Iulia crying?\n- **Iūlia plōrat, quia Mārcus eam pulsat.** Iulia is crying because Marcus is hitting her.\n\n**neque** (or **nec**) means "and not, nor": **Dāvus dormit neque dominum audit.** Davus is asleep and does not hear his master. **neque ... neque** = "neither ... nor". **iam** means "already" or "now (at last)": **Iam Iūlia nōn plōrat.**',
        checks: [
          { q: '"Cūr Iūlia plōrat?" The answer begins with…', options: ['quia', 'cūr', 'iam'], answer: 0, why: 'quia "because" answers cūr "why".' },
          { q: 'What does "neque" mean?', options: ['and also', 'and not', 'already'], answer: 1, why: 'neque (nec) is "and not, nor".' }
        ]
      }
    ],
    items: [
      { id: 'la.canto', l2: 'canto', show: 'cantō', l1: 'I sing', pos: 'v', forms: { 'infinitive': 'cantāre', 'he/she': 'cantat', 'they': 'cantant', 'perfect': 'cantāvī', 'supine': 'cantātum' }, formsTitle: '1st conjugation' },
      { id: 'la.pulso', l2: 'pulso', show: 'pulsō', l1: 'I hit, I strike', pos: 'v', alt1: ['I hit', 'I strike'], forms: { 'infinitive': 'pulsāre', 'he/she': 'pulsat', 'they': 'pulsant', 'perfect': 'pulsāvī', 'supine': 'pulsātum' } },
      { id: 'la.ploro', l2: 'ploro', show: 'plōrō', l1: 'I cry, I weep', pos: 'v', alt1: ['I cry', 'I weep'], forms: { 'infinitive': 'plōrāre', 'he/she': 'plōrat', 'they': 'plōrant', 'perfect': 'plōrāvī', 'supine': 'plōrātum' } },
      { id: 'la.voco', l2: 'voco', show: 'vocō', l1: 'I call', pos: 'v', forms: { 'infinitive': 'vocāre', 'he/she': 'vocat', 'they': 'vocant', 'perfect': 'vocāvī', 'supine': 'vocātum' } },
      { id: 'la.interrogo', l2: 'interrogo', show: 'interrogō', l1: 'I ask (a question), I question', pos: 'v', alt1: ['I ask', 'I question'], forms: { 'infinitive': 'interrogāre', 'he/she': 'interrogat', 'they': 'interrogant', 'perfect': 'interrogāvī', 'supine': 'interrogātum' }, note: 'To ask a question. To ask for something is rogāre or petere.' },
      { id: 'la.amo', l2: 'amo', show: 'amō', l1: 'I love', pos: 'v', forms: { 'infinitive': 'amāre', 'he/she': 'amat', 'they': 'amant', 'perfect': 'amāvī', 'supine': 'amātum' }, formsTitle: '1st conjugation' },
      { id: 'la.rideo', l2: 'rideo', show: 'rīdeō', l1: 'I laugh', pos: 'v', forms: { 'infinitive': 'rīdēre', 'he/she': 'rīdet', 'they': 'rīdent', 'perfect': 'rīsī', 'supine': 'rīsum' }, formsTitle: '2nd conjugation' },
      { id: 'la.video', l2: 'video', show: 'videō', l1: 'I see', pos: 'v', forms: { 'infinitive': 'vidēre', 'he/she': 'videt', 'they': 'vident', 'perfect': 'vīdī', 'supine': 'vīsum' }, formsTitle: '2nd conjugation' },
      { id: 'la.respondeo', l2: 'respondeo', show: 'respondeō', l1: 'I answer, I reply', pos: 'v', alt1: ['I answer', 'I reply'], forms: { 'infinitive': 'respondēre', 'he/she': 'respondet', 'they': 'respondent', 'perfect': 'respondī', 'supine': 'respōnsum' } },
      { id: 'la.venio', l2: 'venio', show: 'veniō', l1: 'I come', pos: 'v', forms: { 'infinitive': 'venīre', 'he/she': 'venit', 'they': 'veniunt', 'perfect': 'vēnī', 'supine': 'ventum' }, formsTitle: '4th conjugation' },
      { id: 'la.dormio', l2: 'dormio', show: 'dormiō', l1: 'I sleep', pos: 'v', forms: { 'infinitive': 'dormīre', 'he/she': 'dormit', 'they': 'dormiunt', 'perfect': 'dormīvī', 'supine': 'dormītum' }, formsTitle: '4th conjugation' },
      { id: 'la.audio', l2: 'audio', show: 'audiō', l1: 'I hear; I listen to', pos: 'v', alt1: ['I hear', 'I listen'], forms: { 'infinitive': 'audīre', 'he/she': 'audit', 'they': 'audiunt', 'perfect': 'audīvī', 'supine': 'audītum' }, formsTitle: '4th conjugation' },
      { id: 'la.improbus', l2: 'improbus', show: 'improbus', l1: 'naughty, bad, wicked', pos: 'adj', alt1: ['naughty', 'wicked', 'bad'], forms: { 'm': 'improbus', 'f': 'improba', 'n': 'improbum' } },
      { id: 'la.probus', l2: 'probus', show: 'probus', l1: 'good, well-behaved, honest', pos: 'adj', alt1: ['good', 'honest', 'well-behaved'], forms: { 'm': 'probus', 'f': 'proba', 'n': 'probum' }, note: 'Of character and conduct; "good" in general is bonus.' },
      { id: 'la.laetus', l2: 'laetus', show: 'laetus', l1: 'happy, glad', pos: 'adj', alt1: ['happy', 'glad', 'cheerful'], forms: { 'm': 'laetus', 'f': 'laeta', 'n': 'laetum' } },
      { id: 'la.iratus', l2: 'iratus', show: 'īrātus', l1: 'angry', pos: 'adj', forms: { 'm': 'īrātus', 'f': 'īrāta', 'n': 'īrātum' } },
      { id: 'la.cur', l2: 'cur', show: 'cūr', l1: 'why?', pos: 'adv', alt1: ['why'] },
      { id: 'la.quia', l2: 'quia', show: 'quia', l1: 'because', pos: 'conj', note: 'quod is also used for "because".' },
      { id: 'la.iam', l2: 'iam', show: 'iam', l1: 'already; now (at last)', pos: 'adv', alt1: ['already', 'now'], note: 'nōn iam = no longer.' },
      { id: 'la.hic.adv', l2: 'hic', show: 'hīc', l1: 'here (in this place)', pos: 'adv', alt1: ['here'], note: 'Adverb, with long ī. Distinct from the pronoun hic "this" (short i), taught in A2.' },
      { id: 'la.neque', l2: 'neque', show: 'neque', l1: 'and not, nor', pos: 'conj', alt1: ['nor', 'and not'], alt2: ['nec'], note: 'Also shortened to nec. neque ... neque = neither ... nor.' }
    ],
    sentences: [
      { id: 'la.a1.03.s01', l2: 'Marcus Iuliam pulsat. Iulia plorat.', show: 'Mārcus Iūliam pulsat. Iūlia plōrat.', l1: 'Marcus hits Iulia. Iulia cries.', alt1: ['Marcus is hitting Iulia. Iulia is crying.'], words: ['la.pulso', 'la.ploro'], gap: 'Iuliam', gapHint: 'accusative: the object', grammar: 'la.g.accusative-1-2' },
      { id: 'la.a1.03.s02', l2: 'Cur Iulia plorat? Iulia plorat, quia Marcus puellam pulsat.', show: 'Cūr Iūlia plōrat? Iūlia plōrat, quia Mārcus puellam pulsat.', l1: 'Why is Iulia crying? Iulia is crying because Marcus is hitting the girl.', alt1: ['Why does Iulia cry? Iulia cries because Marcus hits the girl.'], words: ['la.cur', 'la.quia', 'la.ploro', 'la.puella'], gap: 'quia', grammar: 'la.g.cur-quia' },
      { id: 'la.a1.03.s03', l2: 'Quintus Marcum videt et ridet.', show: 'Quīntus Mārcum videt et rīdet.', l1: 'Quintus sees Marcus and laughs.', words: ['la.video', 'la.rideo'], gap: 'Marcum', gapHint: 'accusative', grammar: 'la.g.accusative-1-2' },
      { id: 'la.a1.03.s04', l2: 'Aemilia venit et pueros interrogat: “Cur Iulia plorat?”', show: 'Aemilia venit et puerōs interrogat: “Cūr Iūlia plōrat?”', l1: 'Aemilia comes and asks the boys: “Why is Iulia crying?”', words: ['la.venio', 'la.interrogo', 'la.puer', 'la.cur'], gap: 'pueros', gapHint: 'accusative plural', grammar: 'la.g.accusative-1-2' },
      { id: 'la.a1.03.s05', l2: 'Marcus respondet: “Iulia cantat et ego non canto!”', show: 'Mārcus respondet: “Iūlia cantat et ego nōn cantō!”', l1: 'Marcus answers: “Iulia is singing and I am not singing!”', alt1: ['Marcus replies: “Iulia sings and I do not sing!”'], words: ['la.respondeo', 'la.canto', 'la.ego'], gap: 'respondet', grammar: 'la.g.present-3rd-person' },
      { id: 'la.a1.03.s06', l2: 'Pueri improbi puellam pulsant.', show: 'Puerī improbī puellam pulsant.', l1: 'The naughty boys hit the girl.', alt1: ['Naughty boys hit the girl.'], words: ['la.improbus', 'la.pulso', 'la.puer'], gap: 'pulsant', gapHint: 'they ...', grammar: 'la.g.present-3rd-person' },
      { id: 'la.a1.03.s07', l2: 'Puella laeta cantat; puella irata plorat.', show: 'Puella laeta cantat; puella īrāta plōrat.', l1: 'A happy girl sings; an angry girl cries.', words: ['la.laetus', 'la.iratus', 'la.canto'], gap: 'laeta' },
      { id: 'la.a1.03.s08', l2: 'Iulius servos vocat; servi veniunt.', show: 'Iūlius servōs vocat; servī veniunt.', l1: 'Iulius calls the slaves; the slaves come.', words: ['la.voco', 'la.venio', 'la.servus'], gap: 'veniunt', gapHint: '4th conjugation, they', grammar: 'la.g.present-3rd-person' },
      { id: 'la.a1.03.s09', l2: 'Davus dormit neque dominum audit.', show: 'Dāvus dormit neque dominum audit.', l1: 'Davus is asleep and does not hear his master.', alt1: ['Davus sleeps and does not hear the master.'], words: ['la.dormio', 'la.neque', 'la.audio', 'la.dominus'], gap: 'neque', grammar: 'la.g.cur-quia' },
      { id: 'la.a1.03.s10', l2: 'Marcus matrem non audit, quia dormit.', show: 'Mārcus mātrem nōn audit, quia dormit.', l1: 'Marcus does not hear his mother, because he is sleeping.', words: ['la.audio', 'la.quia', 'la.dormio', 'la.mater'], gap: 'audit', grammar: 'la.g.present-3rd-person' },
      { id: 'la.a1.03.s11', l2: 'Quintus puer probus est, Marcus puer improbus est.', show: 'Quīntus puer probus est, Mārcus puer improbus est.', l1: 'Quintus is a good boy, Marcus is a naughty boy.', words: ['la.probus', 'la.improbus'], gap: 'improbus' },
      { id: 'la.a1.03.s12', l2: 'Aemilia filiam parvam amat.', show: 'Aemilia fīliam parvam amat.', l1: 'Aemilia loves her little daughter.', words: ['la.amo', 'la.filia', 'la.parvus'], gap: 'filiam', gapHint: 'accusative singular', grammar: 'la.g.accusative-1-2' },
      { id: 'la.a1.03.s13', l2: 'Cur Davus non respondet? Quia dormit.', show: 'Cūr Dāvus nōn respondet? Quia dormit.', l1: 'Why does Davus not answer? Because he is asleep.', alt1: ["Why doesn't Davus reply? Because he is sleeping."], words: ['la.cur', 'la.respondeo', 'la.quia'], gap: 'Cur', grammar: 'la.g.cur-quia' },
      { id: 'la.a1.03.s14', l2: 'Iam Iulia non plorat, sed ridet.', show: 'Iam Iūlia nōn plōrat, sed rīdet.', l1: 'Now Iulia is no longer crying, but laughing.', alt1: ['Iulia is not crying any more, but laughing.'], words: ['la.iam', 'la.ploro', 'la.rideo'], gap: 'Iam' },
      { id: 'la.a1.03.s15', l2: 'Ubi est Marcus? Hic est. Hic Marcus Quintum pulsat.', show: 'Ubi est Mārcus? Hīc est. Hīc Mārcus Quīntum pulsat.', l1: 'Where is Marcus? He is here. Here Marcus is hitting Quintus.', words: ['la.hic.adv', 'la.pulso', 'la.ubi'], gap: 'Hic' },
      { id: 'la.a1.03.s16', l2: 'Puellae cantant, pueri rident.', show: 'Puellae cantant, puerī rīdent.', l1: 'The girls are singing, the boys are laughing.', alt1: ['The girls sing, the boys laugh.'], words: ['la.canto', 'la.rideo', 'la.puella'], gap: 'rident', gapHint: '2nd conjugation, they', grammar: 'la.g.present-3rd-person' },
      { id: 'la.a1.03.s17', l2: 'Quis puellam vocat? Mater puellam vocat.', show: 'Quis puellam vocat? Māter puellam vocat.', l1: 'Who is calling the girl? The mother is calling the girl.', words: ['la.voco', 'la.quis', 'la.mater'], gap: 'vocat', grammar: 'la.g.present-3rd-person' },
      { id: 'la.a1.03.s18', l2: 'Ego Iuliam amo neque pulso.', show: 'Ego Iūliam amō neque pulsō.', l1: 'I love Iulia and I do not hit her.', alt1: ['I love Iulia and do not hit her.'], words: ['la.amo', 'la.neque', 'la.pulso'], gap: 'amo' }
    ],
    dialogue: [
      { who: 'Aemilia', l2: 'Cur Iulia plorat, Marce?', l1: 'Why is Iulia crying, Marcus?' },
      { who: 'Marcus', l2: 'Iulia plorat, quia Quintus puellam pulsat.', l1: 'Iulia is crying because Quintus is hitting the girl.' },
      { who: 'Quintus', l2: 'Ego Iuliam non pulso! Marcus puellam pulsat.', l1: 'I am not hitting Iulia! Marcus is hitting the girl.' },
      { who: 'Aemilia', l2: 'Marce! Puer improbus es. Iulia, cur cantas?', l1: 'Marcus! You are a naughty boy. Iulia, why are you singing?' },
      { who: 'Iulia', l2: 'Iam laeta sum, mater, et canto.', l1: 'Now I am happy, mother, and I am singing.' },
      { who: 'Aemilia', l2: 'Et Marcus? Ubi est Marcus?', l1: 'And Marcus? Where is Marcus?' },
      { who: 'Quintus', l2: 'Marcus hic non est. Marcus non ridet, sed plorat!', l1: 'Marcus is not here. Marcus is not laughing, but crying!' }
    ]
  },
  {
    id: 'la.a1.04',
    level: 'A1',
    title: 'Villa et hortus',
    intro: 'The country house of Iulius, with its garden, its hall and its rooms. You learn the ablative case with prepositions (in, from, with, without), prepositions that take the accusative, how to give orders with the imperative, and how to address someone with the vocative.',
    grammar: [
      {
        id: 'la.g.ablative-prepositions',
        title: 'The ablative with prepositions',
        body: 'After **in** "in, on", **ab/ā** "from", **ex/ē** "out of", **cum** "with" and **sine** "without", the noun stands in the ablative.\n\n| | 1st | 2nd m | 2nd n |\n|---|---|---|---|\n| abl. sg. | vīll**ā** | hort**ō** | cubicul**ō** |\n| abl. pl. | vīll**īs** | hort**īs** | cubicul**īs** |\n\n- **Iūlius in vīllā habitat.** Iulius lives in a country house.\n- **Mārcus ex hortō venit.** Marcus comes out of the garden.\n- **Aemilia cum fīliā in hortō est.** Aemilia is in the garden with her daughter.\n\n**ad** "to" and **per** "through" take the accusative, and so does **in** when it means "into": **in hortum venit** (into the garden), but **in hortō est** (in the garden).',
        checks: [
          { q: 'Which form says "in the garden"?', options: ['in hortum', 'in hortō', 'in hortī'], answer: 1, why: 'in + ablative says where something is; -ō is the ablative of hortus.' },
          { q: '"With her daughter": cum ___.', options: ['fīliā', 'fīliam', 'fīliae'], answer: 0, why: 'cum takes the ablative; the long -ā marks it.' },
          { q: '"Marcus goes into the garden." Which is right?', options: ['in hortō', 'in hortum'], answer: 1, why: 'Movement into takes in + accusative.' }
        ]
      },
      {
        id: 'la.g.imperative-vocative',
        title: 'Commands and addressing people',
        body: 'The imperative gives an order. For one person use the bare stem; for several add **-te**.\n\n| 1st conj. | 2nd conj. | 3rd conj. | 4th conj. |\n|---|---|---|---|\n| vocā! vocāte! | tacē! tacēte! | dīc! dīcite! | venī! venīte! |\n\nThe person you speak to stands in the vocative, which is the same as the nominative except for second-declension **-us**, which becomes **-e**, and **-ius**, which becomes **-ī**: **Mārce!**, **domine!**, **Iūlī!**, **mī fīlī!** (my son!).\n\n- **Venī, Iūlia!** Come, Iulia!\n- **Tacēte, puerī!** Be quiet, boys!\n- **Salvē, Mārce! Valē, Aemilia!** Hello, Marcus! Goodbye, Aemilia!',
        checks: [
          { q: 'Tell several boys to be quiet.', options: ['Tacē, puerī!', 'Tacēte, puerī!'], answer: 1, why: 'The plural imperative adds -te.' },
          { q: 'How do you address Marcus?', options: ['Mārcus!', 'Mārcum!', 'Mārce!'], answer: 2, why: 'Second-declension -us becomes -e in the vocative.' },
          { q: 'Tell Iulia to come.', options: ['Venī, Iūlia!', 'Venīte, Iūlia!', 'Venit, Iūlia!'], answer: 0, why: 'One person: bare stem venī; venīte is for several.' }
        ]
      }
    ],
    items: [
      { id: 'la.villa', l2: 'villa', show: 'vīlla', l1: 'country house, villa', pos: 'n', gender: 'f', alt1: ['villa', 'country house', 'farmhouse'], forms: { 'nom.': 'vīlla', 'acc.': 'vīllam', 'gen.': 'vīllae', 'abl.': 'vīllā' }, formsTitle: 'singular' },
      { id: 'la.hortus', l2: 'hortus', show: 'hortus', l1: 'garden', pos: 'n', gender: 'm', forms: { 'nom.': 'hortus', 'acc.': 'hortum', 'gen.': 'hortī', 'abl.': 'hortō' }, formsTitle: 'singular' },
      { id: 'la.atrium', l2: 'atrium', show: 'ātrium', l1: 'hall (of a Roman house), atrium', pos: 'n', gender: 'n', alt1: ['atrium', 'hall'], note: 'The central hall of the house, open to the sky, with a basin for rainwater.' },
      { id: 'la.cubiculum', l2: 'cubiculum', show: 'cubiculum', l1: 'bedroom', pos: 'n', gender: 'n', forms: { 'nom.': 'cubiculum', 'acc.': 'cubiculum', 'gen.': 'cubiculī', 'abl.': 'cubiculō' }, formsTitle: 'singular' },
      { id: 'la.ostium', l2: 'ostium', show: 'ōstium', l1: 'door; entrance', pos: 'n', gender: 'n', alt1: ['door', 'entrance', 'doorway'] },
      { id: 'la.fenestra', l2: 'fenestra', show: 'fenestra', l1: 'window', pos: 'n', gender: 'f' },
      { id: 'la.aqua', l2: 'aqua', show: 'aqua', l1: 'water', pos: 'n', gender: 'f' },
      { id: 'la.rosa', l2: 'rosa', show: 'rosa', l1: 'rose', pos: 'n', gender: 'f' },
      { id: 'la.habito', l2: 'habito', show: 'habitō', l1: 'I live (in a place), I dwell', pos: 'v', alt1: ['I live', 'I dwell', 'I inhabit'], forms: { 'infinitive': 'habitāre', 'he/she': 'habitat', 'they': 'habitant', 'perfect': 'habitāvī', 'supine': 'habitātum' }, note: 'To live somewhere. To be alive is vīvere.' },
      { id: 'la.habeo', l2: 'habeo', show: 'habeō', l1: 'I have', pos: 'v', forms: { 'infinitive': 'habēre', 'he/she': 'habet', 'they': 'habent', 'perfect': 'habuī', 'supine': 'habitum' }, formsTitle: '2nd conjugation' },
      { id: 'la.delecto', l2: 'delecto', show: 'dēlectō', l1: 'I delight, I please', pos: 'v', alt1: ['I delight', 'I please'], forms: { 'infinitive': 'dēlectāre', 'he/she': 'dēlectat', 'they': 'dēlectant', 'perfect': 'dēlectāvī', 'supine': 'dēlectātum' }, note: 'The thing that pleases is the subject: rosae puellam dēlectant, the roses delight the girl (the girl likes roses).' },
      { id: 'la.taceo', l2: 'taceo', show: 'taceō', l1: 'I am silent, I say nothing', pos: 'v', alt1: ['I am silent', 'I keep quiet'], forms: { 'infinitive': 'tacēre', 'imperative sg.': 'tacē', 'imperative pl.': 'tacēte', 'perfect': 'tacuī', 'supine': 'tacitum' } },
      { id: 'la.pulcher', l2: 'pulcher', show: 'pulcher', l1: 'beautiful, handsome', pos: 'adj', alt1: ['beautiful', 'handsome', 'pretty'], forms: { 'm': 'pulcher', 'f': 'pulchra', 'n': 'pulchrum', 'm pl.': 'pulchrī' }, note: 'Masculine pulcher drops the -us; the other forms are pulchr-: pulchra, pulchrum.' },
      { id: 'la.solus', l2: 'solus', show: 'sōlus', l1: 'alone; only', pos: 'adj', alt1: ['alone', 'only', 'sole'], forms: { 'm': 'sōlus', 'f': 'sōla', 'n': 'sōlum' } },
      { id: 'la.ab', l2: 'ab', show: 'ab', l1: 'from, away from (+ ablative)', pos: 'prep', alt1: ['from', 'away from', 'by'], alt2: ['a'], note: 'ab before vowels, ā or ab before consonants. Later also "by" (agent) with passive verbs.' },
      { id: 'la.ex', l2: 'ex', show: 'ex', l1: 'out of, from (+ ablative)', pos: 'prep', alt1: ['out of', 'from'], alt2: ['e'], note: 'ex before vowels, ē or ex before consonants.' },
      { id: 'la.cum', l2: 'cum', show: 'cum', l1: 'with (+ ablative)', pos: 'prep', alt1: ['with'], note: 'With pronouns it is attached: mēcum, tēcum, with me, with you.' },
      { id: 'la.sine', l2: 'sine', show: 'sine', l1: 'without (+ ablative)', pos: 'prep', alt1: ['without'] },
      { id: 'la.ad', l2: 'ad', show: 'ad', l1: 'to, towards; at (+ accusative)', pos: 'prep', alt1: ['to', 'towards', 'at'] },
      { id: 'la.per', l2: 'per', show: 'per', l1: 'through; during (+ accusative)', pos: 'prep', alt1: ['through', 'during', 'by means of'] },
      { id: 'la.ibi', l2: 'ibi', show: 'ibi', l1: 'there (in that place)', pos: 'adv', alt1: ['there'] },
      { id: 'la.salve', l2: 'salve', show: 'salvē', l1: 'hello! (to one person)', pos: 'intj', alt1: ['hello', 'greetings', 'good day'], alt2: ['salvete'], note: 'Literally "be well". To several people: salvēte.' },
      { id: 'la.vale', l2: 'vale', show: 'valē', l1: 'goodbye! (to one person)', pos: 'intj', alt1: ['goodbye', 'farewell'], alt2: ['valete'], note: 'Literally "be strong". Plural valēte.' }
    ],
    sentences: [
      { id: 'la.a1.04.s01', l2: 'Iulius in magna villa habitat.', show: 'Iūlius in magnā vīllā habitat.', l1: 'Iulius lives in a big country house.', alt1: ['Iulius lives in a large villa.'], words: ['la.villa', 'la.habito', 'la.in'], gap: 'villa', gapHint: 'ablative after in', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s02', l2: 'Villa Iulii hortum pulchrum habet.', show: 'Vīlla Iūliī hortum pulchrum habet.', l1: "Iulius' villa has a beautiful garden.", alt1: ['The country house of Iulius has a beautiful garden.'], words: ['la.hortus', 'la.pulcher', 'la.habeo'], gap: 'habet' },
      { id: 'la.a1.04.s03', l2: 'In horto multae rosae sunt.', show: 'In hortō multae rosae sunt.', l1: 'There are many roses in the garden.', alt1: ['In the garden there are many roses.'], words: ['la.hortus', 'la.rosa'], gap: 'horto', gapHint: 'ablative singular', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s04', l2: 'Aemilia cum filia in horto est.', show: 'Aemilia cum fīliā in hortō est.', l1: 'Aemilia is in the garden with her daughter.', words: ['la.cum', 'la.filia', 'la.hortus'], gap: 'cum', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s05', l2: 'Iulia rosas amat; rosae puellam delectant.', show: 'Iūlia rosās amat; rosae puellam dēlectant.', l1: 'Iulia loves roses; the roses delight the girl.', alt1: ['Iulia loves roses; the girl likes the roses.'], words: ['la.rosa', 'la.delecto', 'la.amo'], gap: 'delectant' },
      { id: 'la.a1.04.s06', l2: 'Marcus ex atrio in hortum venit.', show: 'Mārcus ex ātriō in hortum venit.', l1: 'Marcus comes out of the hall into the garden.', words: ['la.ex', 'la.atrium', 'la.in', 'la.venio'], gap: 'hortum', gapHint: 'accusative: motion into', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s07', l2: 'Marcus solus in cubiculo dormit.', show: 'Mārcus sōlus in cubiculō dormit.', l1: 'Marcus is sleeping alone in the bedroom.', alt1: ['Marcus sleeps alone in his room.'], words: ['la.solus', 'la.cubiculum', 'la.dormio'], gap: 'solus' },
      { id: 'la.a1.04.s08', l2: 'Pueri per ostium in atrium veniunt.', show: 'Puerī per ōstium in ātrium veniunt.', l1: 'The boys come through the door into the hall.', words: ['la.per', 'la.ostium', 'la.atrium'], gap: 'per', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s09', l2: 'Salve, Marce! Ubi est pater tuus?', show: 'Salvē, Mārce! Ubi est pater tuus?', l1: 'Hello, Marcus! Where is your father?', words: ['la.salve', 'la.pater', 'la.tuus'], gap: 'Marce', gapHint: 'vocative', grammar: 'la.g.imperative-vocative' },
      { id: 'la.a1.04.s10', l2: 'Veni, Iulia! Mater vocat.', show: 'Venī, Iūlia! Māter vocat.', l1: 'Come, Iulia! Mother is calling.', words: ['la.venio', 'la.voco', 'la.mater'], gap: 'Veni', gapHint: 'imperative singular', grammar: 'la.g.imperative-vocative' },
      { id: 'la.a1.04.s11', l2: 'Tacete, pueri! Iulia dormit.', show: 'Tacēte, puerī! Iūlia dormit.', l1: 'Be quiet, boys! Iulia is sleeping.', alt1: ['Quiet, boys! Iulia is asleep.'], words: ['la.taceo', 'la.puer', 'la.dormio'], gap: 'Tacete', gapHint: 'imperative plural', grammar: 'la.g.imperative-vocative' },
      { id: 'la.a1.04.s12', l2: 'Ego in villa habito, non in oppido.', show: 'Ego in vīllā habitō, nōn in oppidō.', l1: 'I live in a country house, not in a town.', words: ['la.habito', 'la.villa', 'la.oppidum'], gap: 'habito', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s13', l2: 'Ubi est Davus? Ibi est, in cubiculo.', show: 'Ubi est Dāvus? Ibi est, in cubiculō.', l1: 'Where is Davus? He is there, in the bedroom.', words: ['la.ibi', 'la.cubiculum', 'la.ubi'], gap: 'Ibi' },
      { id: 'la.a1.04.s14', l2: 'Fenestra cubiculi magna est.', show: 'Fenestra cubiculī magna est.', l1: 'The window of the bedroom is big.', alt1: ['The bedroom window is large.'], words: ['la.fenestra', 'la.cubiculum'], gap: 'cubiculi', gapHint: 'genitive', grammar: 'la.g.genitive-1-2' },
      { id: 'la.a1.04.s15', l2: 'Rosa sine aqua pulchra non est.', show: 'Rosa sine aquā pulchra nōn est.', l1: 'A rose without water is not beautiful.', words: ['la.sine', 'la.aqua', 'la.pulcher', 'la.rosa'], gap: 'sine', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s16', l2: 'Vale, Aemilia! Vale, Iuli!', show: 'Valē, Aemilia! Valē, Iūlī!', l1: 'Goodbye, Aemilia! Goodbye, Iulius!', alt1: ['Farewell, Aemilia! Farewell, Iulius!'], words: ['la.vale'], gap: 'Iuli', gapHint: 'vocative of Iūlius', grammar: 'la.g.imperative-vocative' },
      { id: 'la.a1.04.s17', l2: 'Iulius ab oppido ad villam venit.', show: 'Iūlius ab oppidō ad vīllam venit.', l1: 'Iulius comes from the town to the villa.', words: ['la.ab', 'la.ad', 'la.oppidum', 'la.villa'], gap: 'ab', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s18', l2: 'Pueri cum servis in horto cantant.', show: 'Puerī cum servīs in hortō cantant.', l1: 'The boys are singing in the garden with the slaves.', words: ['la.cum', 'la.servus', 'la.canto'], gap: 'servis', gapHint: 'ablative plural', grammar: 'la.g.ablative-prepositions' },
      { id: 'la.a1.04.s19', l2: 'Tace, Marce, et veni ad me!', show: 'Tacē, Mārce, et venī ad mē!', l1: 'Be quiet, Marcus, and come to me!', words: ['la.taceo', 'la.venio', 'la.ad'], gap: 'Tace', gapHint: 'imperative singular', grammar: 'la.g.imperative-vocative' }
    ],
    dialogue: [
      { who: 'Aemilia', l2: 'Salve, Iuli! Ubi es?', l1: 'Hello, Iulius! Where are you?' },
      { who: 'Iulius', l2: 'Salve, Aemilia! In horto sum, cum Quinto.', l1: 'Hello, Aemilia! I am in the garden, with Quintus.' },
      { who: 'Aemilia', l2: 'Hortus noster pulcher est. Rosae me delectant.', l1: 'Our garden is beautiful. The roses delight me.' },
      { who: 'Iulius', l2: 'Ubi est Marcus? Non est in horto.', l1: 'Where is Marcus? He is not in the garden.' },
      { who: 'Aemilia', l2: 'In cubiculo est. Marce! Veni ex cubiculo in hortum!', l1: 'He is in the bedroom. Marcus! Come out of the bedroom into the garden!' },
      { who: 'Marcus', l2: 'Venio, mater! Sed Iulia me pulsat!', l1: 'I am coming, mother! But Iulia is hitting me!' },
      { who: 'Iulius', l2: 'Tacete, pueri! Venite ad me, et ambulate mecum per hortum.', l1: 'Be quiet, children! Come to me, and walk with me through the garden.' }
    ]
  },
  {
    id: 'la.a1.05',
    level: 'A1',
    title: 'Via Latina',
    intro: 'On the road from Rome: merchants, shepherds, sheep and dogs. You meet the third declension, the largest group of Latin nouns, with the irregular verb eo "I go" and prepositions of place.',
    grammar: [
      {
        id: 'la.g.decl-3',
        title: 'The third declension',
        body: 'Third-declension nouns have many different nominatives, so learn each with its genitive, which shows the stem: **pāstor, pāstōris; urbs, urbis; nōmen, nōminis**. Masculine and feminine share endings; neuters differ in the nominative and accusative.\n\n| | pāstor (m) | urbs (f) | nōmen (n) |\n|---|---|---|---|\n| nom. sg. | pāstor | urbs | nōmen |\n| acc. sg. | pāstōr**em** | urb**em** | nōmen |\n| gen. sg. | pāstōr**is** | urb**is** | nōmin**is** |\n| abl. sg. | pāstōr**e** | urb**e** | nōmin**e** |\n| nom./acc. pl. | pāstōr**ēs** | urb**ēs** | nōmin**a** |\n\nPlural endings: genitive **-um** (**pāstōrum**, but **urbium**), ablative **-ibus** (**pāstōribus**).\n\n- **Pāstor ovēs videt.** The shepherd sees the sheep.\n- **Nōmen pāstōris Iūlius est.** The shepherd\'s name is Iulius.',
        checks: [
          { q: 'Which is the accusative singular of "pāstor"?', options: ['pāstōris', 'pāstōrem', 'pāstōre'], answer: 1, why: 'The third-declension accusative singular ends in -em.' },
          { q: 'What does "Nōmen pāstōris Iūlius est" mean?', options: ['The shepherd is called Iulius', 'The shepherd sees Iulius'], answer: 0, why: 'pāstōris is genitive: "the name of the shepherd".' },
          { q: '"The shepherd sees the sheep (plural)": pāstor ___ videt.', options: ['ovis', 'ovem', 'ovēs'], answer: 2, why: 'Masculine and feminine plurals end in -ēs as subject and object.' }
        ]
      },
      {
        id: 'la.g.eo-prepositions-acc',
        title: 'eo "I go" and prepositions of place',
        body: 'The verb **eō, īre** "to go" is irregular but very common.\n\n| | singular | plural |\n|---|---|---|\n| 1st | eō | īmus |\n| 2nd | īs | ītis |\n| 3rd | it | eunt |\n\nWith the accusative: **ante** "in front of, before", **post** "behind, after", **inter** "between, among", **prope** "near", **ad** "to", **per** "through". With the ablative: **ab**, **ex**, **in**, **cum**, **sine**, and **procul ab** "far from".\n\n- **Canis post ovēs currit.** The dog runs behind the sheep.\n- **Inter montēs via est.** There is a road between the mountains.\n- **Vīlla procul ab urbe est.** The villa is far from the city.',
        checks: [
          { q: 'What does "eunt" mean?', options: ['he goes', 'they go', 'we go'], answer: 1, why: 'eunt is the they-form of eō, īre.' },
          { q: 'Which preposition takes the ablative?', options: ['post', 'inter', 'procul ab'], answer: 2, why: 'post and inter take the accusative; ab takes the ablative.' },
          { q: '"The dog runs behind the sheep": canis post ___ currit.', options: ['ovēs', 'ovibus'], answer: 0, why: 'post takes the accusative: ovēs.' }
        ]
      }
    ],
    items: [
      { id: 'la.via', l2: 'via', show: 'via', l1: 'road, way; street', pos: 'n', gender: 'f', alt1: ['road', 'way', 'street'] },
      { id: 'la.porta', l2: 'porta', show: 'porta', l1: 'gate (of a city or camp)', pos: 'n', gender: 'f', alt1: ['gate'], note: 'A city gate; the door of a house is ōstium or iānua.' },
      { id: 'la.murus', l2: 'murus', show: 'mūrus', l1: 'wall (of a city)', pos: 'n', gender: 'm', alt1: ['wall'], note: 'A defensive wall. The wall of a room is pariēs.' },
      { id: 'la.saccus', l2: 'saccus', show: 'saccus', l1: 'sack, bag', pos: 'n', gender: 'm', alt1: ['sack', 'bag'] },
      { id: 'la.umbra', l2: 'umbra', show: 'umbra', l1: 'shade; shadow', pos: 'n', gender: 'f', alt1: ['shade', 'shadow'] },
      { id: 'la.mercator', l2: 'mercator', show: 'mercātor', l1: 'merchant, trader', pos: 'n', gender: 'm', alt1: ['merchant', 'trader'], forms: { 'nom. sg.': 'mercātor', 'gen. sg.': 'mercātōris', 'acc. sg.': 'mercātōrem', 'nom. pl.': 'mercātōrēs' }, formsTitle: '3rd declension' },
      { id: 'la.homo', l2: 'homo', show: 'homō', l1: 'human being, person; man', pos: 'n', gender: 'm', alt1: ['person', 'human being', 'man', 'human'], forms: { 'nom. sg.': 'homō', 'gen. sg.': 'hominis', 'acc. sg.': 'hominem', 'nom. pl.': 'hominēs', 'gen. pl.': 'hominum' }, formsTitle: '3rd declension', note: 'A person of either sex; vir is specifically a man.' },
      { id: 'la.urbs', l2: 'urbs', show: 'urbs', l1: 'city', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'urbs', 'gen. sg.': 'urbis', 'acc. sg.': 'urbem', 'abl. sg.': 'urbe', 'nom. pl.': 'urbēs', 'gen. pl.': 'urbium' }, formsTitle: '3rd declension', note: 'Urbs alone, with a capital, means Rome.' },
      { id: 'la.pastor', l2: 'pastor', show: 'pāstor', l1: 'shepherd', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'pāstor', 'gen. sg.': 'pāstōris', 'acc. sg.': 'pāstōrem', 'abl. sg.': 'pāstōre', 'nom. pl.': 'pāstōrēs', 'abl. pl.': 'pāstōribus' }, formsTitle: '3rd declension' },
      { id: 'la.ovis', l2: 'ovis', show: 'ovis', l1: 'sheep', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'ovis', 'gen. sg.': 'ovis', 'acc. sg.': 'ovem', 'nom. pl.': 'ovēs', 'gen. pl.': 'ovium' } },
      { id: 'la.canis', l2: 'canis', show: 'canis', l1: 'dog', pos: 'n', gender: 'mf', forms: { 'nom. sg.': 'canis', 'gen. sg.': 'canis', 'acc. sg.': 'canem', 'nom. pl.': 'canēs', 'gen. pl.': 'canum' }, note: 'Masculine or feminine according to the animal. Genitive plural canum (an exception).' },
      { id: 'la.arbor', l2: 'arbor', show: 'arbor', l1: 'tree', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'arbor', 'gen. sg.': 'arboris', 'acc. sg.': 'arborem', 'nom. pl.': 'arborēs' }, note: 'Feminine, like most names of trees.' },
      { id: 'la.mons', l2: 'mons', show: 'mōns', l1: 'mountain, hill', pos: 'n', gender: 'm', alt1: ['mountain', 'hill'], forms: { 'nom. sg.': 'mōns', 'gen. sg.': 'montis', 'acc. sg.': 'montem', 'nom. pl.': 'montēs', 'gen. pl.': 'montium' } },
      { id: 'la.sol', l2: 'sol', show: 'sōl', l1: 'sun', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'sōl', 'gen. sg.': 'sōlis', 'acc. sg.': 'sōlem', 'abl. sg.': 'sōle' } },
      { id: 'la.ambulo', l2: 'ambulo', show: 'ambulō', l1: 'I walk', pos: 'v', forms: { 'infinitive': 'ambulāre', 'he/she': 'ambulat', 'they': 'ambulant', 'perfect': 'ambulāvī', 'supine': 'ambulātum' } },
      { id: 'la.porto', l2: 'porto', show: 'portō', l1: 'I carry', pos: 'v', forms: { 'infinitive': 'portāre', 'he/she': 'portat', 'they': 'portant', 'perfect': 'portāvī', 'supine': 'portātum' } },
      { id: 'la.eo', l2: 'eo', show: 'eō', l1: 'I go', pos: 'v', forms: { 'infinitive': 'īre', 'ego': 'eō', 'tū': 'īs', 'is/ea': 'it', 'nōs': 'īmus', 'vōs': 'ītis', 'eī/eae': 'eunt', 'perfect': 'iī', 'supine': 'itum' }, formsTitle: 'eō, īre: present', note: 'Irregular. Compounds: abeō go away, adeō go to, exeō go out, redeō go back.' },
      { id: 'la.timeo', l2: 'timeo', show: 'timeō', l1: 'I fear, I am afraid of', pos: 'v', alt1: ['I fear', 'I am afraid'], forms: { 'infinitive': 'timēre', 'he/she': 'timet', 'they': 'timent', 'perfect': 'timuī' } },
      { id: 'la.curro', l2: 'curro', show: 'currō', l1: 'I run', pos: 'v', forms: { 'infinitive': 'currere', 'he/she': 'currit', 'they': 'currunt', 'perfect': 'cucurrī', 'supine': 'cursum' }, formsTitle: '3rd conjugation' },
      { id: 'la.ante', l2: 'ante', show: 'ante', l1: 'in front of; before (+ accusative)', pos: 'prep', alt1: ['before', 'in front of'] },
      { id: 'la.post', l2: 'post', show: 'post', l1: 'behind; after (+ accusative)', pos: 'prep', alt1: ['after', 'behind'] },
      { id: 'la.inter', l2: 'inter', show: 'inter', l1: 'between, among (+ accusative)', pos: 'prep', alt1: ['between', 'among'] },
      { id: 'la.prope', l2: 'prope', show: 'prope', l1: 'near (+ accusative)', pos: 'prep', alt1: ['near', 'close to'], note: 'Also an adverb: "nearby".' },
      { id: 'la.procul', l2: 'procul', show: 'procul', l1: 'far away; far (from)', pos: 'adv', alt1: ['far', 'far away'], note: 'procul ab + ablative = far from.' }
    ],
    sentences: [
      { id: 'la.a1.05.s01', l2: 'Via Latina ab urbe Roma ad Capuam it.', show: 'Via Latīna ab urbe Rōmā ad Capuam it.', l1: 'The Via Latina goes from the city of Rome to Capua.', alt1: ['The Latin Road runs from the city of Rome to Capua.'], words: ['la.via', 'la.urbs', 'la.eo', 'la.ad'], gap: 'urbe', gapHint: 'ablative, 3rd declension', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s02', l2: 'Mercator saccos portat; servi saccos mercatoris portant.', show: 'Mercātor saccōs portat; servī saccōs mercātōris portant.', l1: "The merchant carries sacks; the slaves carry the merchant's sacks.", alt1: ['A merchant carries sacks; slaves carry the sacks of the merchant.'], words: ['la.mercator', 'la.saccus', 'la.porto'], gap: 'mercatoris', gapHint: 'genitive singular', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s03', l2: 'Homo in via ambulat; canis post hominem currit.', show: 'Homō in viā ambulat; canis post hominem currit.', l1: 'A man is walking on the road; a dog runs behind the man.', words: ['la.homo', 'la.ambulo', 'la.canis', 'la.post', 'la.curro'], gap: 'hominem', gapHint: 'accusative singular', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s04', l2: 'Pastor oves in monte videt.', show: 'Pāstor ovēs in monte videt.', l1: 'The shepherd sees the sheep on the mountain.', words: ['la.pastor', 'la.ovis', 'la.mons'], gap: 'oves', gapHint: 'accusative plural', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s05', l2: 'Canis ovem non timet; ovis canem timet.', show: 'Canis ovem nōn timet; ovis canem timet.', l1: 'The dog is not afraid of the sheep; the sheep is afraid of the dog.', alt1: ['The dog does not fear the sheep; the sheep fears the dog.'], words: ['la.canis', 'la.ovis', 'la.timeo'], gap: 'canem', gapHint: 'accusative', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s06', l2: 'Muri urbis Romae magni sunt.', show: 'Mūrī urbis Rōmae magnī sunt.', l1: 'The walls of the city of Rome are great.', alt1: ["Rome's city walls are big."], words: ['la.murus', 'la.urbs'], gap: 'urbis', gapHint: 'genitive', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s07', l2: 'Ante portam urbis multi homines sunt.', show: 'Ante portam urbis multī hominēs sunt.', l1: 'In front of the city gate there are many people.', alt1: ['There are many people before the gate of the city.'], words: ['la.ante', 'la.porta', 'la.homo'], gap: 'homines', gapHint: 'nominative plural', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s08', l2: 'Inter montes via est.', show: 'Inter montēs via est.', l1: 'There is a road between the mountains.', words: ['la.inter', 'la.mons', 'la.via'], gap: 'Inter', grammar: 'la.g.eo-prepositions-acc' },
      { id: 'la.a1.05.s09', l2: 'Prope arborem umbra est, et ibi pastor dormit.', show: 'Prope arborem umbra est, et ibi pāstor dormit.', l1: 'Near the tree there is shade, and there the shepherd sleeps.', words: ['la.prope', 'la.arbor', 'la.umbra', 'la.pastor'], gap: 'Prope', grammar: 'la.g.eo-prepositions-acc' },
      { id: 'la.a1.05.s10', l2: 'Villa Iulii procul ab urbe est.', show: 'Vīlla Iūliī procul ab urbe est.', l1: "Iulius' villa is far from the city.", alt1: ['The country house of Iulius is far away from the city.'], words: ['la.procul', 'la.ab', 'la.urbs'], gap: 'procul', grammar: 'la.g.eo-prepositions-acc' },
      { id: 'la.a1.05.s11', l2: 'Ego ad urbem eo; tu in villa es.', show: 'Ego ad urbem eō; tū in vīllā es.', l1: 'I am going to the city; you are at the villa.', words: ['la.eo', 'la.urbs', 'la.ad'], gap: 'eo', gapHint: 'I go', grammar: 'la.g.eo-prepositions-acc' },
      { id: 'la.a1.05.s12', l2: 'Mercatores cum saccis ad portam urbis eunt.', show: 'Mercātōrēs cum saccīs ad portam urbis eunt.', l1: 'The merchants go with their sacks to the city gate.', words: ['la.mercator', 'la.saccus', 'la.porta', 'la.eo'], gap: 'eunt', gapHint: 'they go', grammar: 'la.g.eo-prepositions-acc' },
      { id: 'la.a1.05.s13', l2: 'Pastor et canis post oves ambulant.', show: 'Pāstor et canis post ovēs ambulant.', l1: 'The shepherd and the dog walk behind the sheep.', words: ['la.post', 'la.ovis', 'la.ambulo'], gap: 'post', grammar: 'la.g.eo-prepositions-acc' },
      { id: 'la.a1.05.s14', l2: 'Marcus timet, quia canis magnus post puerum currit.', show: 'Mārcus timet, quia canis magnus post puerum currit.', l1: 'Marcus is afraid, because a big dog is running after the boy.', words: ['la.timeo', 'la.canis', 'la.curro', 'la.quia'], gap: 'currit' },
      { id: 'la.a1.05.s15', l2: 'Oves pastorem non timent; pastor oves amat.', show: 'Ovēs pāstōrem nōn timent; pāstor ovēs amat.', l1: 'The sheep do not fear the shepherd; the shepherd loves his sheep.', words: ['la.ovis', 'la.pastor', 'la.timeo'], gap: 'timent' },
      { id: 'la.a1.05.s16', l2: 'Quid est nomen pastoris? Nomen pastoris Corydon est.', show: 'Quid est nōmen pāstōris? Nōmen pāstōris Corydōn est.', l1: "What is the shepherd's name? The shepherd's name is Corydon.", alt1: ['What is the name of the shepherd? The name of the shepherd is Corydon.'], words: ['la.nomen', 'la.pastor', 'la.quid'], gap: 'pastoris', gapHint: 'genitive', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s17', l2: 'In umbra arboris homo dormit; sol magnus est.', show: 'In umbrā arboris homō dormit; sōl magnus est.', l1: 'A man is sleeping in the shade of the tree; the sun is strong.', alt1: ['In the shade of a tree a man sleeps; the sun is big.'], words: ['la.umbra', 'la.arbor', 'la.sol', 'la.homo'], gap: 'arboris', gapHint: 'genitive', grammar: 'la.g.decl-3' },
      { id: 'la.a1.05.s18', l2: 'Davus saccum magnum per viam portat.', show: 'Dāvus saccum magnum per viam portat.', l1: 'Davus carries a big sack along the road.', alt1: ['Davus is carrying a large sack through the street.'], words: ['la.saccus', 'la.per', 'la.via', 'la.porto'], gap: 'portat' },
      { id: 'la.a1.05.s19', l2: 'Quo is? Ad montem eo, ubi oves meae sunt.', show: 'Quō īs? Ad montem eō, ubi ovēs meae sunt.', l1: 'Where are you going? I am going to the mountain, where my sheep are.', words: ['la.eo', 'la.mons', 'la.ovis', 'la.ubi'], gap: 'is', gapHint: 'you go', grammar: 'la.g.eo-prepositions-acc' }
    ],
    dialogue: [
      { who: 'Mercator', l2: 'Salve, pastor! Quo is cum ovibus tuis?', l1: 'Hello, shepherd! Where are you going with your sheep?' },
      { who: 'Pastor', l2: 'Salve! Ad montem eo. Ibi arbores et umbra sunt.', l1: 'Hello! I am going to the mountain. There are trees and shade there.' },
      { who: 'Mercator', l2: 'Ego ad urbem eo. Saccos meos ad portam Romae porto.', l1: 'I am going to the city. I am carrying my sacks to the gate of Rome.' },
      { who: 'Pastor', l2: 'Quid est in saccis tuis?', l1: 'What is in your sacks?' },
      { who: 'Mercator', l2: 'Rosae ex horto meo. Homines in urbe rosas amant.', l1: 'Roses from my garden. People in the city love roses.' },
      { who: 'Pastor', l2: 'Timesne canem meum? Canis meus bonus est, mercatores non pulsat!', l1: 'Are you afraid of my dog? My dog is good, he does not attack merchants!' },
      { who: 'Mercator', l2: 'Non timeo. Vale, pastor!', l1: 'I am not afraid. Goodbye, shepherd!' }
    ]
  },
  {
    id: 'la.a1.06',
    level: 'A1',
    title: 'Verba et personae',
    intro: 'Now the whole present tense: I, you, we, you all, in every conjugation, with the personal pronouns. From here on you can talk about yourself and ask other people what they are doing.',
    grammar: [
      {
        id: 'la.g.present-full',
        title: 'The present tense in all persons',
        body: 'Every verb uses the same personal endings; only the vowel before them changes.\n\n| | singular | plural |\n|---|---|---|\n| I / we | **-ō** | **-mus** |\n| you | **-s** | **-tis** |\n| he, she, it / they | **-t** | **-nt** |\n\n- 1st: **amō, amās, amat, amāmus, amātis, amant**\n- 2nd: **moneō, monēs, monet, monēmus, monētis, monent**\n- 3rd: **dīcō, dīcis, dīcit, dīcimus, dīcitis, dīcunt**\n- 4th: **audiō, audīs, audit, audīmus, audītis, audiunt**\n\nVerbs like **capiō** mix the 3rd and 4th: **capiō, capis, capit, capimus, capitis, capiunt**.\n\n- **Quid dīcis?** What are you saying?\n- **Puer patrem audīre dēbet.** The boy must listen to his father. (**dēbeō** "I must" takes an infinitive)',
        checks: [
          { q: 'What does "labōrāmus" mean?', options: ['you work', 'we work', 'they work'], answer: 1, why: '-mus is the "we" ending.' },
          { q: '"You (one person) are drinking wine": vīnum ___.', options: ['bibis', 'bibitis', 'bibit'], answer: 0, why: '-s is "you" singular; -tis is plural.' },
          { q: 'Pick the right form: "puerī ___" (the boys take).', options: ['capunt', 'capent', 'capiunt'], answer: 2, why: 'capiō mixes 3rd and 4th: the they-form is capiunt.' }
        ]
      },
      {
        id: 'la.g.personal-pronouns',
        title: 'Personal pronouns',
        body: 'Pronouns are used as subject only for emphasis (**ego labōrō, tū dormīs**); as objects they are needed.\n\n| | subject | object | to / for |\n|---|---|---|---|\n| I | ego | mē | mihi |\n| you | tū | tē | tibi |\n| we | nōs | nōs | nōbīs |\n| you (pl.) | vōs | vōs | vōbīs |\n\nThe ablative is **mē, tē, nōbīs, vōbīs**; **cum** is attached to it: **mēcum, tēcum, nōbīscum**.\n\n- **Vidēsne mē?** Do you see me?\n- **Māter nōs monet.** Mother warns us.\n- **Venī mēcum!** Come with me!\n\n> **vōs** is always plural: one person is **tū**, however important.',
        checks: [
          { q: '"Do you see me?"', options: ['Vidēsne ego?', 'Vidēsne mē?'], answer: 1, why: 'The object form of ego is mē.' },
          { q: '"Come with me!"', options: ['Venī cum ego!', 'Venī mihi!', 'Venī mēcum!'], answer: 2, why: 'cum is attached to the ablative: mēcum.' },
          { q: '"Mother warns us": māter ___ monet.', options: ['nōs', 'vōs', 'nōbīs'], answer: 0, why: 'nōs is the object form of "we"; nōbīs is "to us".' }
        ]
      }
    ],
    items: [
      { id: 'la.nos', l2: 'nos', show: 'nōs', l1: 'we; us', pos: 'pron', alt1: ['we', 'us'], forms: { 'nom.': 'nōs', 'acc.': 'nōs', 'dat.': 'nōbīs', 'abl.': 'nōbīs' } },
      { id: 'la.vos', l2: 'vos', show: 'vōs', l1: 'you (plural)', pos: 'pron', alt1: ['you', 'you all'], forms: { 'nom.': 'vōs', 'acc.': 'vōs', 'dat.': 'vōbīs', 'abl.': 'vōbīs' } },
      { id: 'la.me', l2: 'me', show: 'mē', l1: 'me', pos: 'pron', note: 'Accusative and ablative of ego. Dative is mihi.' },
      { id: 'la.te', l2: 'te', show: 'tē', l1: 'you (singular object)', pos: 'pron', alt1: ['you'], note: 'Accusative and ablative of tū. Dative is tibi.' },
      { id: 'la.dico', l2: 'dico', show: 'dīcō', l1: 'I say, I tell', pos: 'v', alt1: ['I say', 'I tell', 'I speak'], forms: { 'infinitive': 'dīcere', 'tū': 'dīcis', 'is/ea': 'dīcit', 'nōs': 'dīcimus', 'vōs': 'dīcitis', 'eī': 'dīcunt', 'perfect': 'dīxī', 'supine': 'dictum' }, formsTitle: '3rd conjugation', note: 'Imperative dīc! (no final -e).' },
      { id: 'la.facio', l2: 'facio', show: 'faciō', l1: 'I make, I do', pos: 'v', alt1: ['I make', 'I do'], forms: { 'infinitive': 'facere', 'tū': 'facis', 'is/ea': 'facit', 'nōs': 'facimus', 'vōs': 'facitis', 'eī': 'faciunt', 'perfect': 'fēcī', 'supine': 'factum' }, formsTitle: '3rd conjugation -iō', note: 'Imperative fac! Quid facis? = What are you doing?' },
      { id: 'la.scribo', l2: 'scribo', show: 'scrībō', l1: 'I write', pos: 'v', forms: { 'infinitive': 'scrībere', 'tū': 'scrībis', 'is/ea': 'scrībit', 'nōs': 'scrībimus', 'vōs': 'scrībitis', 'eī': 'scrībunt', 'perfect': 'scrīpsī', 'supine': 'scrīptum' }, formsTitle: '3rd conjugation' },
      { id: 'la.lego', l2: 'lego', show: 'legō', l1: 'I read; I gather', pos: 'v', alt1: ['I read'], forms: { 'infinitive': 'legere', 'tū': 'legis', 'is/ea': 'legit', 'nōs': 'legimus', 'vōs': 'legitis', 'eī': 'legunt', 'perfect': 'lēgī', 'supine': 'lēctum' }, formsTitle: '3rd conjugation' },
      { id: 'la.laboro', l2: 'laboro', show: 'labōrō', l1: 'I work; I toil', pos: 'v', alt1: ['I work'], forms: { 'infinitive': 'labōrāre', 'tū': 'labōrās', 'is/ea': 'labōrat', 'nōs': 'labōrāmus', 'vōs': 'labōrātis', 'eī': 'labōrant', 'perfect': 'labōrāvī', 'supine': 'labōrātum' }, formsTitle: '1st conjugation' },
      { id: 'la.disco', l2: 'disco', show: 'discō', l1: 'I learn', pos: 'v', forms: { 'infinitive': 'discere', 'is/ea': 'discit', 'eī': 'discunt', 'perfect': 'didicī' }, note: 'No supine. "To teach" is docēre.' },
      { id: 'la.bibo', l2: 'bibo', show: 'bibō', l1: 'I drink', pos: 'v', forms: { 'infinitive': 'bibere', 'tū': 'bibis', 'is/ea': 'bibit', 'eī': 'bibunt', 'perfect': 'bibī' } },
      { id: 'la.ludo', l2: 'ludo', show: 'lūdō', l1: 'I play', pos: 'v', forms: { 'infinitive': 'lūdere', 'tū': 'lūdis', 'is/ea': 'lūdit', 'eī': 'lūdunt', 'perfect': 'lūsī', 'supine': 'lūsum' } },
      { id: 'la.capio', l2: 'capio', show: 'capiō', l1: 'I take; I capture', pos: 'v', alt1: ['I take', 'I seize', 'I capture'], forms: { 'infinitive': 'capere', 'tū': 'capis', 'is/ea': 'capit', 'nōs': 'capimus', 'vōs': 'capitis', 'eī': 'capiunt', 'perfect': 'cēpī', 'supine': 'captum' }, formsTitle: '3rd conjugation -iō' },
      { id: 'la.moneo', l2: 'moneo', show: 'moneō', l1: 'I warn; I advise', pos: 'v', alt1: ['I warn', 'I advise', 'I remind'], forms: { 'infinitive': 'monēre', 'tū': 'monēs', 'is/ea': 'monet', 'nōs': 'monēmus', 'vōs': 'monētis', 'eī': 'monent', 'perfect': 'monuī', 'supine': 'monitum' }, formsTitle: '2nd conjugation' },
      { id: 'la.debeo', l2: 'debeo', show: 'dēbeō', l1: 'I must, I ought; I owe', pos: 'v', alt1: ['I must', 'I ought', 'I owe', 'I have to'], forms: { 'infinitive': 'dēbēre', 'tū': 'dēbēs', 'is/ea': 'dēbet', 'eī': 'dēbent', 'perfect': 'dēbuī', 'supine': 'dēbitum' }, note: 'Followed by an infinitive: labōrāre dēbeō, I must work.' },
      { id: 'la.liber.n', l2: 'liber', show: 'liber', l1: 'book', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'liber', 'gen. sg.': 'librī', 'acc. sg.': 'librum', 'nom. pl.': 'librī' }, note: 'Second declension like puer, but drops the e: librī. Not to be confused with līber, "free" (long ī).' },
      { id: 'la.vinum', l2: 'vinum', show: 'vīnum', l1: 'wine', pos: 'n', gender: 'n' },
      { id: 'la.cibus', l2: 'cibus', show: 'cibus', l1: 'food', pos: 'n', gender: 'm' },
      { id: 'la.panis', l2: 'panis', show: 'pānis', l1: 'bread', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'pānis', 'gen. sg.': 'pānis', 'acc. sg.': 'pānem', 'nom. pl.': 'pānēs' } },
      { id: 'la.bonus', l2: 'bonus', show: 'bonus', l1: 'good', pos: 'adj', forms: { 'm': 'bonus', 'f': 'bona', 'n': 'bonum' } },
      { id: 'la.malus', l2: 'malus', show: 'malus', l1: 'bad; evil', pos: 'adj', alt1: ['bad', 'evil', 'wicked'], forms: { 'm': 'malus', 'f': 'mala', 'n': 'malum' } },
      { id: 'la.bene', l2: 'bene', show: 'bene', l1: 'well', pos: 'adv', note: 'Adverb of bonus. Both e are short.' },
      { id: 'la.male', l2: 'male', show: 'male', l1: 'badly', pos: 'adv', note: 'Adverb of malus.' },
      { id: 'la.semper', l2: 'semper', show: 'semper', l1: 'always', pos: 'adv' },
      { id: 'la.numquam', l2: 'numquam', show: 'numquam', l1: 'never', pos: 'adv' },
      { id: 'la.cotidie', l2: 'cotidie', show: 'cotīdiē', l1: 'every day, daily', pos: 'adv', alt1: ['every day', 'daily'], alt2: ['quotidie'], note: 'Also spelt quotīdiē.' }
    ],
    sentences: [
      { id: 'la.a1.06.s01', l2: 'Quid facis, Marce? Librum lego.', show: 'Quid facis, Mārce? Librum legō.', l1: 'What are you doing, Marcus? I am reading a book.', words: ['la.facio', 'la.liber.n', 'la.lego'], gap: 'facis', gapHint: 'you (sg.)', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s02', l2: 'Nos in horto laboramus, vos in villa dormitis.', show: 'Nōs in hortō labōrāmus, vōs in vīllā dormītis.', l1: 'We are working in the garden, you are sleeping in the house.', words: ['la.nos', 'la.vos', 'la.laboro', 'la.dormio'], gap: 'laboramus', gapHint: 'we', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s03', l2: 'Ego panem et aquam capio, tu vinum bibis.', show: 'Ego pānem et aquam capiō, tū vīnum bibis.', l1: 'I take bread and water, you drink wine.', words: ['la.panis', 'la.capio', 'la.vinum', 'la.bibo'], gap: 'bibis', gapHint: 'you (sg.)', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s04', l2: 'Pueri in via ludunt, puellae in horto cantant.', show: 'Puerī in viā lūdunt, puellae in hortō cantant.', l1: 'The boys are playing in the street, the girls are singing in the garden.', words: ['la.ludo', 'la.via', 'la.canto'], gap: 'ludunt', gapHint: 'they, 3rd conjugation', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s05', l2: 'Quintus bene discit, Marcus male discit.', show: 'Quīntus bene discit, Mārcus male discit.', l1: 'Quintus learns well, Marcus learns badly.', words: ['la.bene', 'la.male', 'la.disco'], gap: 'discit' },
      { id: 'la.a1.06.s06', l2: 'Cur non respondes? Te interrogo!', show: 'Cūr nōn respondēs? Tē interrogō!', l1: 'Why do you not answer? I am asking you!', alt1: ["Why don't you reply? I'm asking you a question!"], words: ['la.respondeo', 'la.te', 'la.interrogo'], gap: 'respondes', gapHint: 'you (sg.), 2nd conjugation', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s07', l2: 'Servi semper laborant, domini numquam laborant.', show: 'Servī semper labōrant, dominī numquam labōrant.', l1: 'Slaves always work, masters never work.', words: ['la.semper', 'la.numquam', 'la.laboro'], gap: 'numquam' },
      { id: 'la.a1.06.s08', l2: 'Quid dicis? Non te audio.', show: 'Quid dīcis? Nōn tē audiō.', l1: 'What are you saying? I cannot hear you.', alt1: ['What do you say? I do not hear you.'], words: ['la.dico', 'la.te', 'la.audio'], gap: 'dicis', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s09', l2: 'Puer patrem audire debet.', show: 'Puer patrem audīre dēbet.', l1: 'A boy must listen to his father.', alt1: ['A boy ought to obey his father.', 'The boy has to listen to his father.'], words: ['la.debeo', 'la.audio', 'la.pater'], gap: 'debet', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s10', l2: 'Ego vinum non bibo; aquam bibo.', show: 'Ego vīnum nōn bibō; aquam bibō.', l1: 'I do not drink wine; I drink water.', words: ['la.bibo', 'la.vinum', 'la.aqua'], gap: 'bibo', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s11', l2: 'Videsne me? Hic sum, in horto.', show: 'Vidēsne mē? Hīc sum, in hortō.', l1: 'Do you see me? I am here, in the garden.', words: ['la.video', 'la.me', 'la.hic.adv'], gap: 'me', grammar: 'la.g.personal-pronouns' },
      { id: 'la.a1.06.s12', l2: 'Vos pueri improbi estis! Cur matrem non auditis?', show: 'Vōs puerī improbī estis! Cūr mātrem nōn audītis?', l1: 'You are naughty boys! Why do you not listen to your mother?', words: ['la.vos', 'la.improbus', 'la.audio', 'la.sum'], gap: 'auditis', gapHint: 'you (pl.)', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s13', l2: 'Mater nos monet: “Bene discite, pueri!”', show: 'Māter nōs monet: “Bene discite, puerī!”', l1: 'Mother warns us: “Learn well, boys!”', alt1: ['Mother tells us: “Study well, children!”'], words: ['la.moneo', 'la.nos', 'la.disco', 'la.bene'], gap: 'monet' },
      { id: 'la.a1.06.s14', l2: 'Cotidie servi aquam ex fluvio portant.', show: 'Cotīdiē servī aquam ex fluviō portant.', l1: 'Every day the slaves carry water from the river.', words: ['la.cotidie', 'la.porto', 'la.fluvius', 'la.ex'], gap: 'Cotidie' },
      { id: 'la.a1.06.s15', l2: 'Librum capio et lego.', show: 'Librum capiō et legō.', l1: 'I take the book and read.', alt1: ['I pick up the book and read it.'], words: ['la.capio', 'la.lego', 'la.liber.n'], gap: 'capio', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s16', l2: 'Nos te amamus, mater, et tu nos amas.', show: 'Nōs tē amāmus, māter, et tū nōs amās.', l1: 'We love you, mother, and you love us.', words: ['la.nos', 'la.te', 'la.amo'], gap: 'amamus', gapHint: 'we', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s17', l2: 'Quid scribis, Iulia? Nomen meum scribo.', show: 'Quid scrībis, Iūlia? Nōmen meum scrībō.', l1: 'What are you writing, Iulia? I am writing my name.', words: ['la.scribo', 'la.nomen'], gap: 'scribis', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s18', l2: 'Quid facitis, pueri? Ludimus!', show: 'Quid facitis, puerī? Lūdimus!', l1: 'What are you doing, boys? We are playing!', words: ['la.facio', 'la.ludo'], gap: 'facitis', gapHint: 'you (pl.)', grammar: 'la.g.present-full' },
      { id: 'la.a1.06.s19', l2: 'Cibus bonus me delectat; servus malus dominum non audit.', show: 'Cibus bonus mē dēlectat; servus malus dominum nōn audit.', l1: 'Good food pleases me; a bad slave does not obey his master.', words: ['la.cibus', 'la.bonus', 'la.malus', 'la.me'], gap: 'bonus' },
      { id: 'la.a1.06.s20', l2: 'Debetis panem et vinum ad villam portare.', show: 'Dēbētis pānem et vīnum ad vīllam portāre.', l1: 'You must carry the bread and wine to the villa.', alt1: ['You have to bring bread and wine to the house.'], words: ['la.debeo', 'la.panis', 'la.porto'], gap: 'Debetis', gapHint: 'you (pl.)', grammar: 'la.g.present-full' }
    ],
    dialogue: [
      { who: 'Iulius', l2: 'Quid facitis, pueri? Cur non discitis?', l1: 'What are you doing, boys? Why are you not studying?' },
      { who: 'Marcus', l2: 'Ludimus, pater. Cotidie discimus, hodie ludimus.', l1: 'We are playing, father. Every day we study, today we play.' },
      { who: 'Iulius', l2: 'Quintus librum legit. Tu quoque legere debes, Marce.', l1: 'Quintus is reading a book. You too must read, Marcus.' },
      { who: 'Marcus', l2: 'Legere non amo. Ludere amo!', l1: 'I do not like reading. I like playing!' },
      { who: 'Iulius', l2: 'Puer improbus es. Audi me: cape librum et lege!', l1: 'You are a naughty boy. Listen to me: take the book and read!' },
      { who: 'Marcus', l2: 'Bene, pater. Librum capio et lego. Sed Quintus me semper videt et ridet!', l1: 'All right, father. I am taking the book and reading. But Quintus always watches me and laughs!' },
      { who: 'Quintus', l2: 'Non rideo! Ego bene disco, tu male discis.', l1: 'I am not laughing! I learn well, you learn badly.' }
    ]
  },
  {
    id: 'la.a1.07',
    level: 'A1',
    title: 'Ludus et numeri',
    intro: 'At school with the teacher: giving, showing and telling with the dative case, counting from one to ten, a hundred and a thousand, and asking "how many?".',
    grammar: [
      {
        id: 'la.g.dative',
        title: 'The dative: to whom?',
        body: 'The dative marks the person something is given, said or shown **to**.\n\n| | 1st | 2nd | 3rd |\n|---|---|---|---|\n| dat. sg. | puell**ae** | serv**ō** | pāstōr**ī** |\n| dat. pl. | puell**īs** | serv**īs** | pāstōr**ibus** |\n\nThe dative plural always looks like the ablative plural; context decides. Pronouns: **mihi, tibi, nōbīs, vōbīs**.\n\n- **Iūlius fīliō librum dat.** Iulius gives his son a book.\n- **Magister discipulīs litterās mōnstrat.** The teacher shows the pupils the letters.\n- **Dā mihi stilum!** Give me the pen!\n\nVerbs of giving (**dō**), saying (**dīcō, respondeō, nārrō**) and showing (**mōnstrō**) take a dative.',
        checks: [
          { q: '"Iulius gives his son a book": Iūlius ___ librum dat.', options: ['fīlium', 'fīliō', 'fīliī'], answer: 1, why: 'The person given to stands in the dative: -ō.' },
          { q: '"Give me the pen!"', options: ['Dā mihi stilum!', 'Dā mē stilum!'], answer: 0, why: 'mihi is the dative, "to me".' },
          { q: 'Which is the dative plural of "puella"?', options: ['puellās', 'puellārum', 'puellīs'], answer: 2, why: 'Dative plural -īs, the same as the ablative plural.' }
        ]
      },
      {
        id: 'la.g.numerals-1-10',
        title: 'Numerals 1–10, 100, 1000',
        body: '| 1 | ūnus | 6 | sex |\n|---|---|---|---|\n| 2 | duo | 7 | septem |\n| 3 | trēs | 8 | octō |\n| 4 | quattuor | 9 | novem |\n| 5 | quīnque | 10 | decem |\n\nOnly 1–3 change their endings to match the noun: **ūnus, ūna, ūnum**; **duo, duae, duo**; **trēs, trēs, tria**. From 4 upwards, and **centum** 100 and **mīlle** 1000, the number never changes.\n\n- **ūna puella, ūnus puer, ūnum oppidum** one girl, one boy, one town\n- **duae puellae, duo puerī, tria oppida** two girls, two boys, three towns\n- **Quot discipulī in lūdō sunt? Decem discipulī.** How many pupils are at school? Ten pupils.',
        checks: [
          { q: '"Two girls"?', options: ['duo puellae', 'duae puellae'], answer: 1, why: 'duo changes its ending: duae is feminine.' },
          { q: '"Three towns"?', options: ['tria oppida', 'trēs oppida'], answer: 0, why: 'The neuter of trēs is tria.' },
          { q: 'Which numeral changes to match its noun?', options: ['quīnque', 'centum', 'ūnus'], answer: 2, why: 'Only 1–3 decline; from 4 upwards the number never changes.' }
        ]
      }
    ],
    items: [
      { id: 'la.magister', l2: 'magister', show: 'magister', l1: 'teacher, schoolmaster', pos: 'n', gender: 'm', alt1: ['teacher', 'master', 'schoolmaster'], forms: { 'nom. sg.': 'magister', 'gen. sg.': 'magistrī', 'dat. sg.': 'magistrō', 'acc. sg.': 'magistrum', 'nom. pl.': 'magistrī' }, note: 'Second declension like liber: magistrī.' },
      { id: 'la.discipulus', l2: 'discipulus', show: 'discipulus', l1: 'pupil, student', pos: 'n', gender: 'm', alt1: ['pupil', 'student', 'disciple'], forms: { 'nom. sg.': 'discipulus', 'dat. sg.': 'discipulō', 'nom. pl.': 'discipulī', 'dat. pl.': 'discipulīs' } },
      { id: 'la.ludus', l2: 'ludus', show: 'lūdus', l1: 'school; game, play', pos: 'n', gender: 'm', alt1: ['school', 'game'], note: 'The elementary school was a lūdus, "play"; the plural lūdī means public games.' },
      { id: 'la.tabula', l2: 'tabula', show: 'tabula', l1: 'writing tablet; board', pos: 'n', gender: 'f', alt1: ['tablet', 'board', 'writing tablet'], note: 'A wax-covered wooden tablet, written on with a stilus.' },
      { id: 'la.stilus', l2: 'stilus', show: 'stilus', l1: 'pen, stylus (for writing on wax)', pos: 'n', gender: 'm', alt1: ['stylus', 'pen'] },
      { id: 'la.littera', l2: 'littera', show: 'littera', l1: 'letter (of the alphabet)', pos: 'n', gender: 'f', alt1: ['letter'], note: 'Plural litterae also means "a letter (epistle)" and "literature, learning".' },
      { id: 'la.numerus', l2: 'numerus', show: 'numerus', l1: 'number', pos: 'n', gender: 'm' },
      { id: 'la.fabula', l2: 'fabula', show: 'fābula', l1: 'story, tale', pos: 'n', gender: 'f', alt1: ['story', 'tale', 'fable'] },
      { id: 'la.do', l2: 'do', show: 'dō', l1: 'I give', pos: 'v', forms: { 'infinitive': 'dare', 'tū': 'dās', 'is/ea': 'dat', 'nōs': 'damus', 'vōs': 'datis', 'eī': 'dant', 'perfect': 'dedī', 'supine': 'datum' }, formsTitle: 'dō, dare: present', note: 'The a is short in dare, damus, datis, datum (unlike other 1st-conjugation verbs).' },
      { id: 'la.doceo', l2: 'doceo', show: 'doceō', l1: 'I teach', pos: 'v', forms: { 'infinitive': 'docēre', 'is/ea': 'docet', 'eī': 'docent', 'perfect': 'docuī', 'supine': 'doctum' }, note: 'Takes two accusatives: puerōs litterās doceō, I teach the boys their letters.' },
      { id: 'la.monstro', l2: 'monstro', show: 'mōnstrō', l1: 'I show, I point out', pos: 'v', alt1: ['I show', 'I point out'], forms: { 'infinitive': 'mōnstrāre', 'is/ea': 'mōnstrat', 'eī': 'mōnstrant', 'perfect': 'mōnstrāvī', 'supine': 'mōnstrātum' } },
      { id: 'la.narro', l2: 'narro', show: 'nārrō', l1: 'I tell (a story), I relate', pos: 'v', alt1: ['I tell', 'I relate', 'I narrate'], forms: { 'infinitive': 'nārrāre', 'is/ea': 'nārrat', 'eī': 'nārrant', 'perfect': 'nārrāvī', 'supine': 'nārrātum' } },
      { id: 'la.de', l2: 'de', show: 'dē', l1: 'about, concerning; down from (+ ablative)', pos: 'prep', alt1: ['about', 'concerning', 'down from', 'from'] },
      { id: 'la.quot', l2: 'quot', show: 'quot', l1: 'how many?', pos: 'adj', alt1: ['how many'], note: 'Indeclinable. Also "as many as" in correlation with tot.' },
      { id: 'la.unus', l2: 'unus', show: 'ūnus', l1: 'one', pos: 'num', forms: { 'm': 'ūnus', 'f': 'ūna', 'n': 'ūnum', 'gen.': 'ūnīus', 'dat.': 'ūnī' } },
      { id: 'la.duo', l2: 'duo', show: 'duo', l1: 'two', pos: 'num', forms: { 'm': 'duo', 'f': 'duae', 'n': 'duo', 'acc. m': 'duōs', 'gen. m': 'duōrum', 'dat./abl.': 'duōbus' } },
      { id: 'la.tres', l2: 'tres', show: 'trēs', l1: 'three', pos: 'num', forms: { 'm/f': 'trēs', 'n': 'tria', 'gen.': 'trium', 'dat./abl.': 'tribus' } },
      { id: 'la.quattuor', l2: 'quattuor', show: 'quattuor', l1: 'four', pos: 'num' },
      { id: 'la.quinque', l2: 'quinque', show: 'quīnque', l1: 'five', pos: 'num' },
      { id: 'la.sex', l2: 'sex', show: 'sex', l1: 'six', pos: 'num' },
      { id: 'la.septem', l2: 'septem', show: 'septem', l1: 'seven', pos: 'num' },
      { id: 'la.octo', l2: 'octo', show: 'octō', l1: 'eight', pos: 'num' },
      { id: 'la.novem', l2: 'novem', show: 'novem', l1: 'nine', pos: 'num' },
      { id: 'la.decem', l2: 'decem', show: 'decem', l1: 'ten', pos: 'num' },
      { id: 'la.centum', l2: 'centum', show: 'centum', l1: 'a hundred', pos: 'num', alt1: ['hundred', 'one hundred'] },
      { id: 'la.mille', l2: 'mille', show: 'mīlle', l1: 'a thousand', pos: 'num', alt1: ['thousand', 'one thousand'], note: 'Indeclinable in the singular; the plural mīlia is a neuter noun with the genitive: duo mīlia servōrum.' }
    ],
    sentences: [
      { id: 'la.a1.07.s01', l2: 'Magister discipulis litteras monstrat.', show: 'Magister discipulīs litterās mōnstrat.', l1: 'The teacher shows the pupils the letters.', alt1: ['The teacher shows the letters to the pupils.'], words: ['la.magister', 'la.discipulus', 'la.littera', 'la.monstro'], gap: 'discipulis', gapHint: 'dative plural', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s02', l2: 'Quot discipuli in ludo sunt? Tres discipuli: Marcus, Titus et Sextus.', show: 'Quot discipulī in lūdō sunt? Trēs discipulī: Mārcus, Titus et Sextus.', l1: 'How many pupils are in the school? Three pupils: Marcus, Titus and Sextus.', words: ['la.quot', 'la.ludus', 'la.tres', 'la.discipulus'], gap: 'Quot', grammar: 'la.g.numerals-1-10' },
      { id: 'la.a1.07.s03', l2: 'Iulius filio librum dat.', show: 'Iūlius fīliō librum dat.', l1: 'Iulius gives his son a book.', alt1: ['Iulius gives a book to his son.'], words: ['la.do', 'la.filius', 'la.liber.n'], gap: 'filio', gapHint: 'dative singular', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s04', l2: 'Magister pueros docet; pueri magistrum audiunt.', show: 'Magister puerōs docet; puerī magistrum audiunt.', l1: 'The teacher teaches the boys; the boys listen to the teacher.', words: ['la.doceo', 'la.magister', 'la.audio'], gap: 'docet' },
      { id: 'la.a1.07.s05', l2: 'Marcus magistro non respondet.', show: 'Mārcus magistrō nōn respondet.', l1: 'Marcus does not answer the teacher.', words: ['la.magister', 'la.respondeo'], gap: 'magistro', gapHint: 'dative', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s06', l2: 'Da mihi stilum et tabulam!', show: 'Dā mihi stilum et tabulam!', l1: 'Give me the pen and the tablet!', words: ['la.do', 'la.stilus', 'la.tabula'], gap: 'mihi', gapHint: 'dative of ego', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s07', l2: 'Quot sunt duo et tres? Duo et tres sunt quinque.', show: 'Quot sunt duo et trēs? Duo et trēs sunt quīnque.', l1: 'How many are two and three? Two and three are five.', alt1: ['What is two plus three? Two plus three is five.'], words: ['la.duo', 'la.tres', 'la.quinque', 'la.quot'], gap: 'quinque', grammar: 'la.g.numerals-1-10' },
      { id: 'la.a1.07.s08', l2: 'Unus et unus sunt duo; quattuor et quattuor sunt octo.', show: 'Ūnus et ūnus sunt duo; quattuor et quattuor sunt octō.', l1: 'One and one are two; four and four are eight.', words: ['la.unus', 'la.duo', 'la.quattuor', 'la.octo'], gap: 'octo', grammar: 'la.g.numerals-1-10' },
      { id: 'la.a1.07.s09', l2: 'In tabula decem numeri sunt.', show: 'In tabulā decem numerī sunt.', l1: 'On the tablet there are ten numbers.', words: ['la.tabula', 'la.decem', 'la.numerus'], gap: 'decem' },
      { id: 'la.a1.07.s10', l2: 'Suntne mille servi in villa? Non mille, sed centum.', show: 'Suntne mīlle servī in vīllā? Nōn mīlle, sed centum.', l1: 'Are there a thousand slaves at the villa? Not a thousand, but a hundred.', words: ['la.mille', 'la.centum', 'la.servus'], gap: 'centum', grammar: 'la.g.numerals-1-10' },
      { id: 'la.a1.07.s11', l2: 'Pater filiis fabulam de Roma narrat.', show: 'Pater fīliīs fābulam dē Rōmā nārrat.', l1: 'The father tells his sons a story about Rome.', words: ['la.narro', 'la.fabula', 'la.de', 'la.filius'], gap: 'filiis', gapHint: 'dative plural', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s12', l2: 'Quot sunt quattuor et sex? Novem? Male respondes, Marce: decem sunt.', show: 'Quot sunt quattuor et sex? Novem? Male respondēs, Mārce: decem sunt.', l1: 'How many are four and six? Nine? You answer wrongly, Marcus: they are ten.', alt1: ['What is four plus six? Nine? Wrong answer, Marcus: it is ten.'], words: ['la.sex', 'la.novem', 'la.decem', 'la.male'], gap: 'Novem', grammar: 'la.g.numerals-1-10' },
      { id: 'la.a1.07.s13', l2: 'Sextus octo litteras in tabula scribit.', show: 'Sextus octō litterās in tabulā scrībit.', l1: 'Sextus writes eight letters on the tablet.', words: ['la.octo', 'la.littera', 'la.scribo'], gap: 'litteras' },
      { id: 'la.a1.07.s14', l2: 'Ancilla puellae rosam dat.', show: 'Ancilla puellae rosam dat.', l1: 'The slave girl gives the girl a rose.', alt1: ['The maid gives a rose to the girl.'], words: ['la.do', 'la.puella', 'la.rosa'], gap: 'puellae', gapHint: 'dative singular', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s15', l2: 'Discipuli magistro “Salve, magister!” dicunt.', show: 'Discipulī magistrō “Salvē, magister!” dīcunt.', l1: 'The pupils say to the teacher: “Hello, teacher!”', words: ['la.discipulus', 'la.magister', 'la.dico', 'la.salve'], gap: 'dicunt', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s16', l2: 'Ego tibi librum meum do.', show: 'Ego tibi librum meum dō.', l1: 'I give you my book.', alt1: ['I am giving my book to you.'], words: ['la.do', 'la.liber.n', 'la.meus'], gap: 'tibi', gapHint: 'dative of tū', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s17', l2: 'Tres pueri et una puella in ludo sunt.', show: 'Trēs puerī et ūna puella in lūdō sunt.', l1: 'Three boys and one girl are in the school.', words: ['la.tres', 'la.unus', 'la.ludus'], gap: 'una', gapHint: 'feminine', grammar: 'la.g.numerals-1-10' },
      { id: 'la.a1.07.s18', l2: 'Dominus servis cibum dat.', show: 'Dominus servīs cibum dat.', l1: 'The master gives the slaves food.', words: ['la.do', 'la.servus', 'la.cibus'], gap: 'servis', gapHint: 'dative plural', grammar: 'la.g.dative' },
      { id: 'la.a1.07.s19', l2: 'Nos magistro semper respondemus, vos numquam.', show: 'Nōs magistrō semper respondēmus, vōs numquam.', l1: 'We always answer the teacher, you never do.', words: ['la.respondeo', 'la.magister', 'la.semper', 'la.numquam'], gap: 'respondemus', grammar: 'la.g.present-full' },
      { id: 'la.a1.07.s20', l2: 'Quot numeros scribis? Septem numeros scribo.', show: 'Quot numerōs scrībis? Septem numerōs scrībō.', l1: 'How many numbers are you writing? I am writing seven numbers.', words: ['la.quot', 'la.numerus', 'la.septem', 'la.scribo'], gap: 'Septem' }
    ],
    dialogue: [
      { who: 'Magister', l2: 'Salvete, discipuli! Quot estis hodie?', l1: 'Hello, pupils! How many of you are there today?' },
      { who: 'Sextus', l2: 'Tres sumus, magister: Marcus, Titus et ego.', l1: 'There are three of us, teacher: Marcus, Titus and I.' },
      { who: 'Magister', l2: 'Bene. Marce, da mihi tabulam tuam. Quid in tabula scribis?', l1: 'Good. Marcus, give me your tablet. What are you writing on the tablet?' },
      { who: 'Marcus', l2: 'Litteras scribo, magister. Decem litteras.', l1: 'I am writing letters, teacher. Ten letters.' },
      { who: 'Magister', l2: 'Decem? Sex litteras video, non decem. Et quot sunt sex et quattuor?', l1: 'Ten? I see six letters, not ten. And how many are six and four?' },
      { who: 'Marcus', l2: 'Sex et quattuor sunt... novem?', l1: 'Six and four are... nine?' },
      { who: 'Titus', l2: 'Decem sunt, Marce! Ego tibi numeros monstro.', l1: 'They are ten, Marcus! I will show you the numbers.' },
      { who: 'Magister', l2: 'Bene respondes, Tite. Nunc fabulam vobis narro de Roma.', l1: 'You answer well, Titus. Now I will tell you a story about Rome.' }
    ]
  },
]);
