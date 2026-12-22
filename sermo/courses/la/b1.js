/* Latin course, level B1. Generated content: units for SERMO.addUnits. */
SERMO.addUnits('la', [
  {
    id: 'la.b1.16',
    level: 'B1',
    title: 'Epistula',
    intro: 'A Roman letter, from greeting formula to farewell. The grammar completes the indicative: the perfect passive, the pluperfect and the future perfect, active and passive, and the clauses that use them (postquam, ubi).',
    grammar: [
      {
        id: 'la.g.perfect-passive',
        title: 'The perfect passive and the participle',
        body: 'The fourth principal part gives the perfect passive participle, **laudātus, -a, -um** praised. Perfect passive = participle + **sum**, pluperfect + **eram**, future perfect + **erō**; the participle agrees with the subject.\n\n- **Epistula ā Mārcō scrīpta est.** The letter was written by Marcus.\n- **Victī sumus, sed nōn captī.** We were defeated, but not captured.\n\n| | perfect | pluperfect |\n|---|---|---|\n| ego | laudātus sum | laudātus eram |\n| tū | laudātus es | laudātus erās |\n| is | laudātus est | laudātus erat |\n| nōs | laudātī sumus | laudātī erāmus |\n| vōs | laudātī estis | laudātī erātis |\n| eī | laudātī sunt | laudātī erant |',
        checks: [
          { q: '"The letter was written":', options: ['Epistula scrīpta est.', 'Epistula scrīptus est.', 'Epistula scrībitur.'], answer: 0, why: 'The participle agrees with epistula (feminine); est marks the perfect.' },
          { q: '"We had been defeated":', options: ['Victī sumus.', 'Victī erāmus.', 'Victī erimus.'], answer: 1, why: 'Pluperfect passive = participle + eram, erāmus.' },
          { q: 'Perfect passive participle of "laudō"?', options: ['laudāns', 'laudāre', 'laudātus'], answer: 2, why: 'The fourth principal part gives laudātus, -a, -um praised.' }
        ]
      },
      {
        id: 'la.g.pluperfect-future-perfect',
        title: 'Pluperfect and future perfect active',
        body: 'Both use the perfect stem. Pluperfect ("had ...") adds **eram, erās, erat ...**; future perfect ("will have ...") adds **erō, eris, erit ...**, third plural **-erint**.\n\n- **Anteā nihil dē tē audīveram.** Before, I had heard nothing about you.\n- **Ubi epistulam accēperis, respondē!** When you have received the letter, answer!\n\n| | pluperfect | future perfect |\n|---|---|---|\n| ego | scrīps**eram** | scrīps**erō** |\n| tū | scrīps**erās** | scrīps**eris** |\n| is | scrīps**erat** | scrīps**erit** |\n| nōs | scrīps**erāmus** | scrīps**erimus** |\n| vōs | scrīps**erātis** | scrīps**eritis** |\n| eī | scrīps**erant** | scrīps**erint** |\n\n> After **postquam** and **ubi**, Latin uses the perfect, not the pluperfect: **Postquam epistulam lēgī, respondī.**',
        checks: [
          { q: 'Which means "I had heard"?', options: ['audīvī', 'audīveram', 'audīverō'], answer: 1, why: 'Pluperfect = perfect stem + eram.' },
          { q: '"They will have written":', options: ['scrīpserant', 'scrīpsērunt', 'scrīpserint'], answer: 2, why: 'Future perfect third plural ends in -erint.' },
          { q: '"After I read the letter, I answered." After postquam:', options: ['lēgī', 'lēgeram'], answer: 0, why: 'After postquam and ubi Latin uses the perfect.' }
        ]
      }
    ],
    items: [
      { id: 'la.epistula', l2: 'epistula', show: 'epistula', l1: 'letter (sent to someone)', pos: 'n', gender: 'f', alt1: ['letter', 'epistle'], note: 'Also litterae (plural). A letter of the alphabet is littera.' },
      { id: 'la.salus', l2: 'salus', show: 'salūs', l1: 'health, safety; greeting', pos: 'n', gender: 'f', alt1: ['health', 'safety', 'welfare', 'greeting'], forms: { 'nom. sg.': 'salūs', 'gen. sg.': 'salūtis', 'acc. sg.': 'salūtem', 'abl. sg.': 'salūte' }, note: 'salūtem dīcere (S.D.) = to send greetings, the opening of every letter.' },
      { id: 'la.nuntius', l2: 'nuntius', show: 'nūntius', l1: 'messenger; message, news', pos: 'n', gender: 'm', alt1: ['messenger', 'message', 'news'] },
      { id: 'la.tabellarius', l2: 'tabellarius', show: 'tabellārius', l1: 'letter carrier, courier', pos: 'n', gender: 'm', alt1: ['courier', 'letter carrier'], note: 'There was no public post; letters went by a private courier or a friend.' },
      { id: 'la.cura', l2: 'cura', show: 'cūra', l1: 'care; worry, anxiety', pos: 'n', gender: 'f', alt1: ['care', 'worry', 'anxiety', 'concern'] },
      { id: 'la.signum', l2: 'signum', show: 'signum', l1: 'sign; seal; signal; statue', pos: 'n', gender: 'n', alt1: ['sign', 'seal', 'signal', 'standard', 'statue'] },
      { id: 'la.accipio', l2: 'accipio', show: 'accipiō', l1: 'I receive, I accept', pos: 'v', alt1: ['I receive', 'I accept', 'I get'], forms: { 'infinitive': 'accipere', 'perfect': 'accēpī', 'supine': 'acceptum', 'perfect passive': 'acceptus sum' } },
      { id: 'la.rogo', l2: 'rogo', show: 'rogō', l1: 'I ask (for), I request', pos: 'v', alt1: ['I ask', 'I request', 'I ask for'], forms: { 'infinitive': 'rogāre', 'perfect': 'rogāvī', 'supine': 'rogātum' }, note: 'Ask a person (acc.) for a thing (acc.) or to do something (ut + subjunctive).' },
      { id: 'la.quaero', l2: 'quaero', show: 'quaerō', l1: 'I look for, I seek; I ask', pos: 'v', alt1: ['I look for', 'I seek', 'I ask', 'I inquire'], forms: { 'infinitive': 'quaerere', 'perfect': 'quaesīvī', 'supine': 'quaesītum' } },
      { id: 'la.invenio', l2: 'invenio', show: 'inveniō', l1: 'I find; I discover', pos: 'v', alt1: ['I find', 'I discover', 'I come upon'], forms: { 'infinitive': 'invenīre', 'perfect': 'invēnī', 'supine': 'inventum', 'perfect passive': 'inventus sum' } },
      { id: 'la.valeo', l2: 'valeo', show: 'valeō', l1: 'I am well, I am strong', pos: 'v', alt1: ['I am well', 'I am strong', 'I am healthy'], forms: { 'infinitive': 'valēre', 'perfect': 'valuī', 'imperative': 'valē! valēte!' }, note: 'Sī valēs, bene est (S.V.B.E.): the stock opening of a letter.' },
      { id: 'la.curo', l2: 'curo', show: 'cūrō', l1: 'I take care of, I look after', pos: 'v', alt1: ['I take care of', 'I look after', 'I care for', 'I attend to'], forms: { 'infinitive': 'cūrāre', 'perfect': 'cūrāvī', 'supine': 'cūrātum' }, note: 'Cūrā ut valeās: "take care to be well", the usual close of a letter.' },
      { id: 'la.absum', l2: 'absum', show: 'absum', l1: 'I am away, I am absent', pos: 'v', alt1: ['I am away', 'I am absent', 'I am distant'], forms: { 'infinitive': 'abesse', 'he is away': 'abest', 'they are away': 'absunt', 'perfect': 'āfuī' }, note: 'With ā/ab: Rōmā abest, he is away from Rome.' },
      { id: 'la.adsum', l2: 'adsum', show: 'adsum', l1: 'I am present, I am here', pos: 'v', alt1: ['I am present', 'I am here', 'I am at hand'], forms: { 'infinitive': 'adesse', 'he is present': 'adest', 'they are present': 'adsunt', 'perfect': 'adfuī' }, note: 'Adsum! = Present! (answering a roll call). Also "I help" with the dative.' },
      { id: 'la.postquam', l2: 'postquam', show: 'postquam', l1: 'after (conjunction)', pos: 'conj', alt1: ['after', 'when'], note: 'Followed by the perfect indicative: postquam vēnit, after he (had) come.' },
      { id: 'la.antea', l2: 'antea', show: 'anteā', l1: 'before, previously', pos: 'adv', alt1: ['before', 'previously', 'formerly', 'earlier'] },
      { id: 'la.simul', l2: 'simul', show: 'simul', l1: 'at the same time, together', pos: 'adv', alt1: ['at the same time', 'together', 'simultaneously'], note: 'simul ac / simul atque = as soon as.' },
      { id: 'la.iterum', l2: 'iterum', show: 'iterum', l1: 'again, a second time', pos: 'adv', alt1: ['again', 'a second time', 'once more'] },
      { id: 'la.nondum', l2: 'nondum', show: 'nōndum', l1: 'not yet', pos: 'adv' },
      { id: 'la.vinco.ppp', l2: 'victus', show: 'victus', l1: 'defeated, conquered (participle)', pos: 'adj', alt1: ['defeated', 'conquered', 'beaten'], forms: { 'm': 'victus', 'f': 'victa', 'n': 'victum' }, note: 'Perfect passive participle of vincō. Not to be confused with vīctus (long ī) from vīvō, "food, way of life".' }
    ],
    sentences: [
      { id: 'la.b1.16.s01', l2: 'Epistula a Marco scripta est et a tabellario ad patrem missa est.', show: 'Epistula ā Mārcō scrīpta est et ā tabellāriō ad patrem missa est.', l1: 'The letter was written by Marcus and sent to his father by a courier.', alt1: ['The letter has been written by Marcus and was sent to his father by the letter carrier.'], words: ['la.epistula', 'la.scribo', 'la.tabellarius', 'la.mitto'], gap: 'scripta', gapHint: 'perfect passive participle, feminine', grammar: 'la.g.perfect-passive' },
      { id: 'la.b1.16.s02', l2: 'Pater epistulam filii accepit et statim legit.', show: 'Pater epistulam fīliī accēpit et statim lēgit.', l1: "The father received his son's letter and read it at once.", alt1: ['The father got the letter from his son and read it immediately.'], words: ['la.accipio', 'la.epistula', 'la.statim', 'la.lego'], gap: 'accepit', grammar: 'la.g.perfect' },
      { id: 'la.b1.16.s03', l2: 'Marcus Iulio patri suo salutem dicit.', show: 'Mārcus Iūliō patrī suō salūtem dīcit.', l1: 'Marcus sends greetings to his father Iulius.', alt1: ['Marcus to his father Iulius, greetings.', 'Marcus greets Iulius, his father.'], words: ['la.salus', 'la.dico', 'la.pater', 'la.suus'], gap: 'salutem', gapHint: 'the letter formula S.D.', grammar: 'la.g.dative' },
      { id: 'la.b1.16.s04', l2: 'Si vales, bene est; ego valeo.', show: 'Sī valēs, bene est; ego valeō.', l1: 'If you are well, it is good; I am well.', alt1: ['If you are in good health, that is good; I am in good health.'], words: ['la.valeo', 'la.bene'], gap: 'vales', gapHint: 'the formula S.V.B.E.E.V.' },
      { id: 'la.b1.16.s05', l2: 'Postquam epistulam tuam legi, statim respondi.', show: 'Postquam epistulam tuam lēgī, statim respondī.', l1: 'After I had read your letter, I replied at once.', alt1: ['After reading your letter I answered immediately.'], words: ['la.postquam', 'la.epistula', 'la.respondeo'], gap: 'Postquam', gapHint: 'followed by the perfect', grammar: 'la.g.pluperfect-future-perfect' },
      { id: 'la.b1.16.s06', l2: 'Antea nihil de te audiveram; nunc omnia scio.', show: 'Anteā nihil dē tē audīveram; nunc omnia sciō.', l1: 'Before, I had heard nothing about you; now I know everything.', alt1: ['Previously I had heard nothing of you; now I know it all.'], words: ['la.antea', 'la.audio', 'la.scio', 'la.nihil'], gap: 'audiveram', gapHint: 'pluperfect', grammar: 'la.g.pluperfect-future-perfect' },
      { id: 'la.b1.16.s07', l2: 'Ubi epistulam acceperis, statim responde!', show: 'Ubi epistulam accēperis, statim respondē!', l1: 'When you have received the letter, reply at once!', alt1: ['As soon as you get the letter, answer immediately!'], words: ['la.ubi', 'la.accipio', 'la.respondeo'], gap: 'acceperis', gapHint: 'future perfect', grammar: 'la.g.pluperfect-future-perfect' },
      { id: 'la.b1.16.s08', l2: 'Librum quem quaerebam tandem inveni.', show: 'Librum quem quaerēbam tandem invēnī.', l1: 'I finally found the book that I was looking for.', alt1: ['At last I have found the book I was seeking.'], words: ['la.quaero', 'la.invenio', 'la.tandem', 'la.qui'], gap: 'inveni', grammar: 'la.g.perfect-vs-imperfect' },
      { id: 'la.b1.16.s09', l2: 'Nuntius a consule missus pacem nuntiavit.', show: 'Nūntius ā cōnsule missus pācem nūntiāvit.', l1: 'A messenger sent by the consul announced peace.', alt1: ['The messenger who had been sent by the consul reported peace.'], words: ['la.nuntius', 'la.mitto', 'la.nuntio', 'la.consul'], gap: 'missus', gapHint: 'participle used as adjective', grammar: 'la.g.perfect-passive' },
      { id: 'la.b1.16.s10', l2: 'Te iterum rogo: scribe mihi saepius!', show: 'Tē iterum rogō: scrībe mihi saepius!', l1: 'I ask you again: write to me more often!', alt1: ['Once more I ask you: write me more frequently!'], words: ['la.iterum', 'la.rogo', 'la.scribo', 'la.saepe'], gap: 'iterum' },
      { id: 'la.b1.16.s11', l2: 'Nondum responderas, et iam alteram epistulam miseram.', show: 'Nōndum responderās, et iam alteram epistulam mīseram.', l1: 'You had not yet replied, and I had already sent a second letter.', alt1: ["You hadn't answered yet, and I'd already sent another letter."], words: ['la.nondum', 'la.respondeo', 'la.alter', 'la.mitto'], gap: 'Nondum', grammar: 'la.g.pluperfect-future-perfect' },
      { id: 'la.b1.16.s12', l2: 'Frater meus Roma abest; in Graecia est.', show: 'Frāter meus Rōmā abest; in Graeciā est.', l1: 'My brother is away from Rome; he is in Greece.', words: ['la.absum', 'la.frater', 'la.graecia'], gap: 'abest' },
      { id: 'la.b1.16.s13', l2: 'Omnes amici aderant et simul vinum biberunt.', show: 'Omnēs amīcī aderant et simul vīnum bibērunt.', l1: 'All the friends were present and drank wine together.', alt1: ['All our friends were there and drank wine at the same time.'], words: ['la.adsum', 'la.simul', 'la.amicus', 'la.bibo'], gap: 'aderant', grammar: 'la.g.imperfect' },
      { id: 'la.b1.16.s14', l2: 'Urbs a militibus servata erat; hostes iam fugerant.', show: 'Urbs ā mīlitibus servāta erat; hostēs iam fūgerant.', l1: 'The city had been saved by the soldiers; the enemy had already fled.', words: ['la.servo', 'la.hostis', 'la.fugio', 'la.miles'], gap: 'servata', gapHint: 'pluperfect passive', grammar: 'la.g.perfect-passive' },
      { id: 'la.b1.16.s15', l2: 'Epistula signum patris habet; a patre scripta est.', show: 'Epistula signum patris habet; ā patre scrīpta est.', l1: "The letter bears my father's seal; it was written by my father.", alt1: ['The letter has the seal of my father; it has been written by him.'], words: ['la.signum', 'la.epistula', 'la.scribo'], gap: 'signum', grammar: 'la.g.perfect-passive' },
      { id: 'la.b1.16.s16', l2: 'Cura magna me tenet: quis te curat? Nihil de te audivi.', show: 'Cūra magna mē tenet: quis tē cūrat? Nihil dē tē audīvī.', l1: 'Great worry grips me: who is looking after you? I have heard nothing about you.', alt1: ['I am very anxious: who is taking care of you? I have had no news of you.'], words: ['la.cura', 'la.curo', 'la.teneo', 'la.audio'], gap: 'curat' },
      { id: 'la.b1.16.s17', l2: 'Quaesivi te in foro, sed non inveni.', show: 'Quaesīvī tē in forō, sed nōn invēnī.', l1: 'I looked for you in the Forum, but did not find you.', alt1: ['I searched for you at the Forum but could not find you.'], words: ['la.quaero', 'la.invenio', 'la.forum'], gap: 'Quaesivi', grammar: 'la.g.perfect' },
      { id: 'la.b1.16.s18', l2: 'Litterae tuae mihi a tabellario tuo datae sunt.', show: 'Litterae tuae mihi ā tabellāriō tuō datae sunt.', l1: 'Your letter was given to me by your courier.', alt1: ['Your letter was delivered to me by your letter carrier.'], words: ['la.littera', 'la.tabellarius', 'la.do'], gap: 'datae', gapHint: 'agrees with litterae (f pl.)', grammar: 'la.g.perfect-passive' },
      { id: 'la.b1.16.s19', l2: 'Victi sumus, sed non capti.', show: 'Victī sumus, sed nōn captī.', l1: 'We were defeated, but not captured.', alt1: ['We have been beaten, but not taken.'], words: ['la.vinco.ppp', 'la.capio', 'la.sum'], gap: 'Victi', grammar: 'la.g.perfect-passive' },
      { id: 'la.b1.16.s20', l2: 'Vale, et scribe quam saepissime!', show: 'Valē, et scrībe quam saepissimē!', l1: 'Farewell, and write as often as possible!', alt1: ['Goodbye, and write as often as you can!'], words: ['la.vale', 'la.scribo', 'la.quam', 'la.saepe'], gap: 'saepissime', gapHint: 'quam + superlative adverb', grammar: 'la.g.adverbs' },
      { id: 'la.b1.16.s21', l2: 'Hostes victi erant; pax facta erat.', show: 'Hostēs victī erant; pāx facta erat.', l1: 'The enemy had been defeated; peace had been made.', words: ['la.vinco.ppp', 'la.pax', 'la.facio', 'la.hostis'], gap: 'facta', gapHint: 'participle of faciō', grammar: 'la.g.perfect-passive' },
      { id: 'la.b1.16.s22', l2: 'Cras, ubi haec legeris, ego iam Romae ero.', show: 'Crās, ubi haec lēgeris, ego iam Rōmae erō.', l1: 'Tomorrow, when you read this, I shall already be in Rome.', alt1: ['Tomorrow, by the time you have read this, I will already be at Rome.'], words: ['la.cras', 'la.ubi', 'la.lego', 'la.iam'], gap: 'legeris', gapHint: 'future perfect', grammar: 'la.g.pluperfect-future-perfect' }
    ],
    dialogue: [
      { who: 'Tabellarius', l2: 'Salve, domine. Epistulam tibi attuli ex urbe.', l1: 'Hello, sir. I have brought you a letter from the city.' },
      { who: 'Iulius', l2: 'A quo missa est? Signum non cognosco.', l1: 'Who sent it? I do not recognise the seal.' },
      { who: 'Tabellarius', l2: 'A Marco filio tuo scripta est. Ipse mihi eam dedit.', l1: 'It was written by your son Marcus. He gave it to me himself.' },
      { who: 'Iulius', l2: '“Marcus patri suo salutem dicit. Si vales, bene est; ego valeo.” Bene! Puer vivit.', l1: '“Marcus sends greetings to his father. If you are well, it is good; I am well.” Good! The boy is alive.' },
      { who: 'Aemilia', l2: 'Quid scribit? Nondum respondisti mihi!', l1: 'What does he write? You have not answered me yet!' },
      { who: 'Iulius', l2: 'Pecuniam rogat, ut semper. Postquam pecuniam accepit, iterum scribet.', l1: 'He asks for money, as always. After he has received the money, he will write again.' },
      { who: 'Aemilia', l2: 'Cura ut valeat, et mitte pecuniam. Mater sum: cura me tenet.', l1: 'See that he stays well, and send the money. I am his mother: I am worried.' }
    ]
  },
  {
    id: 'la.b1.17',
    level: 'B1',
    title: 'Iter et navigatio',
    intro: 'Setting out on a journey by road and by sea: ships, sailors, harbours and storms. The grammar is the deponent verbs, which look passive but mean active (loquor "I speak", sequor "I follow"), and the semi-deponents.',
    grammar: [
      {
        id: 'la.g.deponents',
        title: 'Deponent verbs',
        body: 'Deponents look passive but mean active: **loquor, loquī, locūtus sum** I speak. Translate them as active.\n\n- **Puerī inter sē loquuntur.** The boys talk among themselves.\n- **Mīlitēs ducem secūtī sunt.** The soldiers followed the leader.\n\n| | present | future | perfect |\n|---|---|---|---|\n| ego | loquor | loquar | locūtus sum |\n| tū | loqueris | loquēris | locūtus es |\n| is | loquitur | loquētur | locūtus est |\n| nōs | loquimur | loquēmur | locūtī sumus |\n| vōs | loquiminī | loquēminī | locūtī estis |\n| eī | loquuntur | loquentur | locūtī sunt |\n\nImperfect **loquēbar**; imperative **loquere!**; infinitive **loquī**. The perfect participle is active: **locūtus** having spoken.',
        checks: [
          { q: 'What does "loquuntur" mean?', options: ['they are spoken', 'they speak', 'they were speaking'], answer: 1, why: 'Deponents look passive but mean active; -ntur is present.' },
          { q: '"The soldiers followed":', options: ['Mīlitēs secūtī sunt.', 'Mīlitēs secūtī erant.', 'Mīlitēs sequuntur.'], answer: 0, why: 'Perfect of a deponent: participle + sum, meaning active.' },
          { q: 'Which is the infinitive of "loquor"?', options: ['loquere', 'loquī', 'loquor'], answer: 1, why: 'The deponent infinitive is loquī; loquere is the imperative.' }
        ]
      },
      {
        id: 'la.g.semi-deponents',
        title: 'Semi-deponents and ūtor with the ablative',
        body: 'Four verbs are active in the present, imperfect and future but deponent in the perfect: **audeō, ausus sum** dare; **gaudeō, gāvīsus sum** rejoice; **soleō, solitus sum** be used to; **fīdō, fīsus sum** trust.\n\n- **Nōn audeō in mare īre.** I do not dare to go to sea.\n- **Nautae māne proficīscī solent.** Sailors usually set out in the morning.\n\n**ūtor** use (also **fruor** enjoy, **potior** take possession of) takes the ablative: **Agricola bōbus ūtitur.** The farmer uses oxen.\n\n**videor** seem takes the dative: **Aeger mihi vidēris.** You seem ill to me.',
        checks: [
          { q: 'Which is "I dared"?', options: ['audēbam', 'audeō', 'ausus sum'], answer: 2, why: 'audeō is deponent only in the perfect: ausus sum.' },
          { q: '"The farmer uses oxen":', options: ['bōbus ūtitur', 'bovēs ūtitur'], answer: 0, why: 'ūtor takes the ablative.' },
          { q: '"You seem ill to me":', options: ['Aeger mē vidēris.', 'Aeger mihi vidēris.'], answer: 1, why: 'videor takes the dative of the person.' }
        ]
      }
    ],
    items: [
      { id: 'la.loquor', l2: 'loquor', show: 'loquor', l1: 'I speak, I talk', pos: 'v', alt1: ['I speak', 'I talk'], forms: { 'infinitive': 'loquī', 'tū': 'loqueris', 'is/ea': 'loquitur', 'eī': 'loquuntur', 'perfect': 'locūtus sum', 'imperative': 'loquere!' }, formsTitle: 'deponent, 3rd conjugation', note: 'Latīnē loquī = to speak Latin.' },
      { id: 'la.sequor', l2: 'sequor', show: 'sequor', l1: 'I follow', pos: 'v', forms: { 'infinitive': 'sequī', 'is/ea': 'sequitur', 'eī': 'sequuntur', 'perfect': 'secūtus sum', 'imperative': 'sequere!' }, formsTitle: 'deponent' },
      { id: 'la.utor', l2: 'utor', show: 'ūtor', l1: 'I use (+ ablative)', pos: 'v', alt1: ['I use', 'I make use of', 'I employ'], forms: { 'infinitive': 'ūtī', 'is/ea': 'ūtitur', 'eī': 'ūtuntur', 'perfect': 'ūsus sum' }, formsTitle: 'deponent + ablative' },
      { id: 'la.morior', l2: 'morior', show: 'morior', l1: 'I die', pos: 'v', forms: { 'infinitive': 'morī', 'is/ea': 'moritur', 'eī': 'moriuntur', 'perfect': 'mortuus sum', 'future participle': 'moritūrus' }, formsTitle: 'deponent, 3rd -iō', note: 'mortuus = dead.' },
      { id: 'la.nascor', l2: 'nascor', show: 'nāscor', l1: 'I am born', pos: 'v', forms: { 'infinitive': 'nāscī', 'is/ea': 'nāscitur', 'perfect': 'nātus sum' }, formsTitle: 'deponent', note: 'nātus = born; decem annōs nātus = ten years old.' },
      { id: 'la.proficiscor', l2: 'proficiscor', show: 'proficīscor', l1: 'I set out, I depart', pos: 'v', alt1: ['I set out', 'I depart', 'I leave', 'I start a journey'], forms: { 'infinitive': 'proficīscī', 'is/ea': 'proficīscitur', 'eī': 'proficīscuntur', 'perfect': 'profectus sum' }, formsTitle: 'deponent' },
      { id: 'la.arbitror', l2: 'arbitror', show: 'arbitror', l1: 'I think, I judge', pos: 'v', alt1: ['I think', 'I judge', 'I consider', 'I believe'], forms: { 'infinitive': 'arbitrārī', 'tū': 'arbitrāris', 'is/ea': 'arbitrātur', 'perfect': 'arbitrātus sum' }, formsTitle: 'deponent, 1st conjugation' },
      { id: 'la.videor', l2: 'videor', show: 'videor', l1: 'I seem, I appear', pos: 'v', alt1: ['I seem', 'I appear', 'I am seen'], forms: { 'infinitive': 'vidērī', 'tū': 'vidēris', 'is/ea': 'vidētur', 'perfect': 'vīsus sum' }, note: 'Passive of videō used as "seem"; mihi vidētur = it seems to me.' },
      { id: 'la.conor', l2: 'conor', show: 'cōnor', l1: 'I try, I attempt', pos: 'v', alt1: ['I try', 'I attempt'], forms: { 'infinitive': 'cōnārī', 'is/ea': 'cōnātur', 'future': 'cōnābor', 'perfect': 'cōnātus sum' }, formsTitle: 'deponent, 1st conjugation' },
      { id: 'la.gaudeo', l2: 'gaudeo', show: 'gaudeō', l1: 'I rejoice, I am glad', pos: 'v', alt1: ['I rejoice', 'I am glad', 'I am happy'], forms: { 'infinitive': 'gaudēre', 'perfect': 'gāvīsus sum' }, formsTitle: 'semi-deponent' },
      { id: 'la.audeo', l2: 'audeo', show: 'audeō', l1: 'I dare', pos: 'v', forms: { 'infinitive': 'audēre', 'perfect': 'ausus sum' }, formsTitle: 'semi-deponent', note: 'Not to be confused with audiō, I hear.' },
      { id: 'la.soleo', l2: 'soleo', show: 'soleō', l1: 'I am accustomed, I usually (do)', pos: 'v', alt1: ['I am accustomed', 'I usually do', 'I am used to'], forms: { 'infinitive': 'solēre', 'eī': 'solent', 'perfect': 'solitus sum' }, formsTitle: 'semi-deponent', note: 'With infinitive: māne surgere soleō, I usually get up early.' },
      { id: 'la.iter', l2: 'iter', show: 'iter', l1: 'journey; route, march', pos: 'n', gender: 'n', alt1: ['journey', 'route', 'way', 'march'], forms: { 'nom. sg.': 'iter', 'gen. sg.': 'itineris', 'abl. sg.': 'itinere', 'nom. pl.': 'itinera' }, note: 'iter facere = to travel, to march.' },
      { id: 'la.navis', l2: 'navis', show: 'nāvis', l1: 'ship', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'nāvis', 'gen. sg.': 'nāvis', 'acc. sg.': 'nāvem', 'abl. sg.': 'nāve / nāvī', 'nom. pl.': 'nāvēs', 'gen. pl.': 'nāvium' } },
      { id: 'la.nauta', l2: 'nauta', show: 'nauta', l1: 'sailor', pos: 'n', gender: 'm', note: 'First declension, masculine (like agricola).' },
      { id: 'la.portus', l2: 'portus', show: 'portus', l1: 'harbour, port', pos: 'n', gender: 'm', alt1: ['harbour', 'port', 'haven'], forms: { 'nom. sg.': 'portus', 'gen. sg.': 'portūs', 'acc. sg.': 'portum', 'abl. sg.': 'portū' }, formsTitle: '4th declension' },
      { id: 'la.ventus', l2: 'ventus', show: 'ventus', l1: 'wind', pos: 'n', gender: 'm', note: 'ventus secundus = a favourable wind.' },
      { id: 'la.tempestas', l2: 'tempestas', show: 'tempestās', l1: 'storm; weather', pos: 'n', gender: 'f', alt1: ['storm', 'weather', 'tempest'], forms: { 'nom. sg.': 'tempestās', 'gen. sg.': 'tempestātis', 'acc. sg.': 'tempestātem', 'nom. pl.': 'tempestātēs' } },
      { id: 'la.pervenio', l2: 'pervenio', show: 'perveniō', l1: 'I arrive (at), I reach', pos: 'v', alt1: ['I arrive', 'I reach', 'I get to'], forms: { 'infinitive': 'pervenīre', 'perfect': 'pervēnī', 'supine': 'perventum' }, note: 'With ad or in + accusative: ad urbem pervenīre.' },
      { id: 'la.redeo', l2: 'redeo', show: 'redeō', l1: 'I go back, I return', pos: 'v', alt1: ['I go back', 'I return', 'I come back'], forms: { 'infinitive': 'redīre', 'is/ea': 'redit', 'eī': 'redeunt', 'perfect': 'rediī', 'imperative pl.': 'redīte!' }, note: 'Compound of eō; domum redīre, to return home.' },
      { id: 'la.veho', l2: 'veho', show: 'vehō', l1: 'I carry, I convey; (passive) I ride, I sail', pos: 'v', alt1: ['I carry', 'I convey', 'I transport'], forms: { 'infinitive': 'vehere', 'perfect': 'vēxī', 'supine': 'vectum', 'passive': 'vehor (I ride, I travel)' }, note: 'equō vehī = to ride a horse; nāve vehī = to sail.' }
    ],
    sentences: [
      { id: 'la.b1.17.s01', l2: 'Latine loquor, sed nondum bene.', show: 'Latīnē loquor, sed nōndum bene.', l1: 'I speak Latin, but not well yet.', alt1: ['I can speak Latin, but not yet well.'], words: ['la.loquor', 'la.nondum', 'la.bene'], gap: 'loquor', gapHint: 'deponent: passive form, active meaning', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s02', l2: 'Nautae ex portu profecti sunt; ventus bonus erat.', show: 'Nautae ex portū profectī sunt; ventus bonus erat.', l1: 'The sailors set out from the harbour; the wind was good.', alt1: ['The sailors departed from port; there was a fair wind.'], words: ['la.nauta', 'la.portus', 'la.proficiscor', 'la.ventus'], gap: 'profecti', gapHint: 'perfect of a deponent', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s03', l2: 'Navis magna tempestate in portum pervenit.', show: 'Nāvis magnā tempestāte in portum pervēnit.', l1: 'The ship reached the harbour in a great storm.', alt1: ['The ship arrived in port during a great storm.'], words: ['la.navis', 'la.tempestas', 'la.pervenio', 'la.portus'], gap: 'pervenit', grammar: 'la.g.perfect' },
      { id: 'la.b1.17.s04', l2: 'Canis dominum suum semper sequitur.', show: 'Canis dominum suum semper sequitur.', l1: 'The dog always follows its master.', words: ['la.sequor', 'la.canis', 'la.dominus'], gap: 'sequitur', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s05', l2: 'Agricola bobus utitur, miles gladio.', show: 'Agricola bōbus ūtitur, mīles gladiō.', l1: 'The farmer uses oxen, the soldier a sword.', alt1: ['A farmer makes use of oxen, a soldier of a sword.'], words: ['la.utor', 'la.bos', 'la.gladius', 'la.agricola'], gap: 'utitur', gapHint: 'ūtor + ablative', grammar: 'la.g.semi-deponents' },
      { id: 'la.b1.17.s06', l2: 'Multi milites in bello mortui sunt.', show: 'Multī mīlitēs in bellō mortuī sunt.', l1: 'Many soldiers died in the war.', alt1: ['Many soldiers have died in the war.'], words: ['la.morior', 'la.miles', 'la.bellum'], gap: 'mortui', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s07', l2: 'Romulus et Remus eodem die nati sunt.', show: 'Rōmulus et Remus eōdem diē nātī sunt.', l1: 'Romulus and Remus were born on the same day.', words: ['la.nascor', 'la.idem', 'la.dies'], gap: 'nati', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s08', l2: 'Quid arbitraris? Ita arbitror: tempestas venit.', show: 'Quid arbitrāris? Ita arbitror: tempestās venit.', l1: 'What do you think? This is what I think: a storm is coming.', alt1: ['What is your opinion? I judge thus: a storm is on its way.'], words: ['la.arbitror', 'la.tempestas', 'la.venio'], gap: 'arbitror', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s09', l2: 'Aeger mihi videris, amice.', show: 'Aeger mihi vidēris, amīce.', l1: 'You seem ill to me, my friend.', alt1: ['You look sick to me, friend.'], words: ['la.videor', 'la.aeger', 'la.amicus'], gap: 'videris', gapHint: 'videor + dative', grammar: 'la.g.semi-deponents' },
      { id: 'la.b1.17.s10', l2: 'Cras venire conabor.', show: 'Crās venīre cōnābor.', l1: 'I will try to come tomorrow.', alt1: ['Tomorrow I shall attempt to come.'], words: ['la.conor', 'la.venio', 'la.cras'], gap: 'conabor', gapHint: 'future of a deponent', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s11', l2: 'Gaudeo quod venisti.', show: 'Gaudeō quod vēnistī.', l1: 'I am glad that you have come.', alt1: ['I rejoice because you came.'], words: ['la.gaudeo', 'la.venio'], gap: 'Gaudeo', grammar: 'la.g.semi-deponents' },
      { id: 'la.b1.17.s12', l2: 'Non audeo in mare ire; tempestatem timeo.', show: 'Nōn audeō in mare īre; tempestātem timeō.', l1: 'I do not dare to go to sea; I am afraid of a storm.', alt1: ["I daren't go out to sea; I fear the storm."], words: ['la.audeo', 'la.mare', 'la.tempestas', 'la.timeo'], gap: 'audeo', grammar: 'la.g.semi-deponents' },
      { id: 'la.b1.17.s13', l2: 'Nautae mane proficisci solent.', show: 'Nautae māne proficīscī solent.', l1: 'Sailors usually set out in the morning.', alt1: ['Sailors are accustomed to depart early in the morning.'], words: ['la.soleo', 'la.proficiscor', 'la.nauta', 'la.mane'], gap: 'proficisci', gapHint: 'deponent infinitive', grammar: 'la.g.semi-deponents' },
      { id: 'la.b1.17.s14', l2: 'Iter longum fecimus et tandem Romam rediimus.', show: 'Iter longum fēcimus et tandem Rōmam rediimus.', l1: 'We made a long journey and at last returned to Rome.', alt1: ['We travelled a long way and finally came back to Rome.'], words: ['la.iter', 'la.facio', 'la.redeo', 'la.tandem'], gap: 'rediimus', grammar: 'la.g.perfect' },
      { id: 'la.b1.17.s15', l2: 'Loquere, amice! Cur taces?', show: 'Loquere, amīce! Cūr tacēs?', l1: 'Speak, friend! Why are you silent?', alt1: ['Say something, my friend! Why do you keep quiet?'], words: ['la.loquor', 'la.taceo', 'la.cur'], gap: 'Loquere', gapHint: 'deponent imperative', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s16', l2: 'Ventus navem per mare vehit; nos equis vehimur.', show: 'Ventus nāvem per mare vehit; nōs equīs vehimur.', l1: 'The wind carries the ship across the sea; we ride on horses.', alt1: ['The wind drives the ship over the sea; we travel on horseback.'], words: ['la.veho', 'la.ventus', 'la.navis', 'la.equus'], gap: 'vehimur', gapHint: 'passive: we are carried = we ride', grammar: 'la.g.passive-present-system' },
      { id: 'la.b1.17.s17', l2: 'Sequere me! Ad portum ibimus.', show: 'Sequere mē! Ad portum ībimus.', l1: 'Follow me! We will go to the harbour.', words: ['la.sequor', 'la.portus', 'la.eo'], gap: 'Sequere', gapHint: 'deponent imperative', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s18', l2: 'Nauta, qui multas tempestates vidit, mare non timet.', show: 'Nauta, quī multās tempestātēs vīdit, mare nōn timet.', l1: 'A sailor who has seen many storms does not fear the sea.', alt1: ['The sailor who has witnessed many storms is not afraid of the sea.'], words: ['la.nauta', 'la.tempestas', 'la.mare', 'la.qui'], gap: 'tempestates', grammar: 'la.g.relative' },
      { id: 'la.b1.17.s19', l2: 'Omnes homines moriuntur; nemo semper vivit.', show: 'Omnēs hominēs moriuntur; nēmō semper vīvit.', l1: 'All people die; nobody lives for ever.', alt1: ['Everyone dies; no one lives forever.'], words: ['la.morior', 'la.nemo', 'la.vivo', 'la.omnis'], gap: 'moriuntur', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s20', l2: 'Ducem in Galliam secuti sumus.', show: 'Ducem in Galliam secūtī sumus.', l1: 'We followed the general into Gaul.', alt1: ['We have followed our leader to Gaul.'], words: ['la.sequor', 'la.dux'], gap: 'secuti', gapHint: 'perfect participle of sequor', grammar: 'la.g.deponents' },
      { id: 'la.b1.17.s21', l2: 'Portus plenus navium est.', show: 'Portus plēnus nāvium est.', l1: 'The harbour is full of ships.', words: ['la.portus', 'la.plenus', 'la.navis'], gap: 'navium', gapHint: 'genitive plural', grammar: 'la.g.decl-3' },
      { id: 'la.b1.17.s22', l2: 'Redite domum, pueri! Nox venit.', show: 'Redīte domum, puerī! Nox venit.', l1: 'Go back home, boys! Night is coming.', alt1: ['Return home, children! Night is falling.'], words: ['la.redeo', 'la.domus', 'la.nox'], gap: 'Redite', grammar: 'la.g.imperative-vocative' }
    ],
    dialogue: [
      { who: 'Medus', l2: 'Quo proficisceris, nauta? Estne haec navis tua?', l1: 'Where are you setting out for, sailor? Is this ship yours?' },
      { who: 'Nauta', l2: 'Mea est. Cras mane Athenas proficiscimur, si ventus bonus erit.', l1: 'It is mine. Tomorrow morning we set out for Athens, if the wind is good.' },
      { who: 'Medus', l2: 'Ego quoque Athenas ire conor. Possumne vobiscum vehi?', l1: 'I too am trying to get to Athens. Can I sail with you?' },
      { who: 'Nauta', l2: 'Potes, si pecuniam habes. Sed audesne mare ire? Multi in tempestatibus moriuntur.', l1: 'You can, if you have money. But do you dare to go to sea? Many die in storms.' },
      { who: 'Medus', l2: 'Non timeo. Mihi videris nauta bonus esse.', l1: 'I am not afraid. You seem to me to be a good sailor.' },
      { who: 'Nauta', l2: 'Multos annos mari utor et numquam navem perdidi. Sequere me: navem tibi monstrabo.', l1: 'For many years I have used the sea and I have never lost a ship. Follow me: I will show you the ship.' },
      { who: 'Medus', l2: 'Gaudeo! Tandem domum redibo, ubi natus sum.', l1: 'I am glad! At last I shall return home, where I was born.' }
    ]
  },
  {
    id: 'la.b1.18',
    level: 'B1',
    title: 'Cena et convivium',
    intro: 'A dinner party: inviting guests, cooking, eating and drinking, wanting and not wanting. The grammar is the great irregular verbs possum, volo, nolo, malo, fero, fio and edo, which appear in almost every page of Latin.',
    grammar: [
      {
        id: 'la.g.possum-volo-nolo-malo',
        title: 'possum, volo, nolo, malo',
        body: '**possum** I can, **volō** I want, **nōlō** I do not want, **mālō** I prefer: all take an infinitive.\n\n- **Quid vīs?** What do you want?\n- **Nōlī timēre!** Do not be afraid!\n\n| | possum | volō | mālō |\n|---|---|---|---|\n| ego | possum | volō | mālō |\n| tū | potes | vīs | māvīs |\n| is | potest | vult | māvult |\n| nōs | possumus | volumus | mālumus |\n| vōs | potestis | vultis | māvultis |\n| eī | possunt | volunt | mālunt |\n\n**nōlō**: **nōlō, nōn vīs, nōn vult, nōlumus, nōn vultis, nōlunt**. Infinitives **posse, velle, nōlle, mālle**. **Nōlī / nōlīte** + infinitive = do not.',
        checks: [
          { q: 'Which means "he wants"?', options: ['vīs', 'vult', 'volunt'], answer: 1, why: 'volō, vīs, vult: vult is the third person singular.' },
          { q: '"Do not be afraid!"', options: ['Nōlī timēre!', 'Nōn vīs timēre!', 'Nōlī timē!'], answer: 0, why: 'Nōlī + infinitive = do not.' },
          { q: 'Infinitive of "mālō"?', options: ['māvīs', 'velle', 'mālle'], answer: 2, why: 'mālle is the infinitive of mālō; velle belongs to volō.' }
        ]
      },
      {
        id: 'la.g.fero-fio-edo',
        title: 'fero, fio, edo',
        body: 'Three irregular verbs with short forms.\n\n**ferō, ferre, tulī, lātum** carry, bring: **ferō, fers, fert, ferimus, fertis, ferunt**; imperative **fer! ferte!** Compounds: **afferō** bring to, **auferō** carry off, **referō** bring back.\n\n**fīō, fierī, factus sum** become, happen, the passive of **faciō**: **fīō, fīs, fit, fīmus, fītis, fīunt**; perfect **factus sum**.\n\n**edō, ēsse, ēdī, ēsum** eat: **edō, ēs, ēst, edimus, ēstis, edunt** (**ēst** eats, **est** is).\n\n- **Fer mihi aquam!** Bring me water!\n- **Quid fit?** What is happening?\n- **Pānem ēst.** He is eating bread.',
        checks: [
          { q: '"Bring me water!"', options: ['Fer mihi aquam!', 'Fers mihi aquam!'], answer: 0, why: 'fer! is the singular imperative of ferō.' },
          { q: 'What does "Quid fit?" mean?', options: ['What is he making?', 'What is happening?', 'What was made?'], answer: 1, why: 'fīō is the passive of faciō: become, happen.' },
          { q: 'What does "Pānem ēst" mean?', options: ['He is bread.', 'He is eating bread.'], answer: 1, why: 'ēst with long ē is from edō eat; est means is.' }
        ]
      }
    ],
    items: [
      { id: 'la.possum', l2: 'possum', show: 'possum', l1: 'I can, I am able', pos: 'v', alt1: ['I can', 'I am able'], forms: { 'infinitive': 'posse', 'tū': 'potes', 'is/ea': 'potest', 'nōs': 'possumus', 'vōs': 'potestis', 'eī': 'possunt', 'imperfect': 'poteram', 'future': 'poterō', 'perfect': 'potuī' }, formsTitle: 'possum, posse, potuī' },
      { id: 'la.volo', l2: 'volo', show: 'volō', l1: 'I want, I wish', pos: 'v', alt1: ['I want', 'I wish', 'I am willing'], forms: { 'infinitive': 'velle', 'tū': 'vīs', 'is/ea': 'vult', 'nōs': 'volumus', 'vōs': 'vultis', 'eī': 'volunt', 'imperfect': 'volēbam', 'perfect': 'voluī' }, formsTitle: 'volō, velle, voluī', note: 'Distinct from volō, volāre "to fly" (regular 1st conjugation).' },
      { id: 'la.nolo', l2: 'nolo', show: 'nōlō', l1: 'I do not want, I am unwilling', pos: 'v', alt1: ['I do not want', 'I am unwilling', 'I refuse'], forms: { 'infinitive': 'nōlle', 'tū': 'nōn vīs', 'is/ea': 'nōn vult', 'nōs': 'nōlumus', 'eī': 'nōlunt', 'imperative': 'nōlī! nōlīte!', 'perfect': 'nōluī' }, note: 'nōlī + infinitive = do not ...' },
      { id: 'la.malo', l2: 'malo', show: 'mālō', l1: 'I prefer, I would rather', pos: 'v', alt1: ['I prefer', 'I would rather'], forms: { 'infinitive': 'mālle', 'tū': 'māvīs', 'is/ea': 'māvult', 'nōs': 'mālumus', 'eī': 'mālunt', 'perfect': 'māluī' }, note: 'mālō ... quam = I prefer ... to ...' },
      { id: 'la.fero', l2: 'fero', show: 'ferō', l1: 'I carry, I bring; I bear, I endure', pos: 'v', alt1: ['I carry', 'I bring', 'I bear', 'I endure'], forms: { 'infinitive': 'ferre', 'tū': 'fers', 'is/ea': 'fert', 'eī': 'ferunt', 'imperative': 'fer! ferte!', 'perfect': 'tulī', 'supine': 'lātum' }, formsTitle: 'ferō, ferre, tulī, lātum' },
      { id: 'la.affero', l2: 'affero', show: 'afferō', l1: 'I bring (to), I bring along', pos: 'v', alt1: ['I bring', 'I bring to', 'I bring along'], forms: { 'infinitive': 'afferre', 'is/ea': 'affert', 'perfect': 'attulī', 'supine': 'allātum' }, note: 'ad + ferō. Perfect attulī.' },
      { id: 'la.fio', l2: 'fio', show: 'fīō', l1: 'I become; I am made; it happens', pos: 'v', alt1: ['I become', 'I am made', 'it happens', 'it is done'], forms: { 'infinitive': 'fierī', 'tū': 'fīs', 'is/ea': 'fit', 'eī': 'fīunt', 'imperfect': 'fīēbam', 'future': 'fīam', 'perfect': 'factus sum' }, formsTitle: 'passive of faciō' },
      { id: 'la.edo', l2: 'edo', show: 'edō', l1: 'I eat', pos: 'v', forms: { 'infinitive': 'ēsse / edere', 'tū': 'ēs', 'is/ea': 'ēst', 'nōs': 'edimus', 'eī': 'edunt', 'perfect': 'ēdī', 'supine': 'ēsum' }, note: 'ēst "eats" has a long ē; est "is" a short one.' },
      { id: 'la.cupio', l2: 'cupio', show: 'cupiō', l1: 'I desire, I long for', pos: 'v', alt1: ['I desire', 'I long for', 'I want badly'], forms: { 'infinitive': 'cupere', 'perfect': 'cupīvī', 'supine': 'cupītum' } },
      { id: 'la.coquo', l2: 'coquo', show: 'coquō', l1: 'I cook', pos: 'v', forms: { 'infinitive': 'coquere', 'perfect': 'coxī', 'supine': 'coctum' }, note: 'coquus = a cook.' },
      { id: 'la.invito', l2: 'invito', show: 'invītō', l1: 'I invite', pos: 'v', forms: { 'infinitive': 'invītāre', 'perfect': 'invītāvī', 'supine': 'invītātum' } },
      { id: 'la.surgo', l2: 'surgo', show: 'surgō', l1: 'I get up, I rise', pos: 'v', alt1: ['I get up', 'I rise', 'I stand up'], forms: { 'infinitive': 'surgere', 'perfect': 'surrēxī', 'supine': 'surrēctum' } },
      { id: 'la.discedo', l2: 'discedo', show: 'discēdō', l1: 'I go away, I leave (a place)', pos: 'v', alt1: ['I go away', 'I leave', 'I depart'], forms: { 'infinitive': 'discēdere', 'perfect': 'discessī', 'supine': 'discessum' } },
      { id: 'la.cena', l2: 'cena', show: 'cēna', l1: 'dinner (the main meal)', pos: 'n', gender: 'f', alt1: ['dinner', 'supper', 'main meal'], note: 'Eaten in the late afternoon; cēnāre = to dine.' },
      { id: 'la.convivium', l2: 'convivium', show: 'convīvium', l1: 'dinner party, banquet', pos: 'n', gender: 'n', alt1: ['banquet', 'dinner party', 'feast'] },
      { id: 'la.hospes', l2: 'hospes', show: 'hospes', l1: 'guest; host; stranger', pos: 'n', gender: 'm', alt1: ['guest', 'host', 'stranger'], forms: { 'nom. sg.': 'hospes', 'gen. sg.': 'hospitis', 'acc. sg.': 'hospitem', 'nom. pl.': 'hospitēs' }, note: 'Either party to hospitality, guest or host.' },
      { id: 'la.donum', l2: 'donum', show: 'dōnum', l1: 'gift, present', pos: 'n', gender: 'n', alt1: ['gift', 'present'] },
      { id: 'la.mensa', l2: 'mensa', show: 'mēnsa', l1: 'table', pos: 'n', gender: 'f', note: 'mēnsa secunda = dessert.' },
      { id: 'la.poculum', l2: 'poculum', show: 'pōculum', l1: 'cup, drinking cup', pos: 'n', gender: 'n', alt1: ['cup', 'goblet'] },
      { id: 'la.carnis', l2: 'caro', show: 'carō', l1: 'meat, flesh', pos: 'n', gender: 'f', alt1: ['meat', 'flesh'], forms: { 'nom. sg.': 'carō', 'gen. sg.': 'carnis', 'acc. sg.': 'carnem', 'abl. sg.': 'carne' } },
      { id: 'la.necesse', l2: 'necesse', show: 'necesse', l1: 'necessary', pos: 'adj', note: 'Indeclinable, only with est: necesse est + infinitive or dative, it is necessary.' }
    ],
    sentences: [
      { id: 'la.b1.18.s01', l2: 'Hodie amicos ad cenam invitavi; venire possunt omnes.', show: 'Hodiē amīcōs ad cēnam invītāvī; venīre possunt omnēs.', l1: 'Today I have invited friends to dinner; they can all come.', alt1: ['I invited my friends to dinner today; all of them are able to come.'], words: ['la.invito', 'la.cena', 'la.possum', 'la.amicus'], gap: 'possunt', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s02', l2: 'Visne vinum an aquam? Vinum volo.', show: 'Vīsne vīnum an aquam? Vīnum volō.', l1: 'Do you want wine or water? I want wine.', alt1: ['Would you like wine or water? Wine, please.'], words: ['la.volo', 'la.vinum', 'la.aqua'], gap: 'Visne', gapHint: 'vīs + -ne', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s03', l2: 'Marcus carnem edere non vult; panem mavult.', show: 'Mārcus carnem edere nōn vult; pānem māvult.', l1: 'Marcus does not want to eat meat; he prefers bread.', alt1: ['Marcus refuses to eat meat; he would rather have bread.'], words: ['la.carnis', 'la.edo', 'la.volo', 'la.malo'], gap: 'mavult', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s04', l2: 'Noli timere, hospes: cibus bonus est.', show: 'Nōlī timēre, hospes: cibus bonus est.', l1: 'Do not be afraid, guest: the food is good.', alt1: ["Don't worry, my guest: the food is good."], words: ['la.nolo', 'la.timeo', 'la.hospes', 'la.cibus'], gap: 'Noli', gapHint: 'imperative of nōlō = do not', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s05', l2: 'Servi cibum ad mensam ferunt et pocula afferunt.', show: 'Servī cibum ad mēnsam ferunt et pōcula afferunt.', l1: 'The slaves carry the food to the table and bring cups.', alt1: ['The slaves bring the food to the table and fetch the cups.'], words: ['la.fero', 'la.mensa', 'la.poculum', 'la.affero'], gap: 'ferunt', grammar: 'la.g.fero-fio-edo' },
      { id: 'la.b1.18.s06', l2: 'Quid fit in culina? Coquus cenam coquit.', show: 'Quid fit in culīnā? Coquus cēnam coquit.', l1: 'What is happening in the kitchen? The cook is cooking dinner.', alt1: ["What's going on in the kitchen? The cook is preparing the dinner."], words: ['la.fio', 'la.coquo', 'la.cena'], gap: 'fit', grammar: 'la.g.fero-fio-edo' },
      { id: 'la.b1.18.s07', l2: 'Non possum plus edere: nimis multum edi.', show: 'Nōn possum plūs edere: nimis multum ēdī.', l1: 'I cannot eat any more: I have eaten too much.', alt1: ["I can't eat more: I ate far too much."], words: ['la.possum', 'la.edo', 'la.plus'], gap: 'possum', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s08', l2: 'Hospites surrexerunt et dona domino attulerunt.', show: 'Hospitēs surrēxērunt et dōna dominō attulērunt.', l1: 'The guests rose and brought gifts to the host.', alt1: ['The guests stood up and presented gifts to their host.'], words: ['la.hospes', 'la.surgo', 'la.donum', 'la.affero'], gap: 'attulerunt', gapHint: 'perfect of afferō', grammar: 'la.g.fero-fio-edo' },
      { id: 'la.b1.18.s09', l2: 'Cupio te videre, sed hodie venire non possum.', show: 'Cupiō tē vidēre, sed hodiē venīre nōn possum.', l1: 'I long to see you, but today I cannot come.', alt1: ["I really want to see you, but I can't come today."], words: ['la.cupio', 'la.possum', 'la.video'], gap: 'Cupio' },
      { id: 'la.b1.18.s10', l2: 'Vultis mecum cenare? Volumus!', show: 'Vultis mēcum cēnāre? Volumus!', l1: 'Do you want to dine with me? We do!', alt1: ['Would you like to have dinner with me? Yes, we would!'], words: ['la.volo', 'la.cena', 'la.cum'], gap: 'Volumus', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s11', l2: 'Convivium magnum fiet; centum hospites invitati sunt.', show: 'Convīvium magnum fīet; centum hospitēs invītātī sunt.', l1: 'There will be a great banquet; a hundred guests have been invited.', alt1: ['A big dinner party is going to take place; one hundred guests were invited.'], words: ['la.convivium', 'la.fio', 'la.hospes', 'la.invito'], gap: 'fiet', gapHint: 'future of fīō', grammar: 'la.g.fero-fio-edo' },
      { id: 'la.b1.18.s12', l2: 'Nolite discedere, amici! Nox longa est.', show: 'Nōlīte discēdere, amīcī! Nox longa est.', l1: 'Do not leave, friends! The night is long.', alt1: ["Don't go away, friends! The night is long."], words: ['la.nolo', 'la.discedo', 'la.nox'], gap: 'Nolite', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s13', l2: 'Poteramne venire? Non poteram: aeger eram.', show: 'Poteramne venīre? Nōn poteram: aeger eram.', l1: 'Could I come? I could not: I was ill.', alt1: ['Was I able to come? I was not; I was sick.'], words: ['la.possum', 'la.aeger', 'la.venio'], gap: 'poteram', gapHint: 'imperfect of possum', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s14', l2: 'Pocula plena sunt: bibite, hospites!', show: 'Pōcula plēna sunt: bibite, hospitēs!', l1: 'The cups are full: drink, guests!', words: ['la.poculum', 'la.plenus', 'la.bibo', 'la.hospes'], gap: 'Pocula' },
      { id: 'la.b1.18.s15', l2: 'Quid fers, serve? Donum domino fero.', show: 'Quid fers, serve? Dōnum dominō ferō.', l1: 'What are you carrying, slave? I am bringing a present for the master.', alt1: ['What are you bringing, slave? A gift for the master.'], words: ['la.fero', 'la.donum', 'la.dominus'], gap: 'fers', grammar: 'la.g.fero-fio-edo' },
      { id: 'la.b1.18.s16', l2: 'Necesse est surgere: tempus cenae est.', show: 'Necesse est surgere: tempus cēnae est.', l1: 'It is necessary to get up: it is dinner time.', alt1: ['We must get up: it is time for dinner.'], words: ['la.necesse', 'la.surgo', 'la.cena', 'la.tempus'], gap: 'Necesse' },
      { id: 'la.b1.18.s17', l2: 'Malo domi cenare quam in taberna.', show: 'Mālō domī cēnāre quam in tabernā.', l1: 'I prefer to dine at home rather than in a tavern.', alt1: ["I'd rather eat at home than in an inn."], words: ['la.malo', 'la.cena', 'la.taberna', 'la.quam'], gap: 'Malo', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s18', l2: 'Ex puero vir fit; ex hospite amicus.', show: 'Ex puerō vir fit; ex hospite amīcus.', l1: 'From a boy a man is made; from a guest, a friend.', alt1: ['A boy becomes a man; a guest becomes a friend.'], words: ['la.fio', 'la.puer', 'la.hospes', 'la.amicus'], gap: 'fit', grammar: 'la.g.fero-fio-edo' },
      { id: 'la.b1.18.s19', l2: 'Quid edis? Panem et carnem edo, et uvas.', show: 'Quid ēs? Pānem et carnem edō, et ūvās.', l1: 'What are you eating? I am eating bread and meat, and grapes.', alt1: ['What do you eat? Bread and meat, and grapes.'], words: ['la.edo', 'la.panis', 'la.carnis', 'la.uva'], gap: 'edo', grammar: 'la.g.fero-fio-edo', alt2: ['Quid es? Panem et carnem edo, et uvas.'] },
      { id: 'la.b1.18.s20', l2: 'Dominus hospites discedere non sinit; bibere volunt omnes.', show: 'Dominus hospitēs discēdere nōn sinit; bibere volunt omnēs.', l1: 'The host does not let the guests leave; they all want to drink.', alt1: ['The master does not allow his guests to go; everyone wants to drink.'], words: ['la.discedo', 'la.hospes', 'la.volo', 'la.bibo'], gap: 'volunt', grammar: 'la.g.possum-volo-nolo-malo' },
      { id: 'la.b1.18.s21', l2: 'Potuistine cenam coquere? Potui, sed servi me non iuverunt.', show: 'Potuistīne cēnam coquere? Potuī, sed servī mē nōn iūvērunt.', l1: 'Were you able to cook the dinner? I was, but the slaves did not help me.', alt1: ['Could you cook dinner? I could, but the slaves gave me no help.'], words: ['la.possum', 'la.coquo', 'la.cena'], gap: 'Potui', gapHint: 'perfect of possum', grammar: 'la.g.possum-volo-nolo-malo' }
    ],
    dialogue: [
      { who: 'Cornelius', l2: 'Salve, Iuli! Ad cenam me invitavisti; ecce adsum, et donum tibi attuli.', l1: 'Hello, Iulius! You invited me to dinner; here I am, and I have brought you a present.' },
      { who: 'Iulius', l2: 'Gratias tibi ago, Corneli! Veni, sede ad mensam. Quid vis bibere?', l1: 'Thank you, Cornelius! Come, sit at the table. What do you want to drink?' },
      { who: 'Cornelius', l2: 'Vinum malo quam aquam. Quid hodie editur?', l1: 'I prefer wine to water. What is being eaten today?' },
      { who: 'Iulius', l2: 'Coquus carnem et pisces coxit. Potesne omnia edere?', l1: 'The cook has prepared meat and fish. Can you eat everything?' },
      { who: 'Cornelius', l2: 'Possum et volo! Sed noli mihi nimis multum dare.', l1: 'I can and I want to! But do not give me too much.' },
      { who: 'Aemilia', l2: 'Servi, afferte pocula! Hospes noster bibere cupit.', l1: 'Slaves, bring the cups! Our guest wishes to drink.' },
      { who: 'Cornelius', l2: 'Felix es, Iuli: uxor optima, cena optima. Quid fieri potest melius?', l1: 'You are a lucky man, Iulius: an excellent wife, an excellent dinner. What could be better?' },
      { who: 'Iulius', l2: 'Nihil, amice. Nunc edamus et bibamus!', l1: 'Nothing, my friend. Now let us eat and drink!' }
    ]
  },
  {
    id: 'la.b1.19',
    level: 'B1',
    title: 'Caesar in Gallia',
    intro: 'The opening of the Gallic War, lightly adapted, with the vocabulary of the legions. The grammar is the three participles and the ablative absolute, the construction that gives Latin prose its compactness.',
    grammar: [
      {
        id: 'la.g.participles',
        title: 'The three participles',
        body: 'A participle is an adjective made from a verb. Latin has three: present active **amāns** loving (same time), perfect passive **amātus** loved (earlier), future active **amātūrus** about to love (later).\n\n- **Puerī currentēs ā mātre vocātī sunt.** The running boys were called by their mother.\n- **Dux, proelium commissūrus, mīlitēs vocāvit.** The general, about to join battle, called the soldiers.\n\n| | form | declines like |\n|---|---|---|\n| present | amāns, amantis; dīcēns; audiēns | ingēns (abl. -e) |\n| perfect | amātus, -a, -um; dictus | bonus |\n| future | amātūrus, -a, -um; dictūrus | bonus |\n\nParticiples agree with their noun and can take objects. Deponents have an active perfect participle: **secūtus** having followed.',
        checks: [
          { q: 'Which participle means "about to say"?', options: ['dīcēns', 'dictus', 'dictūrus'], answer: 2, why: 'The future active participle ends in -ūrus.' },
          { q: '"The running boys":', options: ['puerī cursūrī', 'puerī currentēs'], answer: 1, why: 'The present participle currēns = running, same time as the verb.' },
          { q: 'Which participle is passive?', options: ['amātus', 'amāns', 'amātūrus'], answer: 0, why: 'Only the perfect participle is passive: amātus loved.' }
        ]
      },
      {
        id: 'la.g.ablative-absolute',
        title: 'The ablative absolute',
        body: 'A noun and a participle, both in the ablative and separate from the rest of the sentence, give the circumstances: "when, after, while, since, although ...".\n\n- **Urbe captā, mīlitēs domum rediērunt.** When the city had been taken, the soldiers went home.\n- **Hostibus fugientibus, Rōmānī castra cēpērunt.** While the enemy fled, the Romans took the camp.\n- **Caesare duce, Rōmānī vīcērunt.** With Caesar as leader, the Romans won. (**sum** has no participle: two nouns)\n\nThe perfect participle means an earlier action, the present a simultaneous one. Use it only when the noun is not the subject or object of the main verb.',
        checks: [
          { q: '"When the city had been taken":', options: ['Urbs capta', 'Urbe captā', 'Urbem captam'], answer: 1, why: 'Noun and participle both go in the ablative.' },
          { q: '"Hostibus fugientibus" means ...', options: ['while the enemy fled', 'after the enemy had fled'], answer: 0, why: 'A present participle means a simultaneous action.' },
          { q: '"With Caesar as leader":', options: ['Caesar dux', 'Caesare duce'], answer: 1, why: 'sum has no participle, so two nouns stand in the ablative.' }
        ]
      }
    ],
    items: [
      { id: 'la.pars', l2: 'pars', show: 'pars', l1: 'part; side, direction', pos: 'n', gender: 'f', alt1: ['part', 'side', 'portion', 'direction'], forms: { 'nom. sg.': 'pars', 'gen. sg.': 'partis', 'acc. sg.': 'partem', 'abl. sg.': 'parte', 'nom. pl.': 'partēs', 'gen. pl.': 'partium' }, note: 'pars ... pars = some ... others.' },
      { id: 'la.divido', l2: 'divido', show: 'dīvidō', l1: 'I divide, I separate', pos: 'v', alt1: ['I divide', 'I separate', 'I split'], forms: { 'infinitive': 'dīvidere', 'perfect': 'dīvīsī', 'supine': 'dīvīsum', 'participle': 'dīvīsus' } },
      { id: 'la.incolo', l2: 'incolo', show: 'incolō', l1: 'I inhabit, I live in', pos: 'v', alt1: ['I inhabit', 'I live in', 'I dwell in'], forms: { 'infinitive': 'incolere', 'perfect': 'incoluī' }, note: 'Takes a direct object: Galliam incolunt.' },
      { id: 'la.lingua', l2: 'lingua', show: 'lingua', l1: 'tongue; language', pos: 'n', gender: 'f', alt1: ['language', 'tongue'], note: 'lingua Latīna, the Latin language.' },
      { id: 'la.lex', l2: 'lex', show: 'lēx', l1: 'law (a statute)', pos: 'n', gender: 'f', alt1: ['law', 'statute'], forms: { 'nom. sg.': 'lēx', 'gen. sg.': 'lēgis', 'acc. sg.': 'lēgem', 'nom. pl.': 'lēgēs', 'abl. pl.': 'lēgibus' }, note: 'A specific law; the body of law or a right is iūs.' },
      { id: 'la.differo', l2: 'differo', show: 'differō', l1: 'I differ; I postpone; I scatter', pos: 'v', alt1: ['I differ', 'I am different', 'I postpone', 'I put off'], forms: { 'infinitive': 'differre', 'eī': 'differunt', 'perfect': 'distulī', 'supine': 'dīlātum' }, note: 'Compound of ferō. inter sē differre = to differ from one another.' },
      { id: 'la.flumen', l2: 'flumen', show: 'flūmen', l1: 'river', pos: 'n', gender: 'n', forms: { 'nom. sg.': 'flūmen', 'gen. sg.': 'flūminis', 'abl. sg.': 'flūmine', 'nom. pl.': 'flūmina' }, note: 'The usual prose word; fluvius is also used.' },
      { id: 'la.legio', l2: 'legio', show: 'legiō', l1: 'legion', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'legiō', 'gen. sg.': 'legiōnis', 'acc. sg.': 'legiōnem', 'nom. pl.': 'legiōnēs' }, note: 'About 5000 men; Caesar had ten legions in Gaul.' },
      { id: 'la.proelium', l2: 'proelium', show: 'proelium', l1: 'battle', pos: 'n', gender: 'n', note: 'proelium committere = to join battle, to begin a battle.' },
      { id: 'la.committo', l2: 'committo', show: 'committō', l1: 'I join (battle); I entrust; I commit', pos: 'v', alt1: ['I join battle', 'I entrust', 'I commit', 'I begin'], forms: { 'infinitive': 'committere', 'perfect': 'commīsī', 'supine': 'commissum', 'participle': 'commissus' } },
      { id: 'la.impetus', l2: 'impetus', show: 'impetus', l1: 'attack, charge; force', pos: 'n', gender: 'm', alt1: ['attack', 'charge', 'onslaught', 'force'], forms: { 'nom. sg.': 'impetus', 'acc. sg.': 'impetum', 'abl. sg.': 'impetū' }, formsTitle: '4th declension', note: 'impetum facere in + acc. = to attack.' },
      { id: 'la.oppugno', l2: 'oppugno', show: 'oppugnō', l1: 'I attack, I assault (a town)', pos: 'v', alt1: ['I attack', 'I assault', 'I besiege'], forms: { 'infinitive': 'oppugnāre', 'perfect': 'oppugnāvī', 'supine': 'oppugnātum', 'present participle': 'oppugnāns, -antis' } },
      { id: 'la.legatus', l2: 'legatus', show: 'lēgātus', l1: 'envoy, ambassador; lieutenant (officer)', pos: 'n', gender: 'm', alt1: ['envoy', 'ambassador', 'lieutenant', 'legate'] },
      { id: 'la.copiae', l2: 'copiae', show: 'cōpiae', l1: 'troops, forces', pos: 'n', gender: 'pl', alt1: ['troops', 'forces'], note: 'Plural of cōpia, "plenty, supply". Feminine plural.' },
      { id: 'la.fuga', l2: 'fuga', show: 'fuga', l1: 'flight, escape', pos: 'n', gender: 'f', alt1: ['flight', 'escape', 'running away'], note: 'in fugam dare = to put to flight; in fugam sē dare = to flee.' },
      { id: 'la.virtus', l2: 'virtus', show: 'virtūs', l1: 'courage, valour; virtue, excellence', pos: 'n', gender: 'f', alt1: ['courage', 'valour', 'virtue', 'excellence', 'manliness'], forms: { 'nom. sg.': 'virtūs', 'gen. sg.': 'virtūtis', 'acc. sg.': 'virtūtem', 'abl. sg.': 'virtūte', 'nom. pl.': 'virtūtēs' }, note: 'The quality of a vir: courage first, moral excellence more broadly.' },
      { id: 'la.hiems', l2: 'hiems', show: 'hiems', l1: 'winter', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'hiems', 'gen. sg.': 'hiemis', 'abl. sg.': 'hieme' }, note: 'hieme = in winter.' },
      { id: 'la.aestas', l2: 'aestas', show: 'aestās', l1: 'summer', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'aestās', 'gen. sg.': 'aestātis', 'abl. sg.': 'aestāte' }, note: 'aestāte = in summer.' },
      { id: 'la.moveo', l2: 'moveo', show: 'moveō', l1: 'I move; I stir', pos: 'v', alt1: ['I move', 'I stir', 'I remove'], forms: { 'infinitive': 'movēre', 'perfect': 'mōvī', 'supine': 'mōtum', 'present participle': 'movēns, -entis' }, note: 'castra movēre = to break camp.' },
      { id: 'la.traho', l2: 'traho', show: 'trahō', l1: 'I drag, I pull, I draw', pos: 'v', alt1: ['I drag', 'I pull', 'I draw', 'I haul'], forms: { 'infinitive': 'trahere', 'perfect': 'trāxī', 'supine': 'tractum', 'present participle': 'trahēns, -entis' } },
      { id: 'la.appello', l2: 'appello', show: 'appellō', l1: 'I call, I name; I address', pos: 'v', alt1: ['I call', 'I name', 'I address'], forms: { 'infinitive': 'appellāre', 'perfect': 'appellāvī', 'supine': 'appellātum', 'passive': 'appellātur, appellantur' }, note: 'Two accusatives, or nominative + nominative in the passive: Galli appellantur, they are called Gauls.' }
    ],
    sentences: [
      { id: 'la.b1.19.s01', l2: 'Gallia est omnis divisa in partes tres.', show: 'Gallia est omnis dīvīsa in partēs trēs.', l1: 'Gaul as a whole is divided into three parts.', alt1: ['All Gaul is divided into three parts.', 'Gaul is, as a whole, divided into three parts.'], words: ['la.divido', 'la.pars', 'la.tres', 'la.omnis'], gap: 'divisa', gapHint: 'Caesar, De bello Gallico 1.1 (verbatim)', grammar: 'la.g.participles' },
      { id: 'la.b1.19.s02', l2: 'Unam partem incolunt Belgae, aliam Aquitani, tertiam Galli.', show: 'Ūnam partem incolunt Belgae, aliam Aquītānī, tertiam Gallī.', l1: 'One part the Belgae inhabit, another the Aquitani, the third the Gauls.', alt1: ['The Belgae live in one part, the Aquitani in another, the Gauls in the third.'], words: ['la.incolo', 'la.pars', 'la.unus', 'la.alius'], gap: 'incolunt', gapHint: 'after Caesar, BG 1.1' },
      { id: 'la.b1.19.s03', l2: 'Hi omnes lingua et legibus inter se differunt.', show: 'Hī omnēs linguā et lēgibus inter sē differunt.', l1: 'All these differ from one another in language and laws.', alt1: ['These all differ among themselves in language and in laws.'], words: ['la.lingua', 'la.lex', 'la.differo', 'la.inter'], gap: 'differunt', gapHint: 'after Caesar, BG 1.1', grammar: 'la.g.agent-means' },
      { id: 'la.b1.19.s04', l2: 'Qui ipsorum lingua Celtae, nostra Galli appellantur.', show: 'Quī ipsōrum linguā Celtae, nostrā Gallī appellantur.', l1: 'Those who in their own language are called Celts, in ours Gauls.', alt1: ['They are called Celts in their own tongue, Gauls in ours.'], words: ['la.appello', 'la.lingua', 'la.ipse', 'la.noster'], gap: 'appellantur', gapHint: 'Caesar, BG 1.1 (verbatim)', grammar: 'la.g.passive-present-system' },
      { id: 'la.b1.19.s05', l2: 'Caesar, hostibus visis, legiones in proelium duxit.', show: 'Caesar, hostibus vīsīs, legiōnēs in proelium dūxit.', l1: 'Caesar, when the enemy had been sighted, led the legions into battle.', alt1: ['Having seen the enemy, Caesar led his legions into battle.', 'After the enemy were seen, Caesar led the legions to battle.'], words: ['la.legio', 'la.proelium', 'la.duco', 'la.hostis'], gap: 'visis', gapHint: 'ablative absolute', grammar: 'la.g.ablative-absolute' },
      { id: 'la.b1.19.s06', l2: 'Milites, ducem secuti, ad flumen pervenerunt.', show: 'Mīlitēs, ducem secūtī, ad flūmen pervēnērunt.', l1: 'The soldiers, having followed their leader, reached the river.', alt1: ['The soldiers followed their general and arrived at the river.'], words: ['la.sequor', 'la.flumen', 'la.pervenio', 'la.dux'], gap: 'secuti', gapHint: 'perfect participle of a deponent: active meaning', grammar: 'la.g.participles' },
      { id: 'la.b1.19.s07', l2: 'Proelio commisso, hostes impetum in legionem fecerunt.', show: 'Proeliō commissō, hostēs impetum in legiōnem fēcērunt.', l1: 'When battle had been joined, the enemy made an attack on the legion.', alt1: ['Once the battle began, the enemy charged the legion.'], words: ['la.committo', 'la.proelium', 'la.impetus', 'la.legio'], gap: 'commisso', gapHint: 'ablative absolute', grammar: 'la.g.ablative-absolute' },
      { id: 'la.b1.19.s08', l2: 'Legati a Gallis missi pacem petiverunt.', show: 'Lēgātī ā Gallīs missī pācem petīvērunt.', l1: 'Envoys sent by the Gauls asked for peace.', alt1: ['The ambassadors who had been sent by the Gauls sued for peace.'], words: ['la.legatus', 'la.mitto', 'la.pax', 'la.peto'], gap: 'missi', grammar: 'la.g.participles' },
      { id: 'la.b1.19.s09', l2: 'Legio Caesaris magna virtute pugnavit.', show: 'Legiō Caesaris magnā virtūte pugnāvit.', l1: "Caesar's legion fought with great courage.", alt1: ['The legion of Caesar fought very bravely.'], words: ['la.legio', 'la.virtus', 'la.pugno'], gap: 'virtute', gapHint: 'ablative of manner', grammar: 'la.g.agent-means' },
      { id: 'la.b1.19.s10', l2: 'Copiae hostium oppidum oppugnantes a nostris victae sunt.', show: 'Cōpiae hostium oppidum oppugnantēs ā nostrīs victae sunt.', l1: 'The enemy forces attacking the town were defeated by our men.', alt1: ['The troops of the enemy, while assaulting the town, were beaten by our men.'], words: ['la.copiae', 'la.oppugno', 'la.noster', 'la.vinco.ppp'], gap: 'oppugnantes', gapHint: 'present participle, nominative plural', grammar: 'la.g.participles' },
      { id: 'la.b1.19.s11', l2: 'Hieme Caesar in Italiam rediit, aestate in Galliam.', show: 'Hieme Caesar in Ītaliam rediit, aestāte in Galliam.', l1: 'In winter Caesar returned to Italy, in summer to Gaul.', alt1: ['Caesar went back to Italy in the winter and to Gaul in the summer.'], words: ['la.hiems', 'la.aestas', 'la.redeo'], gap: 'Hieme', gapHint: 'ablative of time', grammar: 'la.g.time-expressions' },
      { id: 'la.b1.19.s12', l2: 'Romani, castra moventes, hostes viderunt.', show: 'Rōmānī, castra moventēs, hostēs vīdērunt.', l1: 'The Romans, while breaking camp, saw the enemy.', alt1: ['As they were moving camp, the Romans caught sight of the enemy.'], words: ['la.moveo', 'la.castra', 'la.video'], gap: 'moventes', grammar: 'la.g.participles' },
      { id: 'la.b1.19.s13', l2: 'Hostes victi in fugam se dederunt.', show: 'Hostēs victī in fugam sē dedērunt.', l1: 'The defeated enemy took to flight.', alt1: ['The enemy, having been beaten, fled.'], words: ['la.fuga', 'la.vinco.ppp', 'la.se', 'la.do'], gap: 'fugam' },
      { id: 'la.b1.19.s14', l2: 'Caesare duce, Romani numquam victi sunt.', show: 'Caesare duce, Rōmānī numquam victī sunt.', l1: 'Under the leadership of Caesar, the Romans were never defeated.', alt1: ['With Caesar as their general, the Romans never lost.'], words: ['la.dux', 'la.vinco.ppp', 'la.numquam'], gap: 'duce', gapHint: 'ablative absolute without a participle', grammar: 'la.g.ablative-absolute' },
      { id: 'la.b1.19.s15', l2: 'Pueri in via currentes a matre vocati sunt.', show: 'Puerī in viā currentēs ā mātre vocātī sunt.', l1: 'The boys running in the street were called by their mother.', alt1: ['The children who were running in the street were called by their mother.'], words: ['la.curro', 'la.voco', 'la.mater'], gap: 'currentes', gapHint: 'present participle', grammar: 'la.g.participles' },
      { id: 'la.b1.19.s16', l2: 'Dux, proelium commissurus, milites vocavit.', show: 'Dux, proelium commissūrus, mīlitēs vocāvit.', l1: 'The general, about to join battle, called the soldiers together.', alt1: ['Intending to begin the battle, the commander summoned his soldiers.'], words: ['la.committo', 'la.proelium', 'la.dux'], gap: 'commissurus', gapHint: 'future participle', grammar: 'la.g.participles' },
      { id: 'la.b1.19.s17', l2: 'Equi saccos graves per viam trahunt.', show: 'Equī saccōs gravēs per viam trahunt.', l1: 'The horses are dragging heavy sacks along the road.', alt1: ['Horses pull the heavy sacks along the way.'], words: ['la.traho', 'la.saccus', 'la.gravis'], gap: 'trahunt' },
      { id: 'la.b1.19.s18', l2: 'Urbe capta, milites domum redierunt.', show: 'Urbe captā, mīlitēs domum rediērunt.', l1: 'When the city had been captured, the soldiers returned home.', alt1: ['After the capture of the city the soldiers went home.', 'The city taken, the soldiers returned home.'], words: ['la.capio', 'la.urbs', 'la.redeo'], gap: 'capta', gapHint: 'ablative absolute', grammar: 'la.g.ablative-absolute' },
      { id: 'la.b1.19.s19', l2: 'Hostibus fugientibus, Romani castra ceperunt.', show: 'Hostibus fugientibus, Rōmānī castra cēpērunt.', l1: 'While the enemy were fleeing, the Romans took the camp.', alt1: ['As the enemy fled, the Romans seized their camp.'], words: ['la.fugio', 'la.castra', 'la.capio', 'la.hostis'], gap: 'fugientibus', gapHint: 'ablative absolute with the present participle', grammar: 'la.g.ablative-absolute' },
      { id: 'la.b1.19.s20', l2: 'Pars militum in castris mansit, pars flumen petivit.', show: 'Pars mīlitum in castrīs mānsit, pars flūmen petīvit.', l1: 'Some of the soldiers stayed in the camp, others made for the river.', alt1: ['Part of the soldiers remained in camp, part headed for the river.'], words: ['la.pars', 'la.maneo', 'la.flumen', 'la.peto'], gap: 'Pars' },
      { id: 'la.b1.19.s21', l2: 'Flumen Rhenus Gallos a Germanis dividit.', show: 'Flūmen Rhēnus Gallōs ā Germānīs dīvidit.', l1: 'The river Rhine separates the Gauls from the Germans.', alt1: ['The Rhine divides the Gauls from the Germans.'], words: ['la.flumen', 'la.divido'], gap: 'dividit', gapHint: 'after Caesar, BG 1.1' },
      { id: 'la.b1.19.s22', l2: 'Aestate flumina minora sunt, hieme maiora.', show: 'Aestāte flūmina minōra sunt, hieme maiōra.', l1: 'In summer the rivers are smaller, in winter bigger.', alt1: ['Rivers are lower in summer and higher in winter.'], words: ['la.aestas', 'la.hiems', 'la.flumen', 'la.minor'], gap: 'Aestate', grammar: 'la.g.time-expressions' }
    ],
    dialogue: [
      { who: 'Quintus', l2: 'Pater, legi hodie librum Caesaris de bello Gallico.', l1: 'Father, today I read Caesar’s book about the Gallic War.' },
      { who: 'Iulius', l2: 'Bene! Quid dicit Caesar de Gallia?', l1: 'Good! What does Caesar say about Gaul?' },
      { who: 'Quintus', l2: 'Galliam in tres partes divisam esse dicit, quas Belgae, Aquitani et Galli incolunt.', l1: 'He says that Gaul is divided into three parts, which the Belgae, the Aquitani and the Gauls inhabit.' },
      { who: 'Iulius', l2: 'Et quid de Gallis ipsis? Fortesne sunt?', l1: 'And what about the Gauls themselves? Are they brave?' },
      { who: 'Quintus', l2: 'Fortissimi, sed Caesare duce Romani eos vicerunt. Proelio commisso Galli saepe in fugam se dederunt.', l1: 'Very brave, but with Caesar as leader the Romans defeated them. Once battle was joined the Gauls often fled.' },
      { who: 'Iulius', l2: 'Virtus Romana maior erat. Perge legere, mi fili: Caesar optime scribit.', l1: 'Roman courage was greater. Keep reading, my son: Caesar writes excellently.' }
    ]
  },
  {
    id: 'la.b1.20',
    level: 'B1',
    title: 'Oratio obliqua',
    intro: 'Reporting what people say, think and know: the accusative-and-infinitive construction, which Latin uses instead of a "that" clause, with the vocabulary of the law court and the first words of Cicero against Catiline.',
    grammar: [
      {
        id: 'la.g.indirect-statement',
        title: 'Indirect statement: accusative and infinitive',
        body: 'After verbs of saying, thinking, knowing and perceiving (**dīcō, putō, sciō, audiō**) there is no "that": the reported subject goes into the **accusative**, its verb into the **infinitive**.\n\n- **Dīcō tē bonum amīcum esse.** I say that you are a good friend.\n- **Putō Mārcum domī esse.** I think Marcus is at home.\n- **Crēdō eum ventūrum esse.** I believe he will come.\n\nInfinitive tense is relative to the main verb: present = same time, perfect = earlier, future = later.\n\n| | active | passive |\n|---|---|---|\n| present | amāre | amārī |\n| perfect | amāvisse | amātus esse |\n| future | amātūrus esse | — |\n\nParticiples agree with the accusative subject: **urbem captam esse**.',
        checks: [
          { q: '"I say that you are a good friend":', options: ['Dīcō tū bonus amīcus es.', 'Dīcō tē bonum amīcum esse.'], answer: 1, why: 'The reported subject goes accusative, its verb into the infinitive.' },
          { q: '"I believe he will come":', options: ['Crēdō eum venīre.', 'Crēdō eum vēnisse.', 'Crēdō eum ventūrum esse.'], answer: 2, why: 'An action later than the main verb takes the future infinitive.' },
          { q: 'Perfect passive infinitive of "amō"?', options: ['amātus esse', 'amāvisse', 'amārī'], answer: 0, why: 'amāvisse is perfect active; amārī is present passive.' }
        ]
      },
      {
        id: 'la.g.indirect-statement-details',
        title: 'Details: se, nego, spero',
        body: 'Inside an indirect statement **sē** and **suus** refer to the speaker (the main subject); **eum, eōs** mean other people.\n\n- **Dīcunt sē Rōmānōs esse.** They say that they (themselves) are Romans.\n- **Negō hoc vērum esse.** I say this is not true. ("say that ... not" = **negō**)\n- **Spērō tē mox ventūrum esse.** I hope you will come soon.\n\n**spērō** hope and **prōmittō** promise take a future infinitive. **esse** is often dropped with participles: **Audīvī hostēs victōs.** I heard that the enemy had been defeated.',
        checks: [
          { q: '"Dīcunt sē Rōmānōs esse." Who are Romans?', options: ['the speakers themselves', 'other people'], answer: 0, why: 'sē inside an indirect statement refers back to the main subject.' },
          { q: '"I say this is not true":', options: ['Dīcō hoc nōn vērum esse.', 'Negō hoc vērum esse.'], answer: 1, why: 'Latin prefers negō for "say that ... not".' },
          { q: '"I hope you will come":', options: ['Spērō tē venīre.', 'Spērō tē ventūrum esse.'], answer: 1, why: 'spērō takes a future infinitive.' }
        ]
      }
    ],
    items: [
      { id: 'la.puto', l2: 'puto', show: 'putō', l1: 'I think, I suppose', pos: 'v', alt1: ['I think', 'I suppose', 'I reckon', 'I consider'], forms: { 'infinitive': 'putāre', 'perfect': 'putāvī', 'supine': 'putātum' } },
      { id: 'la.credo', l2: 'credo', show: 'crēdō', l1: 'I believe; I trust (+ dative)', pos: 'v', alt1: ['I believe', 'I trust'], forms: { 'infinitive': 'crēdere', 'perfect': 'crēdidī', 'supine': 'crēditum' }, note: 'Trust a person: mihi crēde, believe me (dative).' },
      { id: 'la.nego', l2: 'nego', show: 'negō', l1: 'I deny, I say that ... not', pos: 'v', alt1: ['I deny', 'I say no', 'I refuse'], forms: { 'infinitive': 'negāre', 'perfect': 'negāvī', 'supine': 'negātum' } },
      { id: 'la.spero', l2: 'spero', show: 'spērō', l1: 'I hope', pos: 'v', forms: { 'infinitive': 'spērāre', 'perfect': 'spērāvī', 'supine': 'spērātum' }, note: 'With future infinitive: spērō tē ventūrum esse.' },
      { id: 'la.promitto', l2: 'promitto', show: 'prōmittō', l1: 'I promise', pos: 'v', forms: { 'infinitive': 'prōmittere', 'perfect': 'prōmīsī', 'supine': 'prōmissum' } },
      { id: 'la.intellego', l2: 'intellego', show: 'intellegō', l1: 'I understand, I realise', pos: 'v', alt1: ['I understand', 'I realise', 'I perceive'], forms: { 'infinitive': 'intellegere', 'perfect': 'intellēxī', 'supine': 'intellēctum' } },
      { id: 'la.sentio', l2: 'sentio', show: 'sentiō', l1: 'I feel; I perceive; I think', pos: 'v', alt1: ['I feel', 'I perceive', 'I sense', 'I think'], forms: { 'infinitive': 'sentīre', 'perfect': 'sēnsī', 'supine': 'sēnsum' } },
      { id: 'la.cognosco', l2: 'cognosco', show: 'cognōscō', l1: 'I get to know, I learn, I recognise', pos: 'v', alt1: ['I get to know', 'I learn', 'I recognise', 'I find out'], forms: { 'infinitive': 'cognōscere', 'perfect': 'cognōvī', 'supine': 'cognitum' }, note: 'The perfect cognōvī means "I know" (I have got to know).' },
      { id: 'la.memini', l2: 'memini', show: 'meminī', l1: 'I remember', pos: 'v', forms: { 'infinitive': 'meminisse', 'tū': 'meministī', 'is/ea': 'meminit', 'imperative': 'mementō!' }, note: 'Perfect in form, present in meaning; takes genitive or accusative. mementō morī: remember that you must die.' },
      { id: 'la.veritas', l2: 'veritas', show: 'vēritās', l1: 'truth', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'vēritās', 'gen. sg.': 'vēritātis', 'acc. sg.': 'vēritātem' } },
      { id: 'la.verus', l2: 'verus', show: 'vērus', l1: 'true; real', pos: 'adj', alt1: ['true', 'real', 'genuine'], forms: { 'm': 'vērus', 'f': 'vēra', 'n': 'vērum', 'adverb': 'vērē / vērō' }, note: 'vērum dīcere = to tell the truth.' },
      { id: 'la.falsus', l2: 'falsus', show: 'falsus', l1: 'false, untrue', pos: 'adj', alt1: ['false', 'untrue', 'deceptive'], forms: { 'm': 'falsus', 'f': 'falsa', 'n': 'falsum' }, note: 'falsa (n pl.) = lies, falsehoods.' },
      { id: 'la.fama', l2: 'fama', show: 'fāma', l1: 'rumour, report; reputation, fame', pos: 'n', gender: 'f', alt1: ['rumour', 'report', 'reputation', 'fame'], note: 'fāma est + acc. and inf. = it is reported that.' },
      { id: 'la.orator', l2: 'orator', show: 'ōrātor', l1: 'speaker, orator', pos: 'n', gender: 'm', alt1: ['orator', 'speaker'], forms: { 'nom. sg.': 'ōrātor', 'gen. sg.': 'ōrātōris', 'nom. pl.': 'ōrātōrēs' } },
      { id: 'la.causa', l2: 'causa', show: 'causa', l1: 'cause, reason; law case', pos: 'n', gender: 'f', alt1: ['cause', 'reason', 'case', 'lawsuit'], note: 'causā after a genitive = for the sake of: pācis causā.' },
      { id: 'la.iudex', l2: 'iudex', show: 'iūdex', l1: 'judge; juror', pos: 'n', gender: 'm', alt1: ['judge', 'juror'], forms: { 'nom. sg.': 'iūdex', 'gen. sg.': 'iūdicis', 'nom. pl.': 'iūdicēs' } },
      { id: 'la.ius', l2: 'ius', show: 'iūs', l1: 'right; law (as a system); justice', pos: 'n', gender: 'n', alt1: ['right', 'law', 'justice'], forms: { 'nom. sg.': 'iūs', 'gen. sg.': 'iūris', 'abl. sg.': 'iūre', 'nom. pl.': 'iūra' }, note: 'iūre = rightly, by right. A specific statute is lēx.' },
      { id: 'la.crimen', l2: 'crimen', show: 'crīmen', l1: 'charge, accusation', pos: 'n', gender: 'n', alt1: ['charge', 'accusation', 'crime'], forms: { 'nom. sg.': 'crīmen', 'gen. sg.': 'crīminis', 'nom. pl.': 'crīmina' }, note: 'Primarily the accusation, not the deed (that is scelus or facinus).' },
      { id: 'la.accuso', l2: 'accuso', show: 'accūsō', l1: 'I accuse', pos: 'v', forms: { 'infinitive': 'accūsāre', 'perfect': 'accūsāvī', 'supine': 'accūsātum' }, note: 'Accuse someone (acc.) of something (gen.).' },
      { id: 'la.defendo', l2: 'defendo', show: 'dēfendō', l1: 'I defend', pos: 'v', forms: { 'infinitive': 'dēfendere', 'perfect': 'dēfendī', 'supine': 'dēfēnsum' } },
      { id: 'la.patientia', l2: 'patientia', show: 'patientia', l1: 'patience, endurance', pos: 'n', gender: 'f', alt1: ['patience', 'endurance', 'forbearance'] }
    ],
    sentences: [
      { id: 'la.b1.20.s01', l2: 'Dico te bonum amicum esse.', show: 'Dīcō tē bonum amīcum esse.', l1: 'I say that you are a good friend.', alt1: ['I say you are a good friend.'], words: ['la.dico', 'la.amicus', 'la.bonus'], gap: 'esse', gapHint: 'infinitive in indirect statement', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s02', l2: 'Puto Marcum domi esse.', show: 'Putō Mārcum domī esse.', l1: 'I think Marcus is at home.', alt1: ['I suppose that Marcus is at home.'], words: ['la.puto', 'la.domus'], gap: 'Marcum', gapHint: 'accusative subject', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s03', l2: 'Scimus Romam a Romulo conditam esse.', show: 'Scīmus Rōmam ā Rōmulō conditam esse.', l1: 'We know that Rome was founded by Romulus.', alt1: ['We know Rome to have been founded by Romulus.'], words: ['la.scio', 'la.condo'], gap: 'conditam', gapHint: 'perfect passive infinitive, agrees with Rōmam', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s04', l2: 'Credo eum mox venturum esse.', show: 'Crēdō eum mox ventūrum esse.', l1: 'I believe he will come soon.', alt1: ['I believe that he is going to come soon.'], words: ['la.credo', 'la.venio', 'la.mox'], gap: 'venturum', gapHint: 'future infinitive', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s05', l2: 'Nego hoc verum esse.', show: 'Negō hoc vērum esse.', l1: 'I say that this is not true.', alt1: ['I deny that this is true.'], words: ['la.nego', 'la.verus', 'la.hic'], gap: 'Nego', grammar: 'la.g.indirect-statement-details' },
      { id: 'la.b1.20.s06', l2: 'Spero te valere et mox Romam venturum esse.', show: 'Spērō tē valēre et mox Rōmam ventūrum esse.', l1: 'I hope you are well and will soon come to Rome.', alt1: ['I hope that you are in good health and that you will come to Rome soon.'], words: ['la.spero', 'la.valeo', 'la.venio'], gap: 'valere', grammar: 'la.g.indirect-statement-details' },
      { id: 'la.b1.20.s07', l2: 'Promitto me cras venturum esse.', show: 'Prōmittō mē crās ventūrum esse.', l1: 'I promise to come tomorrow.', alt1: ['I promise that I will come tomorrow.'], words: ['la.promitto', 'la.me', 'la.cras'], gap: 'me', gapHint: 'accusative subject of the infinitive', grammar: 'la.g.indirect-statement-details' },
      { id: 'la.b1.20.s08', l2: 'Orator dixit causam suam bonam esse.', show: 'Ōrātor dīxit causam suam bonam esse.', l1: 'The orator said that his case was good.', alt1: ['The speaker said his cause was a good one.'], words: ['la.orator', 'la.causa', 'la.suus', 'la.dico'], gap: 'causam', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s09', l2: 'Intellego te verum dicere.', show: 'Intellegō tē vērum dīcere.', l1: 'I understand that you are telling the truth.', alt1: ['I realise you speak the truth.'], words: ['la.intellego', 'la.verus', 'la.dico'], gap: 'Intellego', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s10', l2: 'Audivi hostes victos esse.', show: 'Audīvī hostēs victōs esse.', l1: 'I heard that the enemy had been defeated.', alt1: ['I have heard that the enemy have been beaten.'], words: ['la.audio', 'la.hostis', 'la.vinco.ppp'], gap: 'victos', gapHint: 'agrees with hostēs', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s11', l2: 'Sentio me aegrum esse.', show: 'Sentiō mē aegrum esse.', l1: 'I feel that I am ill.', alt1: ['I can feel I am sick.'], words: ['la.sentio', 'la.aeger'], gap: 'Sentio', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s12', l2: 'Cognovi eum falsa dixisse.', show: 'Cognōvī eum falsa dīxisse.', l1: 'I found out that he had told lies.', alt1: ['I learned that he had said false things.'], words: ['la.cognosco', 'la.falsus', 'la.dico'], gap: 'dixisse', gapHint: 'perfect infinitive', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s13', l2: 'Memini te hoc mihi promisisse.', show: 'Meminī tē hoc mihi prōmīsisse.', l1: 'I remember that you promised me this.', alt1: ['I remember you promising me this.'], words: ['la.memini', 'la.promitto'], gap: 'promisisse', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s14', l2: 'Fama est Caesarem in Galliam profectum esse.', show: 'Fāma est Caesarem in Galliam profectum esse.', l1: 'There is a report that Caesar has set out for Gaul.', alt1: ['Rumour has it that Caesar has left for Gaul.'], words: ['la.fama', 'la.proficiscor'], gap: 'profectum', gapHint: 'deponent perfect infinitive', grammar: 'la.g.indirect-statement-details' },
      { id: 'la.b1.20.s15', l2: 'Iudex dixit crimen falsum esse.', show: 'Iūdex dīxit crīmen falsum esse.', l1: 'The judge said that the charge was false.', alt1: ['The judge declared the accusation to be false.'], words: ['la.iudex', 'la.crimen', 'la.falsus'], gap: 'falsum', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s16', l2: 'Cicero Catilinam accusavit; nemo eum defendit.', show: 'Cicerō Catilīnam accūsāvit; nēmō eum dēfendit.', l1: 'Cicero accused Catiline; nobody defended him.', words: ['la.accuso', 'la.defendo', 'la.nemo'], gap: 'accusavit', grammar: 'la.g.perfect' },
      { id: 'la.b1.20.s17', l2: 'Quo usque tandem abutere, Catilina, patientia nostra?', show: 'Quō ūsque tandem abūtēre, Catilīna, patientiā nostrā?', l1: 'How long, Catiline, will you go on abusing our patience?', alt1: ['How far, at last, will you abuse our patience, Catiline?'], words: ['la.patientia', 'la.tandem', 'la.noster'], gap: 'patientia', gapHint: 'Cicero, In Catilinam 1.1 (verbatim); abūtēre = abūtēris, future of abūtor + ablative', grammar: 'la.g.semi-deponents' },
      { id: 'la.b1.20.s18', l2: 'Veritas tandem semper invenitur.', show: 'Vēritās tandem semper invenītur.', l1: 'The truth is always found out in the end.', alt1: ['Truth always comes out at last.'], words: ['la.veritas', 'la.invenio', 'la.tandem'], gap: 'Veritas', grammar: 'la.g.decl-3' },
      { id: 'la.b1.20.s19', l2: 'Lex et ius non idem sunt.', show: 'Lēx et iūs nōn idem sunt.', l1: 'Law and justice are not the same thing.', alt1: ['A statute and right are not identical.'], words: ['la.lex', 'la.ius', 'la.idem'], gap: 'ius' },
      { id: 'la.b1.20.s20', l2: 'Dicunt se Romanos esse.', show: 'Dīcunt sē Rōmānōs esse.', l1: 'They say that they are Romans.', alt1: ['They claim to be Romans.'], words: ['la.dico', 'la.se', 'la.romanus'], gap: 'se', gapHint: 'reflexive: refers to the speakers', grammar: 'la.g.indirect-statement-details' },
      { id: 'la.b1.20.s21', l2: 'Nuntius dixit urbem captam esse et hostes mox venturos esse.', show: 'Nūntius dīxit urbem captam esse et hostēs mox ventūrōs esse.', l1: 'The messenger said that the city had been taken and that the enemy would soon come.', alt1: ['The messenger reported the city taken and the enemy about to arrive.'], words: ['la.nuntius', 'la.capio', 'la.venio', 'la.hostis'], gap: 'captam', grammar: 'la.g.indirect-statement' },
      { id: 'la.b1.20.s22', l2: 'Putasne me falsa dicere? Non puto; credo tibi.', show: 'Putāsne mē falsa dīcere? Nōn putō; crēdō tibi.', l1: 'Do you think I am lying? I do not think so; I believe you.', alt1: ['Do you think that I am telling lies? No, I trust you.'], words: ['la.puto', 'la.falsus', 'la.credo'], gap: 'Putasne', grammar: 'la.g.indirect-statement' }
    ],
    dialogue: [
      { who: 'Iudex', l2: 'Dic nobis, Marce Tulli: quid hunc hominem fecisse putas?', l1: 'Tell us, Marcus Tullius: what do you think this man has done?' },
      { who: 'Cicero', l2: 'Dico eum pecuniam publicam cepisse et falsa iudicibus dixisse.', l1: 'I say that he took public money and told the jurors lies.' },
      { who: 'Accusatus', l2: 'Nego! Scio me nihil mali fecisse. Omnes sciunt me virum probum esse.', l1: 'I deny it! I know I have done nothing wrong. Everybody knows I am an honest man.' },
      { who: 'Cicero', l2: 'Fama est te etiam amicos tuos accusavisse. Memento: veritas semper invenitur.', l1: 'There is a report that you accused even your own friends. Remember: the truth is always found out.' },
      { who: 'Accusatus', l2: 'Credo iudices me defensuros esse, quia causa mea vera est.', l1: 'I believe the judges will defend me, because my case is true.' },
      { who: 'Iudex', l2: 'Intellegimus te multa promittere. Spero te verum dixisse.', l1: 'We understand that you promise much. I hope you have told the truth.' }
    ]
  },
  {
    id: 'la.b1.21',
    level: 'B1',
    title: 'Coniunctivus I: ut et ne',
    intro: 'Citizens, fatherland and liberty. You meet the subjunctive mood, first in its present and imperfect forms, and its two commonest uses: purpose clauses with ut and ne, and indirect commands (ordering, asking, urging someone to do something).',
    grammar: [
      {
        id: 'la.g.subjunctive-present-imperfect',
        title: 'The subjunctive: present and imperfect',
        body: 'The subjunctive is for wishes, intentions and most dependent clauses. Present: the first conjugation changes **ā** to **ē**, the others add **a**. Imperfect: present infinitive + endings: **amārem, dīcerem, essem**.\n\n- **Quid faciam?** What am I to do?\n\n| | amāre | dīcere | audīre | esse |\n|---|---|---|---|---|\n| ego | am**em** | dīc**am** | audi**am** | sim |\n| tū | am**ēs** | dīc**ās** | audi**ās** | sīs |\n| is | am**et** | dīc**at** | audi**at** | sit |\n| nōs | am**ēmus** | dīc**āmus** | audi**āmus** | sīmus |\n| vōs | am**ētis** | dīc**ātis** | audi**ātis** | sītis |\n| eī | am**ent** | dīc**ant** | audi**ant** | sint |\n\nIrregular **possim, velim**.',
        checks: [
          { q: 'Which is the present subjunctive of "amō"?', options: ['amat', 'amet', 'amābat'], answer: 1, why: 'The first conjugation changes ā to ē in the subjunctive.' },
          { q: '"What am I to do?"', options: ['Quid faciam?', 'Quid faciō?'], answer: 0, why: 'A deliberative question takes the present subjunctive: faciam.' },
          { q: 'Imperfect subjunctive of "esse", first person?', options: ['sim', 'eram', 'essem'], answer: 2, why: 'Imperfect subjunctive = infinitive + endings: essem.' }
        ]
      },
      {
        id: 'la.g.purpose-indirect-command',
        title: 'Purpose clauses and indirect commands',
        body: '**ut** (so that, to) and **nē** (so that ... not) + subjunctive express purpose; after a verb of ordering or asking the same clause is an indirect command. Present subjunctive after a present/future main verb, imperfect after a past one.\n\n- **Vēnī Rōmam ut amīcōs videam.** I have come to Rome to see my friends.\n- **Medicus vēnit ut puerum cūrāret.** The doctor came to treat the boy.\n- **Pater fīliō imperāvit ut domī manēret.** The father ordered his son to stay at home.\n\nVerbs of ordering and asking: **imperō** (+ dat.), **rogō, ōrō, moneō, persuādeō** (+ dat.), **petō** (ā + abl.).\n\n> **iubeō** order takes accusative + infinitive instead: **Servōs labōrāre iussit.**',
        checks: [
          { q: '"I have come to see my friends":', options: ['ut amīcōs videam', 'ut amīcōs vidērem'], answer: 0, why: 'After a present-time main verb use the present subjunctive.' },
          { q: '"The doctor came to treat the boy":', options: ['ut puerum cūret', 'ut puerum cūrāret'], answer: 1, why: 'After a past main verb (vēnit) use the imperfect subjunctive.' },
          { q: '"He ordered the slaves to work" with iubeō:', options: ['Servīs iussit ut labōrārent.', 'Servōs labōrāre iussit.'], answer: 1, why: 'iubeō takes accusative + infinitive, not ut.' }
        ]
      }
    ],
    items: [
      { id: 'la.ut', l2: 'ut', show: 'ut', l1: 'so that, in order to; that (+ subjunctive); as, when (+ indicative)', pos: 'conj', alt1: ['so that', 'in order to', 'that', 'as', 'when'], note: 'With the indicative ut means "as" or "when": ut dīxī, as I said.' },
      { id: 'la.ne.conj', l2: 'ne', show: 'nē', l1: 'so that ... not, lest; not to (+ subjunctive)', pos: 'conj', alt1: ['lest', 'so that not', 'not to', 'that not'], note: 'Long ē, unlike the question particle -ne. Also introduces negative wishes: nē timeās, do not be afraid.' },
      { id: 'la.impero', l2: 'impero', show: 'imperō', l1: 'I order, I command (+ dative)', pos: 'v', alt1: ['I order', 'I command', 'I give orders'], forms: { 'infinitive': 'imperāre', 'perfect': 'imperāvī', 'supine': 'imperātum' }, note: 'Order a person (dative) to do something (ut + subjunctive).' },
      { id: 'la.hortor', l2: 'hortor', show: 'hortor', l1: 'I urge, I encourage, I exhort', pos: 'v', alt1: ['I urge', 'I encourage', 'I exhort'], forms: { 'infinitive': 'hortārī', 'is/ea': 'hortātur', 'perfect': 'hortātus sum' }, formsTitle: 'deponent' },
      { id: 'la.persuadeo', l2: 'persuadeo', show: 'persuādeō', l1: 'I persuade (+ dative)', pos: 'v', forms: { 'infinitive': 'persuādēre', 'perfect': 'persuāsī', 'supine': 'persuāsum' }, note: 'mihi persuāsit ut īrem, he persuaded me to go.' },
      { id: 'la.oro', l2: 'oro', show: 'ōrō', l1: 'I beg, I pray, I plead', pos: 'v', alt1: ['I beg', 'I pray', 'I plead', 'I entreat'], forms: { 'infinitive': 'ōrāre', 'perfect': 'ōrāvī', 'supine': 'ōrātum' }, note: 'ōrō tē = I beg you; also "I speak" (hence ōrātor).' },
      { id: 'la.pareo', l2: 'pareo', show: 'pāreō', l1: 'I obey (+ dative)', pos: 'v', forms: { 'infinitive': 'pārēre', 'perfect': 'pāruī' }, note: 'Not to be confused with pariō "I give birth" or parō "I prepare".' },
      { id: 'la.adiuvo', l2: 'adiuvo', show: 'adiuvō', l1: 'I help', pos: 'v', alt1: ['I help', 'I assist', 'I aid'], forms: { 'infinitive': 'adiuvāre', 'perfect': 'adiūvī', 'supine': 'adiūtum' }, note: 'Takes the accusative: mē adiuvat.' },
      { id: 'la.civis', l2: 'civis', show: 'cīvis', l1: 'citizen', pos: 'n', gender: 'mf', forms: { 'nom. sg.': 'cīvis', 'gen. sg.': 'cīvis', 'acc. sg.': 'cīvem', 'nom. pl.': 'cīvēs', 'gen. pl.': 'cīvium' }, note: 'cīvis Rōmānus sum, "I am a Roman citizen", the claim to legal protection.' },
      { id: 'la.patria', l2: 'patria', show: 'patria', l1: 'fatherland, native country', pos: 'n', gender: 'f', alt1: ['fatherland', 'native country', 'homeland', 'country'] },
      { id: 'la.libertas', l2: 'libertas', show: 'lībertās', l1: 'freedom, liberty', pos: 'n', gender: 'f', alt1: ['freedom', 'liberty'], forms: { 'nom. sg.': 'lībertās', 'gen. sg.': 'lībertātis', 'acc. sg.': 'lībertātem', 'abl. sg.': 'lībertāte' } },
      { id: 'la.periculum', l2: 'periculum', show: 'perīculum', l1: 'danger', pos: 'n', gender: 'n', alt1: ['danger', 'peril', 'risk'] },
      { id: 'la.auxilium', l2: 'auxilium', show: 'auxilium', l1: 'help, aid', pos: 'n', gender: 'n', alt1: ['help', 'aid', 'assistance'], note: 'Plural auxilia = auxiliary troops.' },
      { id: 'la.fortuna', l2: 'fortuna', show: 'fortūna', l1: 'fortune, luck; fate', pos: 'n', gender: 'f', alt1: ['fortune', 'luck', 'fate', 'chance'] },
      { id: 'la.consilium', l2: 'consilium', show: 'cōnsilium', l1: 'plan; advice; council', pos: 'n', gender: 'n', alt1: ['plan', 'advice', 'counsel', 'council', 'decision'], note: 'cōnsilium capere = to form a plan.' },
      { id: 'la.poena', l2: 'poena', show: 'poena', l1: 'punishment, penalty', pos: 'n', gender: 'f', alt1: ['punishment', 'penalty'], note: 'poenās dare = to pay the penalty, to be punished.' },
      { id: 'la.damno', l2: 'damno', show: 'damnō', l1: 'I condemn', pos: 'v', forms: { 'infinitive': 'damnāre', 'perfect': 'damnāvī', 'supine': 'damnātum' }, note: 'Condemn someone (acc.) for a crime (gen.) or to a penalty (abl. or ad).' },
      { id: 'la.sapiens', l2: 'sapiens', show: 'sapiēns', l1: 'wise; a wise man', pos: 'adj', alt1: ['wise', 'wise man', 'sage'], forms: { 'nom.': 'sapiēns', 'gen.': 'sapientis', 'comparative': 'sapientior', 'superlative': 'sapientissimus' } },
      { id: 'la.pro', l2: 'pro', show: 'prō', l1: 'for, on behalf of; in front of; instead of (+ ablative)', pos: 'prep', alt1: ['for', 'on behalf of', 'in front of', 'instead of', 'in return for'] },
      { id: 'la.atque', l2: 'atque', show: 'atque', l1: 'and, and also', pos: 'conj', alt1: ['and', 'and also', 'and moreover'], alt2: ['ac'], note: 'Stronger than et; ac before consonants.' },
      { id: 'la.utinam', l2: 'utinam', show: 'utinam', l1: 'if only!, would that!', pos: 'adv', alt1: ['if only', 'would that', 'I wish'], note: 'Introduces a wish with the subjunctive: utinam pāx sit!' }
    ],
    sentences: [
      { id: 'la.b1.21.s01', l2: 'Veni Romam ut amicos videam.', show: 'Vēnī Rōmam ut amīcōs videam.', l1: 'I have come to Rome to see my friends.', alt1: ['I came to Rome so that I might see my friends.'], words: ['la.ut', 'la.video', 'la.amicus'], gap: 'videam', gapHint: 'present subjunctive', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s02', l2: 'Dux milites hortatus est ut fortiter pugnarent.', show: 'Dux mīlitēs hortātus est ut fortiter pugnārent.', l1: 'The general urged the soldiers to fight bravely.', alt1: ['The commander encouraged his soldiers to fight with courage.'], words: ['la.hortor', 'la.ut', 'la.pugno', 'la.fortis'], gap: 'pugnarent', gapHint: 'imperfect subjunctive after a past main verb', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s03', l2: 'Pater filio imperavit ut domi maneret.', show: 'Pater fīliō imperāvit ut domī manēret.', l1: 'The father ordered his son to stay at home.', alt1: ['The father commanded his son to remain at home.'], words: ['la.impero', 'la.ut', 'la.maneo', 'la.domus'], gap: 'maneret', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s04', l2: 'Te oro ne discedas.', show: 'Tē ōrō nē discēdās.', l1: 'I beg you not to leave.', alt1: ['I implore you, do not go away.'], words: ['la.oro', 'la.ne.conj', 'la.discedo'], gap: 'discedas', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s05', l2: 'Eamus in forum!', show: 'Eāmus in forum!', l1: 'Let us go to the Forum!', words: ['la.eo', 'la.forum'], gap: 'Eamus', gapHint: 'hortatory subjunctive', grammar: 'la.g.subjunctive-present-imperfect' },
      { id: 'la.b1.21.s06', l2: 'Cives patriam ament et legibus pareant.', show: 'Cīvēs patriam ament et lēgibus pāreant.', l1: 'Let citizens love their country and obey the laws.', alt1: ['Citizens should love their fatherland and obey its laws.'], words: ['la.civis', 'la.patria', 'la.pareo', 'la.lex'], gap: 'pareant', gapHint: 'jussive subjunctive; pāreō + dative', grammar: 'la.g.subjunctive-present-imperfect' },
      { id: 'la.b1.21.s07', l2: 'Utinam pax sit!', show: 'Utinam pāx sit!', l1: 'If only there were peace!', alt1: ['May there be peace!', 'I wish there were peace!'], words: ['la.utinam', 'la.pax', 'la.sum'], gap: 'sit', gapHint: 'present subjunctive of sum', grammar: 'la.g.subjunctive-present-imperfect' },
      { id: 'la.b1.21.s08', l2: 'Magister nos monet ut bene discamus.', show: 'Magister nōs monet ut bene discāmus.', l1: 'The teacher advises us to learn well.', alt1: ['The teacher warns us to study well.'], words: ['la.moneo', 'la.ut', 'la.disco'], gap: 'discamus', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s09', l2: 'Medicus venit ut puerum aegrum curaret.', show: 'Medicus vēnit ut puerum aegrum cūrāret.', l1: 'The doctor came to treat the sick boy.', alt1: ['The doctor came in order to look after the sick boy.'], words: ['la.medicus', 'la.ut', 'la.curo', 'la.aeger'], gap: 'curaret', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s10', l2: 'Quid faciam? Nemo me adiuvat.', show: 'Quid faciam? Nēmō mē adiuvat.', l1: 'What am I to do? Nobody is helping me.', alt1: ['What should I do? No one helps me.'], words: ['la.facio', 'la.adiuvo', 'la.nemo'], gap: 'faciam', gapHint: 'deliberative subjunctive', grammar: 'la.g.subjunctive-present-imperfect' },
      { id: 'la.b1.21.s11', l2: 'Amicus mihi persuasit ut Romam irem.', show: 'Amīcus mihi persuāsit ut Rōmam īrem.', l1: 'My friend persuaded me to go to Rome.', alt1: ['A friend talked me into going to Rome.'], words: ['la.persuadeo', 'la.ut', 'la.eo'], gap: 'irem', gapHint: 'imperfect subjunctive of eō', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s12', l2: 'Romani pro libertate pugnaverunt ne servi fierent.', show: 'Rōmānī prō lībertāte pugnāvērunt nē servī fierent.', l1: 'The Romans fought for freedom so as not to become slaves.', alt1: ['The Romans fought for liberty lest they should become slaves.'], words: ['la.pro', 'la.libertas', 'la.ne.conj', 'la.fio'], gap: 'fierent', gapHint: 'imperfect subjunctive of fīō', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s13', l2: 'Milites in periculo erant; auxilium petiverunt ut servarentur.', show: 'Mīlitēs in perīculō erant; auxilium petīvērunt ut servārentur.', l1: 'The soldiers were in danger; they asked for help so that they might be saved.', alt1: ['The soldiers were in peril and sought aid in order to be rescued.'], words: ['la.periculum', 'la.auxilium', 'la.servo', 'la.ut'], gap: 'servarentur', gapHint: 'imperfect subjunctive passive', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s14', l2: 'Fortes fortuna adiuvat.', show: 'Fortēs fortūna adiuvat.', l1: 'Fortune helps the brave.', alt1: ['Fortune favours the brave.'], words: ['la.fortuna', 'la.adiuvo', 'la.fortis'], gap: 'adiuvat', gapHint: 'proverb (Terence, Phormio 203)' },
      { id: 'la.b1.21.s15', l2: 'Consul consilium cepit ut hostes nocte oppugnaret.', show: 'Cōnsul cōnsilium cēpit ut hostēs nocte oppugnāret.', l1: 'The consul formed a plan to attack the enemy by night.', alt1: ['The consul decided to attack the enemy at night.'], words: ['la.consilium', 'la.capio', 'la.oppugno', 'la.nox'], gap: 'oppugnaret', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s16', l2: 'Ne timeas, amice: tecum sum.', show: 'Nē timeās, amīce: tēcum sum.', l1: 'Do not be afraid, my friend: I am with you.', alt1: ["Don't fear, friend: I am with you."], words: ['la.ne.conj', 'la.timeo', 'la.cum'], gap: 'timeas', gapHint: 'prohibition with nē + subjunctive', grammar: 'la.g.subjunctive-present-imperfect' },
      { id: 'la.b1.21.s17', l2: 'Vivamus, mea Lesbia, atque amemus!', show: 'Vīvāmus, mea Lesbia, atque amēmus!', l1: 'Let us live, my Lesbia, and let us love!', alt1: ['Let us live and love, my Lesbia!'], words: ['la.vivo', 'la.atque', 'la.amo', 'la.meus'], gap: 'amemus', gapHint: 'Catullus 5.1 (verbatim); hortatory subjunctive', grammar: 'la.g.subjunctive-present-imperfect' },
      { id: 'la.b1.21.s18', l2: 'Rogo te ut mihi consilium des.', show: 'Rogō tē ut mihi cōnsilium dēs.', l1: 'I ask you to give me advice.', alt1: ['I am asking you for your advice.'], words: ['la.rogo', 'la.ut', 'la.consilium', 'la.do'], gap: 'des', gapHint: 'present subjunctive of dō', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s19', l2: 'Iudex eum damnavit; nunc poenas dare debet.', show: 'Iūdex eum damnāvit; nunc poenās dare dēbet.', l1: 'The judge condemned him; now he must pay the penalty.', alt1: ['The judge found him guilty; now he has to be punished.'], words: ['la.damno', 'la.poena', 'la.iudex', 'la.debeo'], gap: 'damnavit' },
      { id: 'la.b1.21.s20', l2: 'Cives, servate patriam ne hostes urbem capiant!', show: 'Cīvēs, servāte patriam nē hostēs urbem capiant!', l1: 'Citizens, save the fatherland so that the enemy may not take the city!', alt1: ['Citizens, defend your country lest the enemy seize the city!'], words: ['la.civis', 'la.servo', 'la.patria', 'la.ne.conj'], gap: 'capiant', grammar: 'la.g.purpose-indirect-command' },
      { id: 'la.b1.21.s21', l2: 'Di te servent, mi fili!', show: 'Dī tē servent, mī fīlī!', l1: 'May the gods keep you, my son!', alt1: ['God keep you, my son!'], words: ['la.deus', 'la.servo', 'la.filius'], gap: 'servent', gapHint: 'optative subjunctive', grammar: 'la.g.subjunctive-present-imperfect' },
      { id: 'la.b1.21.s22', l2: 'Hortor vos ut Latine loquamini: sapiens linguam suam amat.', show: 'Hortor vōs ut Latīnē loquāminī: sapiēns linguam suam amat.', l1: 'I urge you to speak Latin: a wise man loves his language.', alt1: ['I encourage you to talk in Latin: the wise love their own tongue.'], words: ['la.hortor', 'la.ut', 'la.loquor', 'la.sapiens'], gap: 'loquamini', gapHint: 'present subjunctive of a deponent', grammar: 'la.g.purpose-indirect-command' }
    ],
    dialogue: [
      { who: 'Consul', l2: 'Cives Romani! Hostes ad portas sunt. Hortor vos ut arma capiatis.', l1: 'Roman citizens! The enemy is at the gates. I urge you to take up arms.' },
      { who: 'Civis', l2: 'Quid faciamus, consul? Pauci sumus, et multi hostes.', l1: 'What are we to do, consul? We are few, and the enemy are many.' },
      { who: 'Consul', l2: 'Pugnate pro patria, ne liberi vestri servi fiant!', l1: 'Fight for the fatherland, so that your children do not become slaves!' },
      { who: 'Civis', l2: 'Legatos mittamus ut auxilium a sociis petant.', l1: 'Let us send envoys to ask our allies for help.' },
      { who: 'Consul', l2: 'Iam misi. Senatui persuasi ut pecuniam daret. Fortes fortuna adiuvat!', l1: 'I have already sent them. I persuaded the senate to give money. Fortune favours the brave!' },
      { who: 'Civis', l2: 'Utinam di nos servent! Eamus, cives, et libertatem defendamus.', l1: 'May the gods preserve us! Let us go, citizens, and defend our liberty.' }
    ]
  },
  {
    id: 'la.b1.22',
    level: 'B1',
    title: 'Coniunctivus II: cum et ut',
    intro: 'Anger, grief, joy and fear, and the little words that hold Latin paragraphs together (igitur, itaque, enim, autem, tamen). The grammar completes the subjunctive with the perfect and pluperfect, the rule of sequence, result clauses and the many uses of cum.',
    grammar: [
      {
        id: 'la.g.subjunctive-perfect-pluperfect',
        title: 'Perfect and pluperfect subjunctive; sequence of tenses',
        body: '**Perfect subjunctive**: perfect stem + **-erim, -erīs, -erit, -erīmus, -erītis, -erint** (**amāverim, vēnerim**); passive **amātus sim**. **Pluperfect subjunctive**: perfect infinitive + endings (**amāvissem, vēnissem**); passive **amātus essem**.\n\nWhich one a dependent clause uses depends on the main verb (sequence of tenses):\n\n| main verb | same time or later | earlier |\n|---|---|---|\n| present, future | present subj. | perfect subj. |\n| past | imperfect subj. | pluperfect subj. |\n\n- **Quaerō quārē nōn vēneris.** I ask why you did not come.\n- **Cum Caesar vēnisset, Gallī lēgātōs mīsērunt.** When Caesar had come, the Gauls sent envoys.',
        checks: [
          { q: 'Which is perfect subjunctive?', options: ['vēnerat', 'vēnerit', 'vēnisset'], answer: 1, why: 'Perfect subjunctive: perfect stem + -erit.' },
          { q: '"I ask why you did not come":', options: ['quārē nōn vēneris', 'quārē nōn vēnissēs'], answer: 0, why: 'Present main verb + earlier action = perfect subjunctive.' },
          { q: '"When Caesar had come, ... sent envoys":', options: ['Cum Caesar vēnerit', 'Cum Caesar vēnisset'], answer: 1, why: 'Past main verb + earlier action = pluperfect subjunctive.' }
        ]
      },
      {
        id: 'la.g.result-cum',
        title: 'Result clauses and cum clauses',
        body: 'A **result clause** follows a word like **tam, ita, adeō, tantus, tot** and takes **ut** (negative **ut nōn**) + subjunctive.\n\n- **Tam fortiter pugnāvērunt ut hostēs fugerent.** They fought so bravely that the enemy fled.\n\n**cum** as a conjunction means:\n\n- when (indicative, a plain time): **Cum tē videō, laetus sum.**\n- when, in a story (imperfect or pluperfect subjunctive): **Cum aeger essem, domī mānsī.**\n- since (subjunctive): **Cum pauper esset, nihil emere poterat.**\n- although (subjunctive, often **tamen** in the main clause): **Cum paucī essent, tamen vīcērunt.**\n\n> **quamquam** although takes the indicative. **igitur** therefore, **enim** for and **autem** however stand second in their sentence.',
        checks: [
          { q: '"Tam fortiter pugnāvērunt ut hostēs ..."', options: ['fugiēbant', 'fugerent'], answer: 1, why: 'A result clause after tam takes the subjunctive.' },
          { q: '"Cum paucī essent, tamen vīcērunt." Here cum means ...', options: ['when', 'since', 'although'], answer: 2, why: 'tamen in the main clause signals "although".' },
          { q: 'Which "although" takes the indicative?', options: ['quamquam', 'cum'], answer: 0, why: 'quamquam takes the indicative; cum "although" takes the subjunctive.' }
        ]
      }
    ],
    items: [
      { id: 'la.cum.conj', l2: 'cum (when)', show: 'cum (when)', l1: 'when; since, because; although (conjunction)', pos: 'conj', alt1: ['when', 'since', 'because', 'although', 'whenever'], alt2: ['cum'], note: 'Same spelling as the preposition cum "with", but a different word; with the subjunctive in narrative.' },
      { id: 'la.ita', l2: 'ita', show: 'ita', l1: 'so, thus, in this way', pos: 'adv', alt1: ['so', 'thus', 'in this way', 'yes'], note: 'Ita est = yes, that is so. ita ... ut = so ... that.' },
      { id: 'la.tantus', l2: 'tantus', show: 'tantus', l1: 'so great, so big', pos: 'adj', alt1: ['so great', 'so big', 'so much', 'such a great'], forms: { 'm': 'tantus', 'f': 'tanta', 'n': 'tantum' }, note: 'tantum (adverb) = only.' },
      { id: 'la.tot', l2: 'tot', show: 'tot', l1: 'so many', pos: 'adj', note: 'Indeclinable; tot ... quot = as many ... as.' },
      { id: 'la.talis', l2: 'talis', show: 'tālis', l1: 'such, of such a kind', pos: 'adj', alt1: ['such', 'of such a kind'], forms: { 'm/f': 'tālis', 'n': 'tāle' }, note: 'tālis ... quālis = such ... as.' },
      { id: 'la.adeo', l2: 'adeo', show: 'adeō', l1: 'so much, to such a degree', pos: 'adv', alt1: ['so much', 'to such an extent', 'so'], note: 'The adverb; adeō is also a verb, "I go to".' },
      { id: 'la.tamen', l2: 'tamen', show: 'tamen', l1: 'nevertheless, yet, still', pos: 'adv', alt1: ['nevertheless', 'yet', 'still', 'however'] },
      { id: 'la.igitur', l2: 'igitur', show: 'igitur', l1: 'therefore, then', pos: 'conj', alt1: ['therefore', 'then', 'so'], note: 'Usually the second word of its sentence.' },
      { id: 'la.itaque', l2: 'itaque', show: 'itaque', l1: 'and so, therefore', pos: 'conj', alt1: ['and so', 'therefore', 'consequently'], note: 'Stands first in its sentence.' },
      { id: 'la.ergo', l2: 'ergo', show: 'ergō', l1: 'therefore, consequently', pos: 'conj', alt1: ['therefore', 'consequently', 'so'] },
      { id: 'la.enim', l2: 'enim', show: 'enim', l1: 'for, you see (explaining)', pos: 'conj', alt1: ['for', 'you see', 'indeed'], note: 'Never first word: aeger enim erat, for he was ill.' },
      { id: 'la.nam', l2: 'nam', show: 'nam', l1: 'for (giving the reason)', pos: 'conj', alt1: ['for', 'because'], note: 'Stands first, unlike enim.' },
      { id: 'la.autem', l2: 'autem', show: 'autem', l1: 'but, however; moreover', pos: 'conj', alt1: ['but', 'however', 'moreover', 'on the other hand'], note: 'Weak contrast, always second word.' },
      { id: 'la.quamquam', l2: 'quamquam', show: 'quamquam', l1: 'although (+ indicative)', pos: 'conj', alt1: ['although', 'though'] },
      { id: 'la.cogito', l2: 'cogito', show: 'cōgitō', l1: 'I think, I consider, I reflect', pos: 'v', alt1: ['I think', 'I consider', 'I reflect', 'I ponder'], forms: { 'infinitive': 'cōgitāre', 'perfect': 'cōgitāvī', 'supine': 'cōgitātum' }, note: 'The activity of thinking; "think that" is putō.' },
      { id: 'la.ira', l2: 'ira', show: 'īra', l1: 'anger', pos: 'n', gender: 'f', alt1: ['anger', 'wrath', 'rage'] },
      { id: 'la.gaudium', l2: 'gaudium', show: 'gaudium', l1: 'joy', pos: 'n', gender: 'n', alt1: ['joy', 'delight', 'gladness'] },
      { id: 'la.dolor', l2: 'dolor', show: 'dolor', l1: 'pain; grief', pos: 'n', gender: 'm', alt1: ['pain', 'grief', 'sorrow'], forms: { 'nom. sg.': 'dolor', 'gen. sg.': 'dolōris', 'acc. sg.': 'dolōrem' } },
      { id: 'la.metus', l2: 'metus', show: 'metus', l1: 'fear, dread', pos: 'n', gender: 'm', alt1: ['fear', 'dread'], forms: { 'nom. sg.': 'metus', 'gen. sg.': 'metūs', 'abl. sg.': 'metū' }, formsTitle: '4th declension' },
      { id: 'la.mors', l2: 'mors', show: 'mors', l1: 'death', pos: 'n', gender: 'f', forms: { 'nom. sg.': 'mors', 'gen. sg.': 'mortis', 'acc. sg.': 'mortem', 'abl. sg.': 'morte' } },
      { id: 'la.lacrima', l2: 'lacrima', show: 'lacrima', l1: 'tear (from the eye)', pos: 'n', gender: 'f', alt1: ['tear'] }
    ],
    sentences: [
      { id: 'la.b1.22.s01', l2: 'Tam fortiter pugnaverunt ut hostes fugerent.', show: 'Tam fortiter pugnāvērunt ut hostēs fugerent.', l1: 'They fought so bravely that the enemy fled.', alt1: ['So bravely did they fight that the enemy ran away.'], words: ['la.tam', 'la.ut', 'la.fugio', 'la.fortis'], gap: 'fugerent', gapHint: 'result clause', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s02', l2: 'Tanta erat tempestas ut naves in portu manerent.', show: 'Tanta erat tempestās ut nāvēs in portū manērent.', l1: 'So great was the storm that the ships stayed in harbour.', alt1: ['The storm was so violent that the ships remained in port.'], words: ['la.tantus', 'la.tempestas', 'la.navis', 'la.maneo'], gap: 'Tanta', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s03', l2: 'Cum Caesar in Galliam venisset, Galli legatos miserunt.', show: 'Cum Caesar in Galliam vēnisset, Gallī lēgātōs mīsērunt.', l1: 'When Caesar had come into Gaul, the Gauls sent envoys.', alt1: ['After Caesar arrived in Gaul, the Gauls sent ambassadors.'], words: ['la.cum.conj', 'la.venio', 'la.legatus', 'la.mitto'], gap: 'venisset', gapHint: 'pluperfect subjunctive', grammar: 'la.g.subjunctive-perfect-pluperfect' },
      { id: 'la.b1.22.s04', l2: 'Cum aeger essem, domi mansi.', show: 'Cum aeger essem, domī mānsī.', l1: 'Since I was ill, I stayed at home.', alt1: ['As I was sick, I remained at home.', 'When I was ill, I stayed home.'], words: ['la.cum.conj', 'la.aeger', 'la.maneo'], gap: 'essem', gapHint: 'imperfect subjunctive of sum', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s05', l2: 'Cum pauci essent, tamen fortiter pugnaverunt.', show: 'Cum paucī essent, tamen fortiter pugnāvērunt.', l1: 'Although they were few, they nevertheless fought bravely.', alt1: ['Though few in number, they still fought with courage.'], words: ['la.cum.conj', 'la.tamen', 'la.pugno'], gap: 'tamen', gapHint: 'marks cum as "although"', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s06', l2: 'Tot homines in foro erant ut ambulare non possemus.', show: 'Tot hominēs in forō erant ut ambulāre nōn possēmus.', l1: 'There were so many people in the Forum that we could not walk.', alt1: ['So many people were at the Forum that we were unable to walk.'], words: ['la.tot', 'la.ut', 'la.possum', 'la.ambulo'], gap: 'possemus', gapHint: 'imperfect subjunctive of possum', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s07', l2: 'Ita loquitur ut omnes eum intellegant.', show: 'Ita loquitur ut omnēs eum intellegant.', l1: 'He speaks in such a way that everyone understands him.', alt1: ['He talks so that all understand him.'], words: ['la.ita', 'la.loquor', 'la.intellego'], gap: 'Ita', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s08', l2: 'Dolor tantus erat ut lacrimas tenere non posset.', show: 'Dolor tantus erat ut lacrimās tenēre nōn posset.', l1: 'The grief was so great that she could not hold back her tears.', alt1: ['Her pain was such that she could not keep from weeping.'], words: ['la.dolor', 'la.tantus', 'la.lacrima', 'la.teneo'], gap: 'posset', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s09', l2: 'Metus mortis omnes homines tenet.', show: 'Metus mortis omnēs hominēs tenet.', l1: 'The fear of death grips all men.', alt1: ['Fear of death holds everyone.'], words: ['la.metus', 'la.mors', 'la.teneo'], gap: 'Metus', grammar: 'la.g.decl-4-5' },
      { id: 'la.b1.22.s10', l2: 'Gaudium tuum gaudium meum est; itaque tecum gaudeo.', show: 'Gaudium tuum gaudium meum est; itaque tēcum gaudeō.', l1: 'Your joy is my joy; and so I rejoice with you.', alt1: ['Your happiness is mine; therefore I am happy with you.'], words: ['la.gaudium', 'la.itaque', 'la.gaudeo'], gap: 'itaque' },
      { id: 'la.b1.22.s11', l2: 'Ira brevis est; sapiens igitur iram vincit.', show: 'Īra brevis est; sapiēns igitur īram vincit.', l1: 'Anger is short-lived; the wise man therefore conquers his anger.', alt1: ['Anger is brief; so the wise man masters it.'], words: ['la.ira', 'la.igitur', 'la.sapiens', 'la.vinco'], gap: 'igitur', gapHint: 'second word of its clause' },
      { id: 'la.b1.22.s12', l2: 'Cum te video, laetus sum.', show: 'Cum tē videō, laetus sum.', l1: 'When I see you, I am happy.', alt1: ['Whenever I see you I am glad.'], words: ['la.cum.conj', 'la.video', 'la.laetus'], gap: 'Cum', gapHint: 'cum + indicative: a definite time', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s13', l2: 'Quamquam pauper est, tamen felix est.', show: 'Quamquam pauper est, tamen fēlīx est.', l1: 'Although he is poor, he is nevertheless happy.', alt1: ['Though poor, he is still happy.'], words: ['la.quamquam', 'la.pauper', 'la.tamen', 'la.felix'], gap: 'Quamquam', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s14', l2: 'Puer adeo laetus erat ut cantaret.', show: 'Puer adeō laetus erat ut cantāret.', l1: 'The boy was so happy that he sang.', alt1: ['The boy was happy to such a degree that he started singing.'], words: ['la.adeo', 'la.laetus', 'la.canto'], gap: 'adeo', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s15', l2: 'Non venit; aeger enim erat.', show: 'Nōn vēnit; aeger enim erat.', l1: 'He did not come; for he was ill.', alt1: ["He didn't come, you see, because he was sick."], words: ['la.enim', 'la.venio', 'la.aeger'], gap: 'enim', gapHint: 'always second word' },
      { id: 'la.b1.22.s16', l2: 'Talis est pater, talis filius.', show: 'Tālis est pater, tālis fīlius.', l1: 'As the father is, so is the son.', alt1: ['Like father, like son.'], words: ['la.talis', 'la.pater', 'la.filius'], gap: 'Talis' },
      { id: 'la.b1.22.s17', l2: 'Cogito, ergo sum.', show: 'Cōgitō, ergō sum.', l1: 'I think, therefore I am.', words: ['la.cogito', 'la.ergo', 'la.sum'], gap: 'ergo', gapHint: 'Descartes, Principia philosophiae 1.7' },
      { id: 'la.b1.22.s18', l2: 'Mortem nemo fugere potest; nam omnes homines mortales sunt.', show: 'Mortem nēmō fugere potest; nam omnēs hominēs mortālēs sunt.', l1: 'Nobody can escape death; for all human beings are mortal.', alt1: ['No one can flee from death, for all men are mortal.'], words: ['la.mors', 'la.nam', 'la.fugio', 'la.possum'], gap: 'nam', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s19', l2: 'Pater autem iratus erat; filius enim nondum redierat.', show: 'Pater autem īrātus erat; fīlius enim nōndum redierat.', l1: 'The father, however, was angry; for his son had not yet returned.', alt1: ['But the father was angry, because the son had not come back yet.'], words: ['la.autem', 'la.enim', 'la.iratus', 'la.redeo'], gap: 'autem', grammar: 'la.g.pluperfect-future-perfect' },
      { id: 'la.b1.22.s20', l2: 'Multae erant lacrimae matris, cum filius in bellum profectus est.', show: 'Multae erant lacrimae mātris, cum fīlius in bellum profectus est.', l1: 'Many were the tears of the mother when her son set out for the war.', alt1: ['The mother wept many tears when her son left for the war.'], words: ['la.lacrima', 'la.cum.conj', 'la.proficiscor', 'la.bellum'], gap: 'lacrimae', grammar: 'la.g.result-cum' },
      { id: 'la.b1.22.s21', l2: 'Tam bene Latine locutus est ut omnes eum laudaverint.', show: 'Tam bene Latīnē locūtus est ut omnēs eum laudāverint.', l1: 'He spoke Latin so well that everyone praised him.', alt1: ['He spoke such good Latin that all praised him.'], words: ['la.tam', 'la.loquor', 'la.laudo', 'la.ut'], gap: 'laudaverint', gapHint: 'perfect subjunctive in a result clause', grammar: 'la.g.subjunctive-perfect-pluperfect' }
    ],
    dialogue: [
      { who: 'Aemilia', l2: 'Cur tam tristis es, Iuli? Quid accidit?', l1: 'Why are you so sad, Iulius? What has happened?' },
      { who: 'Iulius', l2: 'Cum in foro essem, audivi amicum meum Cornelium mortuum esse.', l1: 'When I was in the Forum, I heard that my friend Cornelius had died.' },
      { who: 'Aemilia', l2: 'Di immortales! Tantus dolor! Cum heri eum viderim, hoc credere non possum.', l1: 'Immortal gods! Such grief! Since I saw him only yesterday, I cannot believe it.' },
      { who: 'Iulius', l2: 'Ita est tamen. Aeger enim erat, quamquam nemo id sciebat.', l1: 'Yet it is so. He was ill, you see, although nobody knew it.' },
      { who: 'Aemilia', l2: 'Vita igitur brevis est. Eamus itaque ad uxorem eius, ut eam adiuvemus.', l1: 'Life is short, then. So let us go to his wife, to help her.' },
      { who: 'Iulius', l2: 'Eamus. Tot annos amici fuimus ut lacrimas tenere non possim.', l1: 'Let us go. We were friends for so many years that I cannot hold back my tears.' }
    ]
  },
  {
    id: 'la.b1.23',
    level: 'B1',
    title: 'Quaestiones et gerundium',
    intro: 'Asking indirectly what, why and whether, and the verbal noun and adjective (gerund and gerundive) that give Latin "Carthago delenda est" and "legendo discimus". With Catullus’ shortest poem and Cato’s most famous sentence.',
    grammar: [
      {
        id: 'la.g.indirect-question',
        title: 'Indirect questions',
        body: 'A question reported after asking, knowing or telling keeps its question word, but its verb goes into the **subjunctive** (following the sequence of tenses).\n\n- **Nesciō quid faciam.** I do not know what to do.\n- **Rogāvit mē num Rōmam īvissem.** He asked me whether I had gone to Rome.\n- **Quaerō quārē nōn vēneris.** I ask why you did not come.\n\n"Whether" is **num** or **-ne**; "whether ... or" **utrum ... an**; "or not" **necne**. Useful question words: **quālis** what kind, **quantus** how big, **quot** how many, **unde** from where, **quō** to where, **quōmodo** how.\n\n> In a direct question **num** expects "no", **nōnne** expects "yes".',
        checks: [
          { q: '"I do not know what to do":', options: ['Nesciō quid faciō.', 'Nesciō quid faciam.'], answer: 1, why: 'An indirect question takes the subjunctive.' },
          { q: '"He asked whether I had gone":', options: ['num īvissem', 'num īveram'], answer: 0, why: 'Past main verb, earlier action: pluperfect subjunctive.' },
          { q: 'Which direct question expects "yes"?', options: ['Num venit?', 'Nōnne venit?'], answer: 1, why: 'nōnne expects yes; num expects no.' }
        ]
      },
      {
        id: 'la.g.gerund-gerundive',
        title: 'Gerund, gerundive and supine',
        body: 'The **gerund** is a noun, "-ing": **amandī** (gen.), **amandō** (dat./abl.), **ad amandum** (acc.). The **gerundive** is an adjective, "to be -ed": **amandus, -a, -um**.\n\n- **Legendō discimus.** We learn by reading.\n- **Ad discendum in lūdum it.** He goes to school to learn.\n- **Carthāgō dēlenda est.** Carthage must be destroyed.\n- **Hoc mihi faciendum est.** I must do this. (the person goes in the dative)\n\nWith an object, Latin prefers the gerundive agreeing with the noun: **cupidus urbis videndae** eager to see the city. Gerundive + **sum** means "must be".\n\nThe **supine**: **spectātum eunt** they go to watch (purpose after a verb of motion); **facile dictū** easy to say.',
        checks: [
          { q: '"We learn by reading":', options: ['Legendō discimus.', 'Legendus discimus.', 'Legere discimus.'], answer: 0, why: 'The gerund in the ablative means "by -ing".' },
          { q: '"Carthage must be destroyed":', options: ['Carthāgō dēlēta est.', 'Carthāgō dēlenda est.'], answer: 1, why: 'Gerundive + sum means "must be"; dēlēta est is "was destroyed".' },
          { q: '"I must do this." Who goes in the dative?', options: ['Hoc mihi faciendum est.', 'Hoc mē faciendum est.'], answer: 0, why: 'With gerundive + sum the person goes in the dative.' }
        ]
      }
    ],
    items: [
      { id: 'la.num', l2: 'num', show: 'num', l1: 'whether (indirect question); surely not? (direct)', pos: 'part', alt1: ['whether', 'if', 'surely not'], note: 'In direct questions it expects the answer "no".' },
      { id: 'la.an', l2: 'an', show: 'an', l1: 'or (in questions)', pos: 'conj', alt1: ['or', 'or whether'], note: 'utrum ... an = whether ... or.' },
      { id: 'la.utrum', l2: 'utrum', show: 'utrum', l1: 'whether (introducing a double question)', pos: 'conj', alt1: ['whether'] },
      { id: 'la.aut', l2: 'aut', show: 'aut', l1: 'or (exclusive)', pos: 'conj', alt1: ['or'], note: 'aut ... aut = either ... or. vel is a weaker "or".' },
      { id: 'la.quare', l2: 'quare', show: 'quārē', l1: 'why?; wherefore', pos: 'adv', alt1: ['why', 'wherefore', 'for which reason'] },
      { id: 'la.quomodo', l2: 'quomodo', show: 'quōmodo', l1: 'how?, in what way?', pos: 'adv', alt1: ['how', 'in what way'] },
      { id: 'la.unde', l2: 'unde', show: 'unde', l1: 'from where?, whence', pos: 'adv', alt1: ['from where', 'whence', 'where from'] },
      { id: 'la.quo', l2: 'quo', show: 'quō', l1: 'to where?, whither', pos: 'adv', alt1: ['where to', 'whither', 'to what place', 'where'] },
      { id: 'la.quantus', l2: 'quantus', show: 'quantus', l1: 'how big?, how great?', pos: 'adj', alt1: ['how big', 'how great', 'how much'], forms: { 'm': 'quantus', 'f': 'quanta', 'n': 'quantum' }, note: 'quantī = at what price? (genitive of price).' },
      { id: 'la.qualis', l2: 'qualis', show: 'quālis', l1: 'what kind of?, what sort of?', pos: 'adj', alt1: ['what kind of', 'what sort of', 'of what kind'], forms: { 'm/f': 'quālis', 'n': 'quāle' } },
      { id: 'la.nescio', l2: 'nescio', show: 'nesciō', l1: 'I do not know', pos: 'v', alt1: ['I do not know', "I don't know"], forms: { 'infinitive': 'nescīre', 'perfect': 'nescīvī' }, note: 'nesciō quis = somebody or other.' },
      { id: 'la.dubito', l2: 'dubito', show: 'dubitō', l1: 'I doubt; I hesitate', pos: 'v', alt1: ['I doubt', 'I hesitate', 'I am uncertain'], forms: { 'infinitive': 'dubitāre', 'perfect': 'dubitāvī', 'supine': 'dubitātum' }, note: 'nōn dubitō quīn + subjunctive = I do not doubt that.' },
      { id: 'la.odi', l2: 'odi', show: 'ōdī', l1: 'I hate', pos: 'v', forms: { 'infinitive': 'ōdisse', 'tū': 'ōdistī', 'is/ea': 'ōdit', 'eī': 'ōdērunt', 'pluperfect (= imperfect)': 'ōderam' }, note: 'Perfect in form, present in meaning, like meminī.' },
      { id: 'la.deleo', l2: 'deleo', show: 'dēleō', l1: 'I destroy, I wipe out', pos: 'v', alt1: ['I destroy', 'I wipe out', 'I erase'], forms: { 'infinitive': 'dēlēre', 'perfect': 'dēlēvī', 'supine': 'dēlētum', 'gerundive': 'dēlendus' } },
      { id: 'la.ars', l2: 'ars', show: 'ars', l1: 'art, skill; craft', pos: 'n', gender: 'f', alt1: ['art', 'skill', 'craft'], forms: { 'nom. sg.': 'ars', 'gen. sg.': 'artis', 'acc. sg.': 'artem', 'nom. pl.': 'artēs', 'gen. pl.': 'artium' } },
      { id: 'la.studium', l2: 'studium', show: 'studium', l1: 'eagerness, zeal; study', pos: 'n', gender: 'n', alt1: ['eagerness', 'zeal', 'enthusiasm', 'study', 'pursuit'] },
      { id: 'la.studeo', l2: 'studeo', show: 'studeō', l1: 'I am eager for, I devote myself to, I study (+ dative)', pos: 'v', alt1: ['I study', 'I am eager for', 'I devote myself to', 'I am keen on'], forms: { 'infinitive': 'studēre', 'perfect': 'studuī' }, note: 'litterīs studēre = to study literature.' },
      { id: 'la.cupidus', l2: 'cupidus', show: 'cupidus', l1: 'desirous (of), eager (for) (+ genitive)', pos: 'adj', alt1: ['desirous', 'eager', 'greedy', 'longing for'], forms: { 'm': 'cupidus', 'f': 'cupida', 'n': 'cupidum' } },
      { id: 'la.paratus', l2: 'paratus', show: 'parātus', l1: 'ready, prepared', pos: 'adj', alt1: ['ready', 'prepared'], forms: { 'm': 'parātus', 'f': 'parāta', 'n': 'parātum' }, note: 'Participle of parō, I prepare; parātus ad + gerund(ive) = ready to.' }
    ],
    sentences: [
      { id: 'la.b1.23.s01', l2: 'Nescio quid faciam.', show: 'Nesciō quid faciam.', l1: 'I do not know what to do.', alt1: ["I don't know what I should do."], words: ['la.nescio', 'la.facio', 'la.quid'], gap: 'faciam', gapHint: 'subjunctive in an indirect question', grammar: 'la.g.indirect-question' },
      { id: 'la.b1.23.s02', l2: 'Rogavit me num Romam ivissem.', show: 'Rogāvit mē num Rōmam īvissem.', l1: 'He asked me whether I had gone to Rome.', alt1: ['He asked me if I had been to Rome.'], words: ['la.rogo', 'la.num', 'la.eo'], gap: 'num', grammar: 'la.g.indirect-question' },
      { id: 'la.b1.23.s03', l2: 'Scisne utrum pater domi sit an in foro?', show: 'Scīsne utrum pater domī sit an in forō?', l1: 'Do you know whether father is at home or in the Forum?', alt1: ['Do you know if father is at home or at the Forum?'], words: ['la.utrum', 'la.an', 'la.scio', 'la.domus'], gap: 'utrum', grammar: 'la.g.indirect-question' },
      { id: 'la.b1.23.s04', l2: 'Quaero quare non veneris.', show: 'Quaerō quārē nōn vēneris.', l1: 'I ask why you did not come.', alt1: ["I am asking why you didn't come."], words: ['la.quaero', 'la.quare', 'la.venio'], gap: 'veneris', gapHint: 'perfect subjunctive after a primary main verb', grammar: 'la.g.subjunctive-perfect-pluperfect' },
      { id: 'la.b1.23.s05', l2: 'Dic mihi quomodo hoc feceris.', show: 'Dīc mihi quōmodo hoc fēceris.', l1: 'Tell me how you did this.', alt1: ['Tell me how you managed this.'], words: ['la.quomodo', 'la.dico', 'la.facio'], gap: 'quomodo', grammar: 'la.g.indirect-question' },
      { id: 'la.b1.23.s06', l2: 'Nemo scit unde venerit aut quo eat.', show: 'Nēmō scit unde vēnerit aut quō eat.', l1: 'Nobody knows where he has come from or where he is going.', alt1: ['No one knows whence he came or whither he goes.'], words: ['la.unde', 'la.quo', 'la.aut', 'la.nemo'], gap: 'unde', grammar: 'la.g.indirect-question' },
      { id: 'la.b1.23.s07', l2: 'Dubito quantus exercitus hostium sit.', show: 'Dubitō quantus exercitus hostium sit.', l1: 'I am uncertain how big the enemy army is.', alt1: ['I doubt how large the army of the enemy is.'], words: ['la.dubito', 'la.quantus', 'la.exercitus'], gap: 'quantus', grammar: 'la.g.indirect-question' },
      { id: 'la.b1.23.s08', l2: 'Nescio qualis homo sit.', show: 'Nesciō quālis homō sit.', l1: 'I do not know what kind of man he is.', alt1: ["I don't know what sort of person he is."], words: ['la.nescio', 'la.qualis', 'la.homo'], gap: 'qualis', grammar: 'la.g.indirect-question' },
      { id: 'la.b1.23.s09', l2: 'Odi et amo. Quare id faciam, nescio.', show: 'Ōdī et amō. Quārē id faciam, nesciō.', l1: 'I hate and I love. Why I do it, I do not know.', alt1: ['I hate and love. Why I do so, I cannot tell.'], words: ['la.odi', 'la.amo', 'la.quare', 'la.nescio'], gap: 'Odi', gapHint: 'after Catullus 85', grammar: 'la.g.indirect-question' },
      { id: 'la.b1.23.s10', l2: 'Carthago delenda est.', show: 'Carthāgō dēlenda est.', l1: 'Carthage must be destroyed.', alt1: ['Carthage is to be destroyed.'], words: ['la.deleo'], gap: 'delenda', gapHint: 'gerundive + est: necessity (Cato the Elder)', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s11', l2: 'Ars longa, vita brevis.', show: 'Ars longa, vīta brevis.', l1: 'Art is long, life is short.', alt1: ['The craft is long, life is short.'], words: ['la.ars', 'la.longus', 'la.vita', 'la.brevis'], gap: 'Ars', gapHint: 'Seneca, De brevitate vitae 1.1, after Hippocrates' },
      { id: 'la.b1.23.s12', l2: 'Legendo discimus.', show: 'Legendō discimus.', l1: 'We learn by reading.', alt1: ['By reading we learn.'], words: ['la.lego', 'la.disco'], gap: 'Legendo', gapHint: 'ablative of the gerund', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s13', l2: 'Puer ad discendum in ludum it.', show: 'Puer ad discendum in lūdum it.', l1: 'The boy goes to school to learn.', alt1: ['The boy goes to school in order to learn.'], words: ['la.disco', 'la.ludus', 'la.ad', 'la.eo'], gap: 'discendum', gapHint: 'ad + accusative of the gerund = purpose', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s14', l2: 'Hoc mihi hodie faciendum est.', show: 'Hoc mihi hodiē faciendum est.', l1: 'I must do this today.', alt1: ['This has to be done by me today.'], words: ['la.facio', 'la.hodie', 'la.hic'], gap: 'faciendum', gapHint: 'passive periphrastic with dative of agent', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s15', l2: 'Litteris studeo; studium meum magnum est.', show: 'Litterīs studeō; studium meum magnum est.', l1: 'I study literature; my enthusiasm is great.', alt1: ['I devote myself to letters; my zeal is great.'], words: ['la.studeo', 'la.studium', 'la.littera'], gap: 'Litteris', gapHint: 'studeō + dative', grammar: 'la.g.dative' },
      { id: 'la.b1.23.s16', l2: 'Cupidus sum urbis videndae.', show: 'Cupidus sum urbis videndae.', l1: 'I am eager to see the city.', alt1: ['I long to see the city.'], words: ['la.cupidus', 'la.urbs', 'la.video'], gap: 'videndae', gapHint: 'gerundive agreeing with urbis', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s17', l2: 'Milites ad pugnandum parati erant.', show: 'Mīlitēs ad pugnandum parātī erant.', l1: 'The soldiers were ready to fight.', alt1: ['The soldiers were prepared for fighting.'], words: ['la.paratus', 'la.pugno', 'la.miles'], gap: 'parati', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s18', l2: 'Facile dictu, difficile factu.', show: 'Facile dictū, difficile factū.', l1: 'Easy to say, hard to do.', alt1: ['Easier said than done.'], words: ['la.facilis', 'la.difficilis', 'la.dico', 'la.facio'], gap: 'dictu', gapHint: 'supine in -ū', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s19', l2: 'Romani in amphitheatrum spectatum eunt.', show: 'Rōmānī in amphitheātrum spectātum eunt.', l1: 'The Romans go to the amphitheatre to watch.', alt1: ['The Romans are going to the amphitheatre to see the show.'], words: ['la.specto', 'la.amphitheatrum', 'la.eo'], gap: 'spectatum', gapHint: 'supine in -um after a verb of motion', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s20', l2: 'Legati pacis petendae causa venerunt.', show: 'Lēgātī pācis petendae causā vēnērunt.', l1: 'The envoys came for the purpose of seeking peace.', alt1: ['The ambassadors came to sue for peace.'], words: ['la.legatus', 'la.pax', 'la.peto', 'la.causa'], gap: 'petendae', gapHint: 'gerundive + causā', grammar: 'la.g.gerund-gerundive' },
      { id: 'la.b1.23.s21', l2: 'Num me odisti? Non te odi: te amo.', show: 'Num mē ōdistī? Nōn tē ōdī: tē amō.', l1: "You don't hate me, do you? I do not hate you: I love you.", alt1: ['Surely you do not hate me? I do not hate you; I love you.'], words: ['la.num', 'la.odi', 'la.amo'], gap: 'odisti', grammar: 'la.g.indirect-question' }
    ],
    dialogue: [
      { who: 'Magister', l2: 'Quis mihi dicere potest quare Cato semper diceret “Carthago delenda est”?', l1: 'Who can tell me why Cato always used to say “Carthage must be destroyed”?' },
      { who: 'Quintus', l2: 'Nescio quare, magister. Fortasse Carthaginienses oderat?', l1: 'I do not know why, teacher. Perhaps he hated the Carthaginians?' },
      { who: 'Magister', l2: 'Rogo vos utrum Carthago hostis Romae fuerit an amica.', l1: 'I ask you whether Carthage was an enemy of Rome or a friend.' },
      { who: 'Marcus', l2: 'Hostis! Tria bella cum Romanis gessit. Nescio tamen quot annos bella durarint.', l1: 'An enemy! She waged three wars with the Romans. I do not know, though, how many years the wars lasted.' },
      { who: 'Magister', l2: 'Legendo discetis. Liber vobis legendus est, non mihi!', l1: 'You will learn by reading. The book must be read by you, not by me!' },
      { who: 'Quintus', l2: 'Facile dictu, magister, difficile factu. Sed cupidi sumus discendi.', l1: 'Easy to say, teacher, hard to do. But we are eager to learn.' }
    ]
  },
  {
    id: 'la.b1.24',
    level: 'B1',
    title: 'Si et numeri',
    intro: 'Conditions real, possible and impossible; ordinal numbers, the larger cardinals, Roman numerals and the Roman calendar with its Kalends, Nones and Ides.',
    grammar: [
      {
        id: 'la.g.conditionals',
        title: 'Conditional sentences',
        body: 'The "if" clause begins with **sī** (negative **nisi** unless). The mood shows how real the condition is:\n\n| type | if-clause | main clause |\n|---|---|---|\n| fact | indicative | indicative |\n| future | future perfect / future | future |\n| should ... would | present subj. | present subj. |\n| unreal now | imperfect subj. | imperfect subj. |\n| unreal past | pluperfect subj. | pluperfect subj. |\n\n- **Sī vēneris, tē vidēbō.** If you come, I shall see you.\n- **Sī pecūniam habērem, librum emerem.** If I had money, I would buy the book.\n- **Sī hoc scīvissem, nōn vēnissem.** If I had known this, I would not have come.',
        checks: [
          { q: '"If I had money, I would buy ...":', options: ['Sī pecūniam habeō', 'Sī pecūniam habērem', 'Sī pecūniam habuissem'], answer: 1, why: 'Unreal now takes the imperfect subjunctive.' },
          { q: '"Sī hoc scīvissem, nōn vēnissem" is ...', options: ['unreal now', 'future', 'unreal past'], answer: 2, why: 'Pluperfect subjunctive in both clauses marks an unreal past.' },
          { q: 'Which word means "unless"?', options: ['nisi', 'sī'], answer: 0, why: 'nisi is the negative of sī.' }
        ]
      },
      {
        id: 'la.g.numerals-ordinals-dates',
        title: 'Ordinals, large numbers and dates',
        body: 'Ordinals are adjectives like **bonus**: **prīmus, secundus (alter), tertius, quārtus, quīntus, sextus, septimus, octāvus, nōnus, decimus**.\n\n- **Hōra sexta est.** It is the sixth hour.\n- **Īdibus Mārtiīs** on the Ides of March (15 March)\n- **Vīgintī annōs nātus est.** He is twenty years old.\n\nTens: **vīgintī 20, trīgintā 30, quadrāgintā 40, quīnquāgintā 50, sexāgintā 60, centum 100**; **ducentī, -ae, -a 200**; **mīlle 1000**, plural **mīlia** + genitive: **duo mīlia mīlitum**. Teens: **ūndecim 11, duodecim 12, tredecim 13 ... duodēvīgintī 18, ūndēvīgintī 19**.\n\nThree fixed days anchor each month: **Kalendae** the 1st, **Nōnae** the 5th (7th in March, May, July, October), **Īdūs** the 13th (15th in those months). Dates go in the ablative: **Kalendīs Iānuāriīs** on 1 January.',
        checks: [
          { q: 'Which means "sixth"?', options: ['septimus', 'sextus', 'secundus'], answer: 1, why: 'sextus sixth; septimus seventh; secundus second.' },
          { q: '"Two thousand soldiers":', options: ['duo mīlia mīlitum', 'duo mīlia mīlitēs'], answer: 0, why: 'Plural mīlia takes the genitive.' },
          { q: '"On 1 January":', options: ['Kalendae Iānuāriae', 'Kalendīs Iānuāriīs'], answer: 1, why: 'Dates go in the ablative.' }
        ]
      }
    ],
    items: [
      { id: 'la.si', l2: 'si', show: 'sī', l1: 'if', pos: 'conj', note: 'sī quis = if anyone; sī quid = if anything.' },
      { id: 'la.nisi', l2: 'nisi', show: 'nisi', l1: 'unless, if not; except', pos: 'conj', alt1: ['unless', 'if not', 'except'] },
      { id: 'la.sin', l2: 'sin', show: 'sīn', l1: 'but if', pos: 'conj', note: 'sī ... sīn = if ... but if (on the other hand).' },
      { id: 'la.sive', l2: 'sive', show: 'sīve', l1: 'or if; whether ... or (sive ... sive)', pos: 'conj', alt1: ['or if', 'whether', 'or'], alt2: ['seu'] },
      { id: 'la.incipio', l2: 'incipio', show: 'incipiō', l1: 'I begin', pos: 'v', alt1: ['I begin', 'I start'], forms: { 'infinitive': 'incipere', 'perfect': 'coepī (incēpī)', 'supine': 'inceptum' }, note: 'The perfect is usually coepī, from a different verb.' },
      { id: 'la.secundus', l2: 'secundus', show: 'secundus', l1: 'second; favourable', pos: 'adj', alt1: ['second', 'favourable', 'following'], forms: { 'm': 'secundus', 'f': 'secunda', 'n': 'secundum' }, note: 'From sequor: "following". ventus secundus = following, favourable wind.' },
      { id: 'la.tertius', l2: 'tertius', show: 'tertius', l1: 'third', pos: 'adj', forms: { 'm': 'tertius', 'f': 'tertia', 'n': 'tertium' } },
      { id: 'la.quartus', l2: 'quartus', show: 'quārtus', l1: 'fourth', pos: 'adj', forms: { 'm': 'quārtus', 'f': 'quārta', 'n': 'quārtum' } },
      { id: 'la.quintus', l2: 'quintus', show: 'quīntus', l1: 'fifth', pos: 'adj', forms: { 'm': 'quīntus', 'f': 'quīnta', 'n': 'quīntum' }, note: 'Also the name Quīntus, originally "fifth child".' },
      { id: 'la.decimus', l2: 'decimus', show: 'decimus', l1: 'tenth', pos: 'adj', forms: { 'm': 'decimus', 'f': 'decima', 'n': 'decimum' } },
      { id: 'la.viginti', l2: 'viginti', show: 'vīgintī', l1: 'twenty', pos: 'num' },
      { id: 'la.triginta', l2: 'triginta', show: 'trīgintā', l1: 'thirty', pos: 'num' },
      { id: 'la.quinquaginta', l2: 'quinquaginta', show: 'quīnquāgintā', l1: 'fifty', pos: 'num' },
      { id: 'la.ducenti', l2: 'ducenti', show: 'ducentī', l1: 'two hundred', pos: 'num', forms: { 'm': 'ducentī', 'f': 'ducentae', 'n': 'ducenta', 'gen.': 'ducentōrum' }, note: 'Declines like a plural adjective, as do all hundreds from 200.' },
      { id: 'la.milia', l2: 'milia', show: 'mīlia', l1: 'thousands', pos: 'num', forms: { 'nom./acc.': 'mīlia', 'gen.': 'mīlium', 'dat./abl.': 'mīlibus' }, note: 'Neuter plural noun with the genitive: tria mīlia mīlitum, 3000 soldiers.' },
      { id: 'la.kalendae', l2: 'Kalendae', show: 'Kalendae', l1: 'the Kalends (first day of the month)', pos: 'n', gender: 'pl', alt1: ['Kalends', 'the Kalends', 'first of the month'], forms: { 'abl.': 'Kalendīs', 'acc.': 'Kalendās' }, note: 'Feminine plural. Hence "calendar". K is used only in this word.' },
      { id: 'la.nonae', l2: 'Nonae', show: 'Nōnae', l1: 'the Nones (5th or 7th day of the month)', pos: 'n', gender: 'pl', alt1: ['Nones', 'the Nones'], forms: { 'abl.': 'Nōnīs', 'acc.': 'Nōnās' }, note: 'The ninth day before the Ides, counting inclusively.' },
      { id: 'la.idus', l2: 'Idus', show: 'Īdūs', l1: 'the Ides (13th or 15th day of the month)', pos: 'n', gender: 'pl', alt1: ['Ides', 'the Ides'], forms: { 'abl.': 'Īdibus', 'acc.': 'Īdūs', 'gen.': 'Īduum' }, formsTitle: '4th declension, f pl.' },
      { id: 'la.natus', l2: 'natus', show: 'nātus', l1: 'born; (so many years) old', pos: 'adj', alt1: ['born', 'old', 'aged'], forms: { 'm': 'nātus', 'f': 'nāta', 'n': 'nātum' }, note: 'Participle of nāscor. decem annōs nātus = ten years old.' },
      { id: 'la.aetas', l2: 'aetas', show: 'aetās', l1: 'age; period of life; era', pos: 'n', gender: 'f', alt1: ['age', 'era', 'time of life', 'generation'], forms: { 'nom. sg.': 'aetās', 'gen. sg.': 'aetātis', 'abl. sg.': 'aetāte' } },
      { id: 'la.saeculum', l2: 'saeculum', show: 'saeculum', l1: 'century; age, generation', pos: 'n', gender: 'n', alt1: ['century', 'age', 'generation'] }
    ],
    sentences: [
      { id: 'la.b1.24.s01', l2: 'Si vales, gaudeo.', show: 'Sī valēs, gaudeō.', l1: 'If you are well, I am glad.', words: ['la.si', 'la.valeo', 'la.gaudeo'], gap: 'Si', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s02', l2: 'Si cras venies, laetus ero.', show: 'Sī crās veniēs, laetus erō.', l1: 'If you come tomorrow, I shall be happy.', alt1: ['If you will come tomorrow I will be glad.'], words: ['la.si', 'la.venio', 'la.cras'], gap: 'venies', gapHint: 'future indicative', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s03', l2: 'Si veneris, te videbo.', show: 'Sī vēneris, tē vidēbō.', l1: 'If you come, I shall see you.', alt1: ['If you have come, I will see you.'], words: ['la.si', 'la.venio', 'la.video'], gap: 'veneris', gapHint: 'future perfect', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s04', l2: 'Si pecuniam haberem, librum emerem.', show: 'Sī pecūniam habērem, librum emerem.', l1: 'If I had money, I would buy the book.', alt1: ['If I had the money I should buy the book.'], words: ['la.si', 'la.pecunia', 'la.emo'], gap: 'haberem', gapHint: 'imperfect subjunctive: unreal present', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s05', l2: 'Si hoc scivissem, non venissem.', show: 'Sī hoc scīvissem, nōn vēnissem.', l1: 'If I had known this, I would not have come.', alt1: ["Had I known this, I wouldn't have come."], words: ['la.si', 'la.scio', 'la.venio'], gap: 'scivissem', gapHint: 'pluperfect subjunctive: unreal past', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s06', l2: 'Nisi pater me vocavisset, domi mansissem.', show: 'Nisi pater mē vocāvisset, domī mānsissem.', l1: 'If my father had not called me, I would have stayed at home.', alt1: ['Unless my father had called me I should have remained at home.'], words: ['la.nisi', 'la.voco', 'la.maneo'], gap: 'Nisi', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s07', l2: 'Si quis hoc dicat, nemo ei credat.', show: 'Sī quis hoc dīcat, nēmō eī crēdat.', l1: 'If anyone should say this, no one would believe him.', alt1: ['Were anyone to say this, nobody would believe him.'], words: ['la.si', 'la.dico', 'la.credo', 'la.nemo'], gap: 'dicat', gapHint: 'present subjunctive: ideal condition', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s08', l2: 'Si potes, veni; sin non potes, scribe.', show: 'Sī potes, venī; sīn nōn potes, scrībe.', l1: 'If you can, come; but if you cannot, write.', alt1: ['Come if you can; if not, write.'], words: ['la.si', 'la.sin', 'la.possum', 'la.scribo'], gap: 'sin', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s09', l2: 'Sive vincimus sive vincimur, patriam amamus.', show: 'Sīve vincimus sīve vincimur, patriam amāmus.', l1: 'Whether we win or lose, we love our country.', alt1: ['Whether we conquer or are conquered, we love the fatherland.'], words: ['la.sive', 'la.vinco', 'la.patria'], gap: 'Sive', grammar: 'la.g.conditionals' },
      { id: 'la.b1.24.s10', l2: 'Romulus primus rex fuit, Numa secundus, Tullus tertius.', show: 'Rōmulus prīmus rēx fuit, Numa secundus, Tullus tertius.', l1: 'Romulus was the first king, Numa the second, Tullus the third.', words: ['la.primus', 'la.secundus', 'la.tertius', 'la.rex'], gap: 'secundus', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s11', l2: 'Decimus mensis olim December erat; nunc annus mense Ianuario incipit.', show: 'Decimus mēnsis ōlim December erat; nunc annus mēnse Iānuāriō incipit.', l1: 'The tenth month was once December; now the year begins in the month of January.', alt1: ['December was formerly the tenth month; now the year starts in January.'], words: ['la.decimus', 'la.mensis', 'la.incipio', 'la.annus'], gap: 'Decimus', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s12', l2: 'Viginti annos natus sum; frater meus triginta.', show: 'Vīgintī annōs nātus sum; frāter meus trīgintā.', l1: 'I am twenty years old; my brother is thirty.', alt1: ['I am twenty; my brother is thirty years old.'], words: ['la.viginti', 'la.natus', 'la.triginta', 'la.annus'], gap: 'natus', gapHint: 'accusative of duration + nātus', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s13', l2: 'Mensis triginta dies habet, annus duodecim menses.', show: 'Mēnsis trīgintā diēs habet, annus duodecim mēnsēs.', l1: 'A month has thirty days, a year twelve months.', words: ['la.triginta', 'la.mensis', 'la.dies', 'la.duodecim'], gap: 'triginta' },
      { id: 'la.b1.24.s14', l2: 'Quinquaginta milia militum in castris erant.', show: 'Quīnquāgintā mīlia mīlitum in castrīs erant.', l1: 'There were fifty thousand soldiers in the camp.', alt1: ['Fifty thousand soldiers were in the camp.'], words: ['la.quinquaginta', 'la.milia', 'la.miles', 'la.castra'], gap: 'milia', gapHint: 'mīlia + genitive', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s15', l2: 'Kalendis Ianuariis novi consules magistratum incipiunt.', show: 'Kalendīs Iānuāriīs novī cōnsulēs magistrātum incipiunt.', l1: 'On the Kalends of January the new consuls begin their office.', alt1: ['On 1 January the new consuls take up office.'], words: ['la.kalendae', 'la.consul', 'la.incipio', 'la.novus'], gap: 'Kalendis', gapHint: 'ablative of time', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s16', l2: 'Idibus Martiis Caesar interfectus est.', show: 'Īdibus Mārtiīs Caesar interfectus est.', l1: 'On the Ides of March Caesar was killed.', alt1: ['Caesar was assassinated on 15 March.'], words: ['la.idus', 'la.interficio'], gap: 'Idibus', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s17', l2: 'Nonis Februariis natus sum, Idibus Decembribus soror mea.', show: 'Nōnīs Februāriīs nātus sum, Īdibus Decembribus soror mea.', l1: 'I was born on the Nones of February, my sister on the Ides of December.', alt1: ['I was born on 5 February, my sister on 13 December.'], words: ['la.nonae', 'la.natus', 'la.idus', 'la.soror'], gap: 'Nonis', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s18', l2: 'Nostra aetate pauci Latine loquuntur.', show: 'Nostrā aetāte paucī Latīnē loquuntur.', l1: 'In our age few people speak Latin.', alt1: ['In our time few speak Latin.'], words: ['la.aetas', 'la.noster', 'la.loquor'], gap: 'aetate', grammar: 'la.g.time-expressions' },
      { id: 'la.b1.24.s19', l2: 'Saeculum centum annos habet.', show: 'Saeculum centum annōs habet.', l1: 'A century has a hundred years.', words: ['la.saeculum', 'la.centum', 'la.annus'], gap: 'Saeculum' },
      { id: 'la.b1.24.s20', l2: 'Ducenti milites ex quinta legione venerunt.', show: 'Ducentī mīlitēs ex quīntā legiōne vēnērunt.', l1: 'Two hundred soldiers came from the fifth legion.', words: ['la.ducenti', 'la.quintus', 'la.legio', 'la.miles'], gap: 'Ducenti', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s21', l2: 'Quarto die redibo, si di volent.', show: 'Quārtō diē redībō, sī dī volent.', l1: 'I shall return on the fourth day, if the gods are willing.', alt1: ['I will come back on the fourth day, God willing.'], words: ['la.quartus', 'la.dies', 'la.redeo', 'la.volo'], gap: 'Quarto', grammar: 'la.g.numerals-ordinals-dates' },
      { id: 'la.b1.24.s22', l2: 'Si vis amari, ama.', show: 'Sī vīs amārī, amā.', l1: 'If you wish to be loved, love.', alt1: ['If you want to be loved, then love.'], words: ['la.si', 'la.volo', 'la.amo'], gap: 'vis', gapHint: 'Seneca, Epistulae 9.6 (verbatim); amārī is the passive infinitive', grammar: 'la.g.conditionals' }
    ],
    dialogue: [
      { who: 'Marcus', l2: 'Quando natus es, Tite?', l1: 'When were you born, Titus?' },
      { who: 'Titus', l2: 'Kalendis Aprilibus natus sum. Quindecim annos natus sum. Et tu?', l1: 'I was born on the Kalends of April. I am fifteen years old. And you?' },
      { who: 'Marcus', l2: 'Ego Idibus Octobribus. Si cras Kalendae essent, dies natalis meus mox esset!', l1: 'I on the Ides of October. If tomorrow were the Kalends, my birthday would soon be here!' },
      { who: 'Titus', l2: 'Quo anno natus es? Ego anno septingentesimo quinquagesimo ab urbe condita.', l1: 'In which year were you born? I in the seven hundred and fiftieth year from the founding of the city.' },
      { who: 'Marcus', l2: 'Eodem anno! Si hoc scivissem, te fratrem appellavissem.', l1: 'The same year! If I had known this, I would have called you brother.' },
      { who: 'Titus', l2: 'Sive frater sive amicus, idem est. Si vis amari, ama!', l1: 'Whether brother or friend, it is the same. If you want to be loved, love!' }
    ]
  },
]);
