/* =====================================================================
   Analyse linéaire · Tristan Corbière, « Le Crapaud » (Les Amours jaunes, 1873)
   Règle d'écriture : phrases courtes, tout est dit explicitement.
   Balisage : **gras**, *italique*, [[id]] ou [[id|texte affiché]].
   ===================================================================== */

AL_ENREGISTRER({
  id: "le-crapaud",
  numero: 4,
  titre: "Le Crapaud",
  auteur: "Tristan Corbière",
  date: "1873",
  oeuvre: "Les Amours jaunes (1873)",
  objetEtude: {
    titre: "La poésie du XIXe siècle au XXIe siècle",
    enjeu: "Lire un recueil de poésie en entier. Comprendre comment un poète utilise le rythme, les sons, les images et les formes pour dire ce qu’il pense et ce qu’il ressent."
  },
  parcours: {
    titre: "Émancipations créatrices",
    oeuvre: "Arthur Rimbaud, Cahier de Douai (texte complémentaire : Corbière)",
    enjeu: "« S’émanciper » veut dire « se libérer d’une autorité ». Comme Rimbaud, Corbière se libère des règles de la poésie classique et de l’image traditionnelle du poète. Le parcours montre que cette libération est « créatrice » : elle produit des poèmes nouveaux."
  },

  forme: "vers",
  texte: [
    { strophe: "Premier tercet", vers: [
      "Un chant dans une nuit sans air…",
      "— La lune plaque en métal clair",
      "Les découpures du vert sombre."
    ]},
    { strophe: "Second tercet", vers: [
      "… Un chant ; comme un écho, tout vif",
      "Enterré, là, sous le massif…",
      "— Ça se tait : Viens, c’est là, dans l’ombre…"
    ]},
    { strophe: "Premier quatrain", vers: [
      "— Un crapaud ! — Pourquoi cette peur,",
      "Près de moi, ton soldat fidèle !",
      "Vois-le, poète tondu, sans aile,",
      "Rossignol de la boue… — Horreur ! —"
    ]},
    { strophe: "Second quatrain (vers 11 à 13)", vers: [
      "… Il chante. — Horreur !! — Horreur pourquoi ?",
      "Vois-tu pas son œil de lumière…",
      "Non : il s’en va, froid, sous sa pierre."
    ]},
    { strophe: "Second quatrain (dernier vers)", intertitre: ". . . . . . . . . . . . . . . . . . . .", vers: [
      "Bonsoir — ce crapaud-là c’est moi."
    ]}
  ],
  signature: "(Ce soir, 20 Juillet.) — Tristan Corbière, Les Amours jaunes, 1873",

  lecture: [
    "Les vers sont des octosyllabes : 8 syllabes. Ils sont courts : lis lentement, avec beaucoup de pauses.",
    "Les vers 1 à 5 décrivent une nuit inquiétante : lis à voix basse, presque en murmurant.",
    "À partir du vers 6, deux personnes parlent. Chaque tiret indique un changement de personne. Tu peux prendre deux voix différentes : une voix calme pour le poète, une voix effrayée pour la personne qui dit « Horreur ! ».",
    "Vers 9 : « poète » se prononce en deux syllabes, « pwè-te », pour que le vers ait 8 syllabes.",
    "Avant le dernier vers, fais un long silence : c’est la ligne de points.",
    "Lis le dernier vers simplement, avec un ton poli et un peu triste : « Bonsoir — ce crapaud-là c’est moi. »"
  ],

  introduction: {
    accroche: "Depuis l’Antiquité, le poète est souvent représenté comme un oiseau qui chante, par exemple un rossignol, ou comme un être qui vole vers le ciel. En 1873, un poète breton choisit au contraire de se représenter comme un crapaud.",
    auteur: "Ce poète s’appelle **Tristan Corbière**. Il est né en 1845 en Bretagne et il est mort en 1875, à vingt-neuf ans. Il était souvent malade et il se trouvait laid. Il se moque souvent de lui-même dans ses poèmes : c’est de l’autodérision.",
    oeuvre: "« Le Crapaud » fait partie de son unique recueil, ***Les Amours jaunes***, publié en 1873. Le livre n’a eu aucun succès du vivant de Corbière. En 1884, le poète Paul Verlaine l’a fait connaître dans un livre intitulé *Les Poètes maudits*, aux côtés de Rimbaud.",
    contexte: "Ce texte complète l’étude du *Cahier de Douai* de Rimbaud. Comme Rimbaud, Corbière se libère des règles de la poésie classique. Il refuse aussi l’image du poète noble et admiré.",
    situation: "Le poème est un [[sonnet]] inversé : il commence par deux tercets et se termine par deux quatrains. Ses vers ont huit syllabes au lieu de douze. La nuit, deux promeneurs entendent un chant. Ils découvrent que c’est un crapaud. L’un a peur, l’autre défend l’animal. Au dernier vers, le poète révèle que ce crapaud, c’est lui.",
    problematique: "Comment Corbière fait-il de ce sonnet étonnant un autoportrait du poète en marginal ?",
    variante: "Autres formulations possibles, vues en classe : qu’est-ce qui rend ce poème étonnant ? Comment s’exprime ici la marginalité du poète ?",
    annonce: "Je suivrai le poème en trois mouvements. Des vers 1 à 5, Corbière crée **une atmosphère inquiétante**. Des vers 6 à 13, il présente **un dialogue surprenant au sujet d’un crapaud**. Enfin, le vers 14 révèle **le crapaud-poète** : c’est la chute du poème."
  },

  mouvements: [
    {
      titre: "Une atmosphère inquiétante",
      sousTitre: "Un chant dans la nuit",
      vers: [1, 5],
      idee: "La nuit est sombre et étouffante. On entend un chant faible qui vient de sous la terre. On ne sait pas encore qui chante.",
      points: [
        {
          citation: "Un chant dans une nuit sans air…",
          vers: [1],
          procedes: ["Phrase nominale", "Article indéfini", "Points de suspension"],
          texte: "Le premier vers n’a pas de verbe : c’est une [[phrase-nominale|phrase nominale]]. L’article indéfini « Un » montre qu’on ne sait pas d’où vient ce chant. Le mot « chant » rappelle aussi l’origine de la poésie, qui était chantée. La « nuit » est « sans air » : on a du mal à respirer. Les points de suspension laissent la phrase inachevée. Cela montre que le poème commence dans une atmosphère mystérieuse et étouffante."
        },
        {
          citation: "— La lune plaque en métal clair / Les découpures du vert sombre.",
          vers: [2, 3],
          procedes: ["Métaphore", "Antithèse", "Enjambement"],
          texte: "La lune éclaire les feuilles des arbres. Le verbe « plaque » signifie « couvrir d’une couche de métal ». La lumière de la lune devient du « métal clair » : c’est une [[metaphore]]. Le métal est froid. Cela montre que cette lumière ne réchauffe pas : elle est froide et dure. L’adjectif « clair » s’oppose à « sombre » : c’est une [[antithese]] entre la lumière et l’obscurité. La phrase continue du vers 2 au vers 3 : c’est un [[enjambement]]. Cela montre que la nuit est inquiétante, avec des formes découpées comme des ombres."
        },
        {
          citation: "… Un chant ; comme un écho, tout vif",
          vers: [4],
          procedes: ["Anaphore", "Comparaison"],
          texte: "Le mot « Un chant » revient au début du vers 4, comme au vers 1. C’est une [[anaphore]]. Le poète compare ce chant à « un écho ». C’est une [[comparaison]], avec le mot « comme ». Un écho est un son faible, qui se répète. Cela montre que ce chant n’est pas puissant : il est fragile et lointain. On ne sait toujours pas qui chante."
        },
        {
          citation: "tout vif / Enterré, là, sous le massif…",
          vers: [4, 5],
          procedes: ["Enjambement", "Rejet", "Image de la mort"],
          texte: "La phrase continue d’un vers à l’autre : « tout vif / Enterré ». Le mot « Enterré » est placé au début du vers 5 : c’est un [[rejet]]. « Être enterré vif » signifie « être mis sous la terre alors qu’on est encore vivant ». Le chant vient de « sous le massif », c’est-à-dire de sous un groupe d’arbustes, au ras du sol. Cela montre que le chanteur est caché et qu’il vit sous la terre. L’image fait penser à la mort et crée un malaise."
        }
      ],
      transition: "Le chant reste mystérieux. Au vers 6, des voix apparaissent : le poème devient un dialogue."
    },
    {
      titre: "Un dialogue surprenant au sujet d’un crapaud",
      sousTitre: "Horreur ou poésie ?",
      vers: [6, 13],
      idee: "Deux promeneurs découvrent le chanteur : c’est un crapaud. L’un a peur et dit « Horreur ! ». L’autre défend le crapaud et le compare à un poète. Le crapaud s’en va sous sa pierre.",
      points: [
        {
          citation: "— Ça se tait : Viens, c’est là, dans l’ombre…",
          vers: [6],
          procedes: ["Tiret du dialogue", "Langue orale", "Impératif"],
          texte: "Le tiret indique que quelqu’un parle : le poème devient un dialogue au [[discours-direct|discours direct]]. Le pronom « Ça » appartient à la langue orale et familière. Il est rare dans un sonnet. Le verbe « Viens » est à l’[[imperatif]] : un promeneur invite l’autre à s’approcher. Le chant s’arrête quand on s’approche. Cela montre que le chanteur est craintif. Cela montre aussi que Corbière fait entrer la langue parlée dans la poésie."
        },
        {
          citation: "— Un crapaud !",
          vers: [7],
          procedes: ["Exclamation", "Révélation"],
          texte: "Le chanteur est enfin découvert : c’est un crapaud. La phrase exclamative exprime la surprise et la peur. Le crapaud est un animal que beaucoup de gens trouvent laid et repoussant. Dans les contes, il est souvent un prince transformé par une sorcière. Cela montre que le poème refuse les animaux nobles de la poésie traditionnelle."
        },
        {
          citation: "— Pourquoi cette peur, / Près de moi, ton soldat fidèle !",
          vers: [7, 8],
          procedes: ["Vocabulaire amoureux", "Détournement de la scène romantique"],
          texte: "Le second promeneur se présente comme « ton soldat fidèle » : c’est un vocabulaire amoureux. Il protège la personne qu’il aime. On peut donc penser que les deux promeneurs sont un couple d’amoureux. La scène a tous les éléments d’une scène romantique : la nuit, la lune, un chant, une promenade à deux. Mais le chant est celui d’un crapaud. Cela montre que Corbière se moque des clichés de la poésie romantique."
        },
        {
          citation: "Vois-le, poète tondu, sans aile,",
          vers: [9],
          procedes: ["Impératif", "Apposition", "Synérèse"],
          texte: "Le promeneur demande de regarder le crapaud : « Vois-le ». Puis il l’appelle « poète ». C’est le premier lien entre le crapaud et le poète. Ce poète est « tondu » : il a perdu ses cheveux. Dans la Bible, Samson perd toute sa force quand on lui coupe les cheveux. Il est « sans aile » : il ne peut pas voler. Traditionnellement, le poète est représenté avec des ailes, qui l’élèvent vers le ciel. Le mot « poète » doit se prononcer en deux syllabes, « pwè-te », pour que le vers ait huit syllabes : c’est une [[synerese]]. Cela montre que ce poète-crapaud est faible, rabaissé et un peu ridicule."
        },
        {
          citation: "Rossignol de la boue…",
          vers: [10],
          procedes: ["Oxymore", "Métaphore"],
          texte: "Le rossignol est un oiseau connu pour son très beau chant. Il est souvent associé à la poésie et à l’amour. La « boue » est de la terre mouillée et sale. Réunir « rossignol » et « boue » associe deux idées contraires : c’est un [[oxymore]]. Le crapaud est appelé « rossignol » sans mot de comparaison : c’est aussi une métaphore. Cela montre que le crapaud a un beau chant, mais qu’il vit dans la saleté. Le poète est à la fois capable de beauté et rejeté."
        },
        {
          citation: "— Horreur ! — / … Il chante. — Horreur !! — Horreur pourquoi ?",
          vers: [10, 11],
          procedes: ["Répétition", "Ponctuation expressive", "Antithèse"],
          texte: "Le mot « Horreur » est répété trois fois. C’est une répétition. Il y a même deux points d’exclamation à la deuxième fois : la peur augmente. Le premier promeneur dit « Il chante » : il voit la beauté du crapaud. L’autre dit « Horreur » : il voit seulement sa laideur. Le chant s’oppose à l’horreur : c’est une antithèse. Les tirets coupent les vers en petits morceaux. Cela montre que les deux promeneurs ont des avis opposés. La question « Horreur pourquoi ? » critique ceux qui jugent seulement l’apparence."
        },
        {
          citation: "Vois-tu pas son œil de lumière…",
          vers: [12],
          procedes: ["Interrogation familière", "Métaphore", "Antithèse ombre / lumière"],
          texte: "La question « Vois-tu pas » est une forme familière, sans le mot « ne ». Cela continue la langue orale. L’« œil de lumière » est une métaphore : l’œil du crapaud brille. Cette lumière s’oppose à « l’ombre » du vers 6. Cela montre que le crapaud, comme le poète, a une beauté intérieure, que l’on voit seulement si l’on regarde bien."
        },
        {
          citation: "Non : il s’en va, froid, sous sa pierre.",
          vers: [13],
          procedes: ["Rythme haché", "Image du tombeau"],
          texte: "« Non » répond à la question : l’autre promeneur ne voit pas cette lumière. Le crapaud s’en va. Il est « froid » : il est blessé par ce rejet, ou il ressemble à un mort. Il retourne « sous sa pierre ». Une pierre posée sur le sol fait penser à une pierre tombale, c’est-à-dire une tombe. Les virgules coupent le vers en petits morceaux. Cela montre que le crapaud, rejeté, retourne dans sa solitude, comme dans une tombe."
        }
      ],
      transition: "Le crapaud a disparu. Après une ligne de points, le dernier vers révèle son identité."
    },
    {
      titre: "Le crapaud-poète",
      sousTitre: "La chute : un autoportrait",
      vers: [14, 14],
      idee: "Le poète révèle que le crapaud, c’est lui. Le poème devient un autoportrait : le poète se présente comme un être laid, rejeté et solitaire, mais capable de chanter.",
      points: [
        {
          citation: ". . . . . . . . . . . . . . .",
          vers: [14],
          procedes: ["Ligne de points", "Silence"],
          texte: "Une ligne entière de points de suspension sépare le dernier vers du reste du poème. Elle crée un silence. Elle peut aussi représenter le temps qui passe, ou le monde caché sous la pierre. Cela montre que le dernier vers est mis à part : il va révéler quelque chose d’important."
        },
        {
          citation: "Bonsoir —",
          vers: [14],
          procedes: ["Formule de politesse", "Décalage"],
          texte: "Le dernier vers commence par une formule de politesse : « Bonsoir ». Le poète salue la personne qui avait peur, ou le lecteur, avant de partir. Cette politesse s’oppose au mot « Horreur » répété plus haut. Cela montre que le poète répond au rejet avec calme et avec un peu d’ironie."
        },
        {
          citation: "ce crapaud-là c’est moi.",
          vers: [14],
          procedes: ["Chute", "Présentatif", "Autoportrait", "Écho avec le vers 1"],
          texte: "Le poète dit enfin : « ce crapaud-là c’est moi ». Le présentatif « c’est » et le pronom « moi » identifient le poète au crapaud. C’est la [[chute]] du sonnet : le lecteur comprend que tout le poème parlait du poète lui-même. Il doit relire le poème autrement. Le poème est un [[autoportrait]]. Le poème commençait par « Un chant » et se termine par « c’est moi » : le chant du début, c’était le poète. Cela montre que Corbière se présente comme un poète laid, rejeté et solitaire. C’est de l’[[autoderision]] : il se moque de lui-même."
        },
        {
          citation: "(Ce soir, 20 Juillet.)",
          vers: [14],
          procedes: ["Date", "Effet de réel"],
          texte: "Le poème se termine par une date, comme une page de journal intime. Cela montre que le poète parle d’une expérience personnelle et réelle. Le poème est donc vraiment un portrait de Corbière."
        }
      ],
      transition: ""
    }
  ],

  conclusion: {
    bilan: "Pour conclure, « Le Crapaud » est un poème étonnant. C’est un sonnet défiguré : il est inversé, il utilise des vers de huit syllabes, une ponctuation hachée, des tirets et la langue orale. Dans la première partie, Corbière crée une atmosphère inquiétante autour d’un chant mystérieux. Dans le dialogue, il oppose deux regards : celui qui voit seulement la laideur du crapaud et celui qui voit sa beauté. La chute révèle que le crapaud est le poète. Corbière fait donc un autoportrait peu flatteur : le poète est un marginal, rejeté et solitaire, mais il garde son chant et son « œil de lumière ». Comme Rimbaud, Corbière se libère des règles de la poésie et de l’image traditionnelle du poète.",
    ouverture: "On peut rapprocher ce poème de « L’Albatros » de Baudelaire, dans *Les Fleurs du mal* (1857). Baudelaire compare le poète à un grand oiseau de mer, magnifique dans le ciel mais ridicule sur le pont d’un bateau. Chez Baudelaire, le poète a des ailes immenses. Chez Corbière, il est « sans aile » : il est encore plus rabaissé."
  },

  entretien: [
    {
      question: "Pourquoi peut-on parler d’un sonnet « inversé » ?",
      reponse: "Parce qu’un sonnet classique commence par deux quatrains et se termine par deux tercets. Ici, c’est l’inverse : deux tercets, puis deux quatrains. De plus, les vers ont huit syllabes au lieu de douze. Corbière garde la forme du sonnet, mais il la met à l’envers."
    },
    {
      question: "Qu’est-ce qu’un poète maudit ?",
      reponse: "C’est un poète mal compris et rejeté par la société de son temps, souvent pauvre ou malheureux. L’expression vient d’un livre de Paul Verlaine, *Les Poètes maudits* (1884), qui présente notamment Corbière et Rimbaud. Dans « Le Crapaud », Corbière se présente justement comme un être rejeté."
    },
    {
      question: "Quel lien faire avec le parcours « Émancipations créatrices » ?",
      reponse: "Corbière se libère des règles du sonnet : il l’inverse et utilise l’octosyllabe. Il se libère aussi de l’image noble du poète : le poète n’est plus un oiseau ou un génie, mais un crapaud. Comme Rimbaud dans « Vénus Anadyomène », il fait de la poésie avec ce qui est laid. Cette libération crée un poème nouveau, plein de surprise et d’autodérision."
    },
    {
      question: "Pourquoi le poète se compare-t-il à un crapaud et non à un oiseau ?",
      reponse: "Pour se moquer de l’image traditionnelle du poète, souvent comparé à un oiseau qui vole vers l’idéal, comme le rossignol ou l’albatros. Le crapaud vit au sol, dans la boue et l’ombre. Il est jugé laid. Corbière exprime ainsi sa solitude, sa laideur et son rejet. Mais le crapaud chante quand même : le poète garde sa voix."
    },
    {
      question: "Quel rapport entre ce poème et le titre Les Amours jaunes ?",
      reponse: "Le jaune est la couleur du « rire jaune », c’est-à-dire d’un rire forcé, qui cache de la tristesse. Les amours de Corbière sont souvent malheureuses. Dans « Le Crapaud », la promenade amoureuse se termine mal : la personne aimée a horreur de celui qui chante."
    }
  ],

  arts: [
    {
      titre: "Le crapaud dans les contes",
      texte: "Dans le conte des frères Grimm « Le Roi Grenouille » (1812), une princesse trouve une grenouille repoussante. Mais la grenouille est un prince transformé par un sort. Ce conte montre qu’une beauté peut être cachée sous une apparence laide. C’est aussi ce que défend le promeneur quand il parle de « l’œil de lumière » du crapaud."
    },
    {
      titre: "Verlaine, Les Poètes maudits (1884)",
      texte: "Dans ce livre, Paul Verlaine présente des poètes qu’il admire mais que le public ne connaît pas ou rejette : Tristan Corbière, Arthur Rimbaud et Stéphane Mallarmé. Verlaine a fait découvrir Corbière dix ans après la publication des Amours jaunes. L’expression « poète maudit » est restée célèbre."
    }
  ],

  procedes: [
    { nom: "Sonnet inversé", citation: "Deux tercets puis deux quatrains", vers: "1-14", explication: "L’ordre habituel des strophes du sonnet est inversé.", effet: "Corbière garde la forme, mais il la met à l’envers : liberté et surprise." },
    { nom: "Octosyllabe", citation: "Un chant dans une nuit sans air", vers: "1-14", explication: "Vers de 8 syllabes, au lieu de l’alexandrin (12 syllabes) habituel dans le sonnet.", effet: "Le sonnet devient plus léger, plus rapide, moins noble." },
    { nom: "Phrase nominale", citation: "Un chant dans une nuit sans air…", vers: "1", explication: "Phrase sans verbe.", effet: "Début mystérieux : on ne sait pas qui chante." },
    { nom: "Métaphore", citation: "La lune plaque en métal clair", vers: "2", explication: "La lumière de la lune devient du métal.", effet: "Une lumière froide, dure, qui ne réchauffe pas." },
    { nom: "Antithèse", citation: "clair / sombre ; ombre / lumière ; Il chante / Horreur", vers: "2-3, 6, 11-12", explication: "Opposition de deux idées contraires.", effet: "Opposition entre la beauté et la laideur, entre la lumière et l’obscurité." },
    { nom: "Anaphore", citation: "Un chant… / … Un chant", vers: "1, 4", explication: "Répétition d’un mot au début de deux vers.", effet: "Le chant est le sujet du poème ; il est mystérieux." },
    { nom: "Comparaison", citation: "comme un écho", vers: "4", explication: "Rapprochement avec le mot « comme ».", effet: "Le chant est faible, fragile, lointain." },
    { nom: "Enjambement et rejet", citation: "tout vif / Enterré", vers: "4-5", explication: "La phrase continue au vers suivant ; « Enterré » est mis en valeur.", effet: "Image d’un être enterré vivant : malaise et idée de mort." },
    { nom: "Dialogue et langue orale", citation: "— Ça se tait : Viens ; Vois-tu pas", vers: "6, 12", explication: "Tirets du dialogue ; mots familiers (« ça ») ; négation sans « ne ».", effet: "La langue parlée entre dans le sonnet : la poésie se libère." },
    { nom: "Détournement de la scène romantique", citation: "ton soldat fidèle", vers: "8", explication: "Reprise d’éléments romantiques (nuit, lune, couple, chant) pour les transformer.", effet: "Le chant d’amour est celui d’un crapaud : Corbière se moque des clichés." },
    { nom: "Synérèse", citation: "poète (pwè-te)", vers: "9", explication: "Deux voyelles qui se suivent sont prononcées en une seule syllabe.", effet: "Le mot « poète » est raccourci : le poète est rabaissé." },
    { nom: "Oxymore", citation: "Rossignol de la boue", vers: "10", explication: "Deux mots d’idées contraires réunis.", effet: "Le crapaud-poète chante bien mais vit dans la saleté." },
    { nom: "Répétition et ponctuation expressive", citation: "Horreur ! … Horreur !! … Horreur pourquoi ?", vers: "10-11", explication: "Un même mot répété ; points d’exclamation doublés.", effet: "Le dégoût augmente ; le promeneur critique ce jugement." },
    { nom: "Image du tombeau", citation: "froid, sous sa pierre", vers: "13", explication: "La pierre fait penser à une pierre tombale.", effet: "Le crapaud rejeté retourne dans sa solitude, comme dans une tombe." },
    { nom: "Chute et autoportrait", citation: "Bonsoir — ce crapaud-là c’est moi.", vers: "14", explication: "Dernier vers surprenant qui révèle le sens du poème.", effet: "Le crapaud est le poète : autoportrait d’un marginal, avec autodérision." }
  ],

  glossaire: [
    { id: "crapaud", terme: "Crapaud", cat: "Mots du poème", definition: "Petit animal qui ressemble à une grenouille, avec une peau épaisse et des bosses. Il vit dans les endroits humides et sort surtout la nuit.", exemples: ["« — Un crapaud ! » (v. 7).", "Le crapaud chante la nuit au bord de l’étang."] },
    { id: "plaquer", terme: "Plaquer", cat: "Mots du poème", definition: "Couvrir un objet d’une fine couche de métal.", exemples: ["« La lune plaque en métal clair » (v. 2).", "Une bague plaquée or."] },
    { id: "decoupure", terme: "Découpure", cat: "Mots du poème", definition: "Forme découpée, bord irrégulier.", exemples: ["« Les découpures du vert sombre » (v. 3) : les formes des feuilles dans la nuit.", "Les découpures d’une feuille de chêne."] },
    { id: "echo", terme: "Écho", cat: "Mots du poème", definition: "Son qui se répète parce qu’il est renvoyé par un mur ou une montagne. Il est plus faible que le son de départ.", exemples: ["« Comme un écho » (v. 4).", "Dans la montagne, on entend l’écho de sa voix."] },
    { id: "vif", terme: "Vif (tout vif)", cat: "Mots du poème", definition: "Vivant. « Enterré tout vif » : enterré alors qu’on est encore vivant.", exemples: ["« tout vif / Enterré » (v. 4-5).", "Brûlé vif."] },
    { id: "massif", terme: "Massif", cat: "Mots du poème", definition: "Groupe d’arbustes ou de fleurs plantés ensemble dans un jardin.", exemples: ["« Sous le massif » (v. 5).", "Un massif de roses."] },
    { id: "tondu", terme: "Tondu", cat: "Mots du poème", definition: "Qui a les cheveux ou les poils coupés très court.", exemples: ["« Poète tondu » (v. 9).", "Le mouton est tondu au printemps."] },
    { id: "rossignol", terme: "Rossignol", cat: "Mots du poème", definition: "Petit oiseau brun célèbre pour son chant très beau, souvent la nuit. Il représente la poésie et l’amour.", exemples: ["« Rossignol de la boue » (v. 10).", "Dans Roméo et Juliette, Juliette entend le rossignol."] },
    { id: "boue", terme: "Boue", cat: "Mots du poème", definition: "Terre mélangée d’eau, sale et collante.", exemples: ["« Rossignol de la boue » (v. 10).", "Ses chaussures étaient pleines de boue."] },
    { id: "samson", terme: "Samson", cat: "Mots du poème", definition: "Personnage de la Bible d’une force extraordinaire. Sa force venait de ses cheveux. Il l’a perdue quand Dalila les lui a fait couper.", exemples: ["« Poète tondu » (v. 9) peut faire penser à Samson.", "Samson et Dalila."] },
    { id: "phrase-nominale", terme: "Phrase nominale", cat: "Figures et procédés", definition: "Phrase sans verbe conjugué, construite autour d’un nom.", exemples: ["« Un chant dans une nuit sans air… » (v. 1).", "« Quelle belle journée ! »"] },
    { id: "metaphore", terme: "Métaphore", cat: "Figures et procédés", definition: "Rapprochement de deux éléments sans mot de comparaison.", exemples: ["« La lune plaque en métal clair » (v. 2).", "« son œil de lumière » (v. 12)."] },
    { id: "comparaison", terme: "Comparaison", cat: "Figures et procédés", definition: "Rapprochement de deux éléments avec un mot de comparaison (comme, tel, pareil à…).", exemples: ["« comme un écho » (v. 4).", "Il est doux comme un agneau."] },
    { id: "antithese", terme: "Antithèse", cat: "Figures et procédés", definition: "Opposition de deux mots ou de deux idées contraires.", exemples: ["« clair » / « sombre » (v. 2-3).", "« Il chante » / « Horreur » (v. 11)."] },
    { id: "anaphore", terme: "Anaphore", cat: "Figures et procédés", definition: "Répétition d’un mot ou d’un groupe de mots au début de plusieurs vers ou phrases.", exemples: ["« Un chant » (v. 1 et 4).", "« Mon bras… mon bras… »"] },
    { id: "oxymore", terme: "Oxymore", cat: "Figures et procédés", definition: "Deux mots de sens contraire réunis dans la même expression.", exemples: ["« Rossignol de la boue » (v. 10).", "« Un silence assourdissant »."] },
    { id: "autoportrait", terme: "Autoportrait", cat: "Registres et notions", definition: "Portrait qu’un artiste fait de lui-même.", exemples: ["« Ce crapaud-là c’est moi » : le poème est un autoportrait.", "Les autoportraits du peintre Van Gogh."] },
    { id: "autoderision", terme: "Autodérision", cat: "Registres et notions", definition: "Le fait de se moquer de soi-même.", exemples: ["Corbière se présente comme un crapaud.", "Un humoriste qui fait des blagues sur sa taille."] },
    { id: "poete-maudit", terme: "Poète maudit", cat: "Registres et notions", definition: "Poète mal compris et rejeté par la société de son temps. L’expression vient du livre de Verlaine Les Poètes maudits (1884).", exemples: ["Corbière et Rimbaud sont des poètes maudits.", "Le poète maudit vit souvent seul et pauvre."] },
    { id: "marginal", terme: "Marginal", cat: "Registres et notions", definition: "Personne qui vit à l’écart de la société, en dehors des règles habituelles.", exemples: ["Le crapaud-poète est un marginal : il vit seul, sous sa pierre.", "Un vagabond est un marginal."] },
    { id: "registre-romantique", terme: "Scène romantique", cat: "Registres et notions", definition: "Scène typique de la poésie romantique : la nuit, la lune, la nature, un couple d’amoureux, un chant.", exemples: ["Le début du poème reprend ces éléments.", "« Le Lac » de Lamartine décrit une promenade nocturne à deux."] },
    { id: "discours-direct", terme: "Discours direct", cat: "Grammaire", definition: "On rapporte exactement les paroles de quelqu’un. Au théâtre ou dans un dialogue, chaque tiret indique un changement de personne.", exemples: ["« — Un crapaud ! — Pourquoi cette peur » (v. 7).", "Il dit : « J’arrive. »"] },
    { id: "imperatif", terme: "Impératif", cat: "Grammaire", definition: "Mode du verbe qui sert à donner un ordre ou un conseil.", exemples: ["« Viens » (v. 6), « Vois-le » (v. 9).", "« Écoute ! »"] },
    { id: "sonnet", terme: "Sonnet", cat: "Versification", definition: "Poème de 14 vers. Normalement : deux quatrains, puis deux tercets.", exemples: ["« Le Crapaud » est un sonnet inversé : deux tercets, puis deux quatrains.", "Le dernier vers s’appelle la chute."] },
    { id: "octosyllabe", terme: "Octosyllabe", cat: "Versification", definition: "Vers de 8 syllabes.", exemples: ["« Un¹ chant² dans³ u⁴ ne⁵ nuit⁶ sans⁷ air⁸ ».", "Le sonnet classique utilise plutôt l’alexandrin (12 syllabes)."] },
    { id: "synerese", terme: "Synérèse", cat: "Versification", definition: "Deux voyelles qui se suivent dans un mot sont prononcées en une seule syllabe.", exemples: ["« poète » prononcé « pwè-te » (v. 9).", "C’est le contraire de la diérèse (« li-on »)."] },
    { id: "enjambement", terme: "Enjambement", cat: "Versification", definition: "La phrase continue sur le vers suivant, sans pause à la fin du vers.", exemples: ["« La lune plaque en métal clair / Les découpures » (v. 2-3).", "« tout vif / Enterré » (v. 4-5)."] },
    { id: "rejet", terme: "Rejet", cat: "Versification", definition: "Un mot ou un groupe de mots court est placé au début du vers suivant. Il est mis en valeur.", exemples: ["« Enterré » (v. 5).", "« Rossignol de la boue » (v. 10)."] },
    { id: "chute", terme: "Chute (ou pointe)", cat: "Versification", definition: "Dernier vers d’un sonnet, qui surprend le lecteur et révèle le sens du poème.", exemples: ["« Bonsoir — ce crapaud-là c’est moi. » (v. 14).", "Après la chute, on relit le poème autrement."] }
  ],

  quiz: [
    { q: "Qui a écrit « Le Crapaud » ?", options: ["Tristan Corbière", "Arthur Rimbaud", "Paul Verlaine", "Charles Baudelaire"], bonne: 0, justification: "Le poème vient des Amours jaunes de Tristan Corbière (1873)." },
    { q: "Combien de syllabes ont les vers de ce poème ?", options: ["8", "12", "10", "6"], bonne: 0, justification: "Ce sont des octosyllabes, alors que le sonnet classique est en alexandrins." },
    { q: "Pourquoi parle-t-on de sonnet « inversé » ?", options: ["Il commence par les tercets et se termine par les quatrains", "Il se lit de droite à gauche", "Il n’a pas de rimes", "Il a 41 vers"], bonne: 0, justification: "L’ordre habituel (deux quatrains, deux tercets) est inversé." },
    { q: "Le vers 1 « Un chant dans une nuit sans air… » est…", options: ["une phrase nominale", "une phrase interrogative", "une phrase à l’impératif", "une phrase négative"], bonne: 0, justification: "Il n’y a pas de verbe conjugué." },
    { q: "Que signifie « une nuit sans air » ?", options: ["Une nuit étouffante, où l’on respire mal", "Une nuit sans musique", "Une nuit sans lune", "Une nuit froide"], bonne: 0, justification: "L’absence d’air crée une atmosphère étouffante et inquiétante." },
    { q: "« La lune plaque en métal clair » : quelle figure de style ?", options: ["Une métaphore", "Une comparaison", "Une anaphore", "Une litote"], bonne: 0, justification: "La lumière devient du métal, sans mot de comparaison." },
    { q: "« comme un écho » est…", options: ["une comparaison", "une métaphore", "un oxymore", "une hyperbole"], bonne: 0, justification: "Il y a le mot de comparaison « comme »." },
    { q: "Que signifie « tout vif / Enterré » ?", options: ["Enterré alors qu’il est encore vivant", "Enterré très vite", "Enterré avec joie", "Enterré au soleil"], bonne: 0, justification: "« Vif » signifie vivant. L’image crée un malaise et fait penser à la mort." },
    { q: "Qu’indique le tiret au début du vers 6 ?", options: ["Le début d’un dialogue", "La fin du poème", "Une liste", "Une citation latine"], bonne: 0, justification: "Chaque tiret indique qu’une personne parle." },
    { q: "Quel mot du vers 6 appartient à la langue orale et familière ?", options: ["Ça", "ombre", "Viens", "là"], bonne: 0, justification: "« Ça » est familier. Corbière fait entrer la langue parlée dans le sonnet." },
    { q: "Que suggère l’expression « ton soldat fidèle » ?", options: ["Les deux promeneurs sont sans doute un couple d’amoureux", "Le promeneur est un vrai soldat", "Le crapaud est un soldat", "Le poète part à la guerre"], bonne: 0, justification: "C’est un vocabulaire amoureux : le promeneur se présente comme le protecteur de la personne qu’il aime." },
    { q: "Comment faut-il prononcer « poète » au vers 9 pour avoir 8 syllabes ?", options: ["En deux syllabes : « pwè-te » (synérèse)", "En trois syllabes : « po-è-te » (diérèse)", "En une syllabe", "On ne le prononce pas"], bonne: 0, justification: "La synérèse réunit deux voyelles en une syllabe. Le mot « poète » est raccourci, comme le poète est rabaissé." },
    { q: "Que signifie « sans aile » ?", options: ["Le poète ne peut pas voler vers l’idéal", "Le crapaud a perdu une patte", "Le poète est malade", "Le poète est très rapide"], bonne: 0, justification: "Le poète est traditionnellement représenté avec des ailes. Ici, il reste au sol." },
    { q: "« Rossignol de la boue » est…", options: ["un oxymore", "une comparaison", "une anaphore", "un euphémisme"], bonne: 0, justification: "Le rossignol (beau chant) et la boue (saleté) sont deux idées contraires réunies." },
    { q: "Combien de fois le mot « Horreur » apparaît-il ?", options: ["3 fois", "1 fois", "2 fois", "5 fois"], bonne: 0, justification: "Une fois au vers 10 et deux fois au vers 11. La répétition montre le dégoût." },
    { q: "Que représente « son œil de lumière » ?", options: ["Une beauté intérieure que l’on voit si l’on regarde bien", "Une lampe", "La lune", "Une maladie des yeux"], bonne: 0, justification: "La lumière de l’œil s’oppose à l’ombre : le crapaud, comme le poète, a une beauté cachée." },
    { q: "À quoi fait penser « sous sa pierre » ?", options: ["À une tombe", "À une maison", "À une montagne", "À un bijou"], bonne: 0, justification: "La pierre fait penser à une pierre tombale : le crapaud rejeté retourne dans la solitude, comme dans la mort." },
    { q: "Que révèle le dernier vers ?", options: ["Le crapaud, c’est le poète", "Le crapaud est un prince", "La femme est un crapaud", "Le poème est un rêve"], bonne: 0, justification: "« Ce crapaud-là c’est moi » : le poème est un autoportrait." },
    { q: "Qu’est-ce que l’autodérision ?", options: ["Se moquer de soi-même", "Se moquer des autres", "Parler de soi avec fierté", "Ne pas parler de soi"], bonne: 0, justification: "Corbière se présente comme un crapaud laid et rejeté : il se moque de lui-même." },
    { q: "Quel poème de Baudelaire peut-on rapprocher du « Crapaud » ?", options: ["« L’Albatros »", "« Le Dormeur du val »", "« Le Lac »", "« Demain, dès l’aube »"], bonne: 0, justification: "Dans « L’Albatros », Baudelaire compare le poète à un oiseau ridicule sur le pont d’un bateau." }
  ],

  exercices: [
    {
      id: "situer-lire",
      titre: "Situer et lire le texte",
      critere: "Introduction et lecture expressive (lecture : 2 points)",
      objectif: "Présenter le texte en quelques phrases et le lire à voix haute.",
      exemple: {
        consigne: "Compter les syllabes du vers 9 : « Vois-le, poète tondu, sans aile, ».",
        etapes: [
          { titre: "1. Je découpe le vers normalement", texte: "Vois¹ le² po³ è⁴ te⁵ ton⁶ du⁷ sans⁸ ai⁹(le) : 9 syllabes." },
          { titre: "2. Je constate le problème", texte: "Les autres vers ont 8 syllabes. Il y a une syllabe de trop." },
          { titre: "3. Je trouve la solution", texte: "On prononce « poète » en deux syllabes : « pwè-te ». C’est une synérèse." }
        ],
        reponse: "Vois¹ le² poè³ te⁴ ton⁵ du⁶ sans⁷ ai⁸(le) : 8 syllabes grâce à la synérèse sur « poète »."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Combien de syllabes compte le vers 1 : « Un chant dans une nuit sans air… » ?", options: ["8", "7", "9", "12"], bonne: 0, correction: "Un¹ chant² dans³ u⁴ ne⁵ nuit⁶ sans⁷ air⁸. Le e de « une » compte, car il est suivi d’une consonne (« nuit »)." },
        { niveau: 1, type: "multi", consigne: "Comment faut-il lire ce poème ? (plusieurs réponses)", options: ["Changer de voix à chaque tiret du dialogue", "Faire un long silence avant le dernier vers", "Lire les vers 1 à 5 à voix basse", "Lire tout le poème très vite, sans pause"], bonnes: [0, 1, 2], correction: "Le poème a beaucoup de pauses, de tirets et de points de suspension : il faut les respecter." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre les éléments de l’introduction.", elements: ["L’image traditionnelle du poète-oiseau", "Présentation de Corbière", "Le recueil Les Amours jaunes et les poètes maudits", "La situation : un sonnet inversé, un dialogue nocturne", "Lecture", "Problématique et annonce des mouvements"], correction: "On présente, on situe, on lit, puis on pose la question et on annonce le plan." },
        { niveau: 3, type: "redaction", consigne: "Présente Corbière et son recueil en 3 ou 4 phrases.", aide: ["Dates de naissance et de mort.", "Son caractère : autodérision.", "Les Amours jaunes, 1873, sans succès.", "Verlaine, Les Poètes maudits."], modele: "Tristan Corbière est un poète breton né en 1845 et mort en 1875, à vingt-neuf ans. Il se trouvait laid et il se moque souvent de lui-même dans ses poèmes. Son unique recueil, Les Amours jaunes, est publié en 1873 sans aucun succès. En 1884, Verlaine le fait connaître dans Les Poètes maudits.", criteres: ["J’ai donné les dates.", "J’ai parlé de l’autodérision.", "J’ai nommé le recueil.", "J’ai cité Verlaine."] }
      ]
    },
    {
      id: "problematique-mouvements",
      titre: "Problématique et mouvements",
      critere: "Explication : projet de lecture et structure (8 points)",
      objectif: "Découper le texte en mouvements, leur donner un titre et formuler une problématique.",
      exemple: {
        consigne: "Repérer où commence le dialogue.",
        etapes: [
          { titre: "1. Je cherche les tirets", texte: "Le tiret du vers 2 est une ponctuation de description. Au vers 6, « Ça se tait : Viens » : quelqu’un parle." },
          { titre: "2. Je vérifie avec les verbes", texte: "« Viens » est un impératif adressé à une autre personne." },
          { titre: "3. Je conclus", texte: "Le dialogue commence au vers 6." }
        ],
        reponse: "Le deuxième mouvement (le dialogue) commence au vers 6."
      },
      items: [
        { niveau: 1, type: "reperage", consigne: "Clique sur les vers qui forment le premier mouvement (l’atmosphère inquiétante).", bonnes: [1, 2, 3, 4, 5], correction: "Les vers 1 à 5 décrivent la nuit et le chant mystérieux, avant le dialogue." },
        { niveau: 2, type: "associer", consigne: "Associe chaque mouvement à son titre.", paires: [["Vers 1 à 5", "Une atmosphère inquiétante"], ["Vers 6 à 13", "Un dialogue surprenant au sujet d’un crapaud"], ["Vers 14", "Le crapaud-poète"]], correction: "Description, dialogue, puis révélation finale." },
        { niveau: 2, type: "qcm", consigne: "Quelle problématique convient le mieux ?", options: ["Comment Corbière fait-il de ce sonnet étonnant un autoportrait du poète en marginal ?", "Qu’est-ce qu’un crapaud ?", "Pourquoi la lune brille-t-elle ?", "Corbière aime-t-il les animaux ?"], bonne: 0, correction: "La problématique porte sur le « comment » et sur le sens du poème." },
        { niveau: 3, type: "redaction", consigne: "Formule une autre problématique en lien avec la forme du poème.", aide: ["Pense au sonnet inversé.", "Pense à la surprise finale."], modele: "En quoi ce sonnet défiguré permet-il au poète de faire son propre portrait ?", criteres: ["C’est une vraie question.", "Elle parle de la forme.", "Elle parle du sens du poème."] }
      ]
    },
    {
      id: "reperer-procedes",
      titre: "Repérer les procédés",
      critere: "Explication : identification précise des procédés (8 points)",
      objectif: "Reconnaître et nommer correctement les procédés d’écriture.",
      exemple: {
        consigne: "Identifier le procédé dans « Rossignol de la boue ».",
        etapes: [
          { titre: "1. Je cherche le sens des mots", texte: "Rossignol : oiseau au chant magnifique. Boue : terre sale." },
          { titre: "2. Je repère l’opposition", texte: "Les deux mots ont des idées contraires et sont réunis." },
          { titre: "3. Je nomme", texte: "C’est un oxymore." }
        ],
        reponse: "Oxymore : le crapaud-poète chante bien mais vit dans la saleté."
      },
      items: [
        { niveau: 1, type: "associer", consigne: "Associe chaque citation à son procédé.", paires: [["Un chant dans une nuit sans air…", "Phrase nominale"], ["comme un écho", "Comparaison"], ["Rossignol de la boue", "Oxymore"], ["poète (pwè-te)", "Synérèse"], ["ce crapaud-là c’est moi", "Chute"]], correction: "Chaque procédé est expliqué dans l’onglet « Procédés »." },
        { niveau: 2, type: "multi", consigne: "Quels éléments appartiennent à une scène romantique traditionnelle ? (plusieurs réponses)", options: ["la nuit", "la lune", "un couple d’amoureux", "un crapaud", "la boue"], bonnes: [0, 1, 2], correction: "La nuit, la lune et le couple sont des éléments romantiques. Le crapaud et la boue les détournent." },
        { niveau: 2, type: "qcm", consigne: "Pourquoi « Vois-tu pas » est-il une forme familière ?", options: ["Il manque le « ne » de la négation", "Il y a un tutoiement", "C’est une question", "Le verbe est à l’impératif"], bonne: 0, correction: "La forme correcte serait « Ne vois-tu pas ». L’oubli du « ne » est typique de la langue orale." },
        { niveau: 3, type: "reperage", consigne: "Clique sur les vers où l’on trouve un tiret de dialogue.", bonnes: [6, 7, 10, 11], correction: "v. 6, 7, 10 et 11. Le tiret du vers 2 n’est pas un tiret de dialogue. Le tiret du vers 14 sépare « Bonsoir » du reste de la phrase." }
      ]
    },
    {
      id: "analyser-procede",
      titre: "Analyser un procédé",
      critere: "Explication : interprétation, lien forme / sens (8 points)",
      objectif: "Citer, nommer, puis expliquer l’effet (méthode C-N-I : Citer, Nommer, Interpréter).",
      exemple: {
        consigne: "Analyser « Vois-le, poète tondu, sans aile » (v. 9).",
        etapes: [
          { titre: "Citer", texte: "« Vois-le, poète tondu, sans aile »" },
          { titre: "Nommer", texte: "Le crapaud est appelé « poète » ; deux mots négatifs : « tondu », « sans aile » ; synérèse sur « poète »." },
          { titre: "Interpréter", texte: "Le poète a perdu sa force (comme Samson) et il ne peut pas voler vers l’idéal. Il est rabaissé." }
        ],
        reponse: "Le crapaud devient un poète faible et rabaissé, qui ne peut plus s’élever."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle est la meilleure analyse de « sous sa pierre » (v. 13) ?", options: ["La pierre fait penser à une tombe : le crapaud rejeté retourne dans la solitude, comme dans la mort.", "Le crapaud habite sous une pierre.", "C’est une métaphore.", "La pierre est grise."], bonne: 0, correction: "Il faut expliquer l’effet, pas seulement décrire ou nommer." },
        { niveau: 2, type: "qcm", consigne: "Que montre la répétition de « Horreur » ?", options: ["Le dégoût de l’un des promeneurs augmente, alors que l’autre défend le crapaud", "Le crapaud a peur", "Le poète aime l’horreur", "Il fait très froid"], bonne: 0, correction: "Les deux promeneurs ont des avis opposés : l’un voit la laideur, l’autre le chant." },
        { niveau: 2, type: "redaction", consigne: "Analyse « Rossignol de la boue » avec la méthode C-N-I.", aide: ["Citer.", "Nommer : oxymore, métaphore.", "Interpréter : qu’est-ce que cela dit du poète ?"], modele: "Le promeneur appelle le crapaud « Rossignol de la boue ». C’est un oxymore : le rossignol, oiseau au chant magnifique, est associé à la boue, qui est sale. C’est aussi une métaphore, car le crapaud est appelé rossignol sans mot de comparaison. Cela montre que le crapaud a un beau chant mais vit dans la saleté. Comme lui, le poète est capable de beauté, mais il est rejeté.", criteres: ["J’ai cité.", "J’ai nommé l’oxymore.", "J’ai expliqué les deux mots.", "J’ai relié au poète."] },
        { niveau: 3, type: "redaction", consigne: "Analyse le dernier vers en au moins quatre phrases.", aide: ["La ligne de points.", "« Bonsoir » : la politesse.", "« c’est moi » : la chute et l’autoportrait.", "L’écho avec « Un chant » au vers 1."], modele: "Le dernier vers est séparé du poème par une ligne de points, qui crée un silence. Il commence par « Bonsoir », une formule polie qui s’oppose aux cris d’« Horreur ». Puis le poète dit « ce crapaud-là c’est moi » : c’est la chute. Le lecteur comprend que tout le poème est un autoportrait. Le poème commençait par « Un chant » et se termine par « c’est moi » : le chant était celui du poète. Corbière se présente ainsi comme un marginal rejeté, avec autodérision.", criteres: ["J’ai parlé de la ligne de points.", "J’ai parlé de « Bonsoir ».", "J’ai expliqué la chute.", "J’ai fait le lien avec le vers 1.", "J’ai parlé d’autoportrait ou d’autodérision."] }
      ]
    },
    {
      id: "expliquer-mouvement",
      titre: "Expliquer un mouvement à l’oral",
      critere: "Explication : progression, enchaînements et expression orale (8 points)",
      objectif: "Enchaîner plusieurs analyses avec des connecteurs et des transitions.",
      exemple: {
        consigne: "Construire l’explication orale du premier mouvement (v. 1-5).",
        etapes: [
          { titre: "1. J’annonce l’idée", texte: "« Dans les vers 1 à 5, Corbière crée une atmosphère inquiétante autour d’un chant mystérieux. »" },
          { titre: "2. J’avance dans l’ordre", texte: "« D’abord, la phrase nominale… Ensuite, la lune… Puis, l’écho… Enfin, l’être enterré vif. »" },
          { titre: "3. Je fais la transition", texte: "« Au vers 6, des voix apparaissent : le poème devient un dialogue. »" }
        ],
        reponse: "Idée → analyses dans l’ordre → transition."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quel connecteur peut introduire la dernière analyse d’un mouvement ?", options: ["Enfin", "D’abord", "Premièrement", "Au début"], bonne: 0, correction: "« Enfin » annonce le dernier élément." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre l’explication du deuxième mouvement.", elements: ["« Ça se tait : Viens » : le dialogue et la langue orale", "« Un crapaud ! » : la révélation", "« ton soldat fidèle » : la scène romantique détournée", "« poète tondu, sans aile » : le poète rabaissé", "« Rossignol de la boue » : l’oxymore", "« Horreur pourquoi ? » : deux regards opposés", "« son œil de lumière » : la beauté cachée", "« sous sa pierre » : la tombe"], correction: "On suit l’ordre du texte, vers après vers." },
        { niveau: 2, type: "qcm", consigne: "Quelle transition convient avant le dernier vers ?", options: ["« Le crapaud a disparu sous sa pierre. Après une ligne de points, le dernier vers révèle son identité. »", "« Je passe au vers 14. »", "« Le crapaud est parti. »", "« C’est la fin. »"], bonne: 0, correction: "La transition résume et annonce." },
        { niveau: 3, type: "redaction", consigne: "Rédige l’explication des vers 6 à 8 comme à l’oral (4 à 6 phrases).", aide: ["Le tiret et « Ça ».", "« Viens » : impératif.", "« Un crapaud ! » : révélation.", "« ton soldat fidèle » : couple et scène romantique."], modele: "Au vers 6, le tiret indique que quelqu’un parle : le poème devient un dialogue. Le pronom familier « Ça » fait entrer la langue orale dans le sonnet. L’impératif « Viens » invite l’autre promeneur à s’approcher. Au vers 7, l’exclamation « Un crapaud ! » révèle enfin le chanteur et exprime la peur. Puis l’expression « ton soldat fidèle » montre que les promeneurs sont sans doute un couple. Corbière reprend donc une scène romantique, avec la nuit et la lune, mais le chant d’amour est celui d’un crapaud.", criteres: ["J’ai suivi l’ordre des vers.", "J’ai utilisé des connecteurs.", "J’ai analysé au moins trois procédés.", "J’ai parlé de la scène romantique."] }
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
          { titre: "1. Je rappelle la question", texte: "Comment Corbière fait-il de ce sonnet un autoportrait du poète en marginal ?" },
          { titre: "2. Je résume", texte: "Atmosphère inquiétante → dialogue avec deux regards opposés → chute : le crapaud, c’est le poète." },
          { titre: "3. Je parle de la forme", texte: "Sonnet inversé, octosyllabes, langue orale : un sonnet défiguré." },
          { titre: "4. J’ouvre", texte: "Baudelaire, « L’Albatros »." }
        ],
        reponse: "Question → résumé → forme → ouverture."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle ouverture est la plus pertinente ?", options: ["« L’Albatros » de Baudelaire, où le poète est aussi un animal ridicule et rejeté.", "Les crapauds sont des animaux protégés.", "Corbière est mort jeune.", "Ce poème est court."], bonne: 0, correction: "L’ouverture rapproche une œuvre qui traite le même sujet : l’image du poète rejeté." },
        { niveau: 2, type: "multi", consigne: "Quels éléments font de ce poème un « sonnet défiguré » ? (plusieurs réponses)", options: ["Les strophes sont inversées", "Les vers ont 8 syllabes", "La ponctuation est hachée", "Il y a 14 vers", "Il y a une chute"], bonnes: [0, 1, 2], correction: "Les 14 vers et la chute respectent au contraire la forme du sonnet." },
        { niveau: 3, type: "redaction", consigne: "Rédige la conclusion complète en 5 à 6 phrases.", aide: ["Forme défigurée.", "Trois mouvements.", "Autoportrait du marginal.", "Lien avec l’émancipation.", "Ouverture."], modele: "Pour conclure, « Le Crapaud » est un sonnet défiguré : il est inversé, en octosyllabes, avec une ponctuation hachée et une langue orale. Corbière crée d’abord une atmosphère inquiétante autour d’un chant mystérieux. Puis le dialogue oppose deux regards sur le crapaud : la laideur ou la beauté du chant. La chute révèle que le crapaud est le poète : c’est un autoportrait de marginal, avec autodérision. Comme Rimbaud, Corbière se libère des règles et de l’image noble du poète. On peut rapprocher ce poème de « L’Albatros » de Baudelaire.", criteres: ["J’ai parlé de la forme.", "J’ai résumé les mouvements.", "J’ai parlé d’autoportrait.", "J’ai fait le lien avec l’émancipation.", "J’ai proposé une ouverture."] }
      ]
    },
    {
      id: "grammaire",
      titre: "La question de grammaire",
      critere: "Question de grammaire (2 points)",
      objectif: "Analyser une phrase courte du texte selon les notions du programme de première.",
      exemple: {
        consigne: "Analyser l’interrogation « Vois-tu pas son œil de lumière… » (v. 12).",
        etapes: [
          { titre: "1. Je repère le type d’interrogation", texte: "On peut répondre par oui ou par non : c’est une interrogation totale." },
          { titre: "2. Je repère la construction", texte: "Le sujet « tu » est placé après le verbe « vois » : c’est l’inversion du sujet." },
          { titre: "3. Je repère la négation", texte: "C’est une interrogation à la forme négative, mais le « ne » est absent : « pas » seul. C’est une construction familière." }
        ],
        reponse: "Interrogation totale, avec inversion du sujet, à la forme négative familière (« ne » omis)."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "« Horreur pourquoi ? » (v. 11) est une interrogation…", options: ["partielle", "totale", "indirecte", "rhétorique sans mot interrogatif"], bonne: 0, correction: "Elle contient le mot interrogatif « pourquoi » : on ne peut pas répondre par oui ou non." },
        { niveau: 2, type: "qcm", consigne: "Au vers 1, la phrase « Un chant dans une nuit sans air… » est…", options: ["une phrase nominale (sans verbe)", "une phrase verbale", "une phrase impérative", "une phrase interrogative"], bonne: 0, correction: "Il n’y a aucun verbe conjugué : la phrase est construite autour du nom « chant »." },
        { niveau: 2, type: "multi", consigne: "« Non : il s’en va, froid, sous sa pierre » : quelles affirmations sont justes ? (plusieurs réponses)", options: ["« il » est le sujet de « s’en va »", "« froid » est un adjectif apposé au sujet", "« sous sa pierre » est un complément circonstanciel de lieu", "« s’en va » est à l’imparfait"], bonnes: [0, 1, 2], correction: "« S’en va » est au présent de l’indicatif." },
        { niveau: 3, type: "redaction", consigne: "Réécris « Vois-tu pas son œil de lumière » de trois façons correctes à l’écrit soutenu ou courant.", aide: ["Ajoute le « ne ».", "Utilise « est-ce que ».", "Utilise l’intonation seule."], modele: "« Ne vois-tu pas son œil de lumière ? » (inversion, négation complète) ; « Est-ce que tu ne vois pas son œil de lumière ? » ; « Tu ne vois pas son œil de lumière ? » (intonation).", criteres: ["J’ai rétabli le « ne ».", "J’ai utilisé « est-ce que ».", "J’ai utilisé l’intonation."] }
      ]
    },
    {
      id: "entretien",
      titre: "Préparer l’entretien",
      critere: "Deuxième partie : présentation de l’œuvre et entretien (8 points)",
      objectif: "Réagir aux questions de l’examinateur, faire des liens avec le parcours et d’autres œuvres.",
      exemple: {
        consigne: "Répondre à : « Qu’est-ce qu’un poète maudit ? »",
        etapes: [
          { titre: "1. Je définis", texte: "Un poète rejeté par la société de son temps." },
          { titre: "2. Je donne l’origine", texte: "Verlaine, Les Poètes maudits, 1884 : Corbière, Rimbaud, Mallarmé." },
          { titre: "3. Je relie au texte", texte: "Le crapaud rejeté, « sous sa pierre », est une image du poète maudit." }
        ],
        reponse: "Définir → donner l’origine → relier au texte."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Qui a écrit Les Poètes maudits (1884) ?", options: ["Paul Verlaine", "Victor Hugo", "Arthur Rimbaud", "Molière"], bonne: 0, correction: "Verlaine y présente Corbière, Rimbaud et Mallarmé." },
        { niveau: 2, type: "associer", consigne: "Associe chaque œuvre à son lien avec le poème.", paires: [["Baudelaire, « L’Albatros »", "Le poète comparé à un oiseau ridicule"], ["Grimm, « Le Roi Grenouille »", "Une beauté cachée sous une apparence laide"], ["Rimbaud, « Vénus Anadyomène »", "Faire de la poésie avec ce qui est laid"], ["Verlaine, Les Poètes maudits", "Le poète rejeté par la société"]], correction: "Chaque lien s’appuie sur un élément précis du poème." },
        { niveau: 3, type: "redaction", consigne: "Réponds à l’oral (4 à 6 phrases) : « Pourquoi étudier ce poème avec le Cahier de Douai ? »", aide: ["Point commun : émancipation des règles.", "Point commun : la laideur.", "Point commun : la jeunesse et le rejet.", "Une différence."], modele: "Comme Rimbaud, Corbière se libère des règles de la poésie classique : il inverse le sonnet et utilise la langue orale. Comme Rimbaud dans « Vénus Anadyomène », il fait de la poésie avec ce qui est laid. Les deux poètes ont aussi été présentés par Verlaine comme des poètes maudits. Mais Rimbaud se révolte surtout contre les autres, alors que Corbière se moque surtout de lui-même.", criteres: ["J’ai donné au moins deux points communs.", "J’ai cité un poème de Rimbaud.", "J’ai donné une différence."] }
      ]
    }
  ]
});
