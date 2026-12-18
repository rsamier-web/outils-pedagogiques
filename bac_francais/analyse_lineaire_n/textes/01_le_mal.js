/* =====================================================================
   Analyse linéaire · Rimbaud, « Le Mal » (1870)
   Fichier de données : il est lu par l'application (app.js)
   et par le générateur de fiche Markdown (outils/generer_fiche.mjs).

   Règle d'écriture de cette série : phrases courtes, tout est dit
   explicitement. Pour chaque procédé : je cite, je nomme, je définis,
   puis « Cela montre que… ». Pas d'image ni d'expression imagée dans
   le commentaire.

   Balisage : **gras**, *italique*, [[id]] ou [[id|texte affiché]].
   ===================================================================== */

AL_ENREGISTRER({
  id: "le-mal",
  numero: 1,
  titre: "Le Mal",
  auteur: "Arthur Rimbaud",
  date: "1870",
  oeuvre: "Cahier de Douai (1870)",
  objetEtude: {
    titre: "La poésie du XIXe siècle au XXIe siècle",
    enjeu: "Lire un recueil de poésie en entier. Comprendre comment un poète utilise le rythme, les sons, les images et les formes pour dire ce qu’il pense et ce qu’il ressent."
  },
  parcours: {
    titre: "Émancipations créatrices",
    oeuvre: "Arthur Rimbaud, Cahier de Douai",
    enjeu: "« S’émanciper » veut dire « se libérer d’une autorité ». En 1870, Rimbaud a 16 ans. Il veut se libérer de sa mère, de l’école, de la religion, du pouvoir de l’empereur Napoléon III et des règles de la poésie classique. Le parcours montre que cette libération est « créatrice » : elle produit des poèmes nouveaux. Rimbaud garde souvent des formes anciennes, comme le sonnet, mais il les modifie."
  },

  /* ---------- Le texte ---------- */
  forme: "vers",
  texte: [
    { strophe: "Premier quatrain", vers: [
      "Tandis que les crachats rouges de la mitraille",
      "Sifflent tout le jour par l’infini du ciel bleu ;",
      "Qu’écarlates ou verts, près du Roi qui les raille,",
      "Croulent les bataillons en masse dans le feu ;"
    ]},
    { strophe: "Second quatrain", vers: [
      "Tandis qu’une folie épouvantable, broie",
      "Et fait de cent milliers d’hommes un tas fumant ;",
      "— Pauvres morts ! dans l’été, dans l’herbe, dans ta joie,",
      "Nature ! ô toi qui fis ces hommes saintement !…"
    ]},
    { strophe: "Premier tercet", vers: [
      "— Il est un Dieu, qui rit aux nappes damassées",
      "Des autels, à l’encens, aux grands calices d’or ;",
      "Qui dans le bercement des hosannah s’endort,"
    ]},
    { strophe: "Second tercet", vers: [
      "Et se réveille, quand des mères, ramassées",
      "Dans l’angoisse, et pleurant sous leur vieux bonnet noir,",
      "Lui donnent un gros sou lié dans leur mouchoir !"
    ]}
  ],
  signature: "Arthur Rimbaud, Cahier de Douai, 1870",

  /* ---------- Lecture à voix haute ---------- */
  lecture: [
    "Le poème est un sonnet en alexandrins : chaque vers a 12 syllabes. Lis lentement et articule bien.",
    "Les vers 1 à 6 décrivent une bataille. Lis-les avec un ton fort et rapide, sans crier.",
    "Au vers 7, la voix change : le poète exprime sa tristesse. Fais une pause au tiret, puis lis « Pauvres morts ! » avec émotion.",
    "Au vers 9, lis « Il est un Dieu » avec un ton froid et moqueur. Ralentis sur « s’endort » (v. 11).",
    "Au vers 12, « ramassées » est suivi de « Dans l’angoisse » : ne t’arrête pas à la fin du vers 12, continue la phrase.",
    "Termine le dernier vers avec un ton indigné, c’est-à-dire en colère contre une injustice. Il y a un point d’exclamation.",
    "Pièges de prononciation : « hosannah » se dit o-za-na ; « calices » se dit ca-li-ce ; « damassées » se dit da-ma-ssées."
  ],

  /* ---------- Introduction (à dire) ---------- */
  introduction: {
    accroche: "En juillet 1870, la France déclare la guerre à la Prusse. Des milliers de jeunes soldats meurent. Pendant ce temps, l’empereur et l’Église soutiennent la guerre. Un poète de seize ans décide de dénoncer cette situation.",
    auteur: "Ce poète s’appelle **Arthur Rimbaud**. Il est né en 1854 à Charleville, dans les Ardennes. C’est un très bon élève. Mais il veut se libérer de sa mère, très sévère, et de sa ville, qu’il trouve ennuyeuse. En 1870, il fugue plusieurs fois.",
    oeuvre: "En septembre et en octobre 1870, Rimbaud séjourne à Douai. Il recopie vingt-deux poèmes pour le poète Paul Demeny. Ce recueil s’appelle aujourd’hui le ***Cahier de Douai***. « Le Mal » fait partie du premier ensemble, qui compte quinze poèmes.",
    contexte: "La guerre franco-prussienne commence en juillet 1870. Elle est voulue par l’empereur Napoléon III. Le 2 septembre, l’armée française perd la bataille de Sedan, près de Charleville. L’empereur est fait prisonnier. À cette époque, l’Église catholique soutient l’empereur.",
    situation: "« Le Mal » est un [[sonnet]]. Les deux quatrains décrivent une bataille où meurent des milliers de soldats. Les deux tercets décrivent un Dieu riche et indifférent, qui accepte l’argent des mères des soldats. Rimbaud accuse donc deux responsables : le pouvoir politique et la religion.",
    problematique: "Comment Rimbaud dénonce-t-il dans ce sonnet à la fois la guerre et la religion ?",
    variante: "Autre formulation possible : de quelle manière le jeune poète exprime-t-il sa révolte face à la guerre et au mal ?",
    annonce: "Je suivrai le poème en quatre mouvements. Des vers 1 à 6, Rimbaud décrit **un massacre**. Aux vers 7 et 8, il s’adresse à **une Nature aimante**. Des vers 9 à 11, il montre **l’indifférence de Dieu**. Enfin, des vers 12 à 14, il dénonce **la cupidité de Dieu**, c’est-à-dire son amour de l’argent."
  },

  /* ---------- Les mouvements ---------- */
  mouvements: [
    {
      titre: "Un massacre",
      sousTitre: "La guerre et le Roi",
      vers: [1, 6],
      idee: "Rimbaud décrit une bataille très violente. Les soldats meurent en très grand nombre. Le Roi, responsable de la guerre, se moque d’eux.",
      points: [
        {
          citation: "Tandis que",
          vers: [1],
          procedes: ["Subordonnée de temps", "Construction de la phrase"],
          texte: "Le poème commence par la conjonction « Tandis que ». Elle signifie « pendant que ». Elle introduit une [[subordonnee-circonstancielle|subordonnée circonstancielle de temps]]. Cette conjonction revient au vers 5. La proposition principale arrive seulement au vers 9 : « Il est un Dieu, qui rit ». Le sens de la grande phrase est donc : pendant que les soldats meurent, Dieu rit. Cela montre que Rimbaud relie directement la guerre et l’indifférence de Dieu."
        },
        {
          citation: "les crachats rouges de la mitraille",
          vers: [1],
          procedes: ["Métaphore", "Hypallage"],
          texte: "La « mitraille » désigne les balles et les obus tirés pendant la bataille. Rimbaud les appelle des « crachats ». C’est une [[metaphore]] : il compare les balles à des crachats sans utiliser de mot de comparaison. Un crachat est sale et méprisant. Cela montre que la guerre est sale et qu’elle méprise les hommes. L’adjectif « rouges » désigne en réalité le sang des soldats blessés. Rimbaud attribue la couleur du sang aux balles : c’est une [[hypallage]]."
        },
        {
          citation: "crachats rouges… mitraille",
          vers: [1],
          procedes: ["Allitération"],
          texte: "On entend plusieurs fois les sons [k] et [r] : « crachats », « rouges », « mitraille ». C’est une [[alliteration|allitération]]. Ces sons sont durs. Ils imitent le bruit des tirs. Cela montre que le poème fait entendre la violence de la bataille."
        },
        {
          citation: "Sifflent tout le jour par l’infini du ciel bleu",
          vers: [2],
          procedes: ["Harmonie imitative", "Hyperbole", "Opposition des couleurs"],
          texte: "Le verbe « Sifflent » est placé au début du vers. Il imite le bruit des balles dans l’air : c’est une [[harmonie-imitative|harmonie imitative]]. L’expression « tout le jour » indique que la bataille dure toute la journée. « L’infini du ciel » indique un espace sans limite. Ces deux expressions sont des [[hyperbole|hyperboles]], c’est-à-dire des exagérations. Cela montre que la guerre semble ne jamais finir. Le « ciel bleu » est calme et beau. Il s’oppose au rouge du sang. Cela montre que la nature est belle alors que les hommes se tuent."
        },
        {
          citation: "Qu’écarlates ou verts",
          vers: [3],
          procedes: ["Couleurs", "Métonymie"],
          texte: "« Écarlate » signifie « rouge vif ». Les soldats français portaient des pantalons rouges. « Verts » désigne la couleur d’uniformes ennemis. Rimbaud désigne les soldats seulement par la couleur de leur uniforme. C’est une [[metonymie]] : on désigne une chose par un élément qui lui est lié. Cela montre que les soldats n’ont plus de nom ni d’identité. Les deux camps sont réunis dans le même vers. Cela montre que tous les soldats, des deux camps, sont des victimes."
        },
        {
          citation: "près du Roi qui les raille",
          vers: [3],
          procedes: ["Majuscule", "Rime"],
          texte: "Une seule personne est désignée avec une majuscule : le « Roi ». Il se tient « près » des soldats, mais il ne se bat pas. Il les « raille », c’est-à-dire qu’il se moque d’eux. Le mot « raille » rime avec « mitraille ». Cela montre que le Roi est responsable du massacre et qu’il n’a aucune pitié. En 1870, la France a un empereur, Napoléon III, et non un roi. Rimbaud écrit « Roi » pour critiquer tous les chefs qui envoient les hommes à la guerre."
        },
        {
          citation: "Croulent les bataillons en masse dans le feu",
          vers: [4],
          procedes: ["Inversion du sujet", "Déshumanisation"],
          texte: "Le verbe « Croulent » est placé avant son sujet « les bataillons ». C’est une [[inversion-du-sujet|inversion du sujet]]. Le verbe est ainsi mis en valeur au début du vers. « Crouler » se dit d’un bâtiment qui tombe. Les soldats tombent « en masse », comme un tas de choses. Cela montre que les soldats ne sont plus traités comme des êtres humains. Le « feu » rappelle l’enfer, le lieu de souffrance dans la religion chrétienne. Cela montre que la bataille est un enfer sur la terre."
        },
        {
          citation: "une folie épouvantable, broie",
          vers: [5],
          procedes: ["Anaphore", "Personnification"],
          texte: "« Tandis que » revient au début du second quatrain. C’est une [[anaphore]] : un mot est répété au début de plusieurs vers. Cela montre que les deux quatrains forment une seule description de la guerre. La guerre est appelée « une folie épouvantable ». Elle « broie » les hommes, c’est-à-dire qu’elle les écrase complètement. C’est une [[personnification]] : la folie agit comme une personne. Cela montre que la guerre n’a aucune raison et qu’elle détruit tout."
        },
        {
          citation: "Et fait de cent milliers d’hommes un tas fumant",
          vers: [6],
          procedes: ["Hyperbole", "Métaphore", "Antithèse"],
          texte: "« Cent milliers d’hommes » est un chiffre énorme : c’est une hyperbole. Ces hommes deviennent « un tas fumant ». C’est une métaphore : les cadavres sont comparés à un tas d’objets qui brûlent. Le nombre « cent milliers » s’oppose au mot « un tas » : c’est une [[antithese]]. Cela montre que la guerre transforme des milliers de personnes en une seule masse sans vie."
        }
      ],
      transition: "Rimbaud a décrit un massacre. Au vers 7, il interrompt la description pour exprimer ses propres sentiments."
    },
    {
      titre: "Une Nature aimante",
      sousTitre: "La voix du poète",
      vers: [7, 8],
      idee: "Le poète exprime sa tristesse et sa colère. Il s’adresse à la Nature, qui a créé les hommes avec amour. La guerre détruit ce que la Nature a créé.",
      points: [
        {
          citation: "— Pauvres morts !",
          vers: [7],
          procedes: ["Tiret", "Exclamation", "Registre lyrique"],
          texte: "Le tiret marque une rupture : la description s’arrête. Le poète parle maintenant en son nom. L’expression « Pauvres morts ! » est une phrase exclamative. L’adjectif « pauvres » exprime la pitié. C’est le [[registre-lyrique|registre lyrique]] : le poète exprime ses sentiments personnels. Cela montre que Rimbaud est ému et indigné par la mort des soldats."
        },
        {
          citation: "dans l’été, dans l’herbe, dans ta joie",
          vers: [7],
          procedes: ["Rythme ternaire", "Anaphore"],
          texte: "Le mot « dans » est répété trois fois. C’est une anaphore et un [[rythme-ternaire|rythme ternaire]], c’est-à-dire un groupe de trois éléments. Les trois mots, « été », « herbe » et « joie », désignent la vie, la nature et le bonheur. Cela montre que les soldats sont morts au milieu d’une nature vivante et belle. Cela rend leur mort encore plus injuste."
        },
        {
          citation: "Nature ! ô toi qui fis ces hommes saintement !…",
          vers: [8],
          procedes: ["Apostrophe", "Personnification", "Adverbe"],
          texte: "Le poète parle directement à la Nature. C’est une [[apostrophe]]. Le mot « Nature » a une majuscule et le poète la tutoie (« toi ») : c’est une personnification. La Nature est présentée comme une mère qui a créé les hommes (« qui fis ces hommes »). L’adverbe « saintement » signifie « d’une manière sacrée ». Cela montre que, pour Rimbaud, la vie humaine est sacrée. La guerre voulue par le Roi détruit donc ce que la Nature a créé avec amour."
        },
        {
          citation: "!…",
          vers: [8],
          procedes: ["Ponctuation expressive"],
          texte: "Le vers 8 se termine par un point d’exclamation suivi de points de suspension. Il y a trois phrases exclamatives en deux vers. Cela montre que l’émotion du poète est très forte. Les points de suspension montrent que le poète ne trouve plus ses mots."
        }
      ],
      transition: "Le poète a montré la souffrance des hommes et l’amour de la Nature. Dans les tercets, il montre que Dieu, lui, ne s’intéresse pas à cette souffrance."
    },
    {
      titre: "L’indifférence de Dieu",
      sousTitre: "Un Dieu riche qui dort",
      vers: [9, 11],
      idee: "Dieu vit dans le luxe des églises. Il rit et il dort. Il ne s’intéresse pas aux soldats qui meurent.",
      points: [
        {
          citation: "— Il est un Dieu",
          vers: [9],
          procedes: ["Présentatif", "Article indéfini"],
          texte: "« Il est » signifie « il existe ». C’est un [[presentatif]] : une tournure qui sert à présenter quelque chose. Rimbaud écrit « un Dieu » avec l’article indéfini « un », et non « Dieu » tout seul. Cela montre que Rimbaud ne respecte pas Dieu : il en parle comme d’un personnage parmi d’autres. Cette proposition est la principale de la grande phrase commencée au vers 1."
        },
        {
          citation: "qui rit",
          vers: [9],
          procedes: ["Parallélisme"],
          texte: "Dieu « rit », comme le Roi « raille » au vers 3. Les deux personnages ont la même attitude : ils se moquent de la souffrance des hommes. C’est un [[parallelisme]] : deux éléments sont construits de la même façon. Cela montre que Rimbaud met le pouvoir politique et la religion au même niveau. Ils sont tous les deux responsables du « mal »."
        },
        {
          citation: "aux nappes damassées / Des autels, à l’encens, aux grands calices d’or",
          vers: [9, 10],
          procedes: ["Énumération", "Champ lexical de la richesse", "Enjambement"],
          texte: "Rimbaud cite plusieurs objets des églises : des nappes en tissu précieux, des autels, de l’encens, des calices d’or. C’est une [[enumeration]]. Ces mots forment le [[champ-lexical|champ lexical]] du luxe et de la richesse. La phrase continue d’un vers à l’autre (« damassées / Des autels ») : c’est un [[enjambement]]. Cela montre que Dieu aime la richesse des églises. Ce luxe s’oppose à la mort et à la boue des champs de bataille."
        },
        {
          citation: "Qui dans le bercement des hosannah s’endort",
          vers: [11],
          procedes: ["Allitération", "Antithèse"],
          texte: "Les « hosannah » sont des chants de louange à Dieu, chantés pendant la messe. Dieu s’endort, bercé par ces chants, comme un bébé. On entend plusieurs fois le son [s] : « bercement », « hosannah », « s’endort ». C’est une allitération. Ce son doux crée une impression de calme. Cela montre que Dieu est indifférent : il dort pendant que les hommes meurent. Le calme de l’église s’oppose au bruit de la bataille des quatrains : c’est une antithèse."
        }
      ],
      transition: "Dieu dort. Mais au dernier tercet, quelque chose le réveille : l’argent."
    },
    {
      titre: "La cupidité de Dieu",
      sousTitre: "L’argent des mères",
      vers: [12, 14],
      idee: "Dieu se réveille seulement quand les mères des soldats lui donnent de l’argent. Rimbaud dénonce une Église qui profite de la douleur des pauvres.",
      points: [
        {
          citation: "s’endort, / Et se réveille",
          vers: [11, 12],
          procedes: ["Antithèse", "Enjambement entre les strophes"],
          texte: "La phrase continue d’un tercet à l’autre, sans arrêt. Les verbes « s’endort » et « se réveille » sont opposés : c’est une antithèse. Cela montre que le réveil de Dieu est le moment important du poème. Le lecteur attend de savoir ce qui réveille Dieu."
        },
        {
          citation: "quand des mères, ramassées / Dans l’angoisse",
          vers: [12, 13],
          procedes: ["Subordonnée de temps", "Rejet"],
          texte: "La conjonction « quand » introduit une subordonnée circonstancielle de temps. Elle indique le moment où Dieu se réveille. Les « mères » sont celles des soldats. Elles sont « ramassées », c’est-à-dire courbées, le corps replié. Les mots « Dans l’angoisse » sont placés au début du vers suivant : c’est un [[rejet]]. Le rejet met ces mots en valeur. Cela montre que la souffrance des mères est à la fois physique et morale."
        },
        {
          citation: "et pleurant sous leur vieux bonnet noir",
          vers: [13],
          procedes: ["Registre pathétique", "Couleur"],
          texte: "Les mères pleurent. Leur bonnet est « vieux » : elles sont pauvres. Il est « noir » : c’est la couleur du deuil, c’est-à-dire de la tristesse après la mort d’un proche. C’est le [[registre-pathetique|registre pathétique]] : le texte cherche à provoquer la pitié du lecteur. Cela montre que Rimbaud a de la compassion pour ces femmes pauvres."
        },
        {
          citation: "Lui donnent un gros sou lié dans leur mouchoir !",
          vers: [14],
          procedes: ["Chute", "Antithèse", "Exclamation"],
          texte: "Le dernier vers révèle ce qui réveille Dieu : l’argent. Les mères donnent un « gros sou », une pièce de peu de valeur, qu’elles gardaient dans leur mouchoir. Elles espèrent ainsi protéger leurs fils. Ce dernier vers surprenant est la [[chute]] du sonnet. Les « grands calices d’or » du vers 10 s’opposent au « gros sou » des mères pauvres : c’est une antithèse. Le point d’exclamation exprime l’indignation du poète. Cela montre que Dieu, c’est-à-dire l’Église qui parle en son nom, profite de la misère et de la peur des pauvres."
        },
        {
          citation: "Le titre : « Le Mal »",
          vers: [14],
          procedes: ["Titre", "Registre satirique"],
          texte: "Le titre « Le Mal » prend maintenant tout son sens. Le mal, ce n’est pas seulement la guerre. Le mal, c’est aussi l’indifférence et la cupidité de ceux qui devraient protéger les hommes : le Roi et Dieu. Rimbaud se moque de ces deux autorités pour les critiquer : c’est le [[registre-satirique|registre satirique]]. Cela montre la révolte du jeune poète contre le pouvoir politique et contre la religion."
        }
      ],
      transition: ""
    }
  ],

  /* ---------- Conclusion ---------- */
  conclusion: {
    bilan: "Pour conclure, Rimbaud dénonce dans ce sonnet deux responsables du mal. Dans les quatrains, il décrit un massacre : les soldats meurent par milliers et le Roi se moque d’eux. Aux vers 7 et 8, il exprime sa pitié et rappelle que la vie humaine est sacrée. Dans les tercets, il montre un Dieu riche et indifférent, qui se réveille seulement pour recevoir l’argent des mères pauvres. La construction de la phrase relie les deux parties : pendant que les hommes meurent, Dieu rit. Ce poème montre la révolte du jeune Rimbaud. Il montre aussi son émancipation : il utilise la forme classique du sonnet, mais il l’utilise pour critiquer le pouvoir et la religion.",
    ouverture: "On peut rapprocher ce poème du chapitre 3 de *Candide* de Voltaire (1759). Voltaire décrit lui aussi une bataille très violente qu’il appelle une « boucherie héroïque ». À la fin, les deux rois ennemis font chanter des chants de remerciement à Dieu, chacun dans son camp. Comme Rimbaud, Voltaire critique à la fois la guerre et la religion qui la soutient."
  },

  /* ---------- Préparer l’entretien ---------- */
  entretien: [
    {
      question: "Pourquoi ce poème appartient-il au parcours « Émancipations créatrices » ?",
      reponse: "Parce que Rimbaud se libère de deux autorités : le pouvoir politique (le Roi) et la religion (Dieu). Il se libère aussi des règles de la poésie : son sonnet est irrégulier, car les deux quatrains n’ont pas les mêmes rimes, et il utilise des mots vulgaires comme « crachats » dans une forme noble. Cette libération crée un poème nouveau : un sonnet de révolte."
    },
    {
      question: "Qui est le « Roi » dans le poème ?",
      reponse: "En 1870, la France a un empereur, Napoléon III, et non un roi. Le mot « Roi » permet de critiquer tous les chefs qui envoient les hommes à la guerre. Il permet peut-être aussi d’éviter la censure, car il était dangereux de critiquer directement l’empereur."
    },
    {
      question: "Rimbaud est-il contre Dieu ou contre l’Église ?",
      reponse: "Il critique surtout l’Église, c’est-à-dire l’institution religieuse et ses prêtres. Le Dieu du poème aime la richesse des églises et reçoit l’argent des pauvres. Rimbaud dénonce donc une religion qui profite de la souffrance des gens au lieu de les aider. Dans le même recueil, le poème « Le Châtiment de Tartufe » critique aussi l’hypocrisie religieuse."
    },
    {
      question: "Avec quel autre poème du recueil peut-on comparer « Le Mal » ?",
      reponse: "Avec « Le Dormeur du val ». Les deux poèmes dénoncent la guerre de 1870. Mais « Le Dormeur du val » montre un seul soldat mort, avec beaucoup de douceur et une surprise au dernier vers. « Le Mal » montre des milliers de morts, avec violence, et accuse directement le Roi et Dieu."
    },
    {
      question: "Pourquoi Rimbaud choisit-il la forme du sonnet ?",
      reponse: "Le sonnet est une forme courte et noble, qui se termine par un dernier vers fort : la chute. Rimbaud utilise cette forme pour construire une opposition claire : les quatrains montrent la guerre, les tercets montrent Dieu. Le dernier vers révèle la cupidité de Dieu. La forme classique sert donc la critique."
    }
  ],

  /* ---------- Liens avec les arts ---------- */
  arts: [
    {
      titre: "Goya, Les Désastres de la guerre (1810-1815)",
      texte: "Le peintre espagnol Francisco de Goya a réalisé une série de quatre-vingt-deux gravures sur la guerre entre l’Espagne et la France de Napoléon Ier. Il montre des massacres, des cadavres et la souffrance des civils, sans héros et sans gloire. Comme Rimbaud, il refuse de montrer la guerre comme une chose belle."
    },
    {
      titre: "Picasso, Guernica (1937)",
      texte: "Ce grand tableau en noir et blanc montre le bombardement de la ville espagnole de Guernica pendant la guerre civile espagnole. On y voit une mère qui crie en tenant son enfant mort. Comme les mères du dernier tercet de Rimbaud, cette mère représente la douleur des familles des victimes."
    }
  ],

  /* ---------- Tableau des procédés ---------- */
  procedes: [
    { nom: "Subordonnée de temps", citation: "Tandis que… / Tandis qu’… / quand", vers: "1, 5, 12", explication: "Proposition introduite par une conjonction de temps.", effet: "La grande phrase dit : pendant que les soldats meurent, Dieu rit. La guerre et Dieu sont reliés." },
    { nom: "Métaphore", citation: "les crachats rouges de la mitraille", vers: "1", explication: "Comparaison sans mot de comparaison : les balles deviennent des crachats.", effet: "La guerre est présentée comme sale et méprisante." },
    { nom: "Hypallage", citation: "crachats rouges", vers: "1", explication: "On attribue à un mot une qualité qui appartient à un autre mot.", effet: "Le rouge est celui du sang des soldats : la violence est montrée dès le premier vers." },
    { nom: "Allitération", citation: "crachats rouges de la mitraille ; bercement des hosannah s’endort", vers: "1, 11", explication: "Répétition d’un même son consonne.", effet: "[k] et [r] imitent les tirs ; [s] crée une impression de calme autour de Dieu." },
    { nom: "Hyperbole", citation: "tout le jour ; l’infini du ciel ; cent milliers d’hommes", vers: "2, 6", explication: "Exagération.", effet: "La guerre paraît sans fin et le nombre de morts est énorme." },
    { nom: "Métonymie", citation: "écarlates ou verts", vers: "3", explication: "On désigne une chose par un élément lié à elle (la couleur de l’uniforme).", effet: "Les soldats perdent leur identité ; les deux camps sont des victimes." },
    { nom: "Inversion du sujet", citation: "Croulent les bataillons", vers: "4", explication: "Le verbe est placé avant le sujet.", effet: "Le verbe « croulent » est mis en valeur : les soldats tombent comme des choses." },
    { nom: "Personnification", citation: "une folie épouvantable, broie ; Nature ! ô toi qui fis ces hommes", vers: "5, 8", explication: "On donne des actions humaines à une chose ou à une idée.", effet: "La guerre est une force folle qui écrase ; la Nature est une mère qui crée." },
    { nom: "Métaphore", citation: "un tas fumant", vers: "6", explication: "Les cadavres sont comparés à un tas d’objets qui brûlent.", effet: "Les hommes sont traités comme des choses." },
    { nom: "Apostrophe", citation: "Nature ! ô toi", vers: "8", explication: "Le poète s’adresse directement à quelqu’un ou à quelque chose.", effet: "La voix du poète apparaît : il exprime son émotion (registre lyrique)." },
    { nom: "Rythme ternaire", citation: "dans l’été, dans l’herbe, dans ta joie", vers: "7", explication: "Groupe de trois éléments construits de la même façon.", effet: "La vie et le bonheur de la nature s’opposent à la mort des soldats." },
    { nom: "Parallélisme", citation: "le Roi qui les raille / un Dieu, qui rit", vers: "3, 9", explication: "Deux éléments construits de la même manière.", effet: "Le Roi et Dieu ont la même attitude : ils se moquent des victimes." },
    { nom: "Énumération et champ lexical de la richesse", citation: "nappes damassées, autels, encens, grands calices d’or", vers: "9-10", explication: "Suite de mots du même thème.", effet: "Dieu vit dans le luxe, loin de la souffrance des hommes." },
    { nom: "Rejet", citation: "ramassées / Dans l’angoisse", vers: "12-13", explication: "Un groupe de mots court est placé au début du vers suivant.", effet: "L’angoisse des mères est mise en valeur." },
    { nom: "Antithèse", citation: "s’endort / se réveille ; grands calices d’or / un gros sou", vers: "10-14", explication: "Opposition de deux idées contraires.", effet: "La richesse de l’Église s’oppose à la pauvreté des mères." },
    { nom: "Chute", citation: "Lui donnent un gros sou lié dans leur mouchoir !", vers: "14", explication: "Dernier vers d’un sonnet, qui surprend le lecteur.", effet: "Dieu se réveille seulement pour l’argent : Rimbaud dénonce sa cupidité." }
  ],

  /* ---------- Glossaire ---------- */
  glossaire: [
    // Mots du poème
    { id: "mitraille", terme: "Mitraille", cat: "Mots du poème", definition: "Ensemble de balles et de morceaux de métal tirés en même temps par une arme.", exemples: ["« Les crachats rouges de la mitraille » (v. 1).", "Les soldats avançaient sous la mitraille."] },
    { id: "railler", terme: "Railler", cat: "Mots du poème", definition: "Se moquer de quelqu’un avec méchanceté.", exemples: ["« Près du Roi qui les raille » (v. 3).", "Ses camarades le raillaient à cause de son accent."] },
    { id: "ecarlate", terme: "Écarlate", cat: "Mots du poème", definition: "Rouge très vif.", exemples: ["« Qu’écarlates ou verts » (v. 3) : la couleur des uniformes.", "Il est devenu écarlate de honte."] },
    { id: "bataillon", terme: "Bataillon", cat: "Mots du poème", definition: "Groupe de plusieurs centaines de soldats.", exemples: ["« Croulent les bataillons en masse » (v. 4).", "Le bataillon a reçu l’ordre d’attaquer."] },
    { id: "crouler", terme: "Crouler", cat: "Mots du poème", definition: "Tomber, s’effondrer (se dit d’abord d’un bâtiment).", exemples: ["« Croulent les bataillons » (v. 4).", "Le vieux mur a croulé pendant l’orage."] },
    { id: "broyer", terme: "Broyer", cat: "Mots du poème", definition: "Écraser complètement, réduire en petits morceaux.", exemples: ["« Une folie épouvantable, broie » (v. 5).", "La machine broie le grain pour faire de la farine."] },
    { id: "saintement", terme: "Saintement", cat: "Mots du poème", definition: "D’une manière sainte, sacrée, pure.", exemples: ["« Ô toi qui fis ces hommes saintement » (v. 8).", "Elle a vécu saintement, en aidant les pauvres."] },
    { id: "damasse", terme: "Damassé", cat: "Mots du poème", definition: "Se dit d’un tissu précieux avec des motifs brillants tissés dedans.", exemples: ["« Aux nappes damassées » (v. 9).", "Une nappe damassée pour les jours de fête."] },
    { id: "autel", terme: "Autel", cat: "Mots du poème", definition: "Table d’une église où le prêtre célèbre la messe.", exemples: ["« Des autels » (v. 10).", "Le prêtre se tient devant l’autel."] },
    { id: "encens", terme: "Encens", cat: "Mots du poème", definition: "Substance que l’on brûle pour produire une fumée parfumée pendant les cérémonies religieuses.", exemples: ["« À l’encens » (v. 10).", "L’église sentait l’encens."] },
    { id: "calice", terme: "Calice", cat: "Mots du poème", definition: "Coupe utilisée pendant la messe pour le vin.", exemples: ["« Aux grands calices d’or » (v. 10).", "Le prêtre lève le calice."] },
    { id: "hosannah", terme: "Hosannah", cat: "Mots du poème", definition: "Chant de louange et de joie adressé à Dieu pendant la messe.", exemples: ["« Dans le bercement des hosannah » (v. 11).", "La chorale chante un hosannah."] },
    { id: "angoisse", terme: "Angoisse", cat: "Mots du poème", definition: "Très grande peur, très grande inquiétude, souvent ressentie dans le corps.", exemples: ["« Ramassées / Dans l’angoisse » (v. 12-13).", "Il attendait les résultats avec angoisse."] },
    { id: "cupidite", terme: "Cupidité", cat: "Mots du poème", definition: "Désir très fort de gagner de l’argent et des richesses.", exemples: ["Le dernier mouvement montre la cupidité de Dieu.", "Sa cupidité l’a poussé à voler."] },
    // Figures et procédés
    { id: "metaphore", terme: "Métaphore", cat: "Figures et procédés", definition: "Rapprochement de deux éléments sans mot de comparaison (sans « comme », « tel », « pareil à »).", exemples: ["« Les crachats rouges de la mitraille » : les balles sont des crachats.", "« Un tas fumant » : les morts sont un tas d’objets."] },
    { id: "hypallage", terme: "Hypallage", cat: "Figures et procédés", definition: "Figure qui attribue à un mot une qualité qui appartient logiquement à un autre mot de la phrase.", exemples: ["« Les crachats rouges de la mitraille » : le rouge est celui du sang des soldats.", "« Un silence pensif » : c’est la personne qui pense, pas le silence."] },
    { id: "alliteration", terme: "Allitération", cat: "Figures et procédés", definition: "Répétition d’un même son consonne dans des mots proches.", exemples: ["[k] et [r] : « crachats rouges ».", "[s] : « bercement des hosannah s’endort »."] },
    { id: "harmonie-imitative", terme: "Harmonie imitative", cat: "Figures et procédés", definition: "Choix de sons qui imitent le bruit de ce qui est décrit.", exemples: ["« Sifflent » imite le bruit des balles.", "« Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine) imite le sifflement des serpents."] },
    { id: "hyperbole", terme: "Hyperbole", cat: "Figures et procédés", definition: "Exagération volontaire.", exemples: ["« Cent milliers d’hommes » (v. 6).", "« Je meurs de faim. »"] },
    { id: "metonymie", terme: "Métonymie", cat: "Figures et procédés", definition: "Figure qui désigne une chose ou une personne par un élément qui lui est lié (sa couleur, son lieu, son objet…).", exemples: ["« Écarlates ou verts » désigne les soldats par la couleur de leur uniforme.", "« Boire un verre » : on boit le contenu, pas le verre."] },
    { id: "inversion-du-sujet", terme: "Inversion du sujet", cat: "Figures et procédés", definition: "Le sujet est placé après le verbe, alors qu’il est normalement placé avant.", exemples: ["« Croulent les bataillons » au lieu de « les bataillons croulent ».", "« Sur la place passe une voiture. »"] },
    { id: "anaphore", terme: "Anaphore", cat: "Figures et procédés", definition: "Répétition d’un mot ou d’un groupe de mots au début de plusieurs vers ou de plusieurs phrases.", exemples: ["« Tandis que » (v. 1 et 5).", "« dans l’été, dans l’herbe, dans ta joie » (v. 7)."] },
    { id: "personnification", terme: "Personnification", cat: "Figures et procédés", definition: "On donne à une chose, un animal ou une idée des caractéristiques humaines.", exemples: ["« Une folie épouvantable, broie » (v. 5).", "« Nature ! ô toi qui fis ces hommes » (v. 8)."] },
    { id: "antithese", terme: "Antithèse", cat: "Figures et procédés", definition: "Opposition de deux mots ou de deux idées contraires dans un même passage.", exemples: ["« s’endort » / « se réveille » (v. 11-12).", "« grands calices d’or » / « un gros sou » (v. 10 et 14)."] },
    { id: "apostrophe", terme: "Apostrophe", cat: "Figures et procédés", definition: "Le locuteur s’adresse directement à une personne ou à une chose, en la nommant.", exemples: ["« Nature ! ô toi » (v. 8).", "« Ô temps, suspends ton vol ! » (Lamartine)."] },
    { id: "rythme-ternaire", terme: "Rythme ternaire", cat: "Figures et procédés", definition: "Groupe de trois éléments de construction semblable.", exemples: ["« dans l’été, dans l’herbe, dans ta joie » (v. 7).", "« Je suis venu, j’ai vu, j’ai vaincu. »"] },
    { id: "presentatif", terme: "Présentatif", cat: "Figures et procédés", definition: "Tournure qui sert à présenter quelque chose : c’est, il y a, voici, voilà, il est (au sens de « il existe »).", exemples: ["« Il est un Dieu » (v. 9) = il existe un Dieu.", "« Voilà un beau portrait. »"] },
    { id: "parallelisme", terme: "Parallélisme", cat: "Figures et procédés", definition: "Deux phrases ou deux groupes de mots construits de la même manière, pour les rapprocher.", exemples: ["« le Roi qui les raille » / « un Dieu, qui rit ».", "« Il faut manger pour vivre et non pas vivre pour manger. »"] },
    { id: "enumeration", terme: "Énumération", cat: "Figures et procédés", definition: "Suite de plusieurs mots ou groupes de mots, séparés par des virgules ou par « et ».", exemples: ["« nappes damassées », « autels », « encens », « calices d’or » (v. 9-10).", "Il a acheté du pain, du lait, des œufs et du fromage."] },
    { id: "champ-lexical", terme: "Champ lexical", cat: "Figures et procédés", definition: "Ensemble des mots d’un texte qui se rapportent au même thème.", exemples: ["Champ lexical de la guerre : mitraille, bataillons, feu.", "Champ lexical de la richesse : damassées, encens, calices d’or."] },
    { id: "subordonnee-circonstancielle", terme: "Subordonnée circonstancielle", cat: "Grammaire", definition: "Proposition introduite par une conjonction de subordination (quand, tandis que, parce que, si…). Elle indique une circonstance : le temps, la cause, la condition…", exemples: ["« Tandis que les crachats rouges de la mitraille / Sifflent » : temps.", "« quand des mères… / Lui donnent un gros sou » : temps."] },
    // Versification
    { id: "sonnet", terme: "Sonnet", cat: "Versification", definition: "Poème de 14 vers : deux quatrains (strophes de 4 vers) puis deux tercets (strophes de 3 vers).", exemples: ["« Le Mal » est un sonnet.", "Le dernier vers d’un sonnet s’appelle la chute ou la pointe."] },
    { id: "alexandrin", terme: "Alexandrin", cat: "Versification", definition: "Vers de 12 syllabes.", exemples: ["« Tan¹ dis² que³ les⁴ cra⁵ chats⁶ rou⁷ ges⁸ de⁹ la¹⁰ mi¹¹ trai¹²(lle) ».", "C’est le vers le plus utilisé dans la poésie classique."] },
    { id: "enjambement", terme: "Enjambement", cat: "Versification", definition: "La phrase continue sur le vers suivant, sans pause à la fin du vers.", exemples: ["« aux nappes damassées / Des autels » (v. 9-10).", "« ramassées / Dans l’angoisse » (v. 12-13)."] },
    { id: "rejet", terme: "Rejet", cat: "Versification", definition: "Un groupe de mots court, qui appartient à la phrase du vers précédent, est placé au début du vers suivant. Il est mis en valeur.", exemples: ["« Dans l’angoisse » (v. 13).", "« Dort » dans « Le Dormeur du val »."] },
    { id: "chute", terme: "Chute (ou pointe)", cat: "Versification", definition: "Dernier vers d’un sonnet, qui surprend le lecteur ou révèle le sens du poème.", exemples: ["« Lui donnent un gros sou lié dans leur mouchoir ! » (v. 14).", "« Il a deux trous rouges au côté droit » (« Le Dormeur du val »)."] },
    // Registres et notions
    { id: "registre-lyrique", terme: "Registre lyrique", cat: "Registres et notions", definition: "Le texte exprime les sentiments personnels de celui qui parle (tristesse, amour, joie…).", exemples: ["« — Pauvres morts ! » (v. 7).", "Les poèmes d’amour sont souvent lyriques."] },
    { id: "registre-pathetique", terme: "Registre pathétique", cat: "Registres et notions", definition: "Le texte cherche à provoquer la pitié et l’émotion du lecteur devant une souffrance.", exemples: ["Les mères qui pleurent sous leur vieux bonnet noir (v. 13).", "Une scène où un enfant perd ses parents."] },
    { id: "registre-satirique", terme: "Registre satirique", cat: "Registres et notions", definition: "Le texte se moque d’une personne ou d’une institution pour la critiquer.", exemples: ["Le Dieu qui rit, dort et reçoit l’argent des pauvres.", "Une caricature d’un homme politique dans un journal."] },
    { id: "eglise", terme: "Église (l’)", cat: "Registres et notions", definition: "Avec une majuscule : l’institution religieuse catholique, c’est-à-dire les prêtres, les évêques et le pape. Avec une minuscule : le bâtiment où l’on prie.", exemples: ["Rimbaud critique l’Église, qui profite de l’argent des pauvres.", "Les mères vont à l’église."] }
  ],

  /* ---------- Quiz ---------- */
  quiz: [
    { q: "Combien de vers compte un sonnet ?", options: ["14", "12", "16", "10"], bonne: 0, justification: "Un sonnet compte 14 vers : deux quatrains et deux tercets." },
    { q: "Contre quel pays la France est-elle en guerre en 1870 ?", options: ["La Prusse", "L’Angleterre", "L’Espagne", "La Russie"], bonne: 0, justification: "La guerre franco-prussienne commence en juillet 1870. La France perd la bataille de Sedan le 2 septembre." },
    { q: "Qui gouverne la France en 1870, au début de la guerre ?", options: ["L’empereur Napoléon III", "Le roi Louis XVI", "Le président de la République", "Le roi Louis-Philippe"], bonne: 0, justification: "Napoléon III est empereur de 1852 à 1870. Rimbaud écrit « Roi » pour critiquer tous les chefs qui font la guerre." },
    { q: "Que signifie « Tandis que » au vers 1 ?", options: ["Pendant que", "Parce que", "Bien que", "Afin que"], bonne: 0, justification: "« Tandis que » exprime le temps : deux actions se passent en même temps." },
    { q: "Où se trouve la proposition principale de la grande phrase qui commence au vers 1 ?", options: ["Au vers 9 : « Il est un Dieu »", "Au vers 2 : « Sifflent »", "Au vers 4 : « Croulent les bataillons »", "Au vers 14"], bonne: 0, justification: "Les quatrains sont des subordonnées de temps. La principale est « Il est un Dieu, qui rit ». Le sens est : pendant que les soldats meurent, Dieu rit." },
    { q: "« Les crachats rouges de la mitraille » : quelle figure de style ?", options: ["Une métaphore", "Une comparaison", "Une anaphore", "Un euphémisme"], bonne: 0, justification: "Les balles sont appelées « crachats » sans mot de comparaison : c’est une métaphore." },
    { q: "Que désigne la couleur « rouges » au vers 1 ?", options: ["Le sang des soldats", "Le ciel", "Le drapeau", "Le feu des canons uniquement"], bonne: 0, justification: "Le rouge est celui du sang. Rimbaud l’attribue aux balles : c’est une hypallage." },
    { q: "Que fait le Roi au vers 3 ?", options: ["Il se moque des soldats", "Il combat avec les soldats", "Il pleure les soldats", "Il prie pour les soldats"], bonne: 0, justification: "« Railler » signifie se moquer. Le Roi reste « près » des soldats mais ne combat pas." },
    { q: "« Écarlates ou verts » désigne les soldats par la couleur de leur uniforme. Quelle figure ?", options: ["Une métonymie", "Une antithèse", "Une hyperbole", "Une personnification"], bonne: 0, justification: "La métonymie désigne une personne par un élément lié à elle. Ici, les soldats perdent leur identité." },
    { q: "« Croulent les bataillons » : quel procédé grammatical ?", options: ["L’inversion du sujet", "La négation", "L’interrogation", "L’ellipse"], bonne: 0, justification: "Le verbe « croulent » est placé avant son sujet « les bataillons »." },
    { q: "« Cent milliers d’hommes » est…", options: ["une hyperbole", "une litote", "une métonymie", "un oxymore"], bonne: 0, justification: "C’est une exagération qui insiste sur le très grand nombre de morts." },
    { q: "Au vers 7, quel registre apparaît avec « Pauvres morts ! » ?", options: ["Le registre lyrique", "Le registre comique", "Le registre épique uniquement", "Le registre fantastique"], bonne: 0, justification: "Le poète exprime ses sentiments personnels de pitié et de tristesse : c’est le registre lyrique." },
    { q: "« Nature ! ô toi qui fis ces hommes » : quelle figure ?", options: ["Une apostrophe", "Une énumération", "Une hypallage", "Une litote"], bonne: 0, justification: "Le poète s’adresse directement à la Nature. La Nature est aussi personnifiée." },
    { q: "Que signifie « saintement » (v. 8) ?", options: ["D’une manière sacrée", "Rapidement", "Avec tristesse", "Avec de l’argent"], bonne: 0, justification: "La Nature a créé les hommes de façon sacrée : pour Rimbaud, la vie humaine est sacrée." },
    { q: "Quel point commun Rimbaud établit-il entre le Roi et Dieu ?", options: ["Ils se moquent tous les deux des victimes", "Ils combattent tous les deux", "Ils sont tous les deux pauvres", "Ils pleurent tous les deux"], bonne: 0, justification: "Le Roi « raille » (v. 3) et Dieu « rit » (v. 9) : c’est un parallélisme." },
    { q: "Que sont les « hosannah » ?", options: ["Des chants de louange à Dieu", "Des soldats prussiens", "Des pièces de monnaie", "Des nappes de l’église"], bonne: 0, justification: "Ce sont des chants de joie et de louange chantés pendant la messe. Ils bercent Dieu, qui s’endort." },
    { q: "Quel son est répété au vers 11 : « bercement des hosannah s’endort » ?", options: ["[s]", "[k]", "[r]", "[m]"], bonne: 0, justification: "L’allitération en [s] crée une impression de calme et de douceur autour de Dieu indifférent." },
    { q: "Qu’est-ce qui réveille Dieu dans le dernier tercet ?", options: ["L’argent des mères", "Le bruit de la bataille", "Les prières du Roi", "Les cris des soldats"], bonne: 0, justification: "Dieu se réveille quand les mères lui donnent « un gros sou » : Rimbaud dénonce sa cupidité." },
    { q: "Pourquoi le bonnet des mères est-il « noir » ?", options: ["C’est la couleur du deuil", "C’est la couleur de l’uniforme", "C’est la couleur de la richesse", "C’est la couleur de la nuit"], bonne: 0, justification: "Le noir est la couleur du deuil. Le bonnet est aussi « vieux » : les mères sont pauvres." },
    { q: "Quelle opposition résume la critique de l’Église dans les tercets ?", options: ["« grands calices d’or » / « un gros sou »", "« écarlates » / « verts »", "« été » / « herbe »", "« Roi » / « bataillons »"], bonne: 0, justification: "La richesse de l’Église s’oppose à la pauvreté des mères : c’est une antithèse." }
  ],

  /* ---------- Exercices ---------- */
  exercices: [
    {
      id: "situer-lire",
      titre: "Situer et lire le texte",
      critere: "Introduction et lecture expressive (lecture : 2 points)",
      objectif: "Présenter le texte en quelques phrases et le lire à voix haute en respectant le vers.",
      exemple: {
        consigne: "Compter les syllabes du vers 1.",
        etapes: [
          { titre: "1. Je découpe le vers en syllabes", texte: "Tan¹ dis² que³ les⁴ cra⁵ chats⁶ // rou⁷ ges⁸ de⁹ la¹⁰ mi¹¹ trai¹²(lle)" },
          { titre: "2. Je vérifie les e muets", texte: "Le e de « rouges » compte, car il est suivi d’une consonne (« de »). Le e final de « mitraille » ne compte pas, car il est en fin de vers." },
          { titre: "3. Je repère la césure", texte: "La césure est la pause après la 6e syllabe : après « crachats »." }
        ],
        reponse: "Le vers 1 est un alexandrin de 12 syllabes, avec une césure après « crachats »."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Combien de syllabes compte le vers 14 : « Lui donnent un gros sou lié dans leur mouchoir ! » ?", options: ["12", "11", "13", "10"], bonne: 0, correction: "Lui¹ don² ne³ t‿un⁴ gros⁵ sou⁶ // li⁷ é⁸ dans⁹ leur¹⁰ mou¹¹ choir¹². Le e de « donnent » compte : il est suivi des lettres nt, et on fait la liaison avec « un ». « Lié » compte deux syllabes : li-é." },
        { niveau: 1, type: "multi", consigne: "Où faut-il changer de ton en lisant ? (plusieurs réponses)", options: ["Au tiret du vers 7 : « — Pauvres morts ! »", "Au tiret du vers 9 : « — Il est un Dieu »", "Au milieu du mot « mitraille »", "Entre « gros » et « sou » au vers 14"], bonnes: [0, 1], correction: "Les tirets marquent des ruptures : au vers 7, la voix devient émue ; au vers 9, elle devient froide et moqueuse. On ne coupe jamais un mot ou un groupe nominal." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre les étapes du début de l’oral.", elements: ["Présenter l’auteur et l’œuvre", "Donner le contexte et situer le poème", "Lire le texte à voix haute", "Poser la problématique", "Annoncer les mouvements"], correction: "On situe d’abord le texte, puis on le lit. La problématique et l’annonce des mouvements viennent juste avant l’explication." },
        { niveau: 3, type: "redaction", consigne: "Rédige en 4 ou 5 phrases la présentation du texte (sans la problématique), comme tu la dirais à l’oral.", aide: ["Qui ? Rimbaud, 16 ans, Charleville.", "Quelle œuvre ? Cahier de Douai, 1870, 22 poèmes.", "Quel contexte ? Guerre contre la Prusse, Napoléon III.", "De quoi parle le poème ? Une bataille, puis un Dieu riche et indifférent."], modele: "Arthur Rimbaud a seize ans en 1870. Ce jeune poète de Charleville recopie vingt-deux poèmes pour son ami Paul Demeny : c’est le Cahier de Douai. À cette époque, la France est en guerre contre la Prusse, une guerre voulue par l’empereur Napoléon III. « Le Mal » est un sonnet. Les quatrains décrivent une bataille où des milliers de soldats meurent, et les tercets montrent un Dieu riche et indifférent qui reçoit l’argent des mères des soldats.", criteres: ["J’ai nommé l’auteur et son âge.", "J’ai nommé l’œuvre.", "J’ai donné le contexte historique.", "J’ai résumé le poème simplement.", "Mes phrases sont courtes."] }
      ]
    },
    {
      id: "problematique-mouvements",
      titre: "Problématique et mouvements",
      critere: "Explication : projet de lecture et structure (8 points)",
      objectif: "Découper le texte en mouvements, leur donner un titre et formuler une problématique.",
      exemple: {
        consigne: "Trouver le titre du troisième mouvement (v. 9-11).",
        etapes: [
          { titre: "1. Je cherche de qui parle ce passage", texte: "Le passage parle de Dieu : « Il est un Dieu »." },
          { titre: "2. Je cherche ce que fait ce personnage", texte: "Il « rit », il vit dans le luxe, il « s’endort »." },
          { titre: "3. Je formule un titre court", texte: "Dieu ne s’intéresse pas à la souffrance des hommes : « L’indifférence de Dieu »." }
        ],
        reponse: "Mouvement 3 (v. 9-11) : l’indifférence de Dieu."
      },
      items: [
        { niveau: 1, type: "reperage", consigne: "Clique sur les vers qui forment le mouvement « Une Nature aimante ».", bonnes: [7, 8], correction: "Ce mouvement correspond aux vers 7 et 8 : le poète s’adresse à la Nature, qui a créé les hommes." },
        { niveau: 2, type: "associer", consigne: "Associe chaque mouvement à son titre.", paires: [["Vers 1 à 6", "Un massacre"], ["Vers 7 et 8", "Une Nature aimante"], ["Vers 9 à 11", "L’indifférence de Dieu"], ["Vers 12 à 14", "La cupidité de Dieu"]], correction: "Les quatrains parlent de la guerre (avec la pause lyrique des vers 7-8), les tercets parlent de Dieu." },
        { niveau: 2, type: "qcm", consigne: "Quelle problématique convient le mieux ?", options: ["Comment Rimbaud dénonce-t-il dans ce sonnet à la fois la guerre et la religion ?", "Pourquoi Rimbaud n’aime-t-il pas les mères ?", "Quelles sont les rimes du poème ?", "Qui a gagné la guerre de 1870 ?"], bonne: 0, correction: "Une bonne problématique porte sur le « comment » du texte et sur son sens principal. Les autres questions sont hors sujet ou trop limitées." },
        { niveau: 3, type: "redaction", consigne: "Formule une autre problématique en lien avec le parcours « Émancipations créatrices ».", aide: ["Pense à la révolte contre deux autorités.", "Pense à la forme du sonnet utilisée pour critiquer.", "Commence par « Comment… » ou « En quoi… »."], modele: "En quoi ce sonnet montre-t-il la révolte du jeune Rimbaud contre le pouvoir politique et contre la religion ?", criteres: ["C’est une vraie question.", "Elle porte sur la manière d’écrire ou sur le sens du texte.", "Elle fait le lien avec l’émancipation.", "On peut y répondre avec tout le poème."] }
      ]
    },
    {
      id: "reperer-procedes",
      titre: "Repérer les procédés",
      critere: "Explication : identification précise des procédés (8 points)",
      objectif: "Reconnaître et nommer correctement les procédés d’écriture.",
      exemple: {
        consigne: "Identifier les procédés dans « Nature ! ô toi qui fis ces hommes saintement !… ».",
        etapes: [
          { titre: "1. Je regarde à qui l’on parle", texte: "Le poète parle à la Nature et la tutoie : c’est une apostrophe." },
          { titre: "2. Je regarde comment la Nature est présentée", texte: "Elle a une majuscule et elle crée des hommes : c’est une personnification." },
          { titre: "3. Je regarde la ponctuation", texte: "Point d’exclamation et points de suspension : émotion forte, registre lyrique." }
        ],
        reponse: "Apostrophe, personnification, ponctuation expressive (registre lyrique)."
      },
      items: [
        { niveau: 1, type: "associer", consigne: "Associe chaque citation à son procédé principal.", paires: [["les crachats rouges de la mitraille", "Métaphore"], ["Croulent les bataillons", "Inversion du sujet"], ["dans l’été, dans l’herbe, dans ta joie", "Rythme ternaire"], ["cent milliers d’hommes", "Hyperbole"], ["s’endort / Et se réveille", "Antithèse"]], correction: "Métaphore : les balles deviennent des crachats. Inversion : le verbe est avant le sujet. Rythme ternaire : trois groupes avec « dans ». Hyperbole : exagération du nombre. Antithèse : deux verbes contraires." },
        { niveau: 2, type: "multi", consigne: "Quels mots appartiennent au champ lexical de la richesse ? (plusieurs réponses)", options: ["nappes damassées", "encens", "grands calices d’or", "bonnet noir", "mouchoir"], bonnes: [0, 1, 2], correction: "Les nappes damassées, l’encens et les calices d’or sont des objets précieux des églises. Le « vieux bonnet noir » et le « mouchoir » montrent au contraire la pauvreté des mères." },
        { niveau: 2, type: "qcm", consigne: "« Écarlates ou verts » : pourquoi parle-t-on de métonymie ?", options: ["Les soldats sont désignés par la couleur de leur uniforme", "Les couleurs sont opposées", "Le poète exagère", "Le poète parle à la Nature"], bonne: 0, correction: "La métonymie désigne une personne par un élément lié à elle. Ici, la couleur de l’uniforme remplace le soldat." },
        { niveau: 3, type: "reperage", consigne: "Clique sur tous les vers où l’on trouve un signe de la souffrance des hommes ou des mères.", bonnes: [1, 4, 5, 6, 7, 12, 13], correction: "v. 1 « crachats rouges » (le sang) ; v. 4 « Croulent les bataillons » ; v. 5 « broie » ; v. 6 « un tas fumant » ; v. 7 « Pauvres morts » ; v. 12-13 « ramassées / Dans l’angoisse, et pleurant »." }
      ]
    },
    {
      id: "analyser-procede",
      titre: "Analyser un procédé",
      critere: "Explication : interprétation, lien forme / sens (8 points)",
      objectif: "Ne pas seulement nommer : citer, nommer, puis expliquer l’effet (méthode C-N-I : Citer, Nommer, Interpréter).",
      exemple: {
        consigne: "Analyser « près du Roi qui les raille » (v. 3).",
        etapes: [
          { titre: "Citer", texte: "« près du Roi qui les raille »" },
          { titre: "Nommer", texte: "Le mot « Roi » a une majuscule. Le verbe « raille » signifie « se moque de ». Il rime avec « mitraille »." },
          { titre: "Interpréter", texte: "Le Roi ne combat pas, il regarde et se moque. La rime relie le Roi et les balles. Cela montre que le Roi est responsable du massacre et qu’il n’a aucune pitié." }
        ],
        reponse: "Le Roi, seul personnage avec une majuscule, se moque des soldats : Rimbaud le présente comme le responsable sans pitié du massacre."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle est la meilleure analyse de « un tas fumant » (v. 6) ?", options: ["C’est une métaphore : les soldats morts sont comparés à un tas d’objets qui brûlent. Cela montre que la guerre déshumanise les hommes.", "C’est une métaphore.", "Il y a de la fumée sur le champ de bataille.", "Le poète aime le feu."], bonne: 0, correction: "Il faut nommer ET expliquer l’effet. « C’est une métaphore » nomme sans expliquer." },
        { niveau: 2, type: "qcm", consigne: "Pourquoi Rimbaud écrit-il « un Dieu » et non « Dieu » ?", options: ["L’article indéfini montre qu’il ne respecte pas Dieu : il en parle comme d’un personnage quelconque.", "Pour respecter le nombre de syllabes seulement", "Parce qu’il croit qu’il y a plusieurs dieux", "Par erreur"], bonne: 0, correction: "L’article indéfini « un » rabaisse Dieu au rang d’un personnage parmi d’autres. C’est un signe du mépris du poète." },
        { niveau: 2, type: "redaction", consigne: "Analyse « Qui dans le bercement des hosannah s’endort » (v. 11) avec la méthode C-N-I.", aide: ["Citer : recopie la citation.", "Nommer : allitération en [s], mot « bercement », verbe « s’endort ».", "Interpréter : quelle attitude de Dieu ? Quelle opposition avec les quatrains ?"], modele: "Rimbaud écrit que Dieu, « dans le bercement des hosannah s’endort ». On entend une allitération en [s] : « bercement », « hosannah », « s’endort ». Ce son doux crée une impression de calme. Dieu est bercé par les chants de la messe comme un bébé, et il s’endort. Cela montre que Dieu est indifférent : il dort pendant que les soldats meurent. Ce calme s’oppose au bruit violent de la bataille des quatrains.", criteres: ["J’ai cité le texte entre guillemets.", "J’ai nommé au moins un procédé précis.", "J’ai expliqué l’attitude de Dieu.", "J’ai fait le lien avec les quatrains."] },
        { niveau: 3, type: "redaction", consigne: "Analyse le dernier vers comme une chute, en au moins quatre phrases.", aide: ["Qu’est-ce qui réveille Dieu ?", "Le « gros sou » : quelle valeur ?", "L’opposition avec les « calices d’or ».", "Le point d’exclamation."], modele: "Le dernier vers forme la chute du sonnet. Il révèle ce qui réveille Dieu : l’argent des mères. Le « gros sou » est une pièce de peu de valeur, gardée dans un mouchoir : les mères sont pauvres. Cette pièce s’oppose aux « grands calices d’or » du vers 10 : c’est une antithèse entre la richesse de l’Église et la pauvreté des familles. Le point d’exclamation exprime l’indignation du poète. Cela montre que Rimbaud dénonce une Église qui profite de la douleur des pauvres.", criteres: ["J’ai expliqué ce qu’est une chute.", "J’ai expliqué le « gros sou ».", "J’ai fait le lien avec les calices d’or.", "J’ai parlé de la ponctuation.", "J’ai conclu sur la critique de l’Église."] }
      ]
    },
    {
      id: "expliquer-mouvement",
      titre: "Expliquer un mouvement à l’oral",
      critere: "Explication : progression, enchaînements et expression orale (8 points)",
      objectif: "Enchaîner plusieurs analyses de façon fluide, avec des connecteurs et des transitions.",
      exemple: {
        consigne: "Construire l’explication orale du mouvement 2 (v. 7-8).",
        etapes: [
          { titre: "1. J’annonce l’idée du mouvement", texte: "« Aux vers 7 et 8, le poète interrompt la description pour exprimer sa pitié. »" },
          { titre: "2. J’avance dans l’ordre du texte", texte: "« D’abord, le tiret et l’exclamation… Ensuite, le rythme ternaire… Enfin, l’apostrophe à la Nature… »" },
          { titre: "3. Je relie chaque procédé au sens", texte: "Pour chaque citation : citer, nommer, interpréter." },
          { titre: "4. Je termine par une transition", texte: "« Dans les tercets, Rimbaud montre que Dieu, lui, ne s’intéresse pas à cette souffrance. »" }
        ],
        reponse: "Idée du mouvement → analyses dans l’ordre, avec des connecteurs → transition."
      },
      items: [
        { niveau: 1, type: "multi", consigne: "Quels connecteurs aident à avancer dans une explication orale ? (plusieurs réponses)", options: ["D’abord", "Ensuite", "De plus", "Enfin", "Genre"], bonnes: [0, 1, 2, 3], correction: "« D’abord, ensuite, de plus, enfin » marquent la progression. « Genre » est familier." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre l’explication du mouvement 1 (v. 1-6).", elements: ["« Tandis que » : la subordonnée de temps.", "« les crachats rouges de la mitraille » : métaphore et hypallage.", "« Sifflent » : le bruit des balles.", "« près du Roi qui les raille » : le Roi se moque.", "« Croulent les bataillons » : les soldats tombent.", "« un tas fumant » : les morts deviennent des objets."], correction: "L’explication linéaire suit l’ordre du texte, vers après vers." },
        { niveau: 2, type: "qcm", consigne: "Quelle transition convient entre le mouvement 3 et le mouvement 4 ?", options: ["« Dieu dort. Mais au dernier tercet, quelque chose le réveille : l’argent. »", "« Je passe au dernier tercet. »", "« Le poème est fini. »", "« Il y a beaucoup de figures de style. »"], bonne: 0, correction: "Une bonne transition résume l’idée précédente et annonce la suivante." },
        { niveau: 3, type: "redaction", consigne: "Rédige l’explication complète du mouvement 3 (v. 9-11), comme tu la dirais à l’oral (5 à 7 phrases).", aide: ["Annonce l’idée : un Dieu indifférent.", "v. 9 : présentatif, article « un », « qui rit » (lien avec le Roi).", "v. 9-10 : énumération, champ lexical de la richesse.", "v. 11 : allitération en [s], Dieu s’endort.", "Termine par une transition."], modele: "Dans le premier tercet, Rimbaud montre l’indifférence de Dieu. D’abord, le présentatif « Il est un Dieu » et l’article indéfini « un » montrent que le poète ne respecte pas Dieu. Ensuite, Dieu « rit », comme le Roi « raille » au vers 3 : le pouvoir et la religion ont la même attitude moqueuse. De plus, l’énumération des « nappes damassées », de « l’encens » et des « grands calices d’or » forme un champ lexical de la richesse : Dieu vit dans le luxe des églises. Enfin, l’allitération en [s] du vers 11 crée une impression de calme : Dieu s’endort pendant que les hommes meurent. Mais au dernier tercet, quelque chose va le réveiller.", criteres: ["J’ai annoncé l’idée.", "J’ai suivi l’ordre des vers.", "J’ai utilisé des connecteurs.", "J’ai expliqué chaque procédé.", "J’ai fini par une transition."] }
      ]
    },
    {
      id: "intro-conclusion",
      titre: "Introduction et conclusion",
      critere: "Explication : clarté du projet et bilan (8 points)",
      objectif: "Construire une introduction complète et une conclusion qui répond à la problématique.",
      exemple: {
        consigne: "Construire la conclusion.",
        etapes: [
          { titre: "1. Je rappelle la problématique", texte: "Comment Rimbaud dénonce-t-il à la fois la guerre et la religion ?" },
          { titre: "2. Je réponds en reprenant les mouvements", texte: "Massacre et Roi moqueur → pitié pour les morts → Dieu indifférent → Dieu cupide." },
          { titre: "3. Je relie au parcours", texte: "Révolte contre deux autorités, sonnet classique utilisé pour critiquer." },
          { titre: "4. J’ouvre", texte: "Voltaire, Candide, chapitre 3 : la « boucherie héroïque »." }
        ],
        reponse: "Rappel de la question → réponse en résumant les mouvements → lien avec le parcours → ouverture."
      },
      items: [
        { niveau: 1, type: "multi", consigne: "Que doit contenir l’introduction ? (plusieurs réponses)", options: ["L’auteur et l’œuvre", "Le contexte", "La problématique", "L’annonce des mouvements", "L’analyse détaillée du dernier vers"], bonnes: [0, 1, 2, 3], correction: "L’introduction présente, situe, pose la question et annonce le plan. L’analyse détaillée vient ensuite." },
        { niveau: 2, type: "qcm", consigne: "Quelle ouverture est la plus pertinente ?", options: ["Le chapitre 3 de Candide, où Voltaire critique aussi la guerre et les rois qui font chanter des chants religieux après la bataille.", "J’ai trouvé ce poème triste.", "Rimbaud est mort à 37 ans.", "Il y a beaucoup de sonnets dans la poésie."], bonne: 0, correction: "Une ouverture rapproche le texte d’une autre œuvre qui traite le même sujet. Un avis personnel ou une anecdote sans lien n’est pas une ouverture." },
        { niveau: 3, type: "redaction", consigne: "Rédige la conclusion complète (bilan + ouverture) en 5 à 6 phrases.", aide: ["Reprends la problématique.", "Résume les quatre mouvements.", "Relie au parcours « Émancipations créatrices ».", "Propose une ouverture."], modele: "Pour conclure, Rimbaud dénonce dans ce sonnet la guerre et la religion. Les quatrains décrivent un massacre dont le Roi se moque. Aux vers 7 et 8, le poète exprime sa pitié pour les morts. Les tercets montrent un Dieu riche et indifférent, qui se réveille seulement pour recevoir l’argent des mères pauvres. Rimbaud se libère ainsi de deux autorités et utilise la forme classique du sonnet pour exprimer sa révolte. On peut rapprocher ce poème du chapitre 3 de Candide, où Voltaire critique lui aussi la guerre et la religion qui la soutient.", criteres: ["J’ai rappelé la problématique.", "J’ai résumé les mouvements.", "J’ai fait le lien avec le parcours.", "J’ai proposé une ouverture justifiée."] }
      ]
    },
    {
      id: "grammaire",
      titre: "La question de grammaire",
      critere: "Question de grammaire (2 points)",
      objectif: "Analyser une phrase courte du texte selon les notions du programme de première (négation, subordonnées, interrogation…).",
      exemple: {
        consigne: "Analyser la proposition « Tandis que les crachats rouges de la mitraille / Sifflent tout le jour par l’infini du ciel bleu » (v. 1-2).",
        etapes: [
          { titre: "1. Je repère le mot qui introduit la proposition", texte: "« Tandis que » est une locution conjonctive de subordination." },
          { titre: "2. Je trouve le verbe et le sujet", texte: "Le verbe conjugué est « Sifflent ». Son sujet est « les crachats rouges de la mitraille »." },
          { titre: "3. Je donne la nature et la fonction", texte: "C’est une subordonnée circonstancielle de temps. Elle est complément circonstanciel de temps de la principale « Il est un Dieu » (v. 9)." },
          { titre: "4. Je relie au sens", texte: "Elle exprime la simultanéité : les deux actions se passent en même temps. La guerre et le rire de Dieu sont simultanés." }
        ],
        reponse: "Subordonnée circonstancielle de temps, introduite par « tandis que », complément circonstanciel de temps de la principale « Il est un Dieu ». Elle exprime la simultanéité."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Dans « Il est un Dieu, qui rit aux nappes damassées », la proposition « qui rit… » est…", options: ["une subordonnée relative", "une subordonnée conjonctive complétive", "une subordonnée circonstancielle de cause", "une proposition indépendante"], bonne: 0, correction: "Elle est introduite par le pronom relatif « qui », qui reprend l’antécédent « Dieu ». C’est une subordonnée relative." },
        { niveau: 2, type: "qcm", consigne: "Dans « quand des mères […] / Lui donnent un gros sou », la proposition introduite par « quand » exprime…", options: ["le temps", "la cause", "le but", "la condition"], bonne: 0, correction: "« Quand » est une conjonction de subordination de temps. La proposition est une subordonnée circonstancielle de temps." },
        { niveau: 2, type: "multi", consigne: "Au vers 4, « Croulent les bataillons en masse dans le feu » : quelles affirmations sont justes ? (plusieurs réponses)", options: ["Le sujet « les bataillons » est placé après le verbe", "« dans le feu » est un complément circonstanciel de lieu", "« Croulent » est conjugué au présent de l’indicatif", "« les bataillons » est complément d’objet direct"], bonnes: [0, 1, 2], correction: "Le sujet est inversé. « Dans le feu » indique le lieu. « Croulent » est au présent. « Crouler » n’a pas de COD : « les bataillons » est le sujet." },
        { niveau: 3, type: "redaction", consigne: "Transforme « Dieu se réveille » en phrase négative de trois façons différentes (négation totale, avec « jamais », avec « ne… que »). Nomme chaque négation.", aide: ["Négation totale : ne… pas.", "Négation partielle de temps : ne… jamais.", "Négation restrictive : ne… que (= seulement)."], modele: "Négation totale : « Dieu ne se réveille pas. » Négation partielle portant sur le temps : « Dieu ne se réveille jamais. » Négation restrictive : « Dieu ne se réveille que pour l’argent. » (= Dieu se réveille seulement pour l’argent).", criteres: ["J’ai fait une négation totale.", "J’ai utilisé « ne… jamais ».", "J’ai utilisé « ne… que » et j’ai expliqué son sens."] }
      ]
    },
    {
      id: "entretien",
      titre: "Préparer l’entretien",
      critere: "Deuxième partie : présentation de l’œuvre et entretien (8 points)",
      objectif: "Réagir aux questions de l’examinateur, faire des liens avec le recueil, le parcours et les arts.",
      exemple: {
        consigne: "Répondre à : « Qui est le Roi dans ce poème ? »",
        etapes: [
          { titre: "1. Je donne le fait historique", texte: "En 1870, la France a un empereur, Napoléon III." },
          { titre: "2. J’explique le choix du mot", texte: "Le mot « Roi » permet de critiquer tous les chefs qui envoient les hommes à la guerre." },
          { titre: "3. J’ajoute une hypothèse", texte: "Il permet peut-être aussi d’éviter la censure." }
        ],
        reponse: "Fait → explication → hypothèse."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quel autre poème du Cahier de Douai dénonce aussi la guerre de 1870 ?", options: ["« Le Dormeur du val »", "« Roman »", "« Ma Bohème »", "« Première soirée »"], bonne: 0, correction: "« Le Dormeur du val » montre un jeune soldat mort dans la nature. « Roman », « Ma Bohème » et « Première soirée » parlent de l’amour, de la liberté et du voyage." },
        { niveau: 2, type: "associer", consigne: "Associe chaque œuvre à son lien avec le poème.", paires: [["Voltaire, Candide, chapitre 3", "Une bataille appelée « boucherie héroïque », suivie de chants religieux"], ["Goya, Les Désastres de la guerre", "Des gravures qui montrent la guerre sans gloire"], ["Picasso, Guernica", "Une mère qui crie en tenant son enfant mort"], ["Rimbaud, « Le Dormeur du val »", "Un seul soldat mort, décrit avec douceur"]], correction: "Chaque lien doit être justifié par un élément précis du poème : la bataille, les morts, les mères, la critique de la religion." },
        { niveau: 3, type: "redaction", consigne: "Réponds à l’oral (4 à 6 phrases) : « En quoi ce poème illustre-t-il le parcours Émancipations créatrices ? »", aide: ["Définis l’émancipation.", "Contre quelles autorités Rimbaud se révolte-t-il ?", "Que fait-il de la forme du sonnet ?", "Que crée cette révolte ?"], modele: "S’émanciper, c’est se libérer d’une autorité. Dans « Le Mal », Rimbaud se révolte contre deux autorités : le pouvoir politique, représenté par le Roi, et la religion, représentée par Dieu. Il garde la forme classique du sonnet, mais ses quatrains n’ont pas les mêmes rimes et il emploie des mots vulgaires comme « crachats ». Il utilise la structure du sonnet pour opposer la guerre, dans les quatrains, et Dieu, dans les tercets. Sa révolte crée donc un poème nouveau : un sonnet qui sert à accuser.", criteres: ["J’ai défini l’émancipation.", "J’ai nommé les deux autorités critiquées.", "J’ai parlé de la forme du sonnet.", "J’ai dit ce que cette libération crée."] }
      ]
    }
  ]
});
