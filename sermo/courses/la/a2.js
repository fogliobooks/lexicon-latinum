/* Latin course, level A2. Generated content: units for SERMO.addUnits. */
SERMO.addUnits('la', [
  {
    id: 'la.a2.08',
    level: 'A2',
    title: 'Tempus et dies',
    intro: 'Days, hours, months and years, and the last two declensions: the fourth (manus, exercitus) and the fifth (dies, res). You learn to say when something happens and how long it lasts.',
    grammar: [
      {
        id: 'la.g.decl-4-5',
        title: 'The fourth and fifth declensions',
        body: 'The last two declensions: the fourth (**-us**, gen. **-ūs**) and the fifth (**-ēs**, gen. **-ēī**).\n\n- **Manūs lavā!** Wash your hands!\n- **Diēs longus est.** The day is long.\n\n| | manus (f) | diēs (m) |\n|---|---|---|\n| nom. | manus / manūs | diēs / diēs |\n| acc. | manum / manūs | diem / diēs |\n| gen. | manūs / manuum | diēī / diērum |\n| dat. | manuī / manibus | diēī / diēbus |\n| abl. | manū / manibus | diē / diēbus |\n\nMost fourth-declension nouns are masculine; **manus** and **domus** are feminine. **rēs** goes like **diēs** (gen. **reī**). **domus** alone: **domī** at home, **domum** home, **domō** from home.',
        checks: [
          { q: 'Which is the genitive singular of "manus"?', options: ['manūs', 'manuī', 'manum'], answer: 0, why: 'The fourth-declension genitive singular ends in -ūs.' },
          { q: 'Pick the ablative of "diēs".', options: ['diem', 'diē', 'diēī'], answer: 1, why: 'The fifth-declension ablative singular is -ē.' },
          { q: 'What does "domī" mean?', options: ['from home', 'home (to)', 'at home'], answer: 2, why: 'domī at home, domum home(wards), domō from home.' }
        ]
      },
      {
        id: 'la.g.time-expressions',
        title: 'Saying when and how long',
        body: 'Time **when** goes in the ablative, time **how long** in the accusative, both without a preposition.\n\n- **Hōrā sextā cēnāmus.** We dine at the sixth hour.\n- **Nocte dormiunt.** They sleep at night.\n- **Multās hōrās ambulāmus.** We walk for many hours.\n- **Multōs annōs ibi habitāvit.** He lived there for many years.\n\n> **Quandō?** asks "when?"; **quam diū?** asks "how long?".',
        checks: [
          { q: '"We dine at the sixth hour." Which form?', options: ['Hōrā sextā', 'Hōram sextam'], answer: 0, why: 'Time when goes in the ablative.' },
          { q: 'Which says "for many years"?', options: ['multīs annīs', 'multōs annōs', 'multōrum annōrum'], answer: 1, why: 'Time how long goes in the accusative.' },
          { q: 'Which asks "how long?"', options: ['Quandō?', 'Quam diū?'], answer: 1, why: 'quandō asks when; quam diū asks how long.' }
        ]
      }
    ],
    items: [
      { id: 'la.dies', l2: 'dies', show: 'diēs', l1: 'day', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'diēs', 'acc. sg.': 'diem', 'gen. sg.': 'diēī', 'abl. sg.': 'diē', 'nom. pl.': 'diēs', 'dat./abl. pl.': 'diēbus' }, formsTitle: '5th declension', note: 'Masculine; feminine only when it means an appointed day.' },
      { id: 'la.res', l2: 'res', show: 'rēs', l1: 'thing; matter, affair', pos: 'n', gender: 'f', alt1: ['thing', 'matter', 'affair', 'business'], forms: { 'nom. sg.': 'rēs', 'acc. sg.': 'rem', 'gen. sg.': 'reī', 'abl. sg.': 'rē', 'nom. pl.': 'rēs', 'gen. pl.': 'rērum' }, formsTitle: '5th declension', note: 'Extremely common and flexible: rēs pūblica the state, rēs adversae misfortune.' },
      { id: 'la.fides', l2: 'fides', show: 'fidēs', l1: 'faith, trust; loyalty', pos: 'n', gender: 'f', alt1: ['faith', 'trust', 'loyalty', 'good faith'], forms: { 'nom. sg.': 'fidēs', 'acc. sg.': 'fidem', 'gen. sg.': 'fidēī', 'abl. sg.': 'fidē' } },
      { id: 'la.spes', l2: 'spes', show: 'spēs', l1: 'hope', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'spēs', 'acc. sg.': 'spem', 'gen. sg.': 'spēī', 'abl. sg.': 'spē' } },
      { id: 'la.manus', l2: 'manus', show: 'manus', l1: 'hand; band (of men)', pos: 'n', gender: 'f', alt1: ['hand'], forms: { 'nom. sg.': 'manus', 'acc. sg.': 'manum', 'gen. sg.': 'manūs', 'abl. sg.': 'manū', 'nom. pl.': 'manūs', 'dat./abl. pl.': 'manibus' }, formsTitle: '4th declension (feminine)' },
      { id: 'la.exercitus', l2: 'exercitus', show: 'exercitus', l1: 'army', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'exercitus', 'acc. sg.': 'exercitum', 'gen. sg.': 'exercitūs', 'abl. sg.': 'exercitū', 'nom. pl.': 'exercitūs' }, formsTitle: '4th declension' },
      { id: 'la.domus', l2: 'domus', show: 'domus', l1: 'house, home', pos: 'n', gender: 'f', alt1: ['house', 'home'], forms: { 'nom. sg.': 'domus', 'acc. sg.': 'domum', 'gen. sg.': 'domūs', 'abl. sg.': 'domō', 'at home': 'domī', 'nom. pl.': 'domūs', 'gen. pl.': 'domuum / domōrum' }, formsTitle: 'irregular (4th and 2nd)', note: 'domī at home, domum home(wards), domō from home: no preposition.' },
      { id: 'la.fructus', l2: 'fructus', show: 'frūctus', l1: 'fruit; profit', pos: 'n', gender: 'm', alt1: ['fruit', 'profit', 'produce'], forms: { 'nom. sg.': 'frūctus', 'acc. pl.': 'frūctūs', 'gen. sg.': 'frūctūs' } },
      { id: 'la.annus', l2: 'annus', show: 'annus', l1: 'year', pos: 'n', gender: 'm' },
      { id: 'la.mensis', l2: 'mensis', show: 'mēnsis', l1: 'month', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'mēnsis', 'gen. sg.': 'mēnsis', 'nom. pl.': 'mēnsēs', 'gen. pl.': 'mēnsium' } },
      { id: 'la.hora', l2: 'hora', show: 'hōra', l1: 'hour', pos: 'n', gender: 'f' },
      { id: 'la.nox', l2: 'nox', show: 'nox', l1: 'night', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'nox', 'gen. sg.': 'noctis', 'acc. sg.': 'noctem', 'abl. sg.': 'nocte', 'nom. pl.': 'noctēs', 'gen. pl.': 'noctium' }, note: 'nocte = at night; mediā nocte = at midnight.' },
      { id: 'la.tempus', l2: 'tempus', show: 'tempus', l1: 'time; season', pos: 'n', gender: 'n', alt1: ['time'], forms: { 'nom. sg.': 'tempus', 'gen. sg.': 'temporis', 'abl. sg.': 'tempore', 'nom. pl.': 'tempora', 'gen. pl.': 'temporum' }, formsTitle: '3rd declension neuter', note: 'Not 4th declension despite the -us: genitive temporis.' },
      { id: 'la.caelum', l2: 'caelum', show: 'caelum', l1: 'sky; heaven', pos: 'n', gender: 'n', alt1: ['sky', 'heaven', 'heavens'] },
      { id: 'la.amicus', l2: 'amicus', show: 'amīcus', l1: 'friend', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'amīcus', 'gen. sg.': 'amīcī', 'nom. pl.': 'amīcī', 'gen. pl.': 'amīcōrum' }, note: 'Feminine amīca, a (female) friend or girlfriend. Also an adjective: friendly.' },
      { id: 'la.longus', l2: 'longus', show: 'longus', l1: 'long', pos: 'adj', forms: { 'm': 'longus', 'f': 'longa', 'n': 'longum' } },
      { id: 'la.duodecim', l2: 'duodecim', show: 'duodecim', l1: 'twelve', pos: 'num', note: 'ūndecim 11, duodecim 12, tredecim 13 ... vīgintī 20.' },
      { id: 'la.hodie', l2: 'hodie', show: 'hodiē', l1: 'today', pos: 'adv' },
      { id: 'la.heri', l2: 'heri', show: 'herī', l1: 'yesterday', pos: 'adv' },
      { id: 'la.cras', l2: 'cras', show: 'crās', l1: 'tomorrow', pos: 'adv' },
      { id: 'la.mane', l2: 'mane', show: 'māne', l1: 'in the morning, early', pos: 'adv', alt1: ['in the morning', 'early', 'early in the morning'] },
      { id: 'la.nunc', l2: 'nunc', show: 'nunc', l1: 'now', pos: 'adv', note: 'Now, at the present moment. iam = already / by now.' },
      { id: 'la.quando', l2: 'quando', show: 'quandō', l1: 'when?', pos: 'adv', alt1: ['when'] },
      { id: 'la.saepe', l2: 'saepe', show: 'saepe', l1: 'often', pos: 'adv' },
      { id: 'la.mox', l2: 'mox', show: 'mox', l1: 'soon', pos: 'adv' },
      { id: 'la.diu', l2: 'diu', show: 'diū', l1: 'for a long time', pos: 'adv', alt1: ['a long time', 'long'] },
      { id: 'la.fugio', l2: 'fugio', show: 'fugiō', l1: 'I flee, I run away', pos: 'v', alt1: ['I flee', 'I run away', 'I escape'], forms: { 'infinitive': 'fugere', 'is/ea': 'fugit', 'eī': 'fugiunt', 'perfect': 'fūgī', 'supine': 'fugitum' }, formsTitle: '3rd conjugation -iō' }
    ],
    sentences: [
      { id: 'la.a2.08.s01', l2: 'Dies duodecim horas habet, nox quoque duodecim.', show: 'Diēs duodecim hōrās habet, nox quoque duodecim.', l1: 'The day has twelve hours, and the night also twelve.', words: ['la.dies', 'la.duodecim', 'la.hora', 'la.nox'], gap: 'horas', gapHint: 'accusative plural', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.08.s02', l2: 'Hodie dies pulcher est: sol in caelo est.', show: 'Hodiē diēs pulcher est: sōl in caelō est.', l1: 'Today is a beautiful day: the sun is in the sky.', alt1: ['Today the day is beautiful: the sun is out.'], words: ['la.hodie', 'la.dies', 'la.caelum', 'la.sol'], gap: 'caelo', gapHint: 'ablative' },
      { id: 'la.a2.08.s03', l2: 'Hodie laboramus, cras ludimus.', show: 'Hodiē labōrāmus, crās lūdimus.', l1: 'Today we work, tomorrow we play.', words: ['la.hodie', 'la.cras', 'la.laboro'], gap: 'cras' },
      { id: 'la.a2.08.s04', l2: 'Mane pueri ad ludum eunt; nocte dormiunt.', show: 'Māne puerī ad lūdum eunt; nocte dormiunt.', l1: 'In the morning the boys go to school; at night they sleep.', words: ['la.mane', 'la.nox', 'la.ludus', 'la.eo'], gap: 'nocte', gapHint: 'ablative of time', grammar: 'la.g.time-expressions' },
      { id: 'la.a2.08.s05', l2: 'Quando venis? Mox venio, post tres horas.', show: 'Quandō venīs? Mox veniō, post trēs hōrās.', l1: 'When are you coming? I am coming soon, in three hours.', alt1: ['When will you come? I will come soon, after three hours.'], words: ['la.quando', 'la.mox', 'la.hora', 'la.post'], gap: 'Quando', grammar: 'la.g.time-expressions' },
      { id: 'la.a2.08.s06', l2: 'Exercitus Romanus in Gallia est.', show: 'Exercitus Rōmānus in Galliā est.', l1: 'The Roman army is in Gaul.', words: ['la.exercitus', 'la.romanus'], gap: 'Exercitus', gapHint: '4th declension', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.08.s07', l2: 'Manus puellae parvae sunt.', show: 'Manūs puellae parvae sunt.', l1: "The girl's hands are small.", alt1: ['The hands of the girl are small.'], words: ['la.manus', 'la.puella', 'la.parvus'], gap: 'Manus', gapHint: 'nominative plural', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.08.s08', l2: 'Quid est? Res parva est, non magna.', show: 'Quid est? Rēs parva est, nōn magna.', l1: 'What is it? It is a small matter, not a big one.', words: ['la.res', 'la.parvus', 'la.magnus'], gap: 'Res', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.08.s09', l2: 'Domus mea in urbe est; nunc domum eo.', show: 'Domus mea in urbe est; nunc domum eō.', l1: 'My house is in the city; now I am going home.', words: ['la.domus', 'la.urbs', 'la.nunc', 'la.eo'], gap: 'domum', gapHint: 'to home (no preposition)', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.08.s10', l2: 'Hodie domi sum et librum lego.', show: 'Hodiē domī sum et librum legō.', l1: 'Today I am at home and I am reading a book.', words: ['la.domus', 'la.hodie', 'la.lego'], gap: 'domi', gapHint: 'at home', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.08.s11', l2: 'Spes et fides bonae res sunt.', show: 'Spēs et fidēs bonae rēs sunt.', l1: 'Hope and faith are good things.', words: ['la.spes', 'la.fides', 'la.res', 'la.bonus'], gap: 'Spes', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.08.s12', l2: 'Arbor multos fructus habet.', show: 'Arbor multōs frūctūs habet.', l1: 'The tree has many fruits.', alt1: ['The tree bears a lot of fruit.'], words: ['la.arbor', 'la.fructus', 'la.multi'], gap: 'fructus', gapHint: 'accusative plural', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.08.s13', l2: 'Annus duodecim menses habet.', show: 'Annus duodecim mēnsēs habet.', l1: 'A year has twelve months.', alt1: ['The year has twelve months.'], words: ['la.annus', 'la.duodecim', 'la.mensis'], gap: 'menses', gapHint: 'accusative plural, 3rd declension', grammar: 'la.g.decl-3' },
      { id: 'la.a2.08.s14', l2: 'Nunc tempus est laborare, non ludere.', show: 'Nunc tempus est labōrāre, nōn lūdere.', l1: 'Now it is time to work, not to play.', words: ['la.nunc', 'la.tempus', 'la.laboro', 'la.ludo'], gap: 'tempus' },
      { id: 'la.a2.08.s15', l2: 'Quando ad urbem is? Cras mane eo.', show: 'Quandō ad urbem īs? Crās māne eō.', l1: 'When are you going to the city? Tomorrow morning.', alt1: ['When do you go to town? I go tomorrow early in the morning.'], words: ['la.quando', 'la.cras', 'la.mane', 'la.eo'], gap: 'mane' },
      { id: 'la.a2.08.s16', l2: 'Marcus saepe diu dormit, et magister iratus est.', show: 'Mārcus saepe diū dormit, et magister īrātus est.', l1: 'Marcus often sleeps for a long time, and the teacher is angry.', alt1: ['Marcus often sleeps late, and the teacher gets angry.'], words: ['la.saepe', 'la.diu', 'la.dormio', 'la.iratus'], gap: 'diu' },
      { id: 'la.a2.08.s17', l2: 'Via longa est: multas horas ambulamus.', show: 'Via longa est: multās hōrās ambulāmus.', l1: 'The road is long: we walk for many hours.', words: ['la.longus', 'la.hora', 'la.ambulo'], gap: 'horas', gapHint: 'accusative of duration', grammar: 'la.g.time-expressions' },
      { id: 'la.a2.08.s18', l2: 'Tempus fugit, amici!', show: 'Tempus fugit, amīcī!', l1: 'Time flies, friends!', alt1: ['Time is fleeing, my friends!'], words: ['la.tempus', 'la.fugio', 'la.amicus'], gap: 'fugit', gapHint: 'after Vergil, Georgics 3' },
      { id: 'la.a2.08.s19', l2: 'Fides amicorum magna res est.', show: 'Fidēs amīcōrum magna rēs est.', l1: 'The loyalty of friends is a great thing.', words: ['la.fides', 'la.amicus', 'la.res'], gap: 'amicorum', gapHint: 'genitive plural', grammar: 'la.g.genitive-1-2' },
      { id: 'la.a2.08.s20', l2: 'Heri et hodie et cras: tempus semper fugit.', show: 'Herī et hodiē et crās: tempus semper fugit.', l1: 'Yesterday, today and tomorrow: time always flies.', alt1: ['Yesterday and today and tomorrow: time is always fleeing.'], words: ['la.heri', 'la.hodie', 'la.cras', 'la.tempus', 'la.fugio'], gap: 'Heri' }
    ],
    dialogue: [
      { who: 'Aemilia', l2: 'Quando domum venis, Iuli?', l1: 'When are you coming home, Iulius?' },
      { who: 'Iulius', l2: 'Cras venio, hora sexta. Hodie in urbe sum.', l1: 'I am coming tomorrow, at the sixth hour. Today I am in the city.' },
      { who: 'Aemilia', l2: 'Diu in urbe es! Tres dies iam domi non es.', l1: 'You have been in the city a long time! For three days now you have not been at home.' },
      { who: 'Iulius', l2: 'Res magna est, Aemilia. Multos amicos in urbe habeo.', l1: 'It is an important matter, Aemilia. I have many friends in the city.' },
      { who: 'Aemilia', l2: 'Et pueri? Pueri patrem exspectant.', l1: 'And the boys? The boys are waiting for their father.' },
      { who: 'Iulius', l2: 'Mane pueri in ludo sunt; post duodecim horas domi sum. Vale!', l1: 'In the morning the boys are at school; in twelve hours I will be home. Goodbye!' }
    ]
  },
  {
    id: 'la.a2.09',
    level: 'A2',
    title: 'Corpus humanum',
    intro: 'The parts of the body, being ill and getting better, and the doctor. The grammar is the second class of adjectives (fortis, omnis, ingens) and the third-declension neuters and i-stems.',
    grammar: [
      {
        id: 'la.g.adj-3',
        title: 'Adjectives of the third declension',
        body: 'Adjectives like **fortis** brave, **omnis** all and **brevis** short take third-declension endings: ablative **-ī**, genitive plural **-ium**, neuter plural **-ia**.\n\n- **Puer fortis est.** The boy is brave.\n- **Omnēs puellae cantant.** All the girls sing.\n\n| | m/f | n |\n|---|---|---|\n| nom. | fortis / fortēs | forte / fortia |\n| acc. | fortem / fortēs | forte / fortia |\n| gen. | fortis / fortium | fortis / fortium |\n| dat. | fortī / fortibus | fortī / fortibus |\n| abl. | fortī / fortibus | fortī / fortibus |\n\n**ingēns, ingentis** huge and **fēlīx, fēlīcis** happy have one nominative for all genders.',
        checks: [
          { q: 'Pick the ablative singular of "fortis".', options: ['forte', 'fortī', 'fortem'], answer: 1, why: 'Third-declension adjectives have ablative -ī.' },
          { q: 'Which is the neuter plural of "omnis"?', options: ['omnēs', 'omnium', 'omnia'], answer: 2, why: 'Neuter plural nominative and accusative end in -ia.' },
          { q: '"Brave girls" in the nominative?', options: ['puellae fortēs', 'puellae fortia', 'puellae fortis'], answer: 0, why: 'Feminine plural nominative of fortis is fortēs; -ia is neuter.' }
        ]
      },
      {
        id: 'la.g.decl-3-neuter-istem',
        title: 'Third-declension neuters and i-stems',
        body: 'Third-declension neuters have the same form for nominative and accusative; the plural ends in **-a**. Neuters in **-e, -al, -ar** have ablative **-ī** and plural **-ia**.\n\n- **Corpora mīlitum fortia sunt.** The bodies of the soldiers are strong. (**corpus, corporis**)\n- **In marī nāvigāmus.** We sail on the sea. (**mare, maris**, pl. **maria**)\n- **Caput mihi dolet.** My head aches, literally "hurts to me". (**caput, capitis**)\n\n> **dolet** takes the dative of the person: **Quid tibi dolet?** What is hurting you?',
        checks: [
          { q: 'Which is the plural of "corpus"?', options: ['corporēs', 'corpora', 'corporia'], answer: 1, why: 'Third-declension neuters have plural -a.' },
          { q: '"On the sea" is ...', options: ['in mare', 'in maris', 'in marī'], answer: 2, why: 'Neuters in -e take ablative -ī.' },
          { q: '"My head aches." Which form?', options: ['Caput mihi dolet.', 'Caput mē dolet.'], answer: 0, why: 'dolet takes the dative of the person.' }
        ]
      }
    ],
    items: [
      { id: 'la.corpus', l2: 'corpus', show: 'corpus', l1: 'body', pos: 'n', gender: 'n', forms: { 'nom. sg.': 'corpus', 'gen. sg.': 'corporis', 'abl. sg.': 'corpore', 'nom. pl.': 'corpora', 'gen. pl.': 'corporum' }, formsTitle: '3rd declension neuter' },
      { id: 'la.caput', l2: 'caput', show: 'caput', l1: 'head; capital', pos: 'n', gender: 'n', alt1: ['head'], forms: { 'nom. sg.': 'caput', 'gen. sg.': 'capitis', 'abl. sg.': 'capite', 'nom. pl.': 'capita' } },
      { id: 'la.pes', l2: 'pes', show: 'pēs', l1: 'foot', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'pēs', 'gen. sg.': 'pedis', 'acc. sg.': 'pedem', 'abl. sg.': 'pede', 'nom. pl.': 'pedēs', 'gen. pl.': 'pedum' } },
      { id: 'la.oculus', l2: 'oculus', show: 'oculus', l1: 'eye', pos: 'n', gender: 'm' },
      { id: 'la.auris', l2: 'auris', show: 'auris', l1: 'ear', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'auris', 'gen. sg.': 'auris', 'nom. pl.': 'aurēs', 'gen. pl.': 'aurium', 'abl. pl.': 'auribus' } },
      { id: 'la.os.mouth', l2: 'os', show: 'ōs', l1: 'mouth; face', pos: 'n', gender: 'n', alt1: ['mouth', 'face'], forms: { 'nom. sg.': 'ōs', 'gen. sg.': 'ōris', 'abl. sg.': 'ōre', 'nom. pl.': 'ōra' }, note: 'Long ō: ōs, ōris mouth. With short o, os, ossis means bone.' },
      { id: 'la.cor', l2: 'cor', show: 'cor', l1: 'heart', pos: 'n', gender: 'n', forms: { 'nom. sg.': 'cor', 'gen. sg.': 'cordis', 'abl. sg.': 'corde', 'nom. pl.': 'corda' } },
      { id: 'la.sanguis', l2: 'sanguis', show: 'sanguis', l1: 'blood', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'sanguis', 'gen. sg.': 'sanguinis', 'acc. sg.': 'sanguinem', 'abl. sg.': 'sanguine' } },
      { id: 'la.mare', l2: 'mare', show: 'mare', l1: 'sea', pos: 'n', gender: 'n', forms: { 'nom. sg.': 'mare', 'gen. sg.': 'maris', 'abl. sg.': 'marī', 'nom. pl.': 'maria', 'gen. pl.': 'marium' }, formsTitle: 'neuter i-stem', note: 'mare nostrum, "our sea", was the Roman name for the Mediterranean.' },
      { id: 'la.lectus', l2: 'lectus', show: 'lectus', l1: 'bed; couch', pos: 'n', gender: 'm', alt1: ['bed', 'couch'] },
      { id: 'la.medicus', l2: 'medicus', show: 'medicus', l1: 'doctor, physician', pos: 'n', gender: 'm', alt1: ['doctor', 'physician'] },
      { id: 'la.vita', l2: 'vita', show: 'vīta', l1: 'life', pos: 'n', gender: 'f' },
      { id: 'la.aeger', l2: 'aeger', show: 'aeger', l1: 'ill, sick', pos: 'adj', alt1: ['ill', 'sick'], forms: { 'm': 'aeger', 'f': 'aegra', 'n': 'aegrum' }, note: 'Like pulcher: aegra, aegrum.' },
      { id: 'la.sanus', l2: 'sanus', show: 'sānus', l1: 'healthy, well; sane', pos: 'adj', alt1: ['healthy', 'well', 'sound', 'sane'], forms: { 'm': 'sānus', 'f': 'sāna', 'n': 'sānum' } },
      { id: 'la.doleo', l2: 'doleo', show: 'doleō', l1: 'I hurt, I am in pain; I grieve', pos: 'v', alt1: ['I hurt', 'I am in pain', 'I grieve', 'I ache'], forms: { 'infinitive': 'dolēre', 'is/ea': 'dolet', 'eī': 'dolent', 'perfect': 'doluī' }, note: 'Caput mihi dolet = my head hurts.' },
      { id: 'la.iaceo', l2: 'iaceo', show: 'iaceō', l1: 'I lie (down), I am lying', pos: 'v', alt1: ['I lie', 'I lie down', 'I am lying down'], forms: { 'infinitive': 'iacēre', 'is/ea': 'iacet', 'eī': 'iacent', 'perfect': 'iacuī' }, note: 'To be lying; distinct from iaciō, iacere "to throw".' },
      { id: 'la.fortis', l2: 'fortis', show: 'fortis', l1: 'brave; strong', pos: 'adj', alt1: ['brave', 'strong', 'courageous'], forms: { 'm/f': 'fortis', 'n': 'forte', 'gen.': 'fortis', 'abl. sg.': 'fortī', 'm/f pl.': 'fortēs', 'n pl.': 'fortia', 'gen. pl.': 'fortium' }, formsTitle: '3rd declension adjective' },
      { id: 'la.omnis', l2: 'omnis', show: 'omnis', l1: 'every; all (plural)', pos: 'adj', alt1: ['all', 'every', 'each', 'whole'], forms: { 'm/f': 'omnis', 'n': 'omne', 'm/f pl.': 'omnēs', 'n pl.': 'omnia', 'gen. pl.': 'omnium' }, note: 'omnēs = everybody, omnia = everything.' },
      { id: 'la.brevis', l2: 'brevis', show: 'brevis', l1: 'short, brief', pos: 'adj', alt1: ['short', 'brief'], forms: { 'm/f': 'brevis', 'n': 'breve', 'abl. sg.': 'brevī', 'n pl.': 'brevia' } },
      { id: 'la.gravis', l2: 'gravis', show: 'gravis', l1: 'heavy; serious, grave', pos: 'adj', alt1: ['heavy', 'serious', 'grave', 'severe'], forms: { 'm/f': 'gravis', 'n': 'grave', 'acc. sg.': 'gravem', 'n pl.': 'gravia' } },
      { id: 'la.ingens', l2: 'ingens', show: 'ingēns', l1: 'huge, enormous', pos: 'adj', alt1: ['huge', 'enormous', 'vast'], forms: { 'nom.': 'ingēns', 'gen.': 'ingentis', 'acc. m/f': 'ingentem', 'n pl.': 'ingentia' }, formsTitle: 'one nominative for all genders' },
      { id: 'la.felix', l2: 'felix', show: 'fēlīx', l1: 'happy, fortunate, lucky', pos: 'adj', alt1: ['happy', 'lucky', 'fortunate'], forms: { 'nom.': 'fēlīx', 'gen.': 'fēlīcis', 'acc. m/f': 'fēlīcem', 'm/f pl.': 'fēlīcēs' } },
      { id: 'la.celer', l2: 'celer', show: 'celer', l1: 'swift, quick', pos: 'adj', alt1: ['swift', 'fast', 'quick'], forms: { 'm': 'celer', 'f': 'celeris', 'n': 'celere', 'm/f pl.': 'celerēs' }, formsTitle: 'three nominatives' }
    ],
    sentences: [
      { id: 'la.a2.09.s01', l2: 'Corpus hominis caput, manus, pedes habet.', show: 'Corpus hominis caput, manūs, pedēs habet.', l1: 'The human body has a head, hands and feet.', alt1: ["A person's body has a head, hands, feet."], words: ['la.corpus', 'la.caput', 'la.manus', 'la.pes'], gap: 'Corpus', grammar: 'la.g.decl-3-neuter-istem' },
      { id: 'la.a2.09.s02', l2: 'In capite duo oculi et duae aures et os sunt.', show: 'In capite duo oculī et duae aurēs et ōs sunt.', l1: 'On the head there are two eyes, two ears and a mouth.', words: ['la.caput', 'la.oculus', 'la.auris', 'la.os.mouth'], gap: 'capite', gapHint: 'ablative singular', grammar: 'la.g.decl-3-neuter-istem' },
      { id: 'la.a2.09.s03', l2: 'Aeger sum: caput mihi dolet.', show: 'Aeger sum: caput mihi dolet.', l1: 'I am ill: my head aches.', alt1: ['I am sick: I have a headache.'], words: ['la.aeger', 'la.caput', 'la.doleo'], gap: 'mihi', gapHint: 'dative: the person who hurts', grammar: 'la.g.decl-3-neuter-istem' },
      { id: 'la.a2.09.s04', l2: 'Medicus venit et puerum aegrum videt.', show: 'Medicus venit et puerum aegrum videt.', l1: 'The doctor comes and sees the sick boy.', words: ['la.medicus', 'la.aeger', 'la.video'], gap: 'aegrum', gapHint: 'accusative, agrees with puerum' },
      { id: 'la.a2.09.s05', l2: 'Quintus in lecto iacet neque ludit.', show: 'Quīntus in lectō iacet neque lūdit.', l1: 'Quintus is lying in bed and is not playing.', words: ['la.lectus', 'la.iaceo', 'la.neque'], gap: 'iacet' },
      { id: 'la.a2.09.s06', l2: 'Medicus sanguinem in pede pueri videt.', show: 'Medicus sanguinem in pede puerī videt.', l1: "The doctor sees blood on the boy's foot.", words: ['la.sanguis', 'la.pes', 'la.medicus'], gap: 'sanguinem', gapHint: 'accusative', grammar: 'la.g.decl-3' },
      { id: 'la.a2.09.s07', l2: 'Cor in corpore est; sanguis per corpus it.', show: 'Cor in corpore est; sanguis per corpus it.', l1: 'The heart is in the body; the blood goes through the body.', words: ['la.cor', 'la.corpus', 'la.sanguis', 'la.per'], gap: 'corpore', gapHint: 'ablative', grammar: 'la.g.decl-3-neuter-istem' },
      { id: 'la.a2.09.s08', l2: 'Omnes homines caput et cor habent.', show: 'Omnēs hominēs caput et cor habent.', l1: 'All human beings have a head and a heart.', alt1: ['Every person has a head and a heart.'], words: ['la.omnis', 'la.homo', 'la.cor'], gap: 'Omnes', gapHint: 'm/f plural', grammar: 'la.g.adj-3' },
      { id: 'la.a2.09.s09', l2: 'Puer fortis non plorat; puer fortis medicum non timet.', show: 'Puer fortis nōn plōrat; puer fortis medicum nōn timet.', l1: 'A brave boy does not cry; a brave boy is not afraid of the doctor.', words: ['la.fortis', 'la.ploro', 'la.timeo'], gap: 'fortis', grammar: 'la.g.adj-3' },
      { id: 'la.a2.09.s10', l2: 'Vita brevis est, dies longi non sunt.', show: 'Vīta brevis est, diēs longī nōn sunt.', l1: 'Life is short, the days are not long.', words: ['la.vita', 'la.brevis', 'la.dies', 'la.longus'], gap: 'brevis', grammar: 'la.g.adj-3' },
      { id: 'la.a2.09.s11', l2: 'Saccus gravis est; servus saccum gravem portat.', show: 'Saccus gravis est; servus saccum gravem portat.', l1: 'The sack is heavy; the slave carries the heavy sack.', words: ['la.gravis', 'la.saccus', 'la.porto'], gap: 'gravem', gapHint: 'accusative singular', grammar: 'la.g.adj-3' },
      { id: 'la.a2.09.s12', l2: 'In horto arbor ingens est.', show: 'In hortō arbor ingēns est.', l1: 'In the garden there is a huge tree.', words: ['la.ingens', 'la.arbor', 'la.hortus'], gap: 'ingens', grammar: 'la.g.adj-3' },
      { id: 'la.a2.09.s13', l2: 'Homo sanus felix est.', show: 'Homō sānus fēlīx est.', l1: 'A healthy person is happy.', alt1: ['A healthy man is a lucky man.'], words: ['la.sanus', 'la.felix', 'la.homo'], gap: 'felix', grammar: 'la.g.adj-3' },
      { id: 'la.a2.09.s14', l2: 'Canis celer est; oves celeres non sunt.', show: 'Canis celer est; ovēs celerēs nōn sunt.', l1: 'The dog is swift; the sheep are not swift.', alt1: ['The dog is fast; sheep are not fast.'], words: ['la.celer', 'la.canis', 'la.ovis'], gap: 'celeres', gapHint: 'plural', grammar: 'la.g.adj-3' },
      { id: 'la.a2.09.s15', l2: 'Oculis videmus, auribus audimus, ore dicimus.', show: 'Oculīs vidēmus, auribus audīmus, ōre dīcimus.', l1: 'We see with our eyes, hear with our ears, speak with our mouth.', words: ['la.oculus', 'la.auris', 'la.os.mouth'], gap: 'auribus', gapHint: 'ablative plural: with, by means of' },
      { id: 'la.a2.09.s16', l2: 'Mare ingens est; in mari multae insulae sunt.', show: 'Mare ingēns est; in marī multae īnsulae sunt.', l1: 'The sea is vast; in the sea there are many islands.', words: ['la.mare', 'la.ingens', 'la.insula'], gap: 'mari', gapHint: 'ablative of a neuter i-stem', grammar: 'la.g.decl-3-neuter-istem' },
      { id: 'la.a2.09.s17', l2: 'Quid tibi dolet? Oculi mihi dolent.', show: 'Quid tibi dolet? Oculī mihi dolent.', l1: 'What hurts you? My eyes hurt.', alt1: ['Where does it hurt? My eyes are hurting.'], words: ['la.doleo', 'la.oculus'], gap: 'dolent', grammar: 'la.g.decl-3-neuter-istem' },
      { id: 'la.a2.09.s18', l2: 'Medicus dicit: “Puer iam sanus est, non aeger.”', show: 'Medicus dīcit: “Puer iam sānus est, nōn aeger.”', l1: 'The doctor says: “The boy is well now, not ill.”', words: ['la.medicus', 'la.sanus', 'la.aeger', 'la.iam'], gap: 'sanus' },
      { id: 'la.a2.09.s19', l2: 'Non omnes homines boni sunt, sed omnia tempora bonos homines habent.', show: 'Nōn omnēs hominēs bonī sunt, sed omnia tempora bonōs hominēs habent.', l1: 'Not all people are good, but every age has good people.', alt1: ['Not all men are good, but all times have good men.'], words: ['la.omnis', 'la.tempus', 'la.bonus'], gap: 'omnia', gapHint: 'neuter plural', grammar: 'la.g.adj-3' },
      { id: 'la.a2.09.s20', l2: 'Brevi tempore medicus ad villam venit.', show: 'Brevī tempore medicus ad vīllam venit.', l1: 'In a short time the doctor comes to the villa.', alt1: ['The doctor arrives at the villa in a short while.'], words: ['la.brevis', 'la.tempus', 'la.medicus'], gap: 'Brevi', gapHint: 'ablative singular of a 3rd-declension adjective', grammar: 'la.g.adj-3' }
    ],
    dialogue: [
      { who: 'Aemilia', l2: 'Quid tibi est, Quinte? Cur in lecto iaces?', l1: 'What is the matter with you, Quintus? Why are you lying in bed?' },
      { who: 'Quintus', l2: 'Aeger sum, mater. Pes mihi dolet et caput dolet.', l1: 'I am ill, mother. My foot hurts and my head hurts.' },
      { who: 'Aemilia', l2: 'Syra! Voca medicum! Puer aeger est.', l1: 'Syra! Call the doctor! The boy is ill.' },
      { who: 'Medicus', l2: 'Salve, Quinte. Monstra mihi pedem. Sanguinem video, sed res gravis non est.', l1: 'Hello, Quintus. Show me your foot. I see blood, but it is not serious.' },
      { who: 'Quintus', l2: 'Non timeo, medice. Puer fortis sum!', l1: 'I am not afraid, doctor. I am a brave boy!' },
      { who: 'Medicus', l2: 'Bene. Brevi tempore sanus eris. Hodie in lecto iace, cras ambula.', l1: 'Good. In a short time you will be well. Today lie in bed, tomorrow walk.' },
      { who: 'Aemilia', l2: 'Felix es, mi fili: omnes dei te amant.', l1: 'You are lucky, my son: all the gods love you.' }
    ]
  },
  {
    id: 'la.a2.10',
    level: 'A2',
    title: 'Imperfectum et futurum',
    intro: 'Kings, wars and peace in early Rome: the imperfect tense for what used to happen or was going on, and the future for what will happen. Both are formed from the present stem in every conjugation.',
    grammar: [
      {
        id: 'la.g.imperfect',
        title: 'The imperfect tense',
        body: 'The imperfect says what was happening or used to happen: **habitābat** he was living. Sign **-bā-**; the third and fourth conjugations add **-ē-** before it.\n\n- **Puerī lūdēbant.** The boys were playing.\n- **Rēgēs Rōmam regēbant.** Kings ruled Rome.\n\n| | amāre | dīcere | audīre | esse |\n|---|---|---|---|---|\n| ego | amā**bam** | dīcē**bam** | audiē**bam** | eram |\n| tū | amā**bās** | dīcē**bās** | audiē**bās** | erās |\n| is | amā**bat** | dīcē**bat** | audiē**bat** | erat |\n| nōs | amā**bāmus** | dīcē**bāmus** | audiē**bāmus** | erāmus |\n| vōs | amā**bātis** | dīcē**bātis** | audiē**bātis** | erātis |\n| eī | amā**bant** | dīcē**bant** | audiē**bant** | erant |\n\nAlso **monēbam, capiēbam, ībam.**',
        checks: [
          { q: 'Which form is imperfect?', options: ['amat', 'amābat', 'amāvit'], answer: 1, why: 'The sign -bā- marks the imperfect.' },
          { q: '"They were saying" is ...', options: ['dīcēbant', 'dīcunt', 'dīcēbat'], answer: 0, why: 'Third conjugation adds -ē- before -bā-; -nt is "they".' },
          { q: 'Imperfect of "sum": "we were"?', options: ['sumus', 'erant', 'erāmus'], answer: 2, why: 'eram, erās, erat, erāmus: -mus is "we".' }
        ]
      },
      {
        id: 'la.g.future',
        title: 'The future tense',
        body: 'First and second conjugations add **-b-** (**amābō, monēbō**); third and fourth use **-a-** then **-ē-** (**dīcam, dīcēs**).\n\n- **Crās Rōmam ībimus.** Tomorrow we shall go to Rome.\n\n| | amāre | dīcere | audīre | esse |\n|---|---|---|---|---|\n| ego | amā**bō** | dīc**am** | audi**am** | erō |\n| tū | amā**bis** | dīc**ēs** | audi**ēs** | eris |\n| is | amā**bit** | dīc**et** | audi**et** | erit |\n| nōs | amā**bimus** | dīc**ēmus** | audi**ēmus** | erimus |\n| vōs | amā**bitis** | dīc**ētis** | audi**ētis** | eritis |\n| eī | amā**bunt** | dīc**ent** | audi**ent** | erunt |\n\n> **dīcet** will say, **dīcit** says. Also **capiam, ībō**.',
        checks: [
          { q: 'Which means "he will say"?', options: ['dīcit', 'dīcet', 'dīcēbat'], answer: 1, why: 'Third-conjugation future: dīcam, dīcēs, dīcet.' },
          { q: '"We shall love" is ...', options: ['amāmus', 'amābāmus', 'amābimus'], answer: 2, why: 'First-conjugation future adds -b-: amābimus.' },
          { q: 'Future of "sum": "they will be"?', options: ['erunt', 'erant', 'sunt'], answer: 0, why: 'erō, eris, erit ... erunt; erant is imperfect.' }
        ]
      }
    ],
    items: [
      { id: 'la.rex', l2: 'rex', show: 'rēx', l1: 'king', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'rēx', 'gen. sg.': 'rēgis', 'acc. sg.': 'rēgem', 'abl. sg.': 'rēge', 'nom. pl.': 'rēgēs', 'gen. pl.': 'rēgum' } },
      { id: 'la.regina', l2: 'regina', show: 'rēgīna', l1: 'queen', pos: 'n', gender: 'f' },
      { id: 'la.bellum', l2: 'bellum', show: 'bellum', l1: 'war', pos: 'n', gender: 'n', note: 'bellum gerere = to wage war. Not related to bellus "pretty".' },
      { id: 'la.pax', l2: 'pax', show: 'pāx', l1: 'peace', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'pāx', 'gen. sg.': 'pācis', 'acc. sg.': 'pācem', 'abl. sg.': 'pāce' } },
      { id: 'la.populus', l2: 'populus', show: 'populus', l1: 'people, nation', pos: 'n', gender: 'm', alt1: ['people', 'nation', 'the people'], note: 'A people as a political body: populus Rōmānus. Feminine pōpulus (long ō) is a poplar tree.' },
      { id: 'la.deus', l2: 'deus', show: 'deus', l1: 'god', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'deus', 'gen. sg.': 'deī', 'nom. pl.': 'dī / deī', 'gen. pl.': 'deōrum', 'dat./abl. pl.': 'dīs / deīs' }, note: 'Vocative deus; plural often dī, dīs.' },
      { id: 'la.dea', l2: 'dea', show: 'dea', l1: 'goddess', pos: 'n', gender: 'f', forms: { 'nom. pl.': 'deae', 'dat./abl. pl.': 'deābus' }, note: 'Dative/ablative plural deābus, to distinguish it from deīs.' },
      { id: 'la.terra', l2: 'terra', show: 'terra', l1: 'earth, land; ground', pos: 'n', gender: 'f', alt1: ['earth', 'land', 'ground', 'country'] },
      { id: 'la.primus', l2: 'primus', show: 'prīmus', l1: 'first', pos: 'adj', forms: { 'm': 'prīmus', 'f': 'prīma', 'n': 'prīmum' }, note: 'prīmō = at first; prīmum = first (of all).' },
      { id: 'la.novus', l2: 'novus', show: 'novus', l1: 'new', pos: 'adj', forms: { 'm': 'novus', 'f': 'nova', 'n': 'novum' } },
      { id: 'la.sedeo', l2: 'sedeo', show: 'sedeō', l1: 'I sit', pos: 'v', forms: { 'infinitive': 'sedēre', 'imperfect': 'sedēbam', 'future': 'sedēbō', 'perfect': 'sēdī', 'supine': 'sessum' } },
      { id: 'la.sto', l2: 'sto', show: 'stō', l1: 'I stand', pos: 'v', forms: { 'infinitive': 'stāre', 'imperfect': 'stābam', 'future': 'stābō', 'perfect': 'stetī', 'supine': 'statum' } },
      { id: 'la.maneo', l2: 'maneo', show: 'maneō', l1: 'I stay, I remain', pos: 'v', alt1: ['I stay', 'I remain', 'I wait'], forms: { 'infinitive': 'manēre', 'imperfect': 'manēbam', 'future': 'manēbō', 'perfect': 'mānsī', 'supine': 'mānsum' } },
      { id: 'la.exspecto', l2: 'exspecto', show: 'exspectō', l1: 'I wait for, I expect', pos: 'v', alt1: ['I wait for', 'I expect', 'I await'], alt2: ['expecto'], forms: { 'infinitive': 'exspectāre', 'imperfect': 'exspectābam', 'future': 'exspectābō', 'perfect': 'exspectāvī', 'supine': 'exspectātum' }, note: 'Takes a direct object: tē exspectō, I am waiting for you.' },
      { id: 'la.pugno', l2: 'pugno', show: 'pugnō', l1: 'I fight', pos: 'v', forms: { 'infinitive': 'pugnāre', 'imperfect': 'pugnābam', 'future': 'pugnābō', 'perfect': 'pugnāvī', 'supine': 'pugnātum' }, note: 'cum hostibus pugnāre, to fight (with) the enemy.' },
      { id: 'la.vinco', l2: 'vinco', show: 'vincō', l1: 'I conquer, I defeat; I win', pos: 'v', alt1: ['I conquer', 'I defeat', 'I win', 'I overcome'], forms: { 'infinitive': 'vincere', 'imperfect': 'vincēbam', 'future': 'vincam', 'perfect': 'vīcī', 'supine': 'victum' }, formsTitle: '3rd conjugation' },
      { id: 'la.aedifico', l2: 'aedifico', show: 'aedificō', l1: 'I build', pos: 'v', forms: { 'infinitive': 'aedificāre', 'imperfect': 'aedificābam', 'future': 'aedificābō', 'perfect': 'aedificāvī', 'supine': 'aedificātum' } },
      { id: 'la.olim', l2: 'olim', show: 'ōlim', l1: 'once (upon a time), formerly; one day', pos: 'adv', alt1: ['once', 'formerly', 'once upon a time', 'one day'] },
      { id: 'la.tunc', l2: 'tunc', show: 'tunc', l1: 'then, at that time', pos: 'adv', alt1: ['then', 'at that time'], alt2: ['tum'], note: 'tum is a near-synonym.' },
      { id: 'la.postea', l2: 'postea', show: 'posteā', l1: 'afterwards, later', pos: 'adv', alt1: ['afterwards', 'later', 'after that'] },
      { id: 'la.deinde', l2: 'deinde', show: 'deinde', l1: 'then, next', pos: 'adv', alt1: ['then', 'next', 'thereupon'], note: 'Marks the next step in a sequence; pronounced as two syllables, dein-de.' }
    ],
    sentences: [
      { id: 'la.a2.10.s01', l2: 'Olim Romulus rex Romae erat.', show: 'Ōlim Rōmulus rēx Rōmae erat.', l1: 'Once Romulus was king of Rome.', words: ['la.olim', 'la.rex'], gap: 'erat', gapHint: 'imperfect of sum', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s02', l2: 'Romulus primus rex erat; postea sex alii reges erant.', show: 'Rōmulus prīmus rēx erat; posteā sex aliī rēgēs erant.', l1: 'Romulus was the first king; afterwards there were six other kings.', words: ['la.primus', 'la.rex', 'la.postea', 'la.sex'], gap: 'erant', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s03', l2: 'Tunc Romani cum populis Italiae pugnabant.', show: 'Tunc Rōmānī cum populīs Ītaliae pugnābant.', l1: 'At that time the Romans were fighting with the peoples of Italy.', alt1: ['Then the Romans used to fight the peoples of Italy.'], words: ['la.tunc', 'la.populus', 'la.pugno'], gap: 'pugnabant', gapHint: 'imperfect, they', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s04', l2: 'Pueri in ludo sedebant et magistrum audiebant.', show: 'Puerī in lūdō sedēbant et magistrum audiēbant.', l1: 'The boys were sitting in school and listening to the teacher.', words: ['la.sedeo', 'la.ludus', 'la.audio'], gap: 'sedebant', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s05', l2: 'Ego te exspectabam, sed tu non veniebas.', show: 'Ego tē exspectābam, sed tū nōn veniēbās.', l1: 'I was waiting for you, but you were not coming.', alt1: ["I waited for you, but you didn't come."], words: ['la.exspecto', 'la.venio', 'la.te'], gap: 'exspectabam', gapHint: 'imperfect, I', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s06', l2: 'Cras ad urbem ibimus et amicos videbimus.', show: 'Crās ad urbem ībimus et amīcōs vidēbimus.', l1: 'Tomorrow we will go to the city and see our friends.', words: ['la.cras', 'la.eo', 'la.amicus', 'la.video'], gap: 'videbimus', gapHint: 'future, we', grammar: 'la.g.future' },
      { id: 'la.a2.10.s07', l2: 'Rex et regina in magna domo habitabant.', show: 'Rēx et rēgīna in magnā domō habitābant.', l1: 'The king and queen lived in a great house.', words: ['la.rex', 'la.regina', 'la.habito', 'la.domus'], gap: 'habitabant', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s08', l2: 'Bellum longum erat; postea pax erat.', show: 'Bellum longum erat; posteā pāx erat.', l1: 'The war was long; afterwards there was peace.', words: ['la.bellum', 'la.longus', 'la.postea', 'la.pax'], gap: 'pax', grammar: 'la.g.decl-3' },
      { id: 'la.a2.10.s09', l2: 'Romani multos populos vincebant; deinde imperium magnum erat.', show: 'Rōmānī multōs populōs vincēbant; deinde imperium magnum erat.', l1: 'The Romans kept conquering many peoples; then the empire was great.', alt1: ['The Romans were defeating many nations; next the empire was large.'], words: ['la.vinco', 'la.populus', 'la.deinde', 'la.imperium'], gap: 'vincebant', gapHint: 'imperfect, 3rd conjugation', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s10', l2: 'Dei et deae in caelo habitant, homines in terra.', show: 'Deī et deae in caelō habitant, hominēs in terrā.', l1: 'Gods and goddesses live in the sky, human beings on earth.', words: ['la.deus', 'la.dea', 'la.caelum', 'la.terra'], gap: 'terra', gapHint: 'ablative' },
      { id: 'la.a2.10.s11', l2: 'Quid facies cras? Domi manebo et legam.', show: 'Quid faciēs crās? Domī manēbō et legam.', l1: 'What will you do tomorrow? I will stay at home and read.', words: ['la.facio', 'la.maneo', 'la.lego', 'la.domus'], gap: 'manebo', gapHint: 'future, I', grammar: 'la.g.future' },
      { id: 'la.a2.10.s12', l2: 'Servi villam novam aedificabant.', show: 'Servī vīllam novam aedificābant.', l1: 'The slaves were building a new villa.', words: ['la.aedifico', 'la.novus', 'la.villa'], gap: 'aedificabant', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s13', l2: 'Ubi stabas? Ante portam stabam et te exspectabam.', show: 'Ubi stābās? Ante portam stābam et tē exspectābam.', l1: 'Where were you standing? I was standing in front of the gate waiting for you.', words: ['la.sto', 'la.ante', 'la.porta', 'la.exspecto'], gap: 'stabam', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s14', l2: 'Mox pax erit et homines laeti erunt.', show: 'Mox pāx erit et hominēs laetī erunt.', l1: 'Soon there will be peace and people will be happy.', words: ['la.mox', 'la.pax', 'la.laetus', 'la.sum'], gap: 'erit', gapHint: 'future of sum', grammar: 'la.g.future' },
      { id: 'la.a2.10.s15', l2: 'Nos semper amici erimus.', show: 'Nōs semper amīcī erimus.', l1: 'We will always be friends.', words: ['la.semper', 'la.amicus', 'la.sum'], gap: 'erimus', grammar: 'la.g.future' },
      { id: 'la.a2.10.s16', l2: 'Olim in terra Italia multi populi erant: Latini, Etrusci, Graeci.', show: 'Ōlim in terrā Ītaliā multī populī erant: Latīnī, Etrūscī, Graecī.', l1: 'Once in the land of Italy there were many peoples: Latins, Etruscans, Greeks.', words: ['la.olim', 'la.terra', 'la.populus'], gap: 'populi' },
      { id: 'la.a2.10.s17', l2: 'Dicam vobis fabulam de rege et regina.', show: 'Dīcam vōbīs fābulam dē rēge et rēgīnā.', l1: 'I will tell you a story about a king and a queen.', words: ['la.dico', 'la.fabula', 'la.rex', 'la.regina'], gap: 'Dicam', gapHint: 'future, 3rd conjugation', grammar: 'la.g.future' },
      { id: 'la.a2.10.s18', l2: 'Pueri nocte non dormiebant, sed ludebant.', show: 'Puerī nocte nōn dormiēbant, sed lūdēbant.', l1: 'The boys were not sleeping at night, but playing.', words: ['la.dormio', 'la.ludo', 'la.nox'], gap: 'ludebant', gapHint: 'imperfect, 3rd conjugation', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s19', l2: 'Regina populum amabat, et populus reginam.', show: 'Rēgīna populum amābat, et populus rēgīnam.', l1: 'The queen loved the people, and the people loved the queen.', words: ['la.regina', 'la.populus', 'la.amo'], gap: 'amabat', grammar: 'la.g.imperfect' },
      { id: 'la.a2.10.s20', l2: 'Audietisne me, pueri? Audiemus, magister.', show: 'Audiētisne mē, puerī? Audiēmus, magister.', l1: 'Will you listen to me, boys? We will listen, teacher.', words: ['la.audio', 'la.ne', 'la.magister'], gap: 'Audiemus', gapHint: 'future, 4th conjugation', grammar: 'la.g.future' },
      { id: 'la.a2.10.s21', l2: 'Deinde Romani cum Graecis non iam pugnabant, sed pacem habebant.', show: 'Deinde Rōmānī cum Graecīs nōn iam pugnābant, sed pācem habēbant.', l1: 'Then the Romans were no longer fighting with the Greeks, but had peace.', words: ['la.deinde', 'la.pugno', 'la.pax', 'la.habeo'], gap: 'habebant', grammar: 'la.g.imperfect' }
    ],
    dialogue: [
      { who: 'Marcus', l2: 'Pater, narra nobis de regibus Romanis!', l1: 'Father, tell us about the Roman kings!' },
      { who: 'Iulius', l2: 'Olim, pueri, Roma oppidum parvum erat. Romulus primus rex erat.', l1: 'Once, boys, Rome was a small town. Romulus was the first king.' },
      { who: 'Quintus', l2: 'Pugnabantne Romani tunc cum aliis populis?', l1: 'Did the Romans fight with other peoples then?' },
      { who: 'Iulius', l2: 'Semper pugnabant. Et semper vincebant! Deinde urbem magnam aedificabant.', l1: 'They were always fighting. And always winning! Then they built a great city.' },
      { who: 'Marcus', l2: 'Et nunc? Eritne bellum, pater?', l1: 'And now? Will there be a war, father?' },
      { who: 'Iulius', l2: 'Non erit. Pax erit, et vos in pace vivetis. Nunc ite, pueri: mater vos exspectat.', l1: 'There will not. There will be peace, and you will live in peace. Now go, boys: your mother is waiting for you.' }
    ]
  },
  {
    id: 'la.a2.11',
    level: 'A2',
    title: 'Perfectum',
    intro: 'What happened: the founding of Rome, soldiers, generals and enemies. The perfect tense is the tense of narrative and of completed action, and every verb has its own perfect stem, so from now on you learn verbs with all their principal parts.',
    grammar: [
      {
        id: 'la.g.perfect',
        title: 'The perfect tense',
        body: 'The perfect reports a finished action: **vēnit** he came, he has come. Perfect stem (third principal part minus **-ī**) plus endings that are the same for every verb.\n\n- **Rōmulus Rōmam condidit.** Romulus founded Rome.\n- **Quid fēcistī?** What have you done?\n\n| | amāre | venīre | esse |\n|---|---|---|---|\n| ego | amāv**ī** | vēn**ī** | fu**ī** |\n| tū | amāv**istī** | vēn**istī** | fu**istī** |\n| is | amāv**it** | vēn**it** | fu**it** |\n| nōs | amāv**imus** | vēn**imus** | fu**imus** |\n| vōs | amāv**istis** | vēn**istis** | fu**istis** |\n| eī | amāv**ērunt** | vēn**ērunt** | fu**ērunt** |\n\nThe perfect stem must be learnt with each verb: **habuī, dīxī, vīdī, dedī**.',
        checks: [
          { q: 'Which form is perfect?', options: ['veniet', 'vēnit', 'veniēbat'], answer: 1, why: 'vēnit uses the perfect stem vēn- and the ending -it.' },
          { q: '"You (sg.) have loved" is ...', options: ['amāvistī', 'amāvistis', 'amāvit'], answer: 0, why: '-istī is the second person singular perfect ending.' },
          { q: 'Which is "they were" in the perfect?', options: ['erant', 'fuit', 'fuērunt'], answer: 2, why: 'The perfect stem of sum is fu-; -ērunt is "they".' }
        ]
      },
      {
        id: 'la.g.perfect-vs-imperfect',
        title: 'Perfect or imperfect?',
        body: 'The imperfect paints the background; the perfect states the events that move the story on.\n\n- **Puerī lūdēbant. Subitō canis vēnit.** The boys were playing. Suddenly a dog came.\n- **Rēgēs Rōmam multōs annōs rēxērunt.** Kings ruled Rome for many years. (a closed period, so perfect)\n- **Quid fēcistī? Vīdī.** What did you do? / What have you done? I saw it.\n\n> Learn verbs with all four principal parts: **mittō, mittere, mīsī, missum**. The fourth is needed later for the passive.',
        checks: [
          { q: '"The boys were playing" (background):', options: ['Puerī lūsērunt.', 'Puerī lūdēbant.'], answer: 1, why: 'Background action takes the imperfect.' },
          { q: '"Suddenly a dog came." Which tense?', options: ['canis vēnit', 'canis veniēbat'], answer: 0, why: 'An event that moves the story on is perfect.' },
          { q: 'Which is the fourth principal part of "mittō"?', options: ['mittere', 'mīsī', 'missum'], answer: 2, why: 'The fourth part, missum, is needed for the passive.' }
        ]
      }
    ],
    items: [
      { id: 'la.miles', l2: 'miles', show: 'mīles', l1: 'soldier', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'mīles', 'gen. sg.': 'mīlitis', 'acc. sg.': 'mīlitem', 'nom. pl.': 'mīlitēs', 'gen. pl.': 'mīlitum' } },
      { id: 'la.dux', l2: 'dux', show: 'dux', l1: 'leader, general', pos: 'n', gender: 'm', alt1: ['leader', 'general', 'commander', 'guide'], forms: { 'nom. sg.': 'dux', 'gen. sg.': 'ducis', 'acc. sg.': 'ducem', 'nom. pl.': 'ducēs' } },
      { id: 'la.hostis', l2: 'hostis', show: 'hostis', l1: 'enemy (of the state)', pos: 'n', gender: 'm', alt1: ['enemy'], forms: { 'nom. sg.': 'hostis', 'gen. sg.': 'hostis', 'nom. pl.': 'hostēs', 'acc. pl.': 'hostēs', 'gen. pl.': 'hostium' }, note: 'A public enemy, usually plural "the enemy". A personal enemy is inimīcus.' },
      { id: 'la.victoria', l2: 'victoria', show: 'victōria', l1: 'victory', pos: 'n', gender: 'f' },
      { id: 'la.gladius', l2: 'gladius', show: 'gladius', l1: 'sword', pos: 'n', gender: 'm' },
      { id: 'la.castra', l2: 'castra', show: 'castra', l1: 'camp (military)', pos: 'n', gender: 'pl', alt1: ['camp'], forms: { 'nom./acc.': 'castra', 'gen.': 'castrōrum', 'dat./abl.': 'castrīs' }, note: 'Neuter plural with singular meaning: castra sunt, the camp is.' },
      { id: 'la.consul', l2: 'consul', show: 'cōnsul', l1: 'consul', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'cōnsul', 'gen. sg.': 'cōnsulis', 'nom. pl.': 'cōnsulēs' }, note: 'One of the two chief magistrates elected each year in the Republic.' },
      { id: 'la.mitto', l2: 'mitto', show: 'mittō', l1: 'I send', pos: 'v', forms: { 'infinitive': 'mittere', 'perfect': 'mīsī', 'supine': 'missum', 'he sent': 'mīsit', 'they sent': 'mīsērunt' } },
      { id: 'la.pono', l2: 'pono', show: 'pōnō', l1: 'I put, I place', pos: 'v', alt1: ['I put', 'I place', 'I set'], forms: { 'infinitive': 'pōnere', 'perfect': 'posuī', 'supine': 'positum' } },
      { id: 'la.vivo', l2: 'vivo', show: 'vīvō', l1: 'I live, I am alive', pos: 'v', alt1: ['I live', 'I am alive'], forms: { 'infinitive': 'vīvere', 'perfect': 'vīxī', 'supine': 'vīctum' }, note: 'To be alive; to live in a place is habitāre.' },
      { id: 'la.condo', l2: 'condo', show: 'condō', l1: 'I found (a city); I store away', pos: 'v', alt1: ['I found', 'I establish', 'I store'], forms: { 'infinitive': 'condere', 'perfect': 'condidī', 'supine': 'conditum' }, note: 'ab urbe conditā (a.u.c.), "from the founding of the city", the Roman era.' },
      { id: 'la.rego', l2: 'rego', show: 'regō', l1: 'I rule; I guide', pos: 'v', alt1: ['I rule', 'I guide', 'I direct'], forms: { 'infinitive': 'regere', 'perfect': 'rēxī', 'supine': 'rēctum' } },
      { id: 'la.relinquo', l2: 'relinquo', show: 'relinquō', l1: 'I leave behind, I abandon', pos: 'v', alt1: ['I leave behind', 'I abandon', 'I leave'], forms: { 'infinitive': 'relinquere', 'perfect': 'relīquī', 'supine': 'relictum' } },
      { id: 'la.peto', l2: 'peto', show: 'petō', l1: 'I seek; I ask for; I attack', pos: 'v', alt1: ['I seek', 'I ask for', 'I attack', 'I head for'], forms: { 'infinitive': 'petere', 'perfect': 'petīvī', 'supine': 'petītum' }, note: 'Very wide meaning: to make for a place, to ask someone (ā + abl.) for something, to attack.' },
      { id: 'la.gero', l2: 'gero', show: 'gerō', l1: 'I carry on, I wage; I wear', pos: 'v', alt1: ['I wage', 'I carry on', 'I conduct', 'I wear'], forms: { 'infinitive': 'gerere', 'perfect': 'gessī', 'supine': 'gestum' }, note: 'bellum gerere wage war; rēs gestae deeds, history.' },
      { id: 'la.ago', l2: 'ago', show: 'agō', l1: 'I drive; I do, I act', pos: 'v', alt1: ['I do', 'I drive', 'I act', 'I spend (time)'], forms: { 'infinitive': 'agere', 'perfect': 'ēgī', 'supine': 'āctum' }, note: 'Quid agis? = How are you? (literally "what are you doing?").' },
      { id: 'la.duco', l2: 'duco', show: 'dūcō', l1: 'I lead', pos: 'v', forms: { 'infinitive': 'dūcere', 'perfect': 'dūxī', 'supine': 'ductum' }, note: 'Imperative dūc! uxōrem dūcere = to marry (of a man).' },
      { id: 'la.interficio', l2: 'interficio', show: 'interficiō', l1: 'I kill', pos: 'v', forms: { 'infinitive': 'interficere', 'perfect': 'interfēcī', 'supine': 'interfectum' } },
      { id: 'la.tandem', l2: 'tandem', show: 'tandem', l1: 'at last, finally', pos: 'adv', alt1: ['at last', 'finally'] },
      { id: 'la.subito', l2: 'subito', show: 'subitō', l1: 'suddenly', pos: 'adv' },
      { id: 'la.statim', l2: 'statim', show: 'statim', l1: 'at once, immediately', pos: 'adv', alt1: ['at once', 'immediately'] }
    ],
    sentences: [
      { id: 'la.a2.11.s01', l2: 'Romulus urbem Romam condidit.', show: 'Rōmulus urbem Rōmam condidit.', l1: 'Romulus founded the city of Rome.', words: ['la.condo', 'la.urbs'], gap: 'condidit', gapHint: 'perfect', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s02', l2: 'Olim Graeci cum Troianis bellum gesserunt et Troiam ceperunt.', show: 'Ōlim Graecī cum Trōiānīs bellum gessērunt et Trōiam cēpērunt.', l1: 'Once the Greeks waged war with the Trojans and took Troy.', words: ['la.gero', 'la.bellum', 'la.capio', 'la.olim'], gap: 'gesserunt', gapHint: 'perfect, they', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s03', l2: 'Heri Iulius ad urbem iit et amicum vidit.', show: 'Herī Iūlius ad urbem iit et amīcum vīdit.', l1: 'Yesterday Iulius went to the city and saw a friend.', words: ['la.heri', 'la.eo', 'la.video', 'la.amicus'], gap: 'vidit', gapHint: 'perfect of videō', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s04', l2: 'Milites hostes vicerunt et laeti in castra venerunt.', show: 'Mīlitēs hostēs vīcērunt et laetī in castra vēnērunt.', l1: 'The soldiers defeated the enemy and came happily into the camp.', words: ['la.miles', 'la.hostis', 'la.vinco', 'la.castra'], gap: 'vicerunt', gapHint: 'perfect of vincō', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s05', l2: 'Quid fecisti heri? Librum legi et litteras scripsi.', show: 'Quid fēcistī herī? Librum lēgī et litterās scrīpsī.', l1: 'What did you do yesterday? I read a book and wrote letters.', alt1: ['What have you done yesterday? I read a book and wrote some letters.'], words: ['la.facio', 'la.lego', 'la.scribo', 'la.littera'], gap: 'fecisti', gapHint: 'perfect, you (sg.)', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s06', l2: 'Dux milites in Galliam misit.', show: 'Dux mīlitēs in Galliam mīsit.', l1: 'The general sent the soldiers into Gaul.', words: ['la.dux', 'la.miles', 'la.mitto'], gap: 'misit', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s07', l2: 'Consul gladium in terra posuit et dixit: “Pax est.”', show: 'Cōnsul gladium in terrā posuit et dīxit: “Pāx est.”', l1: 'The consul laid his sword on the ground and said: “There is peace.”', words: ['la.consul', 'la.gladius', 'la.pono', 'la.dico'], gap: 'posuit', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s08', l2: 'Hostes castra Romana subito petiverunt.', show: 'Hostēs castra Rōmāna subitō petīvērunt.', l1: 'The enemy suddenly attacked the Roman camp.', words: ['la.hostis', 'la.castra', 'la.subito', 'la.peto'], gap: 'subito' },
      { id: 'la.a2.11.s09', l2: 'Romulus Remum interfecit et solus urbem rexit.', show: 'Rōmulus Remum interfēcit et sōlus urbem rēxit.', l1: 'Romulus killed Remus and ruled the city alone.', words: ['la.interficio', 'la.rego', 'la.solus'], gap: 'interfecit', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s10', l2: 'Multos annos reges Romam rexerunt; deinde consules fuerunt.', show: 'Multōs annōs rēgēs Rōmam rēxērunt; deinde cōnsulēs fuērunt.', l1: 'For many years kings ruled Rome; then there were consuls.', words: ['la.rego', 'la.rex', 'la.consul', 'la.annus'], gap: 'rexerunt', grammar: 'la.g.perfect-vs-imperfect' },
      { id: 'la.a2.11.s11', l2: 'Fuistine in urbe? Fui, et multa vidi.', show: 'Fuistīne in urbe? Fuī, et multa vīdī.', l1: 'Have you been in the city? I have, and I saw many things.', alt1: ['Were you in the city? I was, and I saw a lot.'], words: ['la.sum', 'la.video', 'la.ne'], gap: 'Fui', gapHint: 'perfect of sum', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s12', l2: 'Rex multos annos vixit; tandem pacem habuit.', show: 'Rēx multōs annōs vīxit; tandem pācem habuit.', l1: 'The king lived many years; at last he had peace.', words: ['la.vivo', 'la.tandem', 'la.pax', 'la.annus'], gap: 'vixit', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s13', l2: 'Milites gladios ceperunt et statim pugnaverunt.', show: 'Mīlitēs gladiōs cēpērunt et statim pugnāvērunt.', l1: 'The soldiers seized their swords and fought at once.', words: ['la.gladius', 'la.capio', 'la.statim', 'la.pugno'], gap: 'statim' },
      { id: 'la.a2.11.s14', l2: 'Dominus servum reliquit; servus solus in villa mansit.', show: 'Dominus servum relīquit; servus sōlus in vīllā mānsit.', l1: 'The master left the slave behind; the slave stayed alone at the villa.', words: ['la.relinquo', 'la.maneo', 'la.servus'], gap: 'mansit', gapHint: 'perfect of maneō', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s15', l2: 'Tandem pax venit; homines laeti fuerunt.', show: 'Tandem pāx vēnit; hominēs laetī fuērunt.', l1: 'At last peace came; people were happy.', words: ['la.tandem', 'la.pax', 'la.venio', 'la.sum'], gap: 'fuerunt', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s16', l2: 'Ego miles fui, pater meus miles fuit; nunc filius meus miles est.', show: 'Ego mīles fuī, pater meus mīles fuit; nunc fīlius meus mīles est.', l1: 'I was a soldier, my father was a soldier; now my son is a soldier.', words: ['la.miles', 'la.sum', 'la.nunc'], gap: 'fui', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s17', l2: 'Quid egistis in ludo? Litteras scripsimus et numeros didicimus.', show: 'Quid ēgistis in lūdō? Litterās scrīpsimus et numerōs didicimus.', l1: 'What did you do at school? We wrote letters and learned numbers.', words: ['la.ago', 'la.scribo', 'la.disco', 'la.numerus'], gap: 'didicimus', gapHint: 'perfect of discō (reduplicated)', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s18', l2: 'Hostes subito venerunt, sed milites non timuerunt.', show: 'Hostēs subitō vēnērunt, sed mīlitēs nōn timuērunt.', l1: 'The enemy came suddenly, but the soldiers were not afraid.', words: ['la.hostis', 'la.subito', 'la.timeo', 'la.miles'], gap: 'timuerunt', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s19', l2: 'Consules Romani exercitum in Africam duxerunt.', show: 'Cōnsulēs Rōmānī exercitum in Āfricam dūxērunt.', l1: 'The Roman consuls led the army into Africa.', words: ['la.consul', 'la.exercitus', 'la.duco'], gap: 'duxerunt', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s20', l2: 'Audivistis? Caesar hostes vicit et victoriam magnam habuit!', show: 'Audīvistis? Caesar hostēs vīcit et victōriam magnam habuit!', l1: 'Have you heard? Caesar defeated the enemy and had a great victory!', words: ['la.audio', 'la.vinco', 'la.victoria', 'la.habeo'], gap: 'vicit', grammar: 'la.g.perfect' },
      { id: 'la.a2.11.s21', l2: 'Pueri in horto ludebant; subito pater venit et eos vocavit.', show: 'Puerī in hortō lūdēbant; subitō pater vēnit et eōs vocāvit.', l1: 'The boys were playing in the garden; suddenly their father came and called them.', words: ['la.ludo', 'la.subito', 'la.venio', 'la.voco'], gap: 'venit', gapHint: 'perfect (long ē); the imperfect sets the scene', grammar: 'la.g.perfect-vs-imperfect' }
    ],
    dialogue: [
      { who: 'Magister', l2: 'Quis Romam condidit, Tite?', l1: 'Who founded Rome, Titus?' },
      { who: 'Titus', l2: 'Romulus Romam condidit, magister, et primus rex fuit.', l1: 'Romulus founded Rome, teacher, and was the first king.' },
      { who: 'Magister', l2: 'Bene. Et quid Romulus fratri suo fecit?', l1: 'Good. And what did Romulus do to his brother?' },
      { who: 'Marcus', l2: 'Remum interfecit! Deinde solus urbem rexit.', l1: 'He killed Remus! Then he ruled the city alone.' },
      { who: 'Magister', l2: 'Ita est. Quot annos reges Romam rexerunt?', l1: 'That is right. How many years did kings rule Rome?' },
      { who: 'Sextus', l2: 'Multos annos. Tandem populus reges reliquit et consules fecit.', l1: 'Many years. At last the people abandoned the kings and made consuls.' },
      { who: 'Magister', l2: 'Optime respondistis, pueri. Hodie bene didicistis.', l1: 'You have answered excellently, boys. Today you have learned well.' }
    ]
  },
  {
    id: 'la.a2.12',
    level: 'A2',
    title: 'Pronomina',
    intro: 'This and that, he, she and it, himself and his own: the demonstrative pronouns, the reflexive, and the possessives noster and vester, with the vocabulary of the wider family.',
    grammar: [
      {
        id: 'la.g.demonstratives',
        title: 'hic, ille, is',
        body: '**hic** this (near me), **ille** that (far away), **is** he, she, it, used alone or with a noun.\n\n- **Hic liber meus est.** This book is mine.\n- **Eam amō.** I love her.\n\n| | hic | ille | is |\n|---|---|---|---|\n| nom. | hic haec hoc | ille illa illud | is ea id |\n| acc. | hunc hanc hoc | illum illam illud | eum eam id |\n| gen. | huius | illīus | eius |\n| dat. | huic | illī | eī |\n| abl. | hōc hāc hōc | illō illā illō | eō eā eō |\n\nPlurals go like **bonī, -ae, -a**: **hī, hae, haec; illī, -ae, -a; eī, eae, ea**.',
        checks: [
          { q: 'Which means "this book" (near me)?', options: ['hic liber', 'ille liber', 'is liber'], answer: 0, why: 'hic means this, near the speaker; ille that, far away.' },
          { q: '"I love her" is ...', options: ['Eum amō.', 'Eam amō.', 'Eius amō.'], answer: 1, why: 'eam is the feminine accusative of is, ea, id.' },
          { q: 'Pick the genitive of "ille".', options: ['illī', 'illīus', 'illō'], answer: 1, why: 'Genitive singular of ille is illīus for all genders.' }
        ]
      },
      {
        id: 'la.g.reflexive-possessives',
        title: 'The reflexive se and suus; eius; noster and vester',
        body: '**sē** and **suus** point back to the subject of their own sentence; for someone else\'s "his, her, their" use **eius / eōrum**.\n\n- **Mārcus sē videt.** Marcus sees himself.\n- **Iūlius uxōrem suam amat.** Iulius loves his own wife.\n- **Uxor eius Aemilia est.** His wife is Aemilia.\n\n**sē** (acc./abl.), **sibi** (dat.), **suī** (gen.) are the same for singular and plural.\n\n**noster, nostra, nostrum** our and **vester, vestra, vestrum** your (plural) decline like **pulcher**: **Haec est domus nostra.** This is our house.',
        checks: [
          { q: '"Iulius loves his own wife":', options: ['uxōrem suam', 'uxōrem eius'], answer: 0, why: 'suus points back to the subject, Iulius.' },
          { q: '"His wife is Aemilia" (someone else\'s wife):', options: ['Uxor sua', 'Uxor eius'], answer: 1, why: 'For someone other than the subject use eius.' },
          { q: 'Which means "our house"?', options: ['domus vestra', 'domus sua', 'domus nostra'], answer: 2, why: 'noster is our; vester is your (plural).' }
        ]
      }
    ],
    items: [
      { id: 'la.hic', l2: 'hic, haec, hoc', show: 'hic, haec, hoc', l1: 'this; he, she, it (the latter)', pos: 'pron', alt1: ['this', 'this one'], alt2: ['hic'], forms: { 'm': 'hic', 'f': 'haec', 'n': 'hoc', 'acc. m': 'hunc', 'gen.': 'huius', 'dat.': 'huic', 'm pl.': 'hī', 'n pl.': 'haec' }, note: 'Short i in the pronoun; the adverb hīc "here" has a long one.' },
      { id: 'la.ille', l2: 'ille', show: 'ille', l1: 'that; he, she, it (the former); the famous', pos: 'pron', alt1: ['that', 'that one', 'he'], forms: { 'm': 'ille', 'f': 'illa', 'n': 'illud', 'acc. m': 'illum', 'gen.': 'illīus', 'dat.': 'illī', 'm pl.': 'illī' } },
      { id: 'la.is', l2: 'is', show: 'is', l1: 'he; that (referring back)', pos: 'pron', alt1: ['he', 'that', 'this'], forms: { 'm': 'is', 'f': 'ea', 'n': 'id', 'acc. m': 'eum', 'acc. f': 'eam', 'gen.': 'eius', 'dat.': 'eī', 'm pl.': 'eī', 'acc. m pl.': 'eōs', 'gen. pl.': 'eōrum' }, note: 'The unemphatic third-person pronoun; eius = his, her, its.' },
      { id: 'la.iste', l2: 'iste', show: 'iste', l1: 'that (of yours); that (contemptuous)', pos: 'pron', alt1: ['that', 'that one of yours'], forms: { 'm': 'iste', 'f': 'ista', 'n': 'istud', 'acc. m': 'istum', 'gen.': 'istīus' } },
      { id: 'la.ipse', l2: 'ipse', show: 'ipse', l1: 'himself, herself, itself; the very (emphatic)', pos: 'pron', alt1: ['himself', 'herself', 'itself', 'the very', 'in person'], forms: { 'm': 'ipse', 'f': 'ipsa', 'n': 'ipsum', 'acc. m': 'ipsum', 'gen.': 'ipsīus', 'dat.': 'ipsī' }, note: 'Emphatic, not reflexive: rēx ipse vēnit, the king himself came.' },
      { id: 'la.idem', l2: 'idem', show: 'īdem', l1: 'the same', pos: 'pron', forms: { 'm': 'īdem', 'f': 'eadem', 'n': 'idem', 'acc. m': 'eundem', 'acc. f': 'eandem', 'gen.': 'eiusdem', 'm pl.': 'eīdem / īdem' } },
      { id: 'la.se', l2: 'se', show: 'sē', l1: 'himself, herself, themselves (reflexive object)', pos: 'pron', alt1: ['himself', 'herself', 'themselves', 'itself', 'oneself'], forms: { 'acc./abl.': 'sē', 'gen.': 'suī', 'dat.': 'sibi' }, note: 'Refers to the subject of the clause. sēcum = with him/herself.' },
      { id: 'la.suus', l2: 'suus', show: 'suus', l1: 'his own, her own, their own', pos: 'adj', alt1: ['his', 'her', 'their', 'his own', 'their own', 'its own'], forms: { 'm': 'suus', 'f': 'sua', 'n': 'suum' }, note: 'Only of the subject; otherwise use eius, eōrum.' },
      { id: 'la.noster', l2: 'noster', show: 'noster', l1: 'our, ours', pos: 'adj', alt1: ['our'], forms: { 'm': 'noster', 'f': 'nostra', 'n': 'nostrum' } },
      { id: 'la.vester', l2: 'vester', show: 'vester', l1: 'your (plural owners), yours', pos: 'adj', alt1: ['your'], forms: { 'm': 'vester', 'f': 'vestra', 'n': 'vestrum' } },
      { id: 'la.frater', l2: 'frater', show: 'frāter', l1: 'brother', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'frāter', 'gen. sg.': 'frātris', 'acc. sg.': 'frātrem', 'nom. pl.': 'frātrēs' } },
      { id: 'la.soror', l2: 'soror', show: 'soror', l1: 'sister', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'soror', 'gen. sg.': 'sorōris', 'acc. sg.': 'sorōrem', 'nom. pl.': 'sorōrēs' } },
      { id: 'la.uxor', l2: 'uxor', show: 'uxor', l1: 'wife', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'uxor', 'gen. sg.': 'uxōris', 'acc. sg.': 'uxōrem' } },
      { id: 'la.maritus', l2: 'maritus', show: 'marītus', l1: 'husband', pos: 'n', gender: 'm', note: 'Also vir in the sense "husband".' },
      { id: 'la.senex', l2: 'senex', show: 'senex', l1: 'old man; old', pos: 'n', gender: 'm', alt1: ['old man', 'old'], forms: { 'nom. sg.': 'senex', 'gen. sg.': 'senis', 'acc. sg.': 'senem', 'nom. pl.': 'senēs', 'gen. pl.': 'senum' } },
      { id: 'la.iuvenis', l2: 'iuvenis', show: 'iuvenis', l1: 'young man; young', pos: 'n', gender: 'm', alt1: ['young man', 'youth', 'young'], forms: { 'nom. sg.': 'iuvenis', 'gen. sg.': 'iuvenis', 'dat. sg.': 'iuvenī', 'nom. pl.': 'iuvenēs', 'gen. pl.': 'iuvenum' } },
      { id: 'la.alius', l2: 'alius', show: 'alius', l1: 'another, other (of many)', pos: 'adj', alt1: ['other', 'another', 'different'], forms: { 'm': 'alius', 'f': 'alia', 'n': 'aliud', 'gen.': 'alīus / alterīus', 'dat.': 'aliī' }, note: 'aliī ... aliī = some ... others.' },
      { id: 'la.alter', l2: 'alter', show: 'alter', l1: 'the other (of two); the second', pos: 'adj', alt1: ['the other', 'the second', 'one of two'], forms: { 'm': 'alter', 'f': 'altera', 'n': 'alterum', 'gen.': 'alterīus', 'dat.': 'alterī' }, note: 'alter ... alter = the one ... the other.' },
      { id: 'la.nemo', l2: 'nemo', show: 'nēmō', l1: 'nobody, no one', pos: 'pron', alt1: ['nobody', 'no one'], forms: { 'nom.': 'nēmō', 'acc.': 'nēminem', 'dat.': 'nēminī', 'gen.': 'nūllīus', 'abl.': 'nūllō' } },
      { id: 'la.nihil', l2: 'nihil', show: 'nihil', l1: 'nothing', pos: 'pron', alt2: ['nil'], note: 'Indeclinable; genitive and ablative are supplied by nūllīus reī, nūllā rē.' }
    ],
    sentences: [
      { id: 'la.a2.12.s01', l2: 'Hic puer frater meus est; illa puella soror mea est.', show: 'Hic puer frāter meus est; illa puella soror mea est.', l1: 'This boy is my brother; that girl is my sister.', words: ['la.hic', 'la.frater', 'la.ille', 'la.soror'], gap: 'Hic', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s02', l2: 'Quis est ille vir? Ille est maritus sororis meae.', show: 'Quis est ille vir? Ille est marītus sorōris meae.', l1: "Who is that man? He is my sister's husband.", alt1: ['Who is that man? That is the husband of my sister.'], words: ['la.ille', 'la.maritus', 'la.soror'], gap: 'Ille', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s03', l2: 'Iulius uxorem suam amat; uxor eius Aemilia est.', show: 'Iūlius uxōrem suam amat; uxor eius Aemilia est.', l1: 'Iulius loves his wife; his wife is Aemilia.', words: ['la.uxor', 'la.suus', 'la.is', 'la.amo'], gap: 'suam', gapHint: 'his own: refers to the subject', grammar: 'la.g.reflexive-possessives' },
      { id: 'la.a2.12.s04', l2: 'Haec est domus nostra; illa domus vestra est.', show: 'Haec est domus nostra; illa domus vestra est.', l1: 'This is our house; that is your house.', words: ['la.hic', 'la.noster', 'la.ille', 'la.vester'], gap: 'Haec', gapHint: 'feminine, agrees with domus', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s05', l2: 'Marcus se in aqua videt.', show: 'Mārcus sē in aquā videt.', l1: 'Marcus sees himself in the water.', words: ['la.se', 'la.video', 'la.aqua'], gap: 'se', grammar: 'la.g.reflexive-possessives' },
      { id: 'la.a2.12.s06', l2: 'Hoc non est meum, sed tuum.', show: 'Hoc nōn est meum, sed tuum.', l1: 'This is not mine, but yours.', words: ['la.hic', 'la.meus', 'la.tuus'], gap: 'Hoc', gapHint: 'neuter', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s07', l2: 'Senex iuveni dixit: “Vita brevis est.”', show: 'Senex iuvenī dīxit: “Vīta brevis est.”', l1: 'The old man said to the young man: “Life is short.”', words: ['la.senex', 'la.iuvenis', 'la.dico', 'la.vita'], gap: 'iuveni', gapHint: 'dative', grammar: 'la.g.dative' },
      { id: 'la.a2.12.s08', l2: 'Idem magister pueros et puellas docet.', show: 'Īdem magister puerōs et puellās docet.', l1: 'The same teacher teaches the boys and the girls.', words: ['la.idem', 'la.magister', 'la.doceo'], gap: 'Idem', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s09', l2: 'Ipse rex ad castra venit.', show: 'Ipse rēx ad castra vēnit.', l1: 'The king himself came to the camp.', alt1: ['The king in person came to the camp.'], words: ['la.ipse', 'la.rex', 'la.castra'], gap: 'Ipse', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s10', l2: 'Davus Medum vocat, sed is non respondet.', show: 'Dāvus Mēdum vocat, sed is nōn respondet.', l1: 'Davus calls Medus, but he does not answer.', words: ['la.is', 'la.voco', 'la.respondeo'], gap: 'is', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s11', l2: 'Vidistine eos? Eos vidi, sed eas non vidi.', show: 'Vīdistīne eōs? Eōs vīdī, sed eās nōn vīdī.', l1: 'Did you see them (the men)? I saw them, but I did not see the women.', alt1: ['Have you seen them? I saw the men, but not the women.'], words: ['la.is', 'la.video', 'la.ne'], gap: 'eos', gapHint: 'accusative masculine plural', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s12', l2: 'Duo pueri sunt: alter legit, alter ludit.', show: 'Duo puerī sunt: alter legit, alter lūdit.', l1: 'There are two boys: one is reading, the other is playing.', words: ['la.alter', 'la.duo', 'la.lego', 'la.ludo'], gap: 'alter', grammar: 'la.g.reflexive-possessives' },
      { id: 'la.a2.12.s13', l2: 'Nemo in villa est; nihil audio.', show: 'Nēmō in vīllā est; nihil audiō.', l1: 'Nobody is at the villa; I hear nothing.', alt1: ["There is no one in the house; I can't hear anything."], words: ['la.nemo', 'la.nihil', 'la.audio'], gap: 'Nemo', grammar: 'la.g.reflexive-possessives' },
      { id: 'la.a2.12.s14', l2: 'Iste servus improbus est!', show: 'Iste servus improbus est!', l1: 'That slave of yours is a scoundrel!', alt1: ['That slave is wicked!'], words: ['la.iste', 'la.servus', 'la.improbus'], gap: 'Iste', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s15', l2: 'Soror mea cum fratre suo in horto ambulat.', show: 'Soror mea cum frātre suō in hortō ambulat.', l1: 'My sister is walking in the garden with her brother.', words: ['la.soror', 'la.frater', 'la.suus', 'la.ambulo'], gap: 'suo', gapHint: 'her own', grammar: 'la.g.reflexive-possessives' },
      { id: 'la.a2.12.s16', l2: 'Pater eorum consul erat.', show: 'Pater eōrum cōnsul erat.', l1: 'Their father was a consul.', alt1: ['The father of those men was consul.'], words: ['la.is', 'la.pater', 'la.consul'], gap: 'eorum', gapHint: 'genitive plural: their (not the subject)', grammar: 'la.g.reflexive-possessives' },
      { id: 'la.a2.12.s17', l2: 'Nos domum nostram amamus, vos vestram.', show: 'Nōs domum nostram amāmus, vōs vestram.', l1: 'We love our home, you love yours.', words: ['la.noster', 'la.vester', 'la.domus'], gap: 'vestram', grammar: 'la.g.reflexive-possessives' },
      { id: 'la.a2.12.s18', l2: 'Ea femina uxor consulis est.', show: 'Ea fēmina uxor cōnsulis est.', l1: "That woman is the consul's wife.", alt1: ['That woman is the wife of the consul.'], words: ['la.is', 'la.femina', 'la.uxor'], gap: 'Ea', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s19', l2: 'Hi homines Romani sunt, illi Graeci.', show: 'Hī hominēs Rōmānī sunt, illī Graecī.', l1: 'These people are Romans, those are Greeks.', words: ['la.hic', 'la.ille', 'la.homo'], gap: 'illi', gapHint: 'masculine plural', grammar: 'la.g.demonstratives' },
      { id: 'la.a2.12.s20', l2: 'Alii dormiunt, alii laborant.', show: 'Aliī dormiunt, aliī labōrant.', l1: 'Some are sleeping, others are working.', words: ['la.alius', 'la.dormio', 'la.laboro'], gap: 'Alii', grammar: 'la.g.reflexive-possessives' },
      { id: 'la.a2.12.s21', l2: 'Sibi omnia cepit, nobis nihil dedit.', show: 'Sibi omnia cēpit, nōbīs nihil dedit.', l1: 'He took everything for himself and gave us nothing.', words: ['la.se', 'la.omnis', 'la.nihil', 'la.do'], gap: 'Sibi', gapHint: 'dative of the reflexive', grammar: 'la.g.reflexive-possessives' }
    ],
    dialogue: [
      { who: 'Iulia', l2: 'Quis est hic iuvenis, mater?', l1: 'Who is this young man, mother?' },
      { who: 'Aemilia', l2: 'Hic est frater meus, Lucius. Is in urbe habitat.', l1: 'This is my brother, Lucius. He lives in the city.' },
      { who: 'Iulia', l2: 'Et illa femina? Estne uxor eius?', l1: 'And that woman? Is she his wife?' },
      { who: 'Aemilia', l2: 'Est. Nomen eius Claudia est. Illi duo pueri filii eorum sunt.', l1: 'She is. Her name is Claudia. Those two boys are their sons.' },
      { who: 'Iulia', l2: 'Alter magnus est, alter parvus. Idem nomen habent?', l1: 'One is big, the other small. Do they have the same name?' },
      { who: 'Aemilia', l2: 'Non idem: hic Lucius est, ut pater suus, ille Gaius.', l1: 'Not the same: this one is Lucius, like his father, that one Gaius.' },
      { who: 'Lucius', l2: 'Salve, Iulia! Nemo mihi dixit: tu ipsa iam magna puella es!', l1: 'Hello, Iulia! Nobody told me: you yourself are already a big girl!' }
    ]
  },
  {
    id: 'la.a2.13',
    level: 'A2',
    title: 'Qui, quae, quod',
    intro: 'A walk through the city: the Forum, the temples, the baths, the theatre and the amphitheatre. The grammar is the relative pronoun qui, quae, quod, which lets you join sentences into the long periods that Latin loves.',
    grammar: [
      {
        id: 'la.g.relative',
        title: 'The relative pronoun',
        body: '**quī, quae, quod** who, which, that describes a noun; gender and number come from that noun, case from its job in its own clause.\n\n- **Vir quī vīnum vendit mercātor est.** The man who sells wine is a merchant. (subject)\n- **Puella quam vidēs soror mea est.** The girl you see is my sister. (object)\n\n| | m | f | n |\n|---|---|---|---|\n| nom. | quī | quae | quod |\n| acc. | quem | quam | quod |\n| gen. | cuius | cuius | cuius |\n| dat. | cui | cui | cui |\n| abl. | quō | quā | quō |\n\nPlural: **quī, quae, quae; quōs, quās, quae; quōrum, quārum, quōrum; quibus**.',
        checks: [
          { q: '"The girl whom you see":', options: ['Puella quae vidēs', 'Puella quam vidēs', 'Puella cui vidēs'], answer: 1, why: 'quam is accusative: the girl is the object of vidēs.' },
          { q: '"The man who sells wine":', options: ['Vir quem', 'Vir cuius', 'Vir quī'], answer: 2, why: 'quī is masculine nominative: the man is the subject of vendit.' },
          { q: 'Which is the genitive of "quī"?', options: ['cuius', 'cui', 'quō'], answer: 0, why: 'cuius is genitive, cui dative, quō ablative.' }
        ]
      }
    ],
    items: [
      { id: 'la.qui', l2: 'qui', show: 'quī', l1: 'who, which, that (relative)', pos: 'pron', alt1: ['who', 'which', 'that'], forms: { 'm': 'quī', 'f': 'quae', 'n': 'quod', 'acc. m': 'quem', 'acc. f': 'quam', 'gen.': 'cuius', 'dat.': 'cui', 'abl. m/n': 'quō', 'abl. f': 'quā', 'dat./abl. pl.': 'quibus' }, formsTitle: 'relative pronoun' },
      { id: 'la.locus', l2: 'locus', show: 'locus', l1: 'place', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'locus', 'nom. pl.': 'loca (places) / locī (passages)' }, note: 'Plural is usually neuter: loca, places.' },
      { id: 'la.forum', l2: 'forum', show: 'forum', l1: 'forum, market place; public square', pos: 'n', gender: 'n', alt1: ['forum', 'market place', 'square'] },
      { id: 'la.templum', l2: 'templum', show: 'templum', l1: 'temple', pos: 'n', gender: 'n' },
      { id: 'la.basilica', l2: 'basilica', show: 'basilica', l1: 'basilica (public hall, law court)', pos: 'n', gender: 'f', alt1: ['basilica', 'public hall'] },
      { id: 'la.theatrum', l2: 'theatrum', show: 'theātrum', l1: 'theatre', pos: 'n', gender: 'n' },
      { id: 'la.amphitheatrum', l2: 'amphitheatrum', show: 'amphitheātrum', l1: 'amphitheatre', pos: 'n', gender: 'n' },
      { id: 'la.circus', l2: 'circus', show: 'circus', l1: 'circus (race track)', pos: 'n', gender: 'm', alt1: ['circus', 'race track'], note: 'The Circus Maximus was for chariot races, not for animals and clowns.' },
      { id: 'la.thermae', l2: 'thermae', show: 'thermae', l1: 'public baths', pos: 'n', gender: 'pl', alt1: ['baths', 'public baths'], note: 'Feminine plural. Smaller baths are balneae.' },
      { id: 'la.taberna', l2: 'taberna', show: 'taberna', l1: 'shop; inn, tavern', pos: 'n', gender: 'f', alt1: ['shop', 'inn', 'tavern', 'stall'] },
      { id: 'la.pons', l2: 'pons', show: 'pōns', l1: 'bridge', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'pōns', 'gen. sg.': 'pontis', 'acc. sg.': 'pontem', 'nom. pl.': 'pontēs', 'gen. pl.': 'pontium' } },
      { id: 'la.aedificium', l2: 'aedificium', show: 'aedificium', l1: 'building', pos: 'n', gender: 'n' },
      { id: 'la.senatus', l2: 'senatus', show: 'senātus', l1: 'senate', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'senātus', 'gen. sg.': 'senātūs', 'abl. sg.': 'senātū' }, formsTitle: '4th declension', note: 'Senātus Populusque Rōmānus, SPQR, "the Senate and People of Rome".' },
      { id: 'la.pecunia', l2: 'pecunia', show: 'pecūnia', l1: 'money', pos: 'n', gender: 'f', note: 'From pecus, cattle, the earliest wealth.' },
      { id: 'la.gladiator', l2: 'gladiator', show: 'gladiātor', l1: 'gladiator', pos: 'n', gender: 'm', forms: { 'nom. sg.': 'gladiātor', 'gen. sg.': 'gladiātōris', 'nom. pl.': 'gladiātōrēs' } },
      { id: 'la.specto', l2: 'specto', show: 'spectō', l1: 'I watch, I look at', pos: 'v', alt1: ['I watch', 'I look at'], forms: { 'infinitive': 'spectāre', 'perfect': 'spectāvī', 'supine': 'spectātum' } },
      { id: 'la.emo', l2: 'emo', show: 'emō', l1: 'I buy', pos: 'v', forms: { 'infinitive': 'emere', 'perfect': 'ēmī', 'supine': 'ēmptum' } },
      { id: 'la.vendo', l2: 'vendo', show: 'vēndō', l1: 'I sell', pos: 'v', forms: { 'infinitive': 'vēndere', 'perfect': 'vēndidī', 'supine': 'vēnditum' } },
      { id: 'la.lavo', l2: 'lavo', show: 'lavō', l1: 'I wash', pos: 'v', forms: { 'infinitive': 'lavāre', 'perfect': 'lāvī', 'supine': 'lautum / lavātum' }, note: 'sē lavāre = to wash (oneself), to bathe.' },
      { id: 'la.altus', l2: 'altus', show: 'altus', l1: 'high, tall; deep', pos: 'adj', alt1: ['high', 'tall', 'deep'], forms: { 'm': 'altus', 'f': 'alta', 'n': 'altum' }, note: 'Measured from the base: both "high" and "deep".' },
      { id: 'la.plenus', l2: 'plenus', show: 'plēnus', l1: 'full (of)', pos: 'adj', alt1: ['full'], forms: { 'm': 'plēnus', 'f': 'plēna', 'n': 'plēnum' }, note: 'With genitive or ablative: plēnus hominum / hominibus, full of people.' }
    ],
    sentences: [
      { id: 'la.a2.13.s01', l2: 'Forum locus est in quo Romani ambulant et de rebus publicis dicunt.', show: 'Forum locus est in quō Rōmānī ambulant et dē rēbus pūblicīs dīcunt.', l1: 'The Forum is a place in which Romans walk and talk about public affairs.', words: ['la.forum', 'la.locus', 'la.qui', 'la.res'], gap: 'quo', gapHint: 'ablative after in', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s02', l2: 'Templum, quod in foro vides, templum Saturni est.', show: 'Templum, quod in forō vidēs, templum Sāturnī est.', l1: 'The temple which you see in the Forum is the temple of Saturn.', words: ['la.templum', 'la.qui', 'la.forum'], gap: 'quod', gapHint: 'neuter accusative', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s03', l2: 'Vir, qui in taberna vinum vendit, mercator est.', show: 'Vir, quī in tabernā vīnum vēndit, mercātor est.', l1: 'The man who sells wine in the shop is a merchant.', words: ['la.qui', 'la.taberna', 'la.vendo', 'la.mercator'], gap: 'qui', gapHint: 'nominative masculine', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s04', l2: 'Puella, quam vides, soror mea est.', show: 'Puella, quam vidēs, soror mea est.', l1: 'The girl whom you see is my sister.', alt1: ['The girl you see is my sister.'], words: ['la.qui', 'la.video', 'la.soror'], gap: 'quam', gapHint: 'accusative feminine', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s05', l2: 'Thermae sunt aedificia in quibus Romani se lavant.', show: 'Thermae sunt aedificia in quibus Rōmānī sē lavant.', l1: 'Baths are buildings in which the Romans wash themselves.', words: ['la.thermae', 'la.aedificium', 'la.qui', 'la.lavo'], gap: 'quibus', gapHint: 'ablative plural', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s06', l2: 'Pons, per quem in urbem imus, longus est.', show: 'Pōns, per quem in urbem īmus, longus est.', l1: 'The bridge over which we go into the city is long.', alt1: ['The bridge by which we enter the city is long.'], words: ['la.pons', 'la.qui', 'la.per', 'la.eo'], gap: 'quem', gapHint: 'accusative after per', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s07', l2: 'Pecuniam, quam habeo, tibi do.', show: 'Pecūniam, quam habeō, tibi dō.', l1: 'I give you the money that I have.', alt1: ['The money I have, I give to you.'], words: ['la.pecunia', 'la.qui', 'la.do'], gap: 'quam', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s08', l2: 'Senatus Romanus non in basilica, sed in Curia sedet.', show: 'Senātus Rōmānus nōn in basilicā, sed in Cūriā sedet.', l1: 'The Roman senate sits not in the basilica, but in the Curia.', words: ['la.senatus', 'la.basilica', 'la.sedeo'], gap: 'Senatus', grammar: 'la.g.decl-4-5' },
      { id: 'la.a2.13.s09', l2: 'Gladiatores, qui in amphitheatro pugnant, saepe servi sunt.', show: 'Gladiātōrēs, quī in amphitheātrō pugnant, saepe servī sunt.', l1: 'The gladiators who fight in the amphitheatre are often slaves.', words: ['la.gladiator', 'la.qui', 'la.amphitheatrum', 'la.pugno'], gap: 'qui', gapHint: 'nominative plural', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s10', l2: 'Romani ludos in circo spectant.', show: 'Rōmānī lūdōs in circō spectant.', l1: 'The Romans watch the games in the circus.', words: ['la.ludus', 'la.circus', 'la.specto'], gap: 'spectant' },
      { id: 'la.a2.13.s11', l2: 'Quis est femina cui rosas dedisti?', show: 'Quis est fēmina cui rosās dedistī?', l1: 'Who is the woman to whom you gave the roses?', words: ['la.qui', 'la.femina', 'la.do', 'la.rosa'], gap: 'cui', gapHint: 'dative', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s12', l2: 'Domus cuius ostium vides domus consulis est.', show: 'Domus cuius ōstium vidēs domus cōnsulis est.', l1: 'The house whose door you see is the house of the consul.', words: ['la.qui', 'la.ostium', 'la.domus', 'la.consul'], gap: 'cuius', gapHint: 'genitive', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s13', l2: 'Homines quorum domus in urbe sunt in thermas cotidie eunt.', show: 'Hominēs quōrum domūs in urbe sunt in thermās cotīdiē eunt.', l1: 'People whose houses are in the city go to the baths every day.', words: ['la.qui', 'la.thermae', 'la.cotidie', 'la.homo'], gap: 'quorum', gapHint: 'genitive plural', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s14', l2: 'In theatro fabulas spectamus, in amphitheatro gladiatores.', show: 'In theātrō fābulās spectāmus, in amphitheātrō gladiātōrēs.', l1: 'In the theatre we watch plays, in the amphitheatre gladiators.', words: ['la.theatrum', 'la.fabula', 'la.specto', 'la.gladiator'], gap: 'theatro' },
      { id: 'la.a2.13.s15', l2: 'Quid emis? Panem emo, et vinum quod bonum est.', show: 'Quid emis? Pānem emō, et vīnum quod bonum est.', l1: 'What are you buying? I am buying bread, and wine that is good.', words: ['la.emo', 'la.panis', 'la.vinum', 'la.qui'], gap: 'quod', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s16', l2: 'Mercator, a quo panem emi, in taberna prope forum vendit.', show: 'Mercātor, ā quō pānem ēmī, in tabernā prope forum vēndit.', l1: 'The merchant from whom I bought bread sells in a shop near the Forum.', words: ['la.mercator', 'la.qui', 'la.emo', 'la.taberna'], gap: 'quo', gapHint: 'ablative after ā', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s17', l2: 'Aedificia Romae alta et pulchra sunt.', show: 'Aedificia Rōmae alta et pulchra sunt.', l1: 'The buildings of Rome are tall and beautiful.', words: ['la.aedificium', 'la.altus', 'la.pulcher'], gap: 'alta', gapHint: 'neuter plural' },
      { id: 'la.a2.13.s18', l2: 'Taberna plena hominum est, qui vinum bibunt.', show: 'Taberna plēna hominum est, quī vīnum bibunt.', l1: 'The tavern is full of people who are drinking wine.', words: ['la.taberna', 'la.plenus', 'la.qui', 'la.bibo'], gap: 'plena', gapHint: 'plēnus + genitive' },
      { id: 'la.a2.13.s19', l2: 'Pueri, quos magister docet, in ludo sedent.', show: 'Puerī, quōs magister docet, in lūdō sedent.', l1: 'The boys whom the teacher teaches are sitting in the school.', words: ['la.qui', 'la.doceo', 'la.sedeo'], gap: 'quos', gapHint: 'accusative plural', grammar: 'la.g.relative' },
      { id: 'la.a2.13.s20', l2: 'Quem librum legis? Librum quem pater mihi dedit.', show: 'Quem librum legis? Librum quem pater mihi dedit.', l1: 'Which book are you reading? The book that my father gave me.', words: ['la.qui', 'la.liber.n', 'la.lego', 'la.do'], gap: 'Quem', gapHint: 'interrogative adjective', grammar: 'la.g.relative' }
    ],
    dialogue: [
      { who: 'Cornelius', l2: 'Salve, Iuli! Quo is?', l1: 'Hello, Iulius! Where are you going?' },
      { who: 'Iulius', l2: 'In forum eo, ubi amicus meus, qui in basilica laborat, me exspectat.', l1: 'I am going to the Forum, where my friend who works in the basilica is waiting for me.' },
      { who: 'Cornelius', l2: 'Ego in thermas eo. Postea ludos in circo spectabo. Venisne mecum?', l1: 'I am going to the baths. Afterwards I will watch the games in the circus. Are you coming with me?' },
      { who: 'Iulius', l2: 'Non possum: pecuniam, quam habeo, uxori meae debeo!', l1: 'I cannot: the money I have, I owe to my wife!' },
      { who: 'Cornelius', l2: 'Quid emis in foro? Vinumne?', l1: 'What are you buying at the Forum? Wine?' },
      { who: 'Iulius', l2: 'Panem et vinum, et rosas quas Aemilia amat. Vale, Corneli!', l1: 'Bread and wine, and the roses that Aemilia loves. Goodbye, Cornelius!' }
    ]
  },
  {
    id: 'la.a2.14',
    level: 'A2',
    title: 'Comparatio',
    intro: 'Bigger, better, best: the comparative and superlative of adjectives and adverbs, including the irregular ones you meet constantly (melior, maior, plus), and two ways of saying "than".',
    grammar: [
      {
        id: 'la.g.comparison',
        title: 'Comparative and superlative',
        body: 'Comparative: stem + **-ior** (neuter **-ius**), "more, -er". Superlative: stem + **-issimus, -a, -um**, "most, -est, very".\n\n- **Rōma maior est quam Capua.** Rome is bigger than Capua.\n- **Mārcus fortior est frātre.** Marcus is braver than his brother.\n\n| | comparative | superlative |\n|---|---|---|\n| longus | longior | longissimus |\n| pulcher | pulchrior | pulcherrimus |\n| facilis | facilior | facillimus |\n| bonus | melior | optimus |\n| malus | peior | pessimus |\n| magnus | maior | maximus |\n| parvus | minor | minimus |\n\n"Than" is **quam** (same case on both sides) or the ablative alone. The comparative declines like a third-declension noun: gen. **longiōris**, neuter pl. **longiōra**.',
        checks: [
          { q: 'Which means "braver"?', options: ['fortis', 'fortior', 'fortissimus'], answer: 1, why: 'Stem + -ior gives the comparative, "more, -er".' },
          { q: 'Superlative of "bonus"?', options: ['melior', 'maximus', 'optimus'], answer: 2, why: 'bonus, melior, optimus; maximus belongs to magnus.' },
          { q: '"Rome is bigger than Capua":', options: ['maior quam Capua', 'maior quam Capuam'], answer: 0, why: 'quam keeps the same case on both sides: Rōma ... Capua.' }
        ]
      },
      {
        id: 'la.g.adverbs',
        title: 'Adverbs and their comparison',
        body: 'Adverbs come from adjectives: **-ē** for the first/second declension (**longē, pulchrē**), **-iter** for the third (**fortiter, celeriter**). Irregular: **bene** well, **male** badly, **facile** easily, **multum** much.\n\nThe comparative adverb is the neuter comparative (**longius, fortius, melius, peius**); the superlative adverb ends in **-ē** (**longissimē, celerrimē, optimē**).\n\n- **Celerius curre!** Run faster!\n- **Optimē respondistī.** You answered excellently.\n\n**tam ... quam** as ... as; **quam** + superlative: **quam celerrimē** as quickly as possible.',
        checks: [
          { q: 'Adverb from "fortis"?', options: ['fortiter', 'fortē'], answer: 0, why: 'Third-declension adjectives make adverbs in -iter.' },
          { q: '"Run faster!"', options: ['Celeriter curre!', 'Celerius curre!', 'Celerrimē curre!'], answer: 1, why: 'The comparative adverb is the neuter comparative: celerius.' },
          { q: 'What does "quam celerrimē" mean?', options: ['rather quickly', 'more quickly', 'as quickly as possible'], answer: 2, why: 'quam + superlative means "as ... as possible".' }
        ]
      }
    ],
    items: [
      { id: 'la.melior', l2: 'melior', show: 'melior', l1: 'better', pos: 'adj', forms: { 'm/f': 'melior', 'n': 'melius', 'gen.': 'meliōris', 'm/f pl.': 'meliōrēs', 'n pl.': 'meliōra' }, note: 'Comparative of bonus. The adverb is melius.' },
      { id: 'la.optimus', l2: 'optimus', show: 'optimus', l1: 'best; excellent', pos: 'adj', alt1: ['best', 'very good', 'excellent'], forms: { 'm': 'optimus', 'f': 'optima', 'n': 'optimum' }, note: 'Superlative of bonus. Adverb optimē.' },
      { id: 'la.peior', l2: 'peior', show: 'peior', l1: 'worse', pos: 'adj', forms: { 'm/f': 'peior', 'n': 'peius', 'gen.': 'peiōris' }, note: 'Comparative of malus. The i is pronounced as a double consonant: pei-ior.' },
      { id: 'la.pessimus', l2: 'pessimus', show: 'pessimus', l1: 'worst; very bad', pos: 'adj', alt1: ['worst', 'very bad'], forms: { 'm': 'pessimus', 'f': 'pessima', 'n': 'pessimum' } },
      { id: 'la.maior', l2: 'maior', show: 'maior', l1: 'bigger, greater; older', pos: 'adj', alt1: ['bigger', 'greater', 'larger', 'older', 'elder'], forms: { 'm/f': 'maior', 'n': 'maius', 'gen.': 'maiōris', 'm/f pl.': 'maiōrēs' }, note: 'Comparative of magnus. maiōrēs = ancestors.' },
      { id: 'la.maximus', l2: 'maximus', show: 'maximus', l1: 'biggest, greatest; very great', pos: 'adj', alt1: ['biggest', 'greatest', 'largest', 'very great'], forms: { 'm': 'maximus', 'f': 'maxima', 'n': 'maximum' } },
      { id: 'la.minor', l2: 'minor', show: 'minor', l1: 'smaller, less; younger', pos: 'adj', alt1: ['smaller', 'less', 'lesser', 'younger'], forms: { 'm/f': 'minor', 'n': 'minus', 'gen.': 'minōris' }, note: 'Comparative of parvus. minus as adverb = less.' },
      { id: 'la.minimus', l2: 'minimus', show: 'minimus', l1: 'smallest, least; very small', pos: 'adj', alt1: ['smallest', 'least', 'very small'], forms: { 'm': 'minimus', 'f': 'minima', 'n': 'minimum' }, note: 'Adverb minimē = least; also "not at all, no".' },
      { id: 'la.plus', l2: 'plus', show: 'plūs', l1: 'more', pos: 'adj', forms: { 'n sg.': 'plūs (+ genitive)', 'gen. sg.': 'plūris', 'm/f pl.': 'plūrēs', 'n pl.': 'plūra', 'gen. pl.': 'plūrium' }, note: 'Singular is a neuter noun: plūs pecūniae, more money. Plural plūrēs, plūra is an adjective.' },
      { id: 'la.plurimi', l2: 'plurimi', show: 'plūrimī', l1: 'most; very many', pos: 'adj', alt1: ['most', 'very many', 'the most'], forms: { 'm pl.': 'plūrimī', 'f pl.': 'plūrimae', 'n pl.': 'plūrima' }, note: 'Superlative of multus.' },
      { id: 'la.quam', l2: 'quam', show: 'quam', l1: 'than; as; how', pos: 'conj', alt1: ['than', 'as', 'how'], note: 'After a comparative "than"; with tam "as"; with a superlative "as ... as possible"; in exclamations "how!".' },
      { id: 'la.tam', l2: 'tam', show: 'tam', l1: 'so (to such a degree)', pos: 'adv', alt1: ['so'], note: 'tam ... quam = as ... as.' },
      { id: 'la.etiam', l2: 'etiam', show: 'etiam', l1: 'even; also, still', pos: 'adv', alt1: ['even', 'also', 'still', 'yes indeed'], note: 'Stands before the word it stresses, unlike quoque. Also used for "yes".' },
      { id: 'la.facilis', l2: 'facilis', show: 'facilis', l1: 'easy', pos: 'adj', forms: { 'm/f': 'facilis', 'n': 'facile', 'comparative': 'facilior', 'superlative': 'facillimus', 'adverb': 'facile' } },
      { id: 'la.difficilis', l2: 'difficilis', show: 'difficilis', l1: 'difficult, hard', pos: 'adj', alt1: ['difficult', 'hard'], forms: { 'm/f': 'difficilis', 'n': 'difficile', 'comparative': 'difficilior', 'superlative': 'difficillimus' } },
      { id: 'la.antiquus', l2: 'antiquus', show: 'antīquus', l1: 'ancient, old (of things)', pos: 'adj', alt1: ['ancient', 'old'], forms: { 'm': 'antīquus', 'f': 'antīqua', 'n': 'antīquum', 'superlative': 'antīquissimus' } },
      { id: 'la.clarus', l2: 'clarus', show: 'clārus', l1: 'famous; bright, clear', pos: 'adj', alt1: ['famous', 'bright', 'clear', 'renowned'], forms: { 'm': 'clārus', 'f': 'clāra', 'n': 'clārum', 'superlative': 'clārissimus' } },
      { id: 'la.carus', l2: 'carus', show: 'cārus', l1: 'dear; expensive', pos: 'adj', alt1: ['dear', 'expensive', 'beloved'], forms: { 'm': 'cārus', 'f': 'cāra', 'n': 'cārum', 'comparative': 'cārior' } },
      { id: 'la.latus', l2: 'latus', show: 'lātus', l1: 'wide, broad', pos: 'adj', alt1: ['wide', 'broad'], forms: { 'm': 'lātus', 'f': 'lāta', 'n': 'lātum', 'comparative': 'lātior' }, note: 'Long ā. With short a, latus, lateris (n) is "side".' },
      { id: 'la.dives', l2: 'dives', show: 'dīves', l1: 'rich (person)', pos: 'adj', alt1: ['rich', 'wealthy', 'rich man'], forms: { 'nom.': 'dīves', 'gen.': 'dīvitis', 'comparative': 'dīvitior / dītior', 'superlative': 'dīvitissimus / dītissimus' } },
      { id: 'la.pauper', l2: 'pauper', show: 'pauper', l1: 'poor (person)', pos: 'adj', alt1: ['poor', 'poor man'], forms: { 'nom.': 'pauper', 'gen.': 'pauperis', 'comparative': 'pauperior', 'superlative': 'pauperrimus' } },
      { id: 'la.scio', l2: 'scio', show: 'sciō', l1: 'I know (a fact)', pos: 'v', alt1: ['I know'], forms: { 'infinitive': 'scīre', 'perfect': 'scīvī', 'supine': 'scītum', 'imperative': 'scītō' }, note: 'To know a fact or how to; nesciō = I do not know. To know a person is nōvī.' }
    ],
    sentences: [
      { id: 'la.a2.14.s01', l2: 'Roma maior est quam Capua.', show: 'Rōma maior est quam Capua.', l1: 'Rome is bigger than Capua.', alt1: ['Rome is larger than Capua.'], words: ['la.maior', 'la.quam'], gap: 'maior', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s02', l2: 'Via Appia longior est quam Via Latina.', show: 'Via Appia longior est quam Via Latīna.', l1: 'The Via Appia is longer than the Via Latina.', alt1: ['The Appian Way is longer than the Latin Way.'], words: ['la.longus', 'la.quam', 'la.via'], gap: 'longior', gapHint: 'comparative', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s03', l2: 'Marcus fortior est fratre suo.', show: 'Mārcus fortior est frātre suō.', l1: 'Marcus is braver than his brother.', alt1: ['Marcus is stronger than his brother.'], words: ['la.fortis', 'la.frater', 'la.suus'], gap: 'fratre', gapHint: 'ablative of comparison', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s04', l2: 'Quintus optimus discipulus est, Marcus pessimus.', show: 'Quīntus optimus discipulus est, Mārcus pessimus.', l1: 'Quintus is the best pupil, Marcus the worst.', words: ['la.optimus', 'la.pessimus', 'la.discipulus'], gap: 'optimus', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s05', l2: 'Hic liber melior est quam ille.', show: 'Hic liber melior est quam ille.', l1: 'This book is better than that one.', words: ['la.melior', 'la.hic', 'la.ille', 'la.liber.n'], gap: 'melior', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s06', l2: 'Nihil mihi carius est quam vita filiorum.', show: 'Nihil mihi cārius est quam vīta fīliōrum.', l1: 'Nothing is dearer to me than the life of my sons.', alt1: ["Nothing is more precious to me than my sons' lives."], words: ['la.carus', 'la.nihil', 'la.vita', 'la.quam'], gap: 'carius', gapHint: 'neuter comparative', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s07', l2: 'Mons Olympus altissimus mons Graeciae est.', show: 'Mōns Olympus altissimus mōns Graeciae est.', l1: 'Mount Olympus is the highest mountain of Greece.', alt1: ["Mount Olympus is Greece's highest mountain."], words: ['la.altus', 'la.mons', 'la.graecia'], gap: 'altissimus', gapHint: 'superlative', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s08', l2: 'Pater plus pecuniae habet quam filius.', show: 'Pater plūs pecūniae habet quam fīlius.', l1: 'The father has more money than the son.', words: ['la.plus', 'la.pecunia', 'la.quam'], gap: 'plus', gapHint: 'plūs + genitive', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s09', l2: 'Haec via facilis est, illa difficillima.', show: 'Haec via facilis est, illa difficillima.', l1: 'This road is easy, that one very difficult.', alt1: ['This way is easy, that one is the most difficult.'], words: ['la.facilis', 'la.difficilis', 'la.via'], gap: 'difficillima', gapHint: 'superlative in -illimus', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s10', l2: 'Roma urbs maxima, antiquissima et clarissima est.', show: 'Rōma urbs maxima, antīquissima et clārissima est.', l1: 'Rome is a very large, very ancient and very famous city.', alt1: ['Rome is the largest, most ancient and most famous city.'], words: ['la.maximus', 'la.antiquus', 'la.clarus', 'la.urbs'], gap: 'clarissima', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s11', l2: 'Dives multam pecuniam habet, pauper minimam.', show: 'Dīves multam pecūniam habet, pauper minimam.', l1: 'The rich man has much money, the poor man very little.', alt1: ['A rich man has a lot of money, a poor man the least.'], words: ['la.dives', 'la.pauper', 'la.minimus', 'la.pecunia'], gap: 'minimam', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s12', l2: 'Tam fortis es quam pater tuus.', show: 'Tam fortis es quam pater tuus.', l1: 'You are as brave as your father.', words: ['la.tam', 'la.quam', 'la.fortis'], gap: 'Tam', grammar: 'la.g.adverbs' },
      { id: 'la.a2.14.s13', l2: 'Etiam servi hoc sciunt.', show: 'Etiam servī hoc sciunt.', l1: 'Even the slaves know this.', alt1: ['The slaves know this too.'], words: ['la.etiam', 'la.scio', 'la.hic'], gap: 'Etiam', grammar: 'la.g.adverbs' },
      { id: 'la.a2.14.s14', l2: 'Plurimi homines hodie in foro sunt.', show: 'Plūrimī hominēs hodiē in forō sunt.', l1: 'Very many people are in the Forum today.', alt1: ['Most people are at the Forum today.'], words: ['la.plurimi', 'la.forum', 'la.hodie'], gap: 'Plurimi', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s15', l2: 'Celerius curre, Marce! Frater tuus iam domi est.', show: 'Celerius curre, Mārce! Frāter tuus iam domī est.', l1: 'Run faster, Marcus! Your brother is already at home.', alt1: ['Run more quickly, Marcus! Your brother is home already.'], words: ['la.celer', 'la.curro', 'la.frater'], gap: 'Celerius', gapHint: 'comparative adverb', grammar: 'la.g.adverbs' },
      { id: 'la.a2.14.s16', l2: 'Soror mea minor est quam ego, frater maior.', show: 'Soror mea minor est quam ego, frāter maior.', l1: 'My sister is younger than I, my brother older.', alt1: ['My sister is younger than me, my brother is older.'], words: ['la.minor', 'la.maior', 'la.soror', 'la.frater'], gap: 'minor', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s17', l2: 'Veni quam celerrime!', show: 'Venī quam celerrimē!', l1: 'Come as quickly as possible!', alt1: ['Come as fast as you can!'], words: ['la.quam', 'la.celer', 'la.venio'], gap: 'celerrime', gapHint: 'quam + superlative adverb', grammar: 'la.g.adverbs' },
      { id: 'la.a2.14.s18', l2: 'Senex plura scit quam iuvenis.', show: 'Senex plūra scit quam iuvenis.', l1: 'An old man knows more things than a young man.', alt1: ['The old know more than the young.'], words: ['la.senex', 'la.plus', 'la.scio', 'la.iuvenis'], gap: 'plura', gapHint: 'neuter plural of plūs', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s19', l2: 'Hoc vinum pessimum est; melius vinum emere debemus.', show: 'Hoc vīnum pessimum est; melius vīnum emere dēbēmus.', l1: 'This wine is very bad; we must buy better wine.', alt1: ['This wine is the worst; we ought to buy a better wine.'], words: ['la.pessimus', 'la.melior', 'la.emo', 'la.vinum'], gap: 'pessimum', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s20', l2: 'Nihil peius est quam bellum.', show: 'Nihil peius est quam bellum.', l1: 'Nothing is worse than war.', words: ['la.peior', 'la.bellum', 'la.nihil'], gap: 'peius', gapHint: 'neuter comparative', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s21', l2: 'Mare latius est quam fluvius, et multo altius.', show: 'Mare lātius est quam fluvius, et multō altius.', l1: 'The sea is wider than a river, and much deeper.', words: ['la.latus', 'la.mare', 'la.altus', 'la.fluvius'], gap: 'latius', grammar: 'la.g.comparison' },
      { id: 'la.a2.14.s22', l2: 'Facile est dicere, difficile facere.', show: 'Facile est dīcere, difficile facere.', l1: 'It is easy to say, hard to do.', alt1: ['Saying is easy, doing is difficult.'], words: ['la.facilis', 'la.difficilis', 'la.dico', 'la.facio'], gap: 'Facile', grammar: 'la.g.adverbs' }
    ],
    dialogue: [
      { who: 'Marcus', l2: 'Ego fortior sum quam tu, Quinte!', l1: 'I am stronger than you, Quintus!' },
      { who: 'Quintus', l2: 'Fortior fortasse, sed ego melior discipulus sum. Magister me laudat, te culpat.', l1: 'Stronger perhaps, but I am a better pupil. The teacher praises me and blames you.' },
      { who: 'Marcus', l2: 'Magister pessimus est! Nihil peius est quam ludus.', l1: 'The teacher is the worst! Nothing is worse than school.' },
      { who: 'Iulia', l2: 'Tacete! Ego minor sum quam vos, sed plura scio: etiam Graece lego.', l1: 'Be quiet! I am younger than you, but I know more things: I even read Greek.' },
      { who: 'Quintus', l2: 'Verum dicit. Iulia optima est; nos peiores sumus.', l1: 'She speaks the truth. Iulia is the best; we are worse.' },
      { who: 'Marcus', l2: 'Minime! Ego celerrime curro. Quis celerius currit quam ego?', l1: 'Not at all! I run the fastest. Who runs faster than me?' },
      { who: 'Iulia', l2: 'Canis noster, Marce. Canis multo celerior est quam tu!', l1: 'Our dog, Marcus. The dog is much faster than you!' }
    ]
  },
  {
    id: 'la.a2.15',
    level: 'A2',
    title: 'Passivum',
    intro: 'Life on the farm: fields, grain, oxen and the farmer who is praised or blamed by his master. The grammar is the passive voice of the present, imperfect and future, and the difference between the person by whom and the thing with which something is done.',
    grammar: [
      {
        id: 'la.g.passive-present-system',
        title: 'The passive: present, imperfect, future',
        body: 'The passive uses the same stems with its own endings: **-r, -ris, -tur, -mur, -minī, -ntur**.\n\n- **Ager ab agricolā arātur.** The field is ploughed by the farmer.\n- **Ā magistrō laudābāris.** You were being praised by the teacher.\n\n| | present | imperfect | future |\n|---|---|---|---|\n| ego | amo**r** | amāba**r** | amābo**r** |\n| tū | amā**ris** | amābā**ris** | amābe**ris** |\n| is | amā**tur** | amābā**tur** | amābi**tur** |\n| nōs | amā**mur** | amābā**mur** | amābi**mur** |\n| vōs | amā**minī** | amābā**minī** | amābi**minī** |\n| eī | ama**ntur** | amāba**ntur** | amābu**ntur** |\n\nOther conjugations: **monētur; dīcitur, dīcuntur** (future **dīcētur**); **capitur; audītur**. Passive infinitive: **amārī, monērī, audīrī**, but **dīcī, capī**.',
        checks: [
          { q: '"The field is ploughed":', options: ['Ager arat.', 'Ager arātur.', 'Ager arābātur.'], answer: 1, why: '-tur is the third person singular passive; present stem arā-.' },
          { q: 'Which means "you were being praised"?', options: ['laudāris', 'laudāberis', 'laudābāris'], answer: 2, why: 'The imperfect passive adds -bā- and then -ris.' },
          { q: 'Passive infinitive of "dīcere"?', options: ['dīcī', 'dīcerī'], answer: 0, why: 'Third-conjugation passive infinitives end in a bare -ī: dīcī.' }
        ]
      },
      {
        id: 'la.g.agent-means',
        title: 'Agent and means',
        body: 'The person **by whom** something is done takes **ā/ab** + ablative; the thing **with which** takes the plain ablative, no preposition.\n\n- **Laudor ā magistrō.** I am praised by the teacher.\n- **Mīles gladiō vulnerātur.** The soldier is wounded with a sword.\n- **Agricola bōbus arat.** The farmer ploughs with oxen. (means, with an active verb too)',
        checks: [
          { q: '"I am praised by the teacher":', options: ['Laudor magistrō.', 'Laudor ā magistrō.'], answer: 1, why: 'The person by whom takes ā/ab + ablative.' },
          { q: '"Wounded with a sword":', options: ['gladiō vulnerātur', 'ā gladiō vulnerātur'], answer: 0, why: 'A thing used as means takes the plain ablative.' }
        ]
      }
    ],
    items: [
      { id: 'la.agricola', l2: 'agricola', show: 'agricola', l1: 'farmer', pos: 'n', gender: 'm', note: 'First declension but masculine, like nauta sailor, poēta poet: agricola bonus.' },
      { id: 'la.ager', l2: 'ager', show: 'ager', l1: 'field; territory', pos: 'n', gender: 'm', alt1: ['field', 'land', 'territory'], forms: { 'nom. sg.': 'ager', 'gen. sg.': 'agrī', 'acc. sg.': 'agrum', 'abl. sg.': 'agrō', 'nom. pl.': 'agrī' }, note: 'Like liber: agrī, agrō.' },
      { id: 'la.frumentum', l2: 'frumentum', show: 'frūmentum', l1: 'grain, corn', pos: 'n', gender: 'n', alt1: ['grain', 'corn', 'wheat'] },
      { id: 'la.oleum', l2: 'oleum', show: 'oleum', l1: 'oil (olive oil)', pos: 'n', gender: 'n', alt1: ['oil', 'olive oil'] },
      { id: 'la.uva', l2: 'uva', show: 'ūva', l1: 'grape; bunch of grapes', pos: 'n', gender: 'f', alt1: ['grape', 'grapes', 'bunch of grapes'] },
      { id: 'la.equus', l2: 'equus', show: 'equus', l1: 'horse', pos: 'n', gender: 'm', note: 'Feminine equa, mare.' },
      { id: 'la.bos', l2: 'bos', show: 'bōs', l1: 'ox, cow', pos: 'n', gender: 'mf', alt1: ['ox', 'cow', 'bull'], forms: { 'nom. sg.': 'bōs', 'gen. sg.': 'bovis', 'acc. sg.': 'bovem', 'nom. pl.': 'bovēs', 'gen. pl.': 'boum', 'dat./abl. pl.': 'bōbus / būbus' }, note: 'Irregular; learn the plural forms boum, bōbus.' },
      { id: 'la.opus', l2: 'opus', show: 'opus', l1: 'work (a piece of work); task', pos: 'n', gender: 'n', alt1: ['work', 'task', 'labour'], forms: { 'nom. sg.': 'opus', 'gen. sg.': 'operis', 'abl. sg.': 'opere', 'nom. pl.': 'opera' }, note: 'opus est + ablative = there is need of: mihi pecūniā opus est.' },
      { id: 'la.ferrum', l2: 'ferrum', show: 'ferrum', l1: 'iron; sword, steel', pos: 'n', gender: 'n', alt1: ['iron', 'sword', 'steel'] },
      { id: 'la.verbum', l2: 'verbum', show: 'verbum', l1: 'word', pos: 'n', gender: 'n', note: 'verba facere = to speak; in grammar, "verb".' },
      { id: 'la.laudo', l2: 'laudo', show: 'laudō', l1: 'I praise', pos: 'v', forms: { 'infinitive': 'laudāre', 'passive': 'laudor, laudārī', 'perfect': 'laudāvī', 'supine': 'laudātum' } },
      { id: 'la.culpo', l2: 'culpo', show: 'culpō', l1: 'I blame', pos: 'v', forms: { 'infinitive': 'culpāre', 'passive': 'culpor, culpārī', 'perfect': 'culpāvī', 'supine': 'culpātum' } },
      { id: 'la.iubeo', l2: 'iubeo', show: 'iubeō', l1: 'I order, I command', pos: 'v', alt1: ['I order', 'I command', 'I bid'], forms: { 'infinitive': 'iubēre', 'perfect': 'iussī', 'supine': 'iussum' }, note: 'With accusative and infinitive: servōs labōrāre iubet, he orders the slaves to work.' },
      { id: 'la.teneo', l2: 'teneo', show: 'teneō', l1: 'I hold; I keep', pos: 'v', alt1: ['I hold', 'I keep', 'I possess'], forms: { 'infinitive': 'tenēre', 'passive': 'teneor, tenērī', 'perfect': 'tenuī', 'supine': 'tentum' } },
      { id: 'la.servo', l2: 'servo', show: 'servō', l1: 'I save; I keep, I preserve', pos: 'v', alt1: ['I save', 'I keep', 'I preserve', 'I protect'], forms: { 'infinitive': 'servāre', 'passive': 'servor, servārī', 'perfect': 'servāvī', 'supine': 'servātum' }, note: 'Not "serve" (that is servīre). Servāre = keep safe.' },
      { id: 'la.libero', l2: 'libero', show: 'līberō', l1: 'I set free, I free', pos: 'v', alt1: ['I free', 'I set free', 'I liberate'], forms: { 'infinitive': 'līberāre', 'passive': 'līberor, līberārī', 'perfect': 'līberāvī', 'supine': 'līberātum' } },
      { id: 'la.colo', l2: 'colo', show: 'colō', l1: 'I cultivate; I worship; I care for', pos: 'v', alt1: ['I cultivate', 'I till', 'I worship', 'I care for'], forms: { 'infinitive': 'colere', 'passive': 'colitur, colī', 'perfect': 'coluī', 'supine': 'cultum' } },
      { id: 'la.aro', l2: 'aro', show: 'arō', l1: 'I plough', pos: 'v', forms: { 'infinitive': 'arāre', 'passive': 'arātur, arārī', 'perfect': 'arāvī', 'supine': 'arātum' } },
      { id: 'la.nuntio', l2: 'nuntio', show: 'nūntiō', l1: 'I announce, I report', pos: 'v', alt1: ['I announce', 'I report', 'I bring news'], forms: { 'infinitive': 'nūntiāre', 'passive': 'nūntiātur', 'perfect': 'nūntiāvī', 'supine': 'nūntiātum' } },
      { id: 'la.vulnero', l2: 'vulnero', show: 'vulnerō', l1: 'I wound', pos: 'v', forms: { 'infinitive': 'vulnerāre', 'passive': 'vulneror, vulnerārī', 'perfect': 'vulnerāvī', 'supine': 'vulnerātum' } }
    ],
    sentences: [
      { id: 'la.a2.15.s01', l2: 'Ager ab agricola aratur.', show: 'Ager ab agricolā arātur.', l1: 'The field is ploughed by the farmer.', alt1: ['The field is being ploughed by the farmer.'], words: ['la.ager', 'la.agricola', 'la.aro', 'la.ab'], gap: 'aratur', gapHint: 'present passive', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s02', l2: 'Agricolae a dominis laudantur, servi culpantur.', show: 'Agricolae ā dominīs laudantur, servī culpantur.', l1: 'The farmers are praised by the masters, the slaves are blamed.', words: ['la.laudo', 'la.culpo', 'la.agricola', 'la.dominus'], gap: 'laudantur', gapHint: 'they are ...', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s03', l2: 'Frumentum et uvae ab agricolis coluntur.', show: 'Frūmentum et ūvae ab agricolīs coluntur.', l1: 'Grain and grapes are cultivated by the farmers.', alt1: ['Corn and grapes are grown by farmers.'], words: ['la.frumentum', 'la.uva', 'la.colo'], gap: 'coluntur', gapHint: '3rd conjugation passive, they', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s04', l2: 'Equus a puero tenetur.', show: 'Equus ā puerō tenētur.', l1: 'The horse is held by the boy.', words: ['la.equus', 'la.teneo', 'la.puer'], gap: 'tenetur', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s05', l2: 'Boves agrum arant; agricola boves regit.', show: 'Bovēs agrum arant; agricola bovēs regit.', l1: 'The oxen plough the field; the farmer guides the oxen.', words: ['la.bos', 'la.aro', 'la.rego', 'la.ager'], gap: 'Boves', gapHint: 'nominative plural', grammar: 'la.g.decl-3' },
      { id: 'la.a2.15.s06', l2: 'Oleum et vinum in tabernis venduntur.', show: 'Oleum et vīnum in tabernīs vēnduntur.', l1: 'Oil and wine are sold in the shops.', words: ['la.oleum', 'la.vinum', 'la.vendo', 'la.taberna'], gap: 'venduntur', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s07', l2: 'Servi a domino laborare iubentur.', show: 'Servī ā dominō labōrāre iubentur.', l1: 'The slaves are ordered by the master to work.', alt1: ['The slaves are told by their master to work.'], words: ['la.iubeo', 'la.laboro', 'la.dominus'], gap: 'iubentur', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s08', l2: 'Laudor a magistro, quia bene disco.', show: 'Laudor ā magistrō, quia bene discō.', l1: 'I am praised by the teacher, because I learn well.', words: ['la.laudo', 'la.magister', 'la.disco'], gap: 'Laudor', gapHint: 'I am ...', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s09', l2: 'Cur culparis, Marce? Culpor, quia dormiebam.', show: 'Cūr culpāris, Mārce? Culpor, quia dormiēbam.', l1: 'Why are you being blamed, Marcus? I am blamed because I was sleeping.', alt1: ['Why do you get the blame, Marcus? I get blamed because I was asleep.'], words: ['la.culpo', 'la.cur', 'la.dormio'], gap: 'culparis', gapHint: 'you are ...', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s10', l2: 'Urbs a militibus servabitur.', show: 'Urbs ā mīlitibus servābitur.', l1: 'The city will be saved by the soldiers.', words: ['la.servo', 'la.urbs', 'la.miles'], gap: 'servabitur', gapHint: 'future passive', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s11', l2: 'Servi boni a dominis bonis liberantur.', show: 'Servī bonī ā dominīs bonīs līberantur.', l1: 'Good slaves are set free by good masters.', words: ['la.libero', 'la.servus', 'la.bonus'], gap: 'liberantur', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s12', l2: 'Ager magnus ab uno agricola non aratur; opus magnum est.', show: 'Ager magnus ab ūnō agricolā nōn arātur; opus magnum est.', l1: 'A big field is not ploughed by one farmer; it is a big job.', alt1: ['A large field cannot be ploughed by a single farmer; the work is great.'], words: ['la.opus', 'la.aro', 'la.unus', 'la.agricola'], gap: 'opus', grammar: 'la.g.decl-3-neuter-istem' },
      { id: 'la.a2.15.s13', l2: 'Miles gladio vulneratur.', show: 'Mīles gladiō vulnerātur.', l1: 'The soldier is wounded with a sword.', alt1: ['The soldier is wounded by a sword.'], words: ['la.vulnero', 'la.gladius', 'la.miles'], gap: 'gladio', gapHint: 'ablative of means: no preposition', grammar: 'la.g.agent-means' },
      { id: 'la.a2.15.s14', l2: 'Victoria ducis a militibus nuntiatur.', show: 'Victōria ducis ā mīlitibus nūntiātur.', l1: "The general's victory is announced by the soldiers.", alt1: ['The victory of the leader is reported by the soldiers.'], words: ['la.nuntio', 'la.victoria', 'la.dux'], gap: 'nuntiatur', grammar: 'la.g.agent-means' },
      { id: 'la.a2.15.s15', l2: 'A nemine audimur; omnes dormiunt.', show: 'Ā nēmine audīmur; omnēs dormiunt.', l1: 'We are heard by nobody; everyone is asleep.', alt1: ['Nobody hears us; they are all sleeping.'], words: ['la.audio', 'la.nemo', 'la.omnis'], gap: 'audimur', gapHint: 'we are ...', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s16', l2: 'Vos a patre vocamini; venite!', show: 'Vōs ā patre vocāminī; venīte!', l1: 'You are being called by your father; come!', words: ['la.voco', 'la.vos', 'la.pater'], gap: 'vocamini', gapHint: 'you (pl.) are ...', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s17', l2: 'Pueri a magistro docebantur.', show: 'Puerī ā magistrō docēbantur.', l1: 'The boys were being taught by the teacher.', alt1: ['The boys used to be taught by the teacher.'], words: ['la.doceo', 'la.magister', 'la.puer'], gap: 'docebantur', gapHint: 'imperfect passive', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s18', l2: 'Hostes ferro vincuntur, non verbis.', show: 'Hostēs ferrō vincuntur, nōn verbīs.', l1: 'Enemies are defeated by steel, not by words.', alt1: ['The enemy is conquered with iron, not with words.'], words: ['la.ferrum', 'la.verbum', 'la.vinco', 'la.hostis'], gap: 'ferro', gapHint: 'ablative of means', grammar: 'la.g.agent-means' },
      { id: 'la.a2.15.s19', l2: 'Ab omnibus amaris, Iulia.', show: 'Ab omnibus amāris, Iūlia.', l1: 'You are loved by everyone, Iulia.', words: ['la.amo', 'la.omnis'], gap: 'amaris', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s20', l2: 'Frumentum ex agris in villam portabitur.', show: 'Frūmentum ex agrīs in vīllam portābitur.', l1: 'The grain will be carried from the fields into the villa.', words: ['la.frumentum', 'la.ager', 'la.porto'], gap: 'portabitur', gapHint: 'future passive', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s21', l2: 'Verba magistri audiri debent.', show: 'Verba magistrī audīrī dēbent.', l1: "The teacher's words must be listened to.", alt1: ['The words of the teacher ought to be heard.'], words: ['la.verbum', 'la.audio', 'la.debeo'], gap: 'audiri', gapHint: 'passive infinitive', grammar: 'la.g.passive-present-system' },
      { id: 'la.a2.15.s22', l2: 'Equi celeres in circo spectantur et laudantur.', show: 'Equī celerēs in circō spectantur et laudantur.', l1: 'Swift horses are watched and praised in the circus.', words: ['la.equus', 'la.celer', 'la.specto', 'la.laudo'], gap: 'spectantur', grammar: 'la.g.passive-present-system' }
    ],
    dialogue: [
      { who: 'Iulius', l2: 'Quid agitur in agris, Dave?', l1: 'What is being done in the fields, Davus?' },
      { who: 'Davus', l2: 'Agri arantur, domine. Boves a servis reguntur et frumentum colitur.', l1: 'The fields are being ploughed, master. The oxen are guided by the slaves and the grain is being cultivated.' },
      { who: 'Iulius', l2: 'Bene. Et uvae? Quando uvae ex vinea portabuntur?', l1: 'Good. And the grapes? When will the grapes be carried from the vineyard?' },
      { who: 'Davus', l2: 'Mox, domine. Hoc opus a multis servis facile agitur.', l1: 'Soon, master. That task is done easily by many slaves.' },
      { who: 'Iulius', l2: 'Servi, qui bene laborant, a me laudabuntur; qui dormiunt, culpabuntur.', l1: 'The slaves who work well will be praised by me; those who sleep will be blamed.' },
      { who: 'Davus', l2: 'Ego numquam dormio, domine! Ab omnibus laudor.', l1: 'I never sleep, master! I am praised by everyone.' },
      { who: 'Iulius', l2: 'A nemine laudaris, Dave, sed hodie non culparis. I, et equos tene!', l1: 'You are praised by nobody, Davus, but today you are not blamed. Go, and hold the horses!' }
    ]
  },
]);
