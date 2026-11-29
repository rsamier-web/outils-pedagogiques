/* =====================================================================
   Analyse linéaire · Rimbaud, « Le Dormeur du val » (octobre 1870)
   Fichier de données : il est lu par l'application (app.js)
   et par le générateur de fiche Markdown (outils/generer_fiche.mjs).

   Petit balisage utilisable dans tous les textes :
     **gras**            *italique*
     [[id]]              mot du glossaire (affiché tel quel)
     [[id|texte]]        mot du glossaire, avec un autre texte affiché
   ===================================================================== */

AL_ENREGISTRER({
  id: "dormeur-du-val",
  numero: 1,
  titre: "Le Dormeur du val",
  auteur: "Arthur Rimbaud",
  date: "octobre 1870",
  oeuvre: "Cahier de Douai (1870)",
  objetEtude: {
    titre: "La poésie du XIXe siècle au XXIe siècle",
    enjeu: "Lire un recueil de poésie en entier et comprendre comment un poète travaille la langue : le rythme, les images, les sons et les formes. Il s’agit aussi de voir comment la poésie, du romantisme à aujourd’hui, invente une manière neuve de regarder le monde."
  },
  parcours: {
    titre: "Émancipations créatrices",
    oeuvre: "Arthur Rimbaud, Cahier de Douai",
    enjeu: "Le mot « émancipation » veut dire « se libérer d’une autorité ». En 1870, le jeune Rimbaud veut se libérer de beaucoup de choses : de sa mère, de sa petite ville de Charleville, de l’école, de la religion, du pouvoir de Napoléon III et des règles de la poésie classique. Le parcours montre que cette libération est « créatrice » : elle ne détruit pas seulement, elle produit une œuvre nouvelle. Rimbaud garde souvent les formes anciennes, comme le sonnet et l’alexandrin, mais il les fait bouger de l’intérieur pour dire ce que personne n’avait dit ainsi."
  },

  /* ---------- Le texte ---------- */
  forme: "vers",
  texte: [
    { strophe: "Premier quatrain", vers: [
      "C’est un trou de verdure où chante une rivière",
      "Accrochant follement aux herbes des haillons",
      "D’argent ; où le soleil, de la montagne fière,",
      "Luit : c’est un petit val qui mousse de rayons."
    ]},
    { strophe: "Second quatrain", vers: [
      "Un soldat jeune, bouche ouverte, tête nue,",
      "Et la nuque baignant dans le frais cresson bleu,",
      "Dort ; il est étendu dans l’herbe, sous la nue,",
      "Pâle dans son lit vert où la lumière pleut."
    ]},
    { strophe: "Premier tercet", vers: [
      "Les pieds dans les glaïeuls, il dort. Souriant comme",
      "Sourirait un enfant malade, il fait un somme :",
      "Nature, berce-le chaudement : il a froid."
    ]},
    { strophe: "Second tercet", vers: [
      "Les parfums ne font pas frissonner sa narine ;",
      "Il dort dans le soleil, la main sur sa poitrine",
      "Tranquille. Il a deux trous rouges au côté droit."
    ]}
  ],
  signature: "Arthur Rimbaud, octobre 1870",

  /* ---------- Lecture à voix haute (2 points à l’oral) ---------- */
  lecture: [
    "Lis lentement et avec un ton calme, presque doux : le poème doit sembler paisible jusqu’au dernier vers. Ne dramatise pas trop tôt.",
    "Respecte les 12 syllabes. « Souriant » se prononce en trois syllabes : sou-ri-ant (c’est une [[dierese]]). « Glaïeuls » se dit gla-ïeuls.",
    "Fais une vraie pause après « Dort ; » (v. 7) et après « Tranquille. » (v. 14). Ces mots isolés sont des [[rejet|rejets]] : le silence qui suit est important.",
    "Ralentis sur le dernier vers et dis « deux trous rouges au côté droit » d’une voix neutre, sans crier : la neutralité rend la chute plus forte.",
    "Fais la liaison « rouges‿au » : on entend rou-ge-z-au. Les deux « nue » (v. 5 et 7) se prononcent pareil, ils riment ensemble."
  ],

  /* ---------- Introduction (à dire) ---------- */
  introduction: {
    accroche: "En 1870, la France entre en guerre contre la Prusse. Des milliers de jeunes gens partent au combat, et beaucoup n’en reviennent pas. Un poète de seize ans va parler de cette guerre d’une manière très surprenante : sans montrer de bataille, sans un seul cri.",
    auteur: "Ce poète, c’est **Arthur Rimbaud**. Il est né en 1854 à Charleville, dans les Ardennes. C’est un élève brillant, premier de sa classe, mais il étouffe dans sa petite ville et sous l’autorité de sa mère. En 1870, il fugue plusieurs fois.",
    oeuvre: "Pendant ses séjours à Douai, en septembre et en octobre 1870, il recopie vingt-deux poèmes pour le poète Paul Demeny. C’est ce qu’on appelle aujourd’hui le ***Cahier de Douai***. Le premier ensemble compte quinze poèmes. Le second, écrit en octobre pendant sa fugue, réunit sept [[sonnet|sonnets]] : « Le Dormeur du val » en fait partie.",
    contexte: "La guerre franco-prussienne a été déclarée en juillet 1870. Elle tourne vite au désastre : le 2 septembre, l’armée française est battue à Sedan, tout près de chez Rimbaud, et l’empereur Napoléon III est fait prisonnier. La République est proclamée, mais la guerre continue.",
    situation: "À première vue, le poème est un tableau paisible : un jeune soldat dort dans un petit vallon plein de lumière. Mais le dernier vers renverse tout : le soldat est mort. On comprend alors que le poème est une dénonciation de la guerre.",
    problematique: "Comment Rimbaud transforme-t-il un tableau de nature lumineux en une dénonciation silencieuse de la guerre ?",
    variante: "Autre formulation possible, proche de celle vue en classe : en quoi ce sonnet s’inscrit-il dans la tradition tout en la renouvelant ?",
    annonce: "Je suivrai les quatre strophes du sonnet. Dans le premier quatrain, Rimbaud peint **une nature pleine de vie**. Dans le second, il fait **le portrait d’un jeune soldat qui semble dormir paisiblement**. Le premier tercet montre **un dernier sourire**, déjà inquiétant. Enfin, le second tercet révèle **un sommeil sans lendemain**."
  },

  /* ---------- Les mouvements ---------- */
  mouvements: [
    {
      titre: "Une nature vivante",
      sousTitre: "Un tableau impressionniste",
      vers: [1, 4],
      idee: "Le poète peint un paysage plein de lumière, de musique et de mouvement. C’est un lieu idéal, un [[locus-amoenus]].",
      points: [
        {
          citation: "C’est un trou de verdure",
          vers: [1],
          procedes: ["Présentatif", "Champ lexical de la nature"],
          texte: "Le poème s’ouvre sur un [[presentatif]] : « C’est un trou de verdure ». Le poète nous montre le paysage du doigt, comme un guide devant un tableau. Le mot « trou » désigne un creux protégé, un petit coin caché dans la nature. Mais gardons ce mot en tête : à la fin du poème, il reviendra d’une manière terrible. Tout de suite, le [[champ-lexical]] de la nature domine : « verdure », « rivière », « herbes », « montagne », « val »."
        },
        {
          citation: "où chante une rivière",
          vers: [1],
          procedes: ["Personnification", "Synesthésie"],
          texte: "La rivière « chante » : c’est une [[personnification]]. La nature n’est pas un simple décor, elle est vivante. Le poème commence donc par une image, puis par un son : on voit le paysage et on l’entend en même temps. Ce mélange des sens s’appelle une [[synesthesie]]. Dès le premier vers, la poésie devient musique."
        },
        {
          citation: "Accrochant follement aux herbes des haillons / D’argent",
          vers: [2, 3],
          procedes: ["Métaphore", "Enjambement et rejet", "Adverbe"],
          texte: "L’adverbe « follement » rend la rivière joyeuse, presque folle de vie. Les « haillons d’argent » sont une [[metaphore]] : ce sont les reflets du soleil sur l’eau, accrochés aux herbes. L’image est surprenante, car elle réunit un mot pauvre, « haillons », des vêtements déchirés, et un mot précieux, « argent ». Grâce à l’[[enjambement]], « D’argent » est rejeté au début du vers 3 : c’est un [[rejet]], qui fait briller la couleur. On peut aussi relire « haillons » après la chute : ces lambeaux annoncent peut-être l’uniforme déchiré du soldat."
        },
        {
          citation: "où le soleil, de la montagne fière, / Luit",
          vers: [3, 4],
          procedes: ["Personnification", "Rejet"],
          texte: "La montagne est « fière » : encore une personnification. Le verbe « Luit » est placé en rejet, seul au début du vers 4. Il éclate comme un rayon de lumière. Remarquez aussi que tout le quatrain forme une seule longue phrase, avec deux propositions qui commencent par « où ». La phrase déborde, comme la vie qui déborde dans ce paysage."
        },
        {
          citation: "c’est un petit val qui mousse de rayons",
          vers: [4],
          procedes: ["Métaphore", "Synesthésie", "Reprise du présentatif"],
          texte: "Le présentatif revient : « c’est un petit val ». Le quatrain est donc construit comme un cadre, qui s’ouvre et se ferme sur « c’est ». L’adjectif « petit » apporte de la tendresse. La métaphore « mousse de rayons » transforme la lumière en mousse, comme les bulles du champagne : la lumière devient presque une matière qu’on pourrait toucher. Enfin, le regard descend du soleil et de la montagne jusqu’au fond du val, comme une caméra qui zoome. Il nous conduit vers le personnage."
        },
        {
          citation: "Tout le quatrain",
          vers: [1, 2, 3, 4],
          procedes: ["Impressionnisme", "Allitération et assonance"],
          texte: "Ce paysage fait penser à un tableau [[impressionnisme|impressionniste]] : des reflets, des touches de lumière, des sensations plutôt qu’une description précise. Pourtant, le mot « impressionnisme » n’existe pas encore : il naîtra en 1874. Rimbaud est en quelque sorte impressionniste avant l’heure. La musique des sons accompagne l’image : le son [r] coule comme l’eau (« verdure », « rivière », « herbes »), et l’[[assonance]] en [ɑ̃] résonne dans « chante », « accrochant », « argent »."
        }
      ],
      transition: "Ce paysage idéal n’est pourtant qu’un décor. Le regard est descendu jusqu’au fond du val : il va maintenant découvrir un personnage."
    },
    {
      titre: "Une jeunesse apaisée… en apparence",
      sousTitre: "Le portrait du soldat",
      vers: [5, 8],
      idee: "Le soldat apparaît : il semble dormir, mais des détails inquiétants se glissent dans le portrait.",
      points: [
        {
          citation: "Un soldat jeune",
          vers: [5],
          procedes: ["Inversion de l’adjectif", "Article indéfini"],
          texte: "D’habitude, on dit « un jeune soldat ». Rimbaud écrit « un soldat jeune » : l’adjectif placé après le nom est mis en valeur. Le mot le plus important, c’est la jeunesse. L’article indéfini « un » rend le soldat anonyme : il n’a pas de nom, il peut représenter tous les jeunes gens envoyés à la guerre."
        },
        {
          citation: "bouche ouverte, tête nue",
          vers: [5],
          procedes: ["Juxtaposition", "Rythme haché"],
          texte: "Le portrait est fait de petits groupes de mots posés les uns à côté des autres, sans verbe : c’est une [[juxtaposition]]. On dirait les touches d’un peintre. Le [[rythme]] est haché. Les détails sont ambigus : une « bouche ouverte » peut être celle d’un dormeur… ou d’un mort. La « tête nue » montre que le soldat a perdu son képi, et qu’il est sans protection."
        },
        {
          citation: "Et la nuque baignant dans le frais cresson bleu",
          vers: [6],
          procedes: ["Couleur inattendue", "Double sens"],
          texte: "Le corps se fond dans la nature : la nuque « baigne » dans le cresson, une plante qui pousse dans l’eau. Le cresson est vert, mais Rimbaud le dit « bleu ». C’est le reflet du ciel, comme les ombres colorées des peintres impressionnistes. L’adjectif « frais » est agréable… mais il annonce aussi le froid du corps."
        },
        {
          citation: "Dort ;",
          vers: [7],
          procedes: ["Rejet", "Monosyllabe"],
          texte: "Après deux vers de description, le verbe arrive enfin, en rejet au début du vers 7 : « Dort ; ». C’est un mot d’une seule syllabe, suivi d’un point-virgule. Il est fortement mis en valeur. Le poète insiste sur le sommeil, et ce verbe va revenir plusieurs fois : son insistance finit par paraître suspecte."
        },
        {
          citation: "il est étendu dans l’herbe, sous la nue",
          vers: [7],
          procedes: ["Double sens", "Rime homonyme"],
          texte: "« Étendu » décrit la position d’un dormeur, mais c’est aussi le mot qu’on emploie pour un corps sans vie. « La nue » est un mot poétique qui désigne les nuages, le ciel. Il rime avec « tête nue » au vers 5 : c’est le même mot avec un autre sens, une [[rime-homonyme]]. Ce jeu sonore relie le soldat et le ciel immense au-dessus de lui."
        },
        {
          citation: "Pâle dans son lit vert où la lumière pleut",
          vers: [8],
          procedes: ["Antithèse", "Métaphore", "Synesthésie"],
          texte: "« Pâle », placé en tête du vers, est le premier vrai signe inquiétant : c’est la couleur de la maladie et de la mort. Il s’oppose au « vert » de la nature : c’est une [[antithese]]. Le « lit vert » est une métaphore de l’herbe, mais un lit où l’on ne se réveille pas fait aussi penser à une tombe. Enfin, « la lumière pleut » associe le soleil et la pluie : c’est une image étonnante, une synesthésie. La lumière tombe doucement sur lui comme une caresse, ou comme des larmes."
        }
      ],
      transition: "Le second quatrain installe donc un dormeur paisible, mais des détails troublent déjà le tableau : la pâleur, le corps étendu, la fraîcheur. Les tercets vont accélérer ce trouble."
    },
    {
      titre: "Un dernier sourire",
      sousTitre: "Les signes se multiplient",
      vers: [9, 11],
      idee: "Le poète insiste sur le sommeil, mais il parle de maladie et de froid. Sa voix devient une prière à la Nature.",
      points: [
        {
          citation: "Les pieds dans les glaïeuls, il dort.",
          vers: [9],
          procedes: ["Symbole", "Répétition"],
          texte: "Les glaïeuls sont des fleurs. Leur nom vient du latin *gladius*, qui veut dire « épée » : c’est une fleur au nom guerrier, et une fleur qu’on dépose souvent sur les tombes. « Il dort » revient : c’est la deuxième fois. À force de répéter le mot sommeil, le poète semble vouloir nous convaincre, et nous commençons à douter."
        },
        {
          citation: "Souriant comme / Sourirait un enfant malade",
          vers: [9, 10],
          procedes: ["Comparaison", "Polyptote", "Rejet", "Registre pathétique"],
          texte: "Voici une [[comparaison]] : le soldat sourit « comme / Sourirait un enfant malade ». Le verbe est repris sous deux formes, « souriant » et « sourirait » : c’est un [[polyptote]]. Le [[conditionnel]] « sourirait » place la scène dans l’imaginaire. Surtout, le mot « malade » est le premier signe clair : le soldat n’est pas en bonne santé. Il est comparé à un enfant, innocent et fragile. Le poème touche notre pitié : c’est le [[registre-pathetique|registre pathétique]]."
        },
        {
          citation: "il fait un somme",
          vers: [10],
          procedes: ["Euphémisme", "Langage familier"],
          texte: "« Faire un somme », c’est faire une petite sieste. L’expression est familière et douce. C’est un [[euphemisme]] : le poète adoucit une réalité terrible avec des mots légers."
        },
        {
          citation: "Nature, berce-le chaudement : il a froid.",
          vers: [11],
          procedes: ["Apostrophe", "Personnification", "Impératif", "Antithèse"],
          texte: "Pour la première fois, le poète parle directement : « Nature, berce-le ». C’est une [[apostrophe]]. La majuscule fait de la Nature une personne, une mère qui berce son enfant. L’[[imperatif]] sonne comme une prière. Puis tombe une phrase très courte : « il a froid ». Avoir froid en plein soleil, ce n’est pas normal. L’antithèse entre « chaudement » et « froid » fait comprendre ce que le poète n’ose pas dire : c’est le froid d’un corps sans vie. On entend ici l’émotion du poète, sa compassion : c’est un moment [[registre-lyrique|lyrique]]."
        }
      ],
      transition: "Le poète a presque tout dit, sans jamais dire le mot « mort ». Le dernier tercet va lever le voile."
    },
    {
      titre: "Un sommeil sans lendemain",
      sousTitre: "La chute",
      vers: [12, 14],
      idee: "Les sens du soldat ne fonctionnent plus, puis le dernier vers révèle la vérité : il a été tué.",
      points: [
        {
          citation: "Les parfums ne font pas frissonner sa narine",
          vers: [12],
          procedes: ["Négation", "Allitération", "Antithèse"],
          texte: "C’est la première phrase négative du poème : « ne font pas ». Autour de lui, la nature est pleine de parfums, mais le soldat ne sent plus rien. L’[[alliteration]] en [f] et en [r], dans « parfums », « font », « frissonner », fait entendre un souffle, un frisson… justement celui qu’il n’a plus. Le gros plan sur la « narine », un détail très concret, montre que la respiration s’est arrêtée."
        },
        {
          citation: "Il dort dans le soleil, la main sur sa poitrine",
          vers: [13],
          procedes: ["Répétition", "Antithèse"],
          texte: "« Il dort » revient pour la troisième fois. Il est « dans le soleil », et pourtant il a froid. Le geste « la main sur sa poitrine » paraît naturel, mais on peut aussi y voir le geste d’un blessé qui presse sa plaie."
        },
        {
          citation: "Tranquille.",
          vers: [14],
          procedes: ["Rejet", "Phrase très brève"],
          texte: "L’adjectif « Tranquille » est rejeté au début du dernier vers et suivi d’un point. C’est la dernière image de calme, un instant de silence juste avant la révélation."
        },
        {
          citation: "Il a deux trous rouges au côté droit.",
          vers: [14],
          procedes: ["Chute (pointe)", "Euphémisme", "Couleur", "Césure"],
          texte: "Voici la [[pointe|pointe]], la chute du sonnet. La phrase est simple, sans aucun adjectif émouvant : c’est un constat, presque comme dans un rapport médical. Cette neutralité rend la vérité encore plus violente. « Deux trous rouges », ce sont deux impacts de balles : le poète dit moins pour faire comprendre plus. La [[cesure]] coupe le vers après « trous » : le mot « rouges » éclate au début du second [[hemistiche]]. C’est la seule couleur chaude du poème, celle du sang, au milieu du vert, du bleu et de l’argent. Les sons [t], [d] et [r] claquent sèchement, comme des coups de feu."
        },
        {
          citation: "deux trous… trou de verdure",
          vers: [1, 14],
          procedes: ["Écho", "Relecture"],
          texte: "Le mot « trou » répond au premier vers : le « trou de verdure » devient une tombe, et le soldat lui-même est troué. Le poème forme une boucle. On comprend qu’il faut tout relire : chaque signe de sommeil était un signe de mort, et le titre « Le Dormeur » était lui-même un euphémisme. On peut aussi penser au Christ, blessé au côté sur la croix : le soldat apparaît comme une victime innocente."
        },
        {
          citation: "Le silence du poème",
          vers: [12, 13, 14],
          procedes: ["Implicite", "Dénonciation"],
          texte: "Rimbaud ne dit jamais « la guerre est horrible ». Il n’y a ni drapeau, ni ennemi, ni héros : c’est tout le contraire d’un poème [[epopee|épique]] qui chanterait la gloire. Le poète montre, et c’est le lecteur qui conclut. Cette dénonciation par l’[[implicite]] est plus forte qu’un long discours."
        }
      ],
      transition: ""
    }
  ],

  /* ---------- Conclusion ---------- */
  conclusion: {
    bilan: "Pour conclure, Rimbaud construit un tableau lumineux, presque impressionniste, plein de couleurs et de musique. Puis il y glisse peu à peu des signes inquiétants : « pâle », « malade », « il a froid ». La chute du dernier vers révèle la mort du soldat et oblige à relire tout le poème. Ainsi, le contraste entre la beauté de la nature et la mort d’un jeune homme dénonce la guerre sans un cri. Le poème montre aussi l’émancipation créatrice de Rimbaud : il garde la forme classique du sonnet et de l’alexandrin, mais il la libère avec des rejets, des quatrains sur des rimes différentes, des mots simples et des images nouvelles.",
    ouverture: "On peut rapprocher ce sonnet d’un poème de Victor Hugo, que Rimbaud admirait : « Souvenir de la nuit du 4 », dans *Les Châtiments* (1853). Hugo y dénonce lui aussi la violence du régime de Napoléon III, à travers la mort d’un enfant. Le poème commence par ce vers : « L’enfant avait reçu deux balles dans la tête. » Chez Hugo, la douleur s’exprime ouvertement. Chez Rimbaud, tout passe par le silence et la surprise."
  },

  /* ---------- Préparer l’entretien ---------- */
  entretien: [
    {
      question: "Pourquoi ce poème appartient-il au parcours « Émancipations créatrices » ?",
      reponse: "Parce que Rimbaud se libère de deux façons. D’abord dans la forme : il garde le sonnet en alexandrins, mais il multiplie les rejets (« Luit », « Dort », « Tranquille »), et ses deux quatrains n’ont pas les mêmes rimes, alors que la règle classique l’exigeait. Ensuite dans le regard : il refuse le discours officiel qui glorifie la guerre et montre une victime anonyme. Sa libération produit une forme nouvelle : une dénonciation par la surprise."
    },
    {
      question: "Rimbaud est-il un poète engagé ?",
      reponse: "Oui, à sa manière. Dans le Cahier de Douai, plusieurs poèmes attaquent la guerre et Napoléon III : « Le Mal », « Rages de Césars », « L’Éclatante Victoire de Sarrebrück ». Mais ici, l’engagement passe par l’implicite : le poète ne juge pas, il montre, et il laisse le lecteur conclure."
    },
    {
      question: "Pourquoi peut-on parler d’impressionnisme ?",
      reponse: "Parce que le poème peint des sensations et des reflets plutôt qu’un paysage précis : les « haillons d’argent » sur l’eau, la lumière qui « mousse », le « cresson bleu » qui reflète le ciel. Monet et Renoir peignaient alors les reflets de l’eau par petites touches. Attention cependant : le mot « impressionnisme » n’apparaît qu’en 1874. On dira donc que Rimbaud est « impressionniste avant l’heure »."
    },
    {
      question: "Quel lien peut-on faire avec la musique ?",
      reponse: "Le poème est très musical : la rivière « chante », les allitérations et les assonances créent une mélodie, et le vers 11 ressemble à une berceuse. On peut penser à Claude Debussy, qu’on rattache à l’impressionnisme musical : comme les peintres, il travaille les couleurs, les reflets et le flou, par exemple dans « Reflets dans l’eau ». En 1914, pendant une autre guerre, il compose une « Berceuse héroïque » en hommage aux soldats belges : une berceuse pour des soldats, comme chez Rimbaud."
    },
    {
      question: "Pourquoi avoir choisi le sonnet pour parler de la guerre ?",
      reponse: "Parce que le sonnet est une forme courte qui se termine par une pointe. Rimbaud s’en sert comme d’un piège : treize vers de calme, puis un dernier vers qui fait basculer le sens. La forme classique sert donc l’effet de surprise et la dénonciation."
    },
    {
      question: "Avec quel autre poème du recueil le comparer ?",
      reponse: "Avec « Le Mal », qui parle aussi des soldats morts, mais de façon violente et directe, avec une critique de la religion. Ou avec « Ma Bohème », où la nature est un refuge heureux pour le poète vagabond. Dans « Le Dormeur du val », la même nature accueille un mort."
    }
  ],

  /* ---------- Liens avec les arts ---------- */
  arts: [
    {
      titre: "La peinture impressionniste",
      texte: "Les impressionnistes peignent en plein air et cherchent à saisir la lumière d’un instant : ils posent des touches de couleur pure et peignent des ombres colorées plutôt que noires. C’est ce que fait Rimbaud avec les « haillons d’argent », le « cresson bleu » et la lumière qui « pleut ». Le nom du mouvement vient d’un article du critique Louis Leroy, en 1874, à propos du tableau de Monet *Impression, soleil levant*."
    },
    {
      titre: "Frédéric Bazille, un peintre tué en 1870",
      texte: "Le peintre Frédéric Bazille, ami de Monet et de Renoir, s’engage dans l’armée en 1870. Il est tué le 28 novembre 1870 à la bataille de Beaune-la-Rolande, à vingt-huit ans, un mois après l’écriture du poème. Ses tableaux, comme *Scène d’été*, montrent des jeunes gens dans une nature lumineuse. Son destin ressemble à celui du « soldat jeune » de Rimbaud."
    },
    {
      titre: "Claude Debussy et l’impressionnisme musical",
      texte: "Debussy (1862-1918) est souvent appelé le musicien de l’impressionnisme, même s’il n’aimait pas ce mot. Comme les peintres, il crée des couleurs, des reflets et des sons flous, par exemple dans « Reflets dans l’eau » ou « Nuages ». Il a mis en musique les poèmes de Verlaine, l’ami de Rimbaud. En novembre 1914, il compose une « Berceuse héroïque » pour rendre hommage au roi des Belges et à ses soldats. Il a choisi une berceuse plutôt qu’une marche militaire. On peut l’écouter en relisant le vers « Nature, berce-le chaudement : il a froid »."
    },
    {
      titre: "La poésie de Verlaine",
      texte: "Verlaine, que Rimbaud rencontre en 1871, cherche lui aussi à faire de la poésie une musique (« De la musique avant toute chose »). Il peint des paysages flous et changeants. Ces poètes et Debussy partagent la même recherche : suggérer plutôt que décrire."
    }
  ],

  /* ---------- Tableau des procédés ---------- */
  procedes: [
    { nom: "Présentatif", citation: "C’est un trou de verdure… c’est un petit val", vers: "1, 4", explication: "Tournure « c’est » qui présente quelque chose.", effet: "Le poète montre le paysage comme un tableau. La reprise forme un cadre autour du quatrain." },
    { nom: "Personnification", citation: "où chante une rivière ; la montagne fière", vers: "1, 3", explication: "On donne des actions ou des sentiments humains à une chose.", effet: "La nature est vivante, joyeuse, presque humaine." },
    { nom: "Synesthésie", citation: "où chante une rivière ; qui mousse de rayons ; la lumière pleut", vers: "1, 4, 8", explication: "Mélange de plusieurs sens dans une même image (vue, ouïe, toucher).", effet: "Le paysage est perçu par tous les sens : une poésie de la sensation, proche de l’impressionnisme." },
    { nom: "Métaphore", citation: "des haillons / D’argent", vers: "2-3", explication: "Image sans outil de comparaison : les reflets du soleil sur l’eau deviennent des lambeaux d’argent.", effet: "Image lumineuse et surprenante, qui unit le pauvre et le précieux. Elle annonce peut-être l’uniforme déchiré." },
    { nom: "Enjambement et rejet", citation: "haillons / D’argent ; fière, / Luit ; nue, / Dort ; poitrine / Tranquille.", vers: "2-3, 3-4, 6-7, 13-14", explication: "La phrase continue sur le vers suivant ; un mot court est rejeté au début du vers.", effet: "Les mots rejetés sont mis en valeur : la lumière (« Luit »), le sommeil (« Dort »), le calme trompeur (« Tranquille »)." },
    { nom: "Métaphore", citation: "un petit val qui mousse de rayons", vers: "4", explication: "La lumière est comparée à une mousse, comme celle du champagne.", effet: "La lumière devient presque une matière qui pétille : impression de joie et de vie." },
    { nom: "Inversion de l’adjectif", citation: "Un soldat jeune", vers: "5", explication: "L’adjectif est placé après le nom au lieu d’avant.", effet: "La jeunesse du soldat est mise en valeur : c’est l’idée essentielle." },
    { nom: "Juxtaposition", citation: "bouche ouverte, tête nue", vers: "5", explication: "Groupes de mots posés côte à côte, sans verbe ni mot de liaison.", effet: "Portrait par petites touches, comme un peintre. Les détails sont ambigus (sommeil ou mort ?)." },
    { nom: "Couleur inattendue", citation: "le frais cresson bleu", vers: "6", explication: "Le cresson, vert, est dit bleu : il reflète le ciel.", effet: "Ombre colorée à la manière impressionniste ; « frais » annonce aussi le froid." },
    { nom: "Rime homonyme", citation: "tête nue / sous la nue", vers: "5, 7", explication: "Deux mots qui se prononcent et s’écrivent pareil, mais n’ont pas le même sens, riment ensemble.", effet: "Jeu musical qui relie le soldat sans protection et le ciel au-dessus de lui." },
    { nom: "Antithèse", citation: "Pâle dans son lit vert ; chaudement / il a froid ; dans le soleil / froid", vers: "8, 11, 13", explication: "Opposition de deux idées contraires.", effet: "Le contraste entre la vie de la nature et l’état du soldat fait deviner la mort." },
    { nom: "Comparaison", citation: "Souriant comme / Sourirait un enfant malade", vers: "9-10", explication: "Rapprochement avec un outil de comparaison (« comme »).", effet: "Le soldat paraît innocent et fragile ; le mot « malade » est le premier signe clair." },
    { nom: "Polyptote", citation: "Souriant… Sourirait", vers: "9-10", explication: "Le même mot repris sous des formes différentes.", effet: "Insistance sur le sourire ; le conditionnel installe un monde imaginaire." },
    { nom: "Euphémisme", citation: "Le Dormeur ; il fait un somme ; deux trous rouges", vers: "titre, 10, 14", explication: "On adoucit une réalité dure avec des mots doux ou neutres.", effet: "La mort n’est jamais nommée : le lecteur doit la découvrir, ce qui rend la chute plus forte." },
    { nom: "Apostrophe et impératif", citation: "Nature, berce-le chaudement", vers: "11", explication: "Le poète s’adresse directement à la Nature et lui donne un ordre.", effet: "La voix du poète apparaît : une prière pleine de compassion, comme une berceuse (registre lyrique et pathétique)." },
    { nom: "Répétition", citation: "Dort ; il dort ; il dort ; il fait un somme", vers: "7, 9, 10, 13", explication: "Le même mot ou la même idée revient plusieurs fois.", effet: "L’insistance sur le sommeil devient suspecte : elle cache la mort." },
    { nom: "Négation", citation: "Les parfums ne font pas frissonner sa narine", vers: "12", explication: "Phrase négative (ne… pas), la seule du poème.", effet: "Les sens du soldat ne fonctionnent plus : il ne respire plus." },
    { nom: "Allitération", citation: "parfums… font… frissonner", vers: "12", explication: "Répétition d’un son consonne, ici [f] et [r].", effet: "On entend un souffle, un frisson : justement ce qui manque au soldat." },
    { nom: "Pointe (chute)", citation: "Il a deux trous rouges au côté droit.", vers: "14", explication: "Dernier vers du sonnet qui crée une surprise et change le sens du poème.", effet: "Révélation brutale de la mort ; le lecteur relit tout le poème autrement." },
    { nom: "Césure et couleur", citation: "deux trous // rouges", vers: "14", explication: "La pause du milieu de l’alexandrin sépare le nom et l’adjectif.", effet: "« Rouges » éclate après la pause : la seule couleur chaude, celle du sang." },
    { nom: "Écho", citation: "un trou de verdure… deux trous rouges", vers: "1, 14", explication: "Un mot du début revient à la fin.", effet: "Le poème forme une boucle : le creux de verdure devient une tombe." }
  ],

  /* ---------- Glossaire ---------- */
  glossaire: [
    // Mots du poème
    { id: "val", terme: "Val", cat: "Mots du poème", definition: "Petite vallée, creux entre des collines.", exemples: ["« C’est un petit val qui mousse de rayons » (v. 4).", "On retrouve ce mot dans l’expression « par monts et par vaux » (vaux est le pluriel de val)."] },
    { id: "verdure", terme: "Verdure", cat: "Mots du poème", definition: "Ensemble de plantes vertes, de feuillages, d’herbes.", exemples: ["« Un trou de verdure » : un coin couvert d’herbes et d’arbres.", "Au printemps, la colline se couvre de verdure."] },
    { id: "haillons", terme: "Haillons", cat: "Mots du poème", definition: "Vêtements usés et déchirés, que portent les très pauvres.", exemples: ["Le mendiant était vêtu de haillons.", "Chez Rimbaud, les « haillons d’argent » sont les reflets du soleil sur l’eau."] },
    { id: "argent-couleur", terme: "Argent (couleur)", cat: "Mots du poème", definition: "Couleur blanche et brillante, comme le métal argent.", exemples: ["La lune donnait à la mer des reflets d’argent.", "« Des haillons / D’argent » (v. 2-3)."] },
    { id: "luire", terme: "Luire (il luit)", cat: "Mots du poème", definition: "Briller, émettre ou refléter de la lumière.", exemples: ["« Le soleil […] / Luit » (v. 3-4).", "Ses yeux luisaient dans le noir."] },
    { id: "mousser", terme: "Mousser", cat: "Mots du poème", definition: "Produire de la mousse, des petites bulles (comme le savon, le champagne).", exemples: ["Le champagne mousse dans la coupe.", "« Un petit val qui mousse de rayons » : la lumière pétille."] },
    { id: "nue", terme: "Nue (la nue)", cat: "Mots du poème", definition: "Mot poétique pour désigner les nuages, le ciel. À ne pas confondre avec l’adjectif « nu, nue » (sans vêtement).", exemples: ["« Sous la nue » (v. 7) : sous le ciel.", "« Tête nue » (v. 5) : sans rien sur la tête."] },
    { id: "nuque", terme: "Nuque", cat: "Mots du poème", definition: "Arrière du cou.", exemples: ["« La nuque baignant dans le frais cresson bleu » (v. 6).", "Il sentit un courant d’air sur sa nuque."] },
    { id: "cresson", terme: "Cresson", cat: "Mots du poème", definition: "Plante verte qui pousse dans l’eau des ruisseaux ; on la mange en salade ou en soupe.", exemples: ["Une soupe de cresson.", "Le soldat a la nuque « dans le frais cresson bleu »."] },
    { id: "glaieul", terme: "Glaïeul", cat: "Mots du poème", definition: "Grande fleur aux feuilles en forme de lame. Son nom vient du latin gladius, « épée ». On l’utilise souvent pour les cérémonies et les tombes.", exemples: ["« Les pieds dans les glaïeuls » (v. 9).", "Un bouquet de glaïeuls blancs."] },
    { id: "somme", terme: "Somme (faire un somme)", cat: "Mots du poème", definition: "Court moment de sommeil, petite sieste. Expression familière.", exemples: ["Après le déjeuner, mon grand-père fait un somme.", "« Il fait un somme » (v. 10)."] },
    { id: "bercer", terme: "Bercer", cat: "Mots du poème", definition: "Balancer doucement un enfant pour l’endormir. Une berceuse est une chanson pour endormir.", exemples: ["La mère berce son bébé.", "« Nature, berce-le chaudement » (v. 11)."] },
    { id: "narine", terme: "Narine", cat: "Mots du poème", definition: "Chacune des deux ouvertures du nez, par où l’on respire et sent les odeurs.", exemples: ["« Les parfums ne font pas frissonner sa narine » (v. 12).", "Le cheval soufflait par les narines."] },
    { id: "frissonner", terme: "Frissonner", cat: "Mots du poème", definition: "Trembler légèrement (de froid, de peur, d’émotion).", exemples: ["Elle frissonna en sortant de l’eau.", "La narine du soldat ne frissonne plus : il ne respire plus."] },
    // Mots de l’analyse : versification
    { id: "sonnet", terme: "Sonnet", cat: "Versification", definition: "Poème à forme fixe de 14 vers : deux quatrains puis deux tercets. Il se termine souvent par une pointe.", exemples: ["« Le Dormeur du val » et « Ma Bohème » sont des sonnets.", "Ronsard, Du Bellay et Baudelaire ont écrit de nombreux sonnets."] },
    { id: "quatrain", terme: "Quatrain", cat: "Versification", definition: "Strophe de quatre vers.", exemples: ["Les vers 1 à 4 forment le premier quatrain.", "Un sonnet commence par deux quatrains."] },
    { id: "tercet", terme: "Tercet", cat: "Versification", definition: "Strophe de trois vers.", exemples: ["Les vers 9 à 11 forment le premier tercet.", "Un sonnet se termine par deux tercets."] },
    { id: "alexandrin", terme: "Alexandrin", cat: "Versification", definition: "Vers de douze syllabes, le vers le plus noble de la poésie française.", exemples: ["« Pâle dans son lit vert où la lumière pleut » : 12 syllabes.", "Les tragédies de Racine sont écrites en alexandrins."] },
    { id: "cesure", terme: "Césure", cat: "Versification", definition: "Pause au milieu de l’alexandrin, après la 6e syllabe. On la note //.", exemples: ["« C’est un trou de verdure // où chante une rivière ».", "« Il a deux trous // rouges au côté droit » : la césure isole « rouges »."] },
    { id: "hemistiche", terme: "Hémistiche", cat: "Versification", definition: "Chacune des deux moitiés d’un alexandrin, de part et d’autre de la césure (6 + 6 syllabes).", exemples: ["« Pâle dans son lit vert » est le premier hémistiche du vers 8.", "« où la lumière pleut » est le second."] },
    { id: "dierese", terme: "Diérèse", cat: "Versification", definition: "Prononciation en deux syllabes de deux voyelles qui se suivent et qu’on prononce d’habitude en une seule.", exemples: ["« Sou-ri-ant » (3 syllabes) au vers 9.", "« Li-on » au lieu de « lion » dans certains poèmes."] },
    { id: "e-muet", terme: "E muet", cat: "Versification", definition: "E final qui se prononce (et compte) devant une consonne, mais ne se prononce pas devant une voyelle ni en fin de vers.", exemples: ["« verdur(e) où » : le e ne compte pas (voyelle après).", "« l’her-be sous » : le e compte (consonne après)."] },
    { id: "rimes-croisees", terme: "Rimes croisées", cat: "Versification", definition: "Rimes alternées selon le schéma ABAB.", exemples: ["rivière / haillons / fière / rayons (v. 1-4).", "nue / bleu / nue / pleut (v. 5-8)."] },
    { id: "rimes-suivies", terme: "Rimes suivies (plates)", cat: "Versification", definition: "Rimes qui se suivent deux par deux : AABB.", exemples: ["comme / somme (v. 9-10).", "narine / poitrine (v. 12-13)."] },
    { id: "rime-homonyme", terme: "Rime homonyme", cat: "Versification", definition: "Rime entre deux mots qui se prononcent de la même façon mais n’ont pas le même sens.", exemples: ["« tête nue » / « sous la nue » (v. 5 et 7).", "« la mer » / « la mère »."] },
    { id: "enjambement", terme: "Enjambement", cat: "Versification", definition: "La phrase ne s’arrête pas à la fin du vers : elle continue sur le vers suivant.", exemples: ["« des haillons / D’argent » (v. 2-3).", "« Souriant comme / Sourirait un enfant malade » (v. 9-10)."] },
    { id: "rejet", terme: "Rejet", cat: "Versification", definition: "Mot (ou petit groupe de mots) court, placé au début du vers suivant après un enjambement. Il est mis en valeur.", exemples: ["« Luit » (v. 4), « Dort » (v. 7), « Tranquille » (v. 14).", "Le rejet attire l’attention, comme un mot souligné."] },
    { id: "pointe", terme: "Pointe (ou chute)", cat: "Versification", definition: "Dernier vers d’un sonnet, qui crée une surprise et éclaire tout le poème.", exemples: ["« Il a deux trous rouges au côté droit. »", "Une blague se termine aussi par une chute."] },
    { id: "rythme", terme: "Rythme", cat: "Versification", definition: "Façon dont les pauses et les groupes de mots s’enchaînent dans une phrase ou un vers (régulier, haché, ample…).", exemples: ["« bouche ouverte, tête nue » : rythme haché.", "Le premier quatrain, en une seule phrase, a un rythme ample."] },
    // Figures et procédés
    { id: "presentatif", terme: "Présentatif", cat: "Figures et procédés", definition: "Tournure qui sert à montrer, à présenter : c’est, voici, voilà, il y a.", exemples: ["« C’est un trou de verdure » (v. 1).", "Voici ma maison."] },
    { id: "champ-lexical", terme: "Champ lexical", cat: "Figures et procédés", definition: "Ensemble des mots d’un texte qui se rapportent à un même thème.", exemples: ["Champ lexical de la nature : verdure, rivière, herbes, val, cresson.", "Champ lexical du sommeil : dort, somme, lit, berce, tranquille."] },
    { id: "personnification", terme: "Personnification", cat: "Figures et procédés", definition: "Figure qui donne à une chose, une idée ou un animal des caractéristiques humaines.", exemples: ["« Une rivière » qui « chante » (v. 1).", "« Nature, berce-le » : la nature devient une mère."] },
    { id: "metaphore", terme: "Métaphore", cat: "Figures et procédés", definition: "Image qui rapproche deux réalités sans outil de comparaison.", exemples: ["« Un petit val qui mousse de rayons » : la lumière devient mousse.", "« Son lit vert » : l’herbe devient un lit."] },
    { id: "comparaison", terme: "Comparaison", cat: "Figures et procédés", definition: "Image qui rapproche deux réalités à l’aide d’un outil de comparaison (comme, tel, pareil à…).", exemples: ["« Souriant comme / Sourirait un enfant malade » (v. 9-10).", "Il est rusé comme un renard."] },
    { id: "synesthesie", terme: "Synesthésie", cat: "Figures et procédés", definition: "Image qui mélange plusieurs sens (vue, ouïe, toucher, odorat, goût).", exemples: ["« La lumière pleut » : la vue et le toucher.", "« Une rivière » qui « chante » dans un paysage qu’on voit : la vue et l’ouïe."] },
    { id: "antithese", terme: "Antithèse", cat: "Figures et procédés", definition: "Rapprochement de deux mots ou idées qui s’opposent.", exemples: ["« berce-le chaudement : il a froid » (v. 11).", "« Pâle » / « lit vert » (v. 8)."] },
    { id: "euphemisme", terme: "Euphémisme", cat: "Figures et procédés", definition: "Façon d’adoucir une réalité dure ou choquante avec des mots moins violents.", exemples: ["« Il fait un somme » pour dire qu’il est mort.", "« Il nous a quittés » au lieu de « il est mort »."] },
    { id: "polyptote", terme: "Polyptote", cat: "Figures et procédés", definition: "Répétition d’un même mot sous des formes grammaticales différentes.", exemples: ["« Souriant » / « Sourirait » (v. 9-10).", "« Je pense, tu penses, il pensait »."] },
    { id: "apostrophe", terme: "Apostrophe", cat: "Figures et procédés", definition: "Le locuteur interrompt son propos pour s’adresser directement à quelqu’un ou à quelque chose.", exemples: ["« Nature, berce-le chaudement » (v. 11).", "« Ô temps, suspends ton vol ! » (Lamartine)."] },
    { id: "imperatif", terme: "Impératif", cat: "Figures et procédés", definition: "Mode du verbe qui sert à ordonner, conseiller ou supplier.", exemples: ["« Berce-le » (v. 11) : une prière.", "« Viens ici ! »"] },
    { id: "juxtaposition", terme: "Juxtaposition", cat: "Figures et procédés", definition: "Mots, groupes ou propositions posés côte à côte, séparés par une virgule ou un point-virgule, sans mot de liaison.", exemples: ["« bouche ouverte, tête nue » (v. 5).", "« Je suis venu, j’ai vu, j’ai vaincu »."] },
    { id: "alliteration", terme: "Allitération", cat: "Figures et procédés", definition: "Répétition d’un même son consonne dans des mots proches.", exemples: ["[f] et [r] : « Les parfums ne font pas frissonner sa narine ».", "[s] : « Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine)."] },
    { id: "assonance", terme: "Assonance", cat: "Figures et procédés", definition: "Répétition d’un même son voyelle dans des mots proches.", exemples: ["[ɑ̃] : « chante », « accrochant », « argent ».", "[u] : « tout doux, tout fou »."] },
    { id: "implicite", terme: "Implicite", cat: "Figures et procédés", definition: "Ce qui n’est pas dit clairement mais que le lecteur doit comprendre (le contraire d’explicite).", exemples: ["La mort du soldat reste implicite jusqu’au dernier vers.", "« Il fait froid ici » peut vouloir dire « ferme la fenêtre »."] },
    { id: "conditionnel", terme: "Conditionnel", cat: "Figures et procédés", definition: "Mode ou temps du verbe qui exprime une possibilité, une hypothèse, l’imaginaire.", exemples: ["« Sourirait » (v. 10).", "Si j’avais le temps, je viendrais."] },
    // Registres et notions
    { id: "registre-lyrique", terme: "Registre lyrique", cat: "Registres et notions", definition: "Le texte exprime les sentiments et les émotions personnelles du poète.", exemples: ["« Nature, berce-le chaudement » : la compassion du poète.", "Les poèmes d’amour sont souvent lyriques."] },
    { id: "registre-pathetique", terme: "Registre pathétique", cat: "Registres et notions", definition: "Le texte cherche à émouvoir le lecteur, à susciter sa pitié.", exemples: ["« Un enfant malade » (v. 10).", "La mort d’un enfant dans un roman."] },
    { id: "epopee", terme: "Épique (registre)", cat: "Registres et notions", definition: "Registre qui célèbre des exploits héroïques, souvent guerriers, avec grandeur et exagération.", exemples: ["Les récits de bataille de l’Iliade sont épiques.", "« Le Dormeur du val » est tout le contraire : aucun héroïsme."] },
    { id: "locus-amoenus", terme: "Locus amoenus", cat: "Registres et notions", definition: "Expression latine (« lieu agréable ») : paysage idéal de la tradition littéraire, avec de l’eau, de l’ombre, de l’herbe et des fleurs.", exemples: ["Le val du premier quatrain est un locus amoenus.", "Le jardin d’Éden est un locus amoenus."] },
    { id: "impressionnisme", terme: "Impressionnisme", cat: "Registres et notions", definition: "Mouvement de peinture né dans les années 1870 (Monet, Renoir, Pissarro…). Les peintres travaillent en plein air et peignent la lumière et les sensations d’un instant par petites touches de couleur. Le mot apparaît en 1874. On parle aussi d’impressionnisme en musique (Debussy).", exemples: ["Monet, Impression, soleil levant.", "Rimbaud est « impressionniste avant l’heure » avec ses reflets et son « cresson bleu »."] },
    { id: "emancipation", terme: "Émancipation", cat: "Registres et notions", definition: "Fait de se libérer d’une autorité, d’une contrainte, d’une tutelle.", exemples: ["Rimbaud s’émancipe de sa mère en fuguant.", "Il s’émancipe des règles du sonnet classique."] },
    { id: "denonciation", terme: "Dénonciation", cat: "Registres et notions", definition: "Fait de montrer publiquement qu’une chose est injuste ou mauvaise, pour la condamner.", exemples: ["Le poème dénonce la guerre.", "Un journaliste dénonce un scandale."] },
    { id: "guerre-1870", terme: "Guerre franco-prussienne", cat: "Registres et notions", definition: "Guerre entre la France de Napoléon III et la Prusse (juillet 1870 – janvier 1871). La France est battue à Sedan le 2 septembre 1870 ; l’empereur est fait prisonnier.", exemples: ["Le poème est écrit en octobre 1870, en pleine guerre.", "Le peintre Bazille meurt dans cette guerre."] }
  ],

  /* ---------- Quiz (20 QCM) ---------- */
  quiz: [
    { q: "Qu’est-ce qu’un « val » ?", options: ["Une petite vallée", "Une rivière", "Une montagne", "Un champ de bataille"], bonne: 0, justification: "Un val est une petite vallée, un creux entre des collines : « un petit val qui mousse de rayons » (v. 4)." },
    { q: "Que désigne « la nue » au vers 7 ?", options: ["Le ciel, les nuages", "Le corps sans vêtement du soldat", "L’herbe", "La nuit"], bonne: 0, justification: "« La nue » est un mot poétique pour le ciel, les nuages. Il ne faut pas le confondre avec l’adjectif « nue » de « tête nue » (v. 5)." },
    { q: "De combien de vers se compose un sonnet ?", options: ["14", "12", "16", "10"], bonne: 0, justification: "Un sonnet compte 14 vers : deux quatrains (4 + 4) et deux tercets (3 + 3)." },
    { q: "Combien de syllabes compte un alexandrin ?", options: ["12", "10", "8", "14"], bonne: 0, justification: "L’alexandrin compte 12 syllabes, avec une césure après la 6e. Tous les vers du poème sont des alexandrins." },
    { q: "Comment s’appelle la pause au milieu de l’alexandrin ?", options: ["La césure", "Le rejet", "La rime", "L’hémistiche"], bonne: 0, justification: "La césure est la pause après la 6e syllabe. Les deux moitiés du vers s’appellent des hémistiches." },
    { q: "« Dort ; » au début du vers 7 est…", options: ["un rejet", "une rime", "une comparaison", "une apostrophe"], bonne: 0, justification: "La phrase commence au vers 5 et le verbe « Dort » est rejeté au début du vers 7 : c’est un rejet, qui met le mot en valeur." },
    { q: "« Une rivière » qui « chante » : quelle figure de style ?", options: ["Une personnification", "Une comparaison", "Une antithèse", "Un euphémisme"], bonne: 0, justification: "Chanter est une action humaine attribuée à une rivière : c’est une personnification." },
    { q: "Qu’est-ce qu’une synesthésie ?", options: ["Une image qui mélange plusieurs sens", "La répétition d’un son consonne", "Une opposition de deux idées", "Une phrase sans verbe"], bonne: 0, justification: "La synesthésie mélange plusieurs sens. Exemple : « la lumière pleut » (v. 8) associe la vue et le toucher." },
    { q: "Quelle est la figure dans « Souriant comme / Sourirait un enfant malade » ?", options: ["Une comparaison", "Une métaphore", "Une personnification", "Une litote"], bonne: 0, justification: "Il y a un outil de comparaison, « comme » : c’est une comparaison. (On y trouve aussi un polyptote : souriant / sourirait.)" },
    { q: "Dans « Nature, berce-le chaudement », le poète…", options: ["s’adresse directement à la Nature : c’est une apostrophe", "décrit la nature de façon neutre", "se moque de la nature", "raconte un souvenir d’enfance"], bonne: 0, justification: "Le poète interpelle la Nature : c’est une apostrophe. L’impératif « berce-le » sonne comme une prière." },
    { q: "Quelle antithèse se trouve au vers 11 ?", options: ["chaudement / froid", "Nature / soldat", "berce / dort", "vert / bleu"], bonne: 0, justification: "« Berce-le chaudement : il a froid » oppose la chaleur et le froid. Ce froid en plein soleil fait deviner la mort." },
    { q: "« Il fait un somme » pour un soldat mort : c’est…", options: ["un euphémisme", "une hyperbole", "une anaphore", "une allitération"], bonne: 0, justification: "L’euphémisme adoucit une réalité terrible : « faire un somme » (une petite sieste) remplace la mort." },
    { q: "Qu’est-ce que la « pointe » d’un sonnet ?", options: ["Le dernier vers, qui crée une surprise", "Le premier vers du poème", "Le titre du poème", "La rime la plus riche"], bonne: 0, justification: "La pointe (ou chute) est le dernier vers, qui surprend et éclaire tout le poème : « Il a deux trous rouges au côté droit »." },
    { q: "Pourquoi le « cresson bleu » fait-il penser à l’impressionnisme ?", options: ["Le cresson vert reflète le ciel : c’est une ombre colorée", "Parce que le cresson est une plante rare", "Parce que Monet peignait du cresson", "Parce que le bleu est la couleur de la guerre"], bonne: 0, justification: "Les impressionnistes peignent les reflets et les ombres colorées. Le cresson, vert, paraît bleu parce qu’il reflète le ciel." },
    { q: "En quelle année le mot « impressionnisme » apparaît-il ?", options: ["1874", "1854", "1870", "1914"], bonne: 0, justification: "Le mot apparaît en 1874, après le tableau de Monet Impression, soleil levant. Le poème date de 1870 : Rimbaud est « impressionniste avant l’heure »." },
    { q: "Dans « Les parfums ne font pas frissonner sa narine », la répétition des sons [f] et [r] est…", options: ["une allitération", "une assonance", "une rime", "une césure"], bonne: 0, justification: "On répète des sons consonnes : c’est une allitération. Les sons évoquent un souffle, celui que le soldat n’a plus." },
    { q: "Quelle est la seule couleur chaude du poème ?", options: ["Le rouge", "Le vert", "Le bleu", "L’argent"], bonne: 0, justification: "Le rouge des « deux trous rouges » (v. 14) est la seule couleur chaude : celle du sang, au milieu du vert, du bleu et de l’argent." },
    { q: "Dans quel contexte historique le poème est-il écrit ?", options: ["La guerre franco-prussienne de 1870", "La Première Guerre mondiale", "La Révolution française", "La guerre de Cent Ans"], bonne: 0, justification: "Le poème est daté d’octobre 1870, pendant la guerre entre la France et la Prusse (défaite de Sedan le 2 septembre 1870)." },
    { q: "Que signifie « émancipation » dans le titre du parcours ?", options: ["Se libérer d’une autorité ou d’une contrainte", "Obéir aux règles", "Imiter un modèle", "Partir en voyage"], bonne: 0, justification: "S’émanciper, c’est se libérer. Rimbaud se libère de sa famille, de la société et des règles poétiques, et cette libération crée une œuvre nouvelle." },
    { q: "Quel est le rôle de la répétition de « il dort » ?", options: ["Elle rend le sommeil suspect et cache la mort", "Elle montre que le soldat est fatigué", "Elle sert seulement à faire la rime", "Elle annonce le réveil du soldat"], bonne: 0, justification: "Le poète insiste tant sur le sommeil (v. 7, 9, 13) que cela devient suspect : le sommeil est un euphémisme de la mort." }
  ],

  /* ---------- Exercices par familles (complexité croissante) ---------- */
  exercices: [
    {
      id: "situer-lire",
      titre: "Situer et lire le texte",
      critere: "Introduction et lecture expressive (lecture : 2 points)",
      objectif: "Présenter le texte en quelques phrases et le lire à voix haute en respectant le vers.",
      exemple: {
        consigne: "Compter les syllabes du vers 9 et repérer ce qui est difficile à lire.",
        etapes: [
          { titre: "1. Je découpe le vers en syllabes", texte: "Les¹ pieds² dans³ les⁴ gla⁵ïeuls⁶ // il⁷ dort⁸. Sou⁹ri¹⁰ant¹¹ com¹²(me)" },
          { titre: "2. Je vérifie les pièges", texte: "« Souriant » compte trois syllabes (sou-ri-ant) : c’est une diérèse. Le e final de « comme » ne compte pas, car il est en fin de vers." },
          { titre: "3. Je repère la césure", texte: "La césure tombe après « glaïeuls » (6e syllabe). Je marque une légère pause." },
          { titre: "4. J’en tire un conseil de lecture", texte: "Je dis « sou-ri-ant » lentement : cela allonge le sourire. Je marque la pause après « il dort. », car le point coupe le vers." }
        ],
        reponse: "12 syllabes, avec une diérèse sur « souriant » et une pause forte après « il dort »."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Combien de syllabes compte le vers 8 : « Pâle dans son lit vert où la lumière pleut » ?", options: ["12", "11", "13", "10"], bonne: 0, correction: "Pâ¹ le² dans³ son⁴ lit⁵ vert⁶ // où⁷ la⁸ lu⁹ miè¹⁰ re¹¹ pleut¹². Attention aux deux e muets : celui de « Pâle » et celui de « lumière » comptent, car ils sont suivis d’une consonne (d, p)." },
        { niveau: 1, type: "multi", consigne: "Où faut-il marquer une pause forte en lisant ? (plusieurs réponses)", options: ["Après « Dort ; » (v. 7)", "Après « Tranquille. » (v. 14)", "Entre « soldat » et « jeune » (v. 5)", "Entre « trou » et « de verdure » (v. 1)"], bonnes: [0, 1], correction: "« Dort ; » et « Tranquille. » sont des rejets suivis d’une ponctuation forte : il faut s’arrêter. Couper « soldat jeune » ou « trou de verdure » casserait le sens." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre les étapes du début de l’oral.", elements: ["Présenter l’auteur et l’œuvre", "Donner le contexte et situer le passage", "Lire le texte à voix haute", "Poser la problématique", "Annoncer les mouvements"], correction: "On situe d’abord le texte (auteur, œuvre, contexte), puis on lit. La problématique et l’annonce des mouvements viennent après la lecture, juste avant l’explication." },
        { niveau: 3, type: "redaction", consigne: "Rédige en 4 ou 5 phrases la présentation du texte (sans la problématique), comme tu la dirais à l’oral.", aide: ["Qui ? Rimbaud, 16 ans, Charleville.", "Quelle œuvre ? Cahier de Douai, second cahier, sept sonnets.", "Quand ? Octobre 1870, guerre franco-prussienne, Sedan.", "De quoi parle le poème, sans dévoiler la fin trop tôt ?"], modele: "Arthur Rimbaud a seize ans en 1870. Ce jeune poète de Charleville fugue plusieurs fois et recopie, à Douai, vingt-deux poèmes pour son ami Paul Demeny : c’est le Cahier de Douai. « Le Dormeur du val » appartient au second cahier, un ensemble de sept sonnets écrits en octobre 1870. La France est alors en guerre contre la Prusse et vient d’être battue à Sedan. Le poème semble peindre un jeune soldat endormi dans un vallon ensoleillé, mais le dernier vers va tout renverser.", criteres: ["J’ai nommé l’auteur et son âge.", "J’ai nommé l’œuvre et situé le poème dans le recueil.", "J’ai donné le contexte historique (guerre de 1870).", "J’ai résumé le poème en une phrase.", "Mes phrases sont courtes et faciles à dire."] }
      ]
    },
    {
      id: "problematique-mouvements",
      titre: "Problématique et mouvements",
      critere: "Explication : projet de lecture et structure (8 points)",
      objectif: "Découper le texte en mouvements, leur donner un titre et formuler une problématique.",
      exemple: {
        consigne: "Trouver le titre du premier mouvement (v. 1-4).",
        etapes: [
          { titre: "1. Je relis la strophe et je cherche de quoi elle parle", texte: "Il n’y a pas encore de personnage : on voit une rivière, des herbes, le soleil, une montagne, un val." },
          { titre: "2. Je cherche ce qui domine", texte: "Les verbes d’action donnent de la vie : « chante », « accrochant », « luit », « mousse »." },
          { titre: "3. Je formule un titre court qui dit l’idée", texte: "« Une nature vivante » (ou : « Un tableau impressionniste »)." }
        ],
        reponse: "Mouvement 1 (v. 1-4) : une nature vivante, peinte comme un tableau impressionniste."
      },
      items: [
        { niveau: 1, type: "reperage", consigne: "Clique sur les vers qui forment le mouvement « Un dernier sourire ».", bonnes: [9, 10, 11], correction: "Ce mouvement correspond au premier tercet, vers 9 à 11 : le sourire de « l’enfant malade » et la prière à la Nature." },
        { niveau: 2, type: "associer", consigne: "Associe chaque mouvement à son titre.", paires: [["Vers 1 à 4", "Une nature vivante"], ["Vers 5 à 8", "Une jeunesse apaisée… en apparence"], ["Vers 9 à 11", "Un dernier sourire"], ["Vers 12 à 14", "Un sommeil sans lendemain"]], correction: "Le découpage suit les quatre strophes du sonnet : le paysage, le portrait du soldat, les signes inquiétants, puis la chute." },
        { niveau: 2, type: "qcm", consigne: "Quelle problématique convient le mieux à ce texte ?", options: ["Comment Rimbaud transforme-t-il un tableau de nature lumineux en une dénonciation silencieuse de la guerre ?", "Pourquoi Rimbaud aime-t-il la nature ?", "Quelles sont les figures de style du poème ?", "Qui est le soldat du poème ?"], bonne: 0, correction: "Une bonne problématique est une question qui porte sur le « comment » du texte et qui relie forme et sens. « Quelles sont les figures de style ? » est trop scolaire ; « Pourquoi Rimbaud aime-t-il la nature ? » est hors sujet." },
        { niveau: 3, type: "redaction", consigne: "Formule une autre problématique, en lien avec le parcours « Émancipations créatrices ».", aide: ["Pense au contraste entre tradition (sonnet, alexandrin) et nouveauté (rejets, chute, impressionnisme).", "Commence par « En quoi… » ou « Comment… »."], modele: "En quoi ce sonnet, qui respecte la tradition, renouvelle-t-il la poésie pour dénoncer la guerre ?", criteres: ["C’est une vraie question.", "Elle porte sur la manière d’écrire (le « comment »).", "Elle fait le lien avec l’émancipation (tradition / nouveauté).", "On peut y répondre avec tout le texte."] }
      ]
    },
    {
      id: "reperer-procedes",
      titre: "Repérer les procédés",
      critere: "Explication : identification précise des procédés (8 points)",
      objectif: "Reconnaître et nommer correctement les procédés d’écriture.",
      exemple: {
        consigne: "Identifier le procédé dans « Nature, berce-le chaudement : il a froid ».",
        etapes: [
          { titre: "1. Je regarde à qui l’on parle", texte: "« Nature, » est suivi d’une virgule, et le verbe est à l’impératif : le poète s’adresse à la Nature. → apostrophe." },
          { titre: "2. Je regarde les mots qui s’opposent", texte: "« chaudement » et « froid » sont contraires. → antithèse." },
          { titre: "3. Je regarde la majuscule", texte: "« Nature » devient une personne, une mère qui berce. → personnification." }
        ],
        reponse: "Apostrophe, impératif, personnification et antithèse (chaudement / froid)."
      },
      items: [
        { niveau: 1, type: "associer", consigne: "Associe chaque citation au procédé principal.", paires: [["où chante une rivière", "Personnification"], ["Souriant comme / Sourirait un enfant malade", "Comparaison"], ["un petit val qui mousse de rayons", "Métaphore"], ["Les parfums ne font pas frissonner sa narine", "Allitération en [f] et [r]"], ["il fait un somme", "Euphémisme"]], correction: "Personnification : la rivière chante. Comparaison : outil « comme ». Métaphore : la lumière devient mousse, sans outil. Allitération : répétition des consonnes [f] et [r]. Euphémisme : « faire un somme » adoucit la mort." },
        { niveau: 2, type: "multi", consigne: "Quels mots sont placés en rejet ? (plusieurs réponses)", options: ["D’argent (v. 3)", "Luit (v. 4)", "Dort (v. 7)", "Tranquille (v. 14)", "Pâle (v. 8)"], bonnes: [0, 1, 2, 3], correction: "« D’argent », « Luit », « Dort » et « Tranquille » terminent une phrase commencée au vers précédent. « Pâle » commence bien le vers 8, mais il n’est pas isolé par une pause : le vers continue d’un seul souffle (« Pâle dans son lit vert… »). Un rejet est un élément court, mis en valeur par la ponctuation ou une pause juste après." },
        { niveau: 2, type: "qcm", consigne: "« Il a deux trous rouges au côté droit » : quel procédé explique que la mort soit dite sans être nommée ?", options: ["L’euphémisme (ou la litote)", "L’hyperbole", "L’anaphore", "La personnification"], bonne: 0, correction: "« Deux trous rouges » désigne les impacts de balles sans dire « blessures » ni « mort » : le poète dit moins pour faire comprendre plus (euphémisme, proche de la litote)." },
        { niveau: 3, type: "reperage", consigne: "Clique sur tous les vers qui contiennent un signe de la mort du soldat (même discret).", bonnes: [7, 8, 10, 11, 12, 14], correction: "v. 7 « étendu » ; v. 8 « Pâle », « lit » ; v. 10 « malade » ; v. 11 « il a froid » ; v. 12 « ne font pas frissonner » ; v. 14 « deux trous rouges ». On peut aussi accepter le v. 5 (« bouche ouverte ») et le v. 13 (« la main sur sa poitrine »), qui sont ambigus." }
      ]
    },
    {
      id: "analyser-procede",
      titre: "Analyser un procédé",
      critere: "Explication : interprétation, lien forme / sens (8 points)",
      objectif: "Ne pas seulement nommer : citer, nommer, puis expliquer l’effet (méthode C-N-I : Citer, Nommer, Interpréter).",
      exemple: {
        consigne: "Analyser le rejet de « Dort » (v. 7).",
        etapes: [
          { titre: "Citer", texte: "« Un soldat jeune, bouche ouverte, tête nue, / Et la nuque baignant dans le frais cresson bleu, / Dort ; »" },
          { titre: "Nommer", texte: "Le verbe « Dort » est en rejet au début du vers 7, suivi d’un point-virgule. C’est un monosyllabe." },
          { titre: "Interpréter", texte: "Après deux vers de description, le verbe tant attendu est isolé : le sommeil est mis en valeur. Mais cette insistance, reprise ensuite (« il dort »), devient suspecte : elle prépare la chute." }
        ],
        reponse: "« Dort », en rejet et isolé par la ponctuation, met en valeur un sommeil qui, à force d’être répété, cache la mort."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle est la meilleure analyse de « la lumière pleut » (v. 8) ?", options: ["Une synesthésie : la lumière tombe sur le soldat comme une pluie douce, une caresse ou des larmes.", "Il pleut dans le poème.", "C’est une métaphore.", "Le poète aime la pluie."], bonne: 0, correction: "Il faut nommer ET interpréter. « C’est une métaphore » nomme sans expliquer. La bonne réponse dit le procédé et son effet." },
        { niveau: 2, type: "qcm", consigne: "Pourquoi Rimbaud écrit-il « Un soldat jeune » et non « un jeune soldat » ?", options: ["Pour mettre en valeur la jeunesse du soldat, placée après le nom", "Pour respecter la rime", "Par erreur", "Pour montrer que le soldat est vieux"], bonne: 0, correction: "L’adjectif placé après le nom attire l’attention : la jeunesse est l’idée la plus importante, et elle rend la mort plus injuste." },
        { niveau: 2, type: "redaction", consigne: "Analyse la comparaison « Souriant comme / Sourirait un enfant malade » avec la méthode C-N-I.", aide: ["Citer : recopie la citation entre guillemets.", "Nommer : comparaison (outil « comme »), polyptote, rejet, conditionnel.", "Interpréter : quelle image du soldat ? quel registre ?"], modele: "Le poète écrit que le soldat sourit « comme / Sourirait un enfant malade ». C’est une comparaison, introduite par « comme », renforcée par un polyptote (souriant / sourirait) et par le rejet de « Sourirait ». Le soldat est rapproché d’un enfant : il paraît innocent et fragile. Le mot « malade » est le premier signe clair que quelque chose ne va pas. Le registre devient pathétique : le poète veut nous émouvoir.", criteres: ["J’ai cité le texte entre guillemets.", "J’ai nommé au moins un procédé précis.", "J’ai expliqué l’effet sur le sens (innocence, fragilité, signe de mort).", "J’ai nommé le registre."] },
        { niveau: 3, type: "redaction", consigne: "Analyse le dernier vers comme une pointe, en au moins quatre phrases.", aide: ["Le rejet de « Tranquille ».", "La phrase simple et neutre.", "« Deux trous rouges » : euphémisme, couleur, césure.", "L’écho avec « un trou de verdure » et l’effet de relecture."], modele: "Le dernier vers forme la pointe du sonnet. « Tranquille », en rejet et suivi d’un point, est une dernière image de calme avant la révélation. Puis la phrase « Il a deux trous rouges au côté droit » est simple et neutre, comme un constat : cette froideur rend la vérité plus violente. « Deux trous rouges » désigne des impacts de balles sans dire la mort ; la césure isole « rouges », seule couleur chaude du poème, celle du sang. Enfin, le mot « trou » répond au « trou de verdure » du premier vers : le val devient une tombe, et le lecteur doit relire tout le poème.", criteres: ["J’ai parlé du rejet de « Tranquille ».", "J’ai expliqué l’effet de la phrase neutre.", "J’ai analysé « deux trous rouges » (euphémisme, couleur).", "J’ai fait le lien avec le premier vers.", "J’ai montré l’effet de relecture."] }
      ]
    },
    {
      id: "expliquer-mouvement",
      titre: "Expliquer un mouvement à l’oral",
      critere: "Explication : progression, enchaînements et expression orale (8 points)",
      objectif: "Enchaîner plusieurs analyses de façon fluide, avec des connecteurs et des transitions.",
      exemple: {
        consigne: "Construire l’explication orale du premier tercet (v. 9-11).",
        etapes: [
          { titre: "1. J’annonce l’idée du mouvement", texte: "« Dans le premier tercet, le poète insiste sur le sommeil, mais les signes de la mort se multiplient. »" },
          { titre: "2. J’avance dans l’ordre du texte, avec des connecteurs", texte: "« D’abord, les glaïeuls… Ensuite, la comparaison avec un enfant malade… Enfin, l’apostrophe à la Nature… »" },
          { titre: "3. Je relie chaque procédé au sens", texte: "Pour chaque citation : citer, nommer, interpréter." },
          { titre: "4. Je termine par une transition", texte: "« Le poète a presque tout dit sans dire le mot mort : le dernier tercet va lever le voile. »" }
        ],
        reponse: "Idée du mouvement → analyses dans l’ordre, avec des connecteurs → transition vers le mouvement suivant."
      },
      items: [
        { niveau: 1, type: "multi", consigne: "Quels connecteurs aident à avancer dans une explication orale ? (plusieurs réponses)", options: ["D’abord", "Ensuite", "Puis", "Enfin", "Bref, voilà"], bonnes: [0, 1, 2, 3], correction: "« D’abord, ensuite, puis, enfin » marquent la progression. « Bref, voilà » est familier et ne fait pas avancer l’analyse." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre l’explication du second quatrain (v. 5-8).", elements: ["Le soldat apparaît : « Un soldat jeune » met en valeur la jeunesse.", "Le portrait par touches : « bouche ouverte, tête nue ».", "Le corps dans la nature : « la nuque baignant dans le frais cresson bleu ».", "Le rejet de « Dort » et le corps « étendu ».", "« Pâle dans son lit vert » : premier signe inquiétant."], correction: "L’explication linéaire suit l’ordre du texte, vers après vers. On ne saute pas à la fin, et on ne regroupe pas les idées par thème." },
        { niveau: 2, type: "qcm", consigne: "Quelle transition convient entre le premier et le second mouvement ?", options: ["« Ce paysage idéal n’est pourtant qu’un décor : le regard, descendu jusqu’au fond du val, découvre maintenant un personnage. »", "« Maintenant, je passe au deuxième quatrain. »", "« Le soldat est mort. »", "« Il y a beaucoup de figures de style. »"], bonne: 0, correction: "Une bonne transition résume ce qu’on vient de montrer et annonce l’idée suivante. « Je passe au deuxième quatrain » est trop mécanique ; « Le soldat est mort » dévoile la fin trop tôt." },
        { niveau: 3, type: "redaction", consigne: "Rédige l’explication complète du second tercet (v. 12-14), comme tu la dirais à l’oral (6 à 8 phrases).", aide: ["Annonce l’idée : les sens ne fonctionnent plus, puis la vérité éclate.", "v. 12 : négation, allitération, gros plan sur la narine.", "v. 13 : « il dort » pour la troisième fois ; « dans le soleil » ; la main sur la poitrine.", "v. 14 : rejet de « Tranquille », pointe, « deux trous rouges », écho avec le v. 1.", "Termine par l’effet de dénonciation."], modele: "Le dernier tercet révèle enfin la vérité. Au vers 12, la première phrase négative du poème, « Les parfums ne font pas frissonner sa narine », montre que les sens du soldat ne fonctionnent plus ; l’allitération en [f] et en [r] fait entendre le souffle qu’il n’a plus. Au vers 13, « Il dort » revient pour la troisième fois, « dans le soleil », alors qu’il a froid ; sa main sur sa poitrine semble cacher quelque chose. Puis « Tranquille », en rejet, offre une dernière image de calme. Enfin, la pointe tombe : « Il a deux trous rouges au côté droit ». La phrase neutre, l’euphémisme et la couleur du sang rendent la révélation brutale. Le « trou » répond au « trou de verdure » du premier vers : le val devient une tombe. Sans un cri, Rimbaud dénonce la guerre, qui tue la jeunesse.", criteres: ["J’ai annoncé l’idée du mouvement.", "J’ai suivi l’ordre des vers.", "J’ai cité le texte et nommé au moins quatre procédés.", "J’ai expliqué les effets.", "J’ai utilisé des connecteurs (puis, enfin…).", "J’ai relié la chute à la dénonciation de la guerre."] }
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
          { titre: "1. Je rappelle la problématique", texte: "Comment Rimbaud transforme-t-il un tableau lumineux en dénonciation de la guerre ?" },
          { titre: "2. Je réponds en reprenant le chemin des mouvements", texte: "Tableau impressionniste → signes inquiétants → chute qui oblige à relire." },
          { titre: "3. Je relie au parcours", texte: "Sonnet classique, mais libéré : rejets, quatrains sur des rimes différentes, images neuves." },
          { titre: "4. J’ouvre", texte: "Vers Hugo, « Souvenir de la nuit du 4 », ou vers Bazille, peintre tué en 1870." }
        ],
        reponse: "Rappel de la question → réponse en résumant les mouvements → lien avec le parcours → ouverture."
      },
      items: [
        { niveau: 1, type: "multi", consigne: "Que doit contenir l’introduction ? (plusieurs réponses)", options: ["L’auteur et l’œuvre", "Le contexte", "La problématique", "L’annonce des mouvements", "L’analyse détaillée du dernier vers"], bonnes: [0, 1, 2, 3], correction: "L’introduction présente, situe, pose la question et annonce le plan. L’analyse du dernier vers vient dans le développement, à sa place." },
        { niveau: 2, type: "qcm", consigne: "Quelle ouverture est la plus pertinente ?", options: ["Le poème de Hugo « Souvenir de la nuit du 4 », qui dénonce aussi la violence à travers la mort d’un enfant.", "J’ai beaucoup aimé ce poème.", "Rimbaud a arrêté d’écrire à vingt ans.", "Les sonnets sont souvent étudiés au lycée."], bonne: 0, correction: "Une ouverture rapproche le texte d’une autre œuvre qui éclaire le même enjeu. Un avis personnel ou une anecdote biographique sans lien n’ouvre pas vraiment." },
        { niveau: 3, type: "redaction", consigne: "Rédige la conclusion complète (bilan + ouverture) en 5 à 6 phrases.", aide: ["Reprends la problématique.", "Résume le chemin : tableau, signes, chute.", "Relie au parcours « Émancipations créatrices ».", "Propose une ouverture (Hugo, Bazille, Debussy…)."], modele: "Pour conclure, Rimbaud construit un tableau lumineux, presque impressionniste, plein de couleurs et de musique. Il y glisse peu à peu des signes inquiétants, « pâle », « malade », « il a froid », jusqu’à la chute du dernier vers qui révèle la mort du soldat. Ce contraste dénonce la guerre sans un cri. Le poème montre aussi l’émancipation créatrice de Rimbaud : il garde le sonnet et l’alexandrin, mais il les libère avec des rejets et des images nouvelles. On peut le rapprocher de « Souvenir de la nuit du 4 » de Victor Hugo, qui dénonce lui aussi la violence à travers la mort d’un enfant, mais de façon ouverte et émue.", criteres: ["J’ai répondu à la problématique.", "J’ai résumé le chemin du texte.", "J’ai fait le lien avec le parcours.", "Mon ouverture est précise et justifiée."] }
      ]
    },
    {
      id: "grammaire",
      titre: "La question de grammaire",
      critere: "Question de grammaire (2 points)",
      objectif: "Analyser une phrase courte du texte selon les notions du programme de première (négation, subordonnées, interrogation…).",
      exemple: {
        consigne: "Analyser la négation dans : « Les parfums ne font pas frissonner sa narine » (v. 12).",
        etapes: [
          { titre: "1. Je repère les mots de la négation", texte: "« ne… pas » : deux adverbes qui encadrent le verbe conjugué « font »." },
          { titre: "2. Je précise le type de négation", texte: "C’est une négation totale : toute la phrase est niée (et non un seul élément, comme avec « ne… plus », « ne… jamais », « ne… que »)." },
          { titre: "3. Je relie à l’interprétation", texte: "C’est la seule phrase négative du poème : elle marque le moment où les sens du soldat s’éteignent." }
        ],
        reponse: "Négation totale, exprimée par la locution adverbiale « ne… pas » qui encadre le verbe conjugué « font ». Elle signale l’absence de vie."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Dans « un petit val qui mousse de rayons », la proposition « qui mousse de rayons » est…", options: ["une subordonnée relative", "une subordonnée conjonctive complétive", "une proposition indépendante", "une subordonnée circonstancielle de temps"], bonne: 0, correction: "Elle est introduite par le pronom relatif « qui », qui reprend l’antécédent « val ». C’est une subordonnée relative, complément de l’antécédent « val »." },
        { niveau: 2, type: "qcm", consigne: "Dans « Souriant comme / Sourirait un enfant malade », la proposition introduite par « comme » exprime…", options: ["la comparaison", "la cause", "le temps", "la conséquence"], bonne: 0, correction: "« Comme sourirait un enfant malade » est une subordonnée circonstancielle de comparaison. Le verbe est au conditionnel (sourirait), car la comparaison est imaginaire." },
        { niveau: 2, type: "multi", consigne: "Dans le vers 1, « où chante une rivière » : quelles affirmations sont justes ? (plusieurs réponses)", options: ["« où » est un pronom relatif", "L’antécédent est « un trou de verdure »", "Le sujet de « chante » est « une rivière », placé après le verbe", "« où » est un adverbe interrogatif"], bonnes: [0, 1, 2], correction: "« Où » est ici un pronom relatif (pas interrogatif). Il reprend « un trou de verdure ». Le sujet « une rivière » est inversé, placé après le verbe : c’est fréquent après « où » en poésie." },
        { niveau: 3, type: "redaction", consigne: "Transforme « Il dort dans le soleil » en interrogation totale, puis en interrogation partielle portant sur le lieu. Nomme les procédés utilisés.", aide: ["Interrogation totale : on répond par oui ou non.", "Interrogation partielle : on utilise un mot interrogatif (où, quand, pourquoi…).", "Trois façons d’interroger : intonation, « est-ce que », inversion du sujet."], modele: "Interrogation totale : « Dort-il dans le soleil ? » (inversion du sujet pronom) ou « Est-ce qu’il dort dans le soleil ? » (locution « est-ce que »). Interrogation partielle sur le lieu : « Où dort-il ? » (adverbe interrogatif « où » et inversion du sujet).", criteres: ["J’ai fait une interrogation totale correcte.", "J’ai fait une interrogation partielle avec « où ».", "J’ai nommé les procédés (inversion, est-ce que, mot interrogatif)."] }
      ]
    },
    {
      id: "entretien",
      titre: "Préparer l’entretien",
      critere: "Deuxième partie : présentation de l’œuvre et entretien (8 points)",
      objectif: "Réagir aux relances de l’examinateur, faire des liens avec le recueil, le parcours et les arts.",
      exemple: {
        consigne: "Répondre à : « Pourquoi peut-on parler d’impressionnisme dans ce poème ? »",
        etapes: [
          { titre: "1. Je définis", texte: "L’impressionnisme peint la lumière et les sensations d’un instant, par petites touches." },
          { titre: "2. Je cite le texte", texte: "« des haillons / D’argent », « mousse de rayons », « cresson bleu », « la lumière pleut »." },
          { titre: "3. Je nuance", texte: "Le mot n’apparaît qu’en 1874 : Rimbaud est « impressionniste avant l’heure »." },
          { titre: "4. J’élargis", texte: "On parle aussi d’impressionnisme en musique, avec Debussy, et le peintre Bazille est mort pendant cette guerre." }
        ],
        reponse: "Définir → citer → nuancer → élargir."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quel peintre impressionniste a été tué pendant la guerre de 1870 ?", options: ["Frédéric Bazille", "Claude Monet", "Auguste Renoir", "Édouard Manet"], bonne: 0, correction: "Frédéric Bazille, ami de Monet et de Renoir, est tué le 28 novembre 1870 à Beaune-la-Rolande, à vingt-huit ans." },
        { niveau: 2, type: "associer", consigne: "Associe chaque œuvre à son lien avec le poème.", paires: [["Debussy, Berceuse héroïque (1914)", "Une berceuse pour des soldats, comme « Nature, berce-le »"], ["Debussy, Reflets dans l’eau", "Les reflets de lumière sur l’eau, comme les « haillons d’argent »"], ["Monet, Impression, soleil levant", "Le tableau qui donne son nom à l’impressionnisme"], ["Hugo, « Souvenir de la nuit du 4 »", "Une autre dénonciation de la violence, à travers la mort d’un enfant"]], correction: "Chaque lien doit être justifié par un élément précis du poème : c’est ce qui rend un rapprochement convaincant à l’entretien." },
        { niveau: 2, type: "qcm", consigne: "L’examinateur demande : « Rimbaud est-il un poète engagé ? » Quelle réponse est la plus nuancée ?", options: ["Oui, mais ici l’engagement passe par l’implicite : il montre une victime au lieu de juger, et laisse le lecteur conclure.", "Non, il parle seulement de la nature.", "Oui, il fait de la politique dans tous ses poèmes.", "Je ne sais pas."], bonne: 0, correction: "Une bonne réponse prend position puis nuance avec le texte. Rimbaud attaque ouvertement Napoléon III ailleurs (« Rages de Césars »), mais ici sa dénonciation est silencieuse." },
        { niveau: 3, type: "redaction", consigne: "Réponds à l’oral (5 à 6 phrases) : « En quoi ce poème illustre-t-il le parcours Émancipations créatrices ? »", aide: ["Définis l’émancipation.", "Montre ce que Rimbaud garde de la tradition.", "Montre ce qu’il libère (forme et regard).", "Dis ce que cette libération crée."], modele: "S’émanciper, c’est se libérer d’une autorité. Dans « Le Dormeur du val », Rimbaud garde une forme très traditionnelle, le sonnet en alexandrins. Mais il la fait bouger : ses deux quatrains n’ont pas les mêmes rimes, et il multiplie les rejets comme « Luit », « Dort » et « Tranquille ». Il se libère aussi du discours officiel sur la guerre : pas de héros ni de gloire, seulement une victime anonyme. Cette liberté crée quelque chose de nouveau : une dénonciation par la surprise et le silence, et une poésie de la sensation, impressionniste avant l’heure.", criteres: ["J’ai défini l’émancipation.", "J’ai montré la tradition (sonnet, alexandrin).", "J’ai montré la libération (rejets, rimes, regard).", "J’ai dit ce que cette libération crée.", "J’ai cité le texte."] }
      ]
    }
  ]
});
