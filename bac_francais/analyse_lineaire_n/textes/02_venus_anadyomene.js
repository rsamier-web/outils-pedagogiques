/* =====================================================================
   Analyse linéaire · Rimbaud, « Vénus Anadyomène » (27 juillet 1870)
   Règle d'écriture : phrases courtes, tout est dit explicitement.
   Pour chaque procédé : je cite, je nomme, je définis, puis « Cela montre que… ».
   Balisage : **gras**, *italique*, [[id]] ou [[id|texte affiché]].
   ===================================================================== */

AL_ENREGISTRER({
  id: "venus-anadyomene",
  numero: 2,
  titre: "Vénus Anadyomène",
  auteur: "Arthur Rimbaud",
  date: "27 juillet 1870",
  oeuvre: "Cahier de Douai (1870)",
  objetEtude: {
    titre: "La poésie du XIXe siècle au XXIe siècle",
    enjeu: "Lire un recueil de poésie en entier. Comprendre comment un poète utilise le rythme, les sons, les images et les formes pour dire ce qu’il pense et ce qu’il ressent."
  },
  parcours: {
    titre: "Émancipations créatrices",
    oeuvre: "Arthur Rimbaud, Cahier de Douai",
    enjeu: "« S’émanciper » veut dire « se libérer d’une autorité ». En 1870, Rimbaud a 16 ans. Il veut se libérer de sa mère, de l’école, de la religion, du pouvoir de Napoléon III et des règles de la poésie classique. Le parcours montre que cette libération est « créatrice » : elle produit des poèmes nouveaux."
  },

  forme: "vers",
  texte: [
    { strophe: "Premier quatrain", vers: [
      "Comme d’un cercueil vert en fer blanc, une tête",
      "De femme à cheveux bruns fortement pommadés",
      "D’une vieille baignoire émerge, lente et bête,",
      "Avec des déficits assez mal ravaudés ;"
    ]},
    { strophe: "Second quatrain", vers: [
      "Puis le col gras et gris, les larges omoplates",
      "Qui saillent ; le dos court qui rentre et qui ressort ;",
      "Puis les rondeurs des reins semblent prendre l’essor ;",
      "La graisse sous la peau paraît en feuilles plates ;"
    ]},
    { strophe: "Premier tercet", vers: [
      "L’échine est un peu rouge, et le tout sent un goût",
      "Horrible étrangement ; on remarque surtout",
      "Des singularités qu’il faut voir à la loupe…"
    ]},
    { strophe: "Second tercet", vers: [
      "Les reins portent deux mots gravés : Clara Venus ;",
      "— Et tout ce corps remue et tend sa large croupe",
      "Belle hideusement d’un ulcère à l’anus."
    ]}
  ],
  signature: "Arthur Rimbaud, 27 juillet 1870",

  lecture: [
    "C’est un sonnet en alexandrins (12 syllabes). Lis d’un ton neutre, presque froid, comme quelqu’un qui observe et décrit.",
    "Au vers 1, ne t’arrête pas après « une tête » : la phrase continue au vers 2 (« De femme »). Fais seulement une très courte pause pour créer une attente.",
    "Le premier quatrain est une seule phrase : le verbe « émerge » arrive au vers 3. Lis les vers 1 à 3 d’un seul souffle.",
    "Au vers 10, « Horrible étrangement » commence le vers : mets un léger accent sur « Horrible ».",
    "Au vers 11, ralentis sur les points de suspension : on attend une révélation.",
    "Au vers 12, « Clara Venus » se prononce « Cla-ra Vé-nusse ». Au vers 13, fais une pause au tiret.",
    "Lis le dernier vers lentement et calmement, sans rire et sans dégoût dans la voix : le contraste avec le sens est plus fort."
  ],

  introduction: {
    accroche: "Depuis l’Antiquité, la déesse Vénus représente la beauté parfaite. Les peintres l’ont souvent montrée sortant de la mer, jeune, blonde et nue. En 1870, un poète de seize ans reprend ce sujet pour le détourner complètement.",
    auteur: "Ce poète est **Arthur Rimbaud**. Il est né en 1854 à Charleville. C’est un excellent élève, qui connaît très bien le latin et les mythes antiques. Mais il veut se libérer des règles, de l’école et de la poésie de son époque.",
    oeuvre: "En septembre et en octobre 1870, Rimbaud recopie vingt-deux poèmes pour le poète Paul Demeny. Ce recueil s’appelle aujourd’hui le ***Cahier de Douai***. « Vénus Anadyomène » fait partie du premier ensemble de quinze poèmes. Il est daté du 27 juillet 1870.",
    contexte: "« Anadyomène » est un mot grec qui signifie « qui sort de l’eau ». Selon le mythe, Vénus est née de l’écume de la mer. Ce thème a été peint par Botticelli à la Renaissance, puis par Alexandre Cabanel en 1863. Le tableau de Cabanel a été acheté par l’empereur Napoléon III : il représente le goût officiel de l’époque.",
    situation: "Le titre annonce une déesse magnifique. Mais le poème décrit une vieille femme laide qui sort d’une baignoire. Rimbaud décrit son corps de la tête jusqu’au bas du dos. Chaque partie du corps est enlaidie. C’est un [[contre-blason]].",
    problematique: "Comment le poète, à travers la reprise d’un thème conventionnel, Vénus sortant des eaux, s’émancipe-t-il des codes traditionnels de la beauté ?",
    variante: "Autre formulation possible : comment Rimbaud transforme-t-il le mythe de la naissance de Vénus en une provocation ?",
    annonce: "Je suivrai le poème en trois mouvements. Dans les deux quatrains, Rimbaud montre **l’apparition surprenante d’une femme laide**. Dans le premier tercet et au vers 12, il fait **une mise en scène provocante de la laideur**. Enfin, dans les deux derniers vers, **le bas du dos apparaît** : c’est la chute du poème."
  },

  mouvements: [
    {
      titre: "L’apparition surprenante d’une femme",
      sousTitre: "Une Vénus vieille et grosse",
      vers: [1, 8],
      idee: "La femme sort d’une vieille baignoire. Rimbaud décrit sa tête, puis son dos. Tout est laid : il fait le contraire de la description traditionnelle de Vénus.",
      points: [
        {
          citation: "Le titre : « Vénus Anadyomène »",
          vers: [1],
          procedes: ["Titre", "Mythe", "Parodie"],
          texte: "« Anadyomène » est un mot grec qui signifie « qui sort de l’eau ». Le titre fait référence au mythe de la naissance de Vénus, déesse de la beauté et de l’amour. Le lecteur s’attend donc à la description d’une femme très belle. Le poème va faire le contraire. C’est une [[parodie]] : Rimbaud imite un modèle célèbre pour s’en moquer. Cela montre que Rimbaud veut surprendre et choquer son lecteur dès le titre."
        },
        {
          citation: "Comme d’un cercueil vert en fer blanc",
          vers: [1],
          procedes: ["Comparaison", "Antithèse"],
          texte: "Le poème commence par une [[comparaison]] avec le mot « Comme » : la baignoire est comparée à un « cercueil ». Un cercueil est la boîte dans laquelle on enterre les morts. Dans le mythe, Vénus naît de la mer, c’est-à-dire de la vie. Ici, elle sort d’un objet lié à la mort. C’est une [[antithese]] entre la naissance et la mort. Le « fer blanc » est un métal bon marché. Cela montre que la scène est pauvre et triste, et non divine. Cela peut aussi annoncer que cette femme va bientôt mourir."
        },
        {
          citation: "une tête / De femme",
          vers: [1, 2],
          procedes: ["Contre-rejet", "Enjambement"],
          texte: "Les mots « une tête » sont placés seuls à la fin du vers 1. La suite, « De femme », est au début du vers 2. La phrase continue d’un vers à l’autre : c’est un [[enjambement]]. Les mots isolés en fin de vers, « une tête », forment un [[contre-rejet]]. Cela crée une attente chez le lecteur : on ne sait pas tout de suite à qui appartient cette tête. Cela montre aussi que la tête est séparée du reste du corps, comme un objet."
        },
        {
          citation: "à cheveux bruns fortement pommadés",
          vers: [2],
          procedes: ["Rupture avec le modèle", "Adverbe"],
          texte: "Dans la peinture, Vénus a les cheveux blonds. Ici, la femme a les cheveux « bruns » : Rimbaud refuse le modèle traditionnel. Ses cheveux sont « fortement pommadés », c’est-à-dire couverts d’une crème grasse. L’adverbe « fortement » insiste sur l’excès de pommade. Cela montre que cette femme essaie maladroitement d’être belle avec des produits artificiels. Vénus, au contraire, est naturellement belle."
        },
        {
          citation: "D’une vieille baignoire émerge, lente et bête",
          vers: [3],
          procedes: ["Verbe du mythe", "Rime tête / bête", "Animalisation"],
          texte: "Dans le mythe, Vénus sort d’un coquillage. Ici, elle sort d’une « vieille baignoire ». Le verbe « émerge » signifie « sortir de l’eau ». C’est le seul mot qui rappelle le mythe. Mais il est aussitôt suivi de deux adjectifs négatifs : « lente et bête ». Le mot « bête » rime avec « tête ». Il peut aussi désigner un animal. C’est le début d’une [[animalisation]] : la femme est comparée à un animal. Cela montre que Rimbaud rabaisse la déesse."
        },
        {
          citation: "Avec des déficits assez mal ravaudés",
          vers: [4],
          procedes: ["Vocabulaire inattendu", "Ironie"],
          texte: "Un « déficit » est un manque. Ici, ce mot désigne les défauts du corps de la femme, causés par l’âge. « Ravauder » signifie « réparer un vêtement usé avec du fil ». Rimbaud utilise donc un mot de couture pour parler d’un corps. Les défauts sont « assez mal » cachés. C’est de l’[[ironie]] : le poète se moque de la femme. Cela montre que la femme est âgée et qu’elle essaie de cacher sa vieillesse, sans réussir."
        },
        {
          citation: "Tout le premier quatrain",
          vers: [1, 2, 3, 4],
          procedes: ["Burlesque"],
          texte: "Le sonnet est une forme noble, utilisée pour parler de beauté et d’amour. Ici, il sert à décrire une vieille femme dans une baignoire. Ce décalage entre une forme noble et un sujet banal crée un effet comique : c’est le [[burlesque]]. Cela montre que Rimbaud joue avec les règles de la poésie."
        },
        {
          citation: "Puis le col gras et gris, les larges omoplates",
          vers: [5],
          procedes: ["Énumération", "Allitération"],
          texte: "Le mot « Puis » indique que la description avance dans l’ordre : après la tête, le cou (« le col »), puis les épaules (« les omoplates »). C’est une [[enumeration]] des parties du corps. On entend plusieurs fois les sons [g] et [r] : « gras », « gris ». C’est une [[alliteration]]. Ces sons sont lourds. Cela montre la lourdeur et la graisse du corps. La couleur « gris » s’oppose à la peau blanche de Vénus dans les tableaux."
        },
        {
          citation: "Qui saillent ; le dos court qui rentre et qui ressort",
          vers: [6],
          procedes: ["Rejet", "Antithèse"],
          texte: "Les mots « Qui saillent » sont placés au début du vers 6 : c’est un [[rejet]]. « Saillir » signifie « dépasser, faire une bosse ». Les os des épaules dépassent. Le dos est « court », alors que les épaules sont « larges » : le corps n’a pas de belles proportions. Les verbes « rentre » et « ressort » sont opposés : c’est une antithèse. Cela montre que le dos a des creux et des bosses. Le corps est déformé."
        },
        {
          citation: "Puis les rondeurs des reins semblent prendre l’essor",
          vers: [7],
          procedes: ["Allitération", "Ironie"],
          texte: "Le mot « Puis » revient : la description descend encore. Les « reins » désignent le bas du dos. On entend plusieurs fois le son [r] : « rondeurs », « reins », « prendre », « essor ». Ce son insiste sur la grosseur. « Prendre l’essor » signifie « s’envoler ». Ici, la graisse semble vouloir sortir du corps. C’est de l’ironie : Rimbaud utilise un mot léger pour parler d’un corps lourd."
        },
        {
          citation: "La graisse sous la peau paraît en feuilles plates",
          vers: [8],
          procedes: ["Regard clinique", "Réification"],
          texte: "Le poète décrit la graisse comme un médecin qui observe un corps : c’est un regard clinique, sans émotion. La graisse forme des « feuilles plates », comme des couches de matière. La femme est vue de dos : on ne voit jamais son visage et elle ne parle pas. Elle devient un objet que l’on observe. C’est une [[reification]]. Cela montre que Rimbaud refuse de présenter cette femme comme un idéal de beauté."
        },
        {
          citation: "Bilan des quatrains",
          vers: [5, 6, 7, 8],
          procedes: ["Contre-blason"],
          texte: "À la Renaissance, le [[blason]] était un poème qui faisait l’éloge des parties du corps d’une femme, une par une. Rimbaud reprend ce principe, mais chaque partie du corps est enlaidie. C’est un contre-blason. Cela montre que Rimbaud se libère des règles traditionnelles de la beauté en poésie."
        }
      ],
      transition: "Dans les quatrains, Rimbaud a décrit un corps vieux et gros. Dans le premier tercet, il fait appel à tous les sens et annonce une révélation encore plus choquante."
    },
    {
      titre: "Une mise en scène provocante de la laideur",
      sousTitre: "Observer à la loupe",
      vers: [9, 12],
      idee: "La description fait appel à la vue, à l’odorat et au goût. Le poète invite le lecteur à observer le corps de près. Il découvre un tatouage au nom de Vénus.",
      points: [
        {
          citation: "L’échine est un peu rouge",
          vers: [9],
          procedes: ["Animalisation", "Couleur"],
          texte: "L’« échine » est la colonne vertébrale. Ce mot s’emploie surtout pour les animaux. Cela continue l’animalisation de la femme. La peau est « un peu rouge » : elle est irritée, peut-être malade. Cette couleur s’oppose à la peau blanche et parfaite de Vénus dans les tableaux. Cela montre que Rimbaud continue de détruire l’image traditionnelle de la déesse."
        },
        {
          citation: "et le tout sent un goût / Horrible étrangement",
          vers: [9, 10],
          procedes: ["Réification", "Synesthésie", "Rejet", "Inversion"],
          texte: "« Le tout » désigne le corps entier comme une chose : c’est une réification. Le corps « sent un goût » : le poète mélange l’odorat et le goût. C’est une [[synesthesie]], c’est-à-dire un mélange de plusieurs sens. Après la vue, d’autres sens sont donc touchés. L’expression « Horrible étrangement » est placée au début du vers 10 : c’est un rejet. Normalement, on dit « étrangement horrible ». L’ordre des mots est inversé pour mettre en valeur le mot « Horrible ». Cela montre que le dégoût du poète est total."
        },
        {
          citation: "on remarque surtout / Des singularités qu’il faut voir à la loupe…",
          vers: [10, 11],
          procedes: ["Pronom « on »", "Ironie", "Points de suspension"],
          texte: "Le pronom « on » inclut le lecteur : le poète nous oblige à regarder avec lui. Les « singularités » sont des détails étranges du corps. « Il faut voir à la loupe » signifie qu’il faut regarder de très près, comme un scientifique. Le poète fait semblant d’être objectif, mais il se moque : c’est de l’ironie. Les points de suspension créent une attente. Cela montre que le poète prépare une révélation choquante."
        },
        {
          citation: "Les reins portent deux mots gravés : Clara Venus",
          vers: [12],
          procedes: ["Tatouage", "Antiphrase", "Latin"],
          texte: "Le bas du dos de la femme porte un tatouage : « Clara Venus ». En latin, cela signifie « illustre Vénus » ou « brillante Vénus ». Le latin est une langue noble et savante. Mais cette femme n’a rien d’illustre ni de brillant. C’est une [[antiphrase]] : on dit le contraire de ce que l’on pense, pour se moquer. Au XIXe siècle, les tatouages étaient surtout portés par les marins, les prisonniers et les prostituées. Rimbaud ne le dit pas directement, mais ce tatouage fait penser que la femme est peut-être une prostituée. Cela montre que la déesse de l’amour est devenue une femme vulgaire et pauvre."
        }
      ],
      transition: "Le tatouage porte le nom de Vénus. Les deux derniers vers vont montrer ce que cache ce nom : c’est la chute du poème."
    },
    {
      titre: "La chute : le bas du dos",
      sousTitre: "Une beauté hideuse",
      vers: [13, 14],
      idee: "La femme bouge et montre son derrière. Le dernier vers révèle une plaie à l’anus. Rimbaud termine par une provocation et affirme que la laideur peut devenir un sujet de poésie.",
      points: [
        {
          citation: "— Et tout ce corps remue et tend sa large croupe",
          vers: [13],
          procedes: ["Tiret", "Animalisation", "Mouvement"],
          texte: "Le tiret marque une rupture : c’est le début de la chute. Le corps « remue » : la description devient une action. La « croupe » est l’arrière d’un cheval. Ce mot termine l’animalisation de la femme. Elle « tend » sa croupe, c’est-à-dire qu’elle la montre. Cela montre que la femme exhibe son corps. Le lecteur est mis mal à l’aise."
        },
        {
          citation: "Belle hideusement",
          vers: [14],
          procedes: ["Oxymore"],
          texte: "« Belle » et « hideusement » sont deux mots de sens contraire réunis dans la même expression. C’est un [[oxymore]]. « Hideux » signifie « très laid ». Cela montre que, pour Rimbaud, la laideur peut produire une forme de beauté. Cet oxymore résume le projet du poème : faire de la poésie avec ce qui est laid."
        },
        {
          citation: "d’un ulcère à l’anus",
          vers: [14],
          procedes: ["Chute", "Rime Venus / anus", "Vocabulaire cru"],
          texte: "Un « ulcère » est une plaie, une maladie de la peau. Rimbaud nomme directement « l’anus » : c’est un mot cru, choquant dans un poème en 1870. Le mot « anus » rime avec « Venus » au vers 12. Cette rime associe le nom de la déesse à la partie la plus basse du corps. C’est la [[chute]] du sonnet. Cela montre que Rimbaud veut provoquer le lecteur et détruire complètement le mythe de Vénus."
        },
        {
          citation: "Le sonnet entier",
          vers: [12, 13, 14],
          procedes: ["Émancipation", "Sonnet irrégulier"],
          texte: "Rimbaud utilise la forme classique du sonnet. Mais il n’en respecte pas toutes les règles : les deux quatrains n’ont pas les mêmes rimes. Surtout, il y fait entrer des mots vulgaires et un corps laid. Cela montre que Rimbaud se libère des règles de la poésie de son époque, qui voulait seulement décrire la beauté idéale."
        }
      ],
      transition: ""
    }
  ],

  conclusion: {
    bilan: "Pour conclure, dans « Vénus Anadyomène », Rimbaud reprend un mythe célèbre de la beauté féminine pour le détruire. Dans les quatrains, la déesse devient une vieille femme grosse qui sort d’une baignoire comparée à un cercueil. Dans le premier tercet, le poète observe ce corps comme un médecin, avec tous les sens, et découvre un tatouage au nom de Vénus. Le dernier vers révèle une plaie à l’anus : c’est une chute provocante. Par la parodie, le contre-blason, l’animalisation et l’ironie, Rimbaud se libère des codes de la beauté. Il montre que la laideur peut aussi devenir un sujet de poésie.",
    ouverture: "On peut rapprocher ce poème d’« Une charogne » de Charles Baudelaire, dans *Les Fleurs du mal* (1857). Baudelaire décrit le cadavre d’un animal en train de pourrir, puis il en fait un poème d’amour. Comme Rimbaud, il montre que la poésie peut parler de ce qui est laid et dégoûtant."
  },

  entretien: [
    {
      question: "Pourquoi ce poème appartient-il au parcours « Émancipations créatrices » ?",
      reponse: "Parce que Rimbaud se libère des règles de la beauté en poésie. Il reprend un thème très connu, la naissance de Vénus, et une forme classique, le sonnet. Mais il les détourne : la déesse devient une vieille femme laide et le sonnet se termine par un mot cru. Cette libération crée quelque chose de nouveau : une poésie de la laideur."
    },
    {
      question: "Qu’est-ce qu’un contre-blason ?",
      reponse: "Le blason est un genre de poème de la Renaissance. Il fait l’éloge d’une partie du corps féminin, ou de plusieurs parties, l’une après l’autre. Le contre-blason fait le contraire : il décrit le corps de façon négative. Rimbaud décrit la tête, le cou, les épaules, le dos et les reins, et il enlaidit chaque partie."
    },
    {
      question: "Rimbaud se moque-t-il des femmes ?",
      reponse: "Il ne se moque pas des femmes en général. Il se moque de l’image idéale de la femme dans l’art officiel de son époque, par exemple dans le tableau de Cabanel acheté par Napoléon III. Dans un autre poème du recueil, « Soleil et Chair », Rimbaud célèbre au contraire Vénus et la beauté du corps. Il attaque donc une convention artistique."
    },
    {
      question: "Pourquoi ce poème est-il provocant ?",
      reponse: "Parce qu’en 1870, la poésie devait parler de beauté et utiliser un vocabulaire noble. Rimbaud utilise des mots crus comme « croupe », « ulcère » et « anus ». Il associe le nom d’une déesse à une partie du corps que l’on cache. Il veut choquer le lecteur pour l’obliger à réfléchir à ce qu’est la beauté."
    },
    {
      question: "Quel lien peut-on faire avec Baudelaire ?",
      reponse: "Dans « Une charogne », Baudelaire décrit le cadavre d’un animal. Dans la préface des *Fleurs du mal*, il veut tirer la beauté du mal. Rimbaud admire Baudelaire. Comme lui, il pense que la poésie peut transformer la laideur en œuvre d’art : c’est le sens de l’oxymore « Belle hideusement »."
    }
  ],

  arts: [
    {
      titre: "Botticelli, La Naissance de Vénus (vers 1485)",
      texte: "Ce tableau italien de la Renaissance montre Vénus debout sur un grand coquillage, au milieu de la mer. Elle est jeune, blonde, avec une peau très blanche. C’est le modèle de beauté que Rimbaud détruit : coquillage remplacé par une baignoire, cheveux blonds remplacés par des cheveux bruns et pommadés."
    },
    {
      titre: "Cabanel, La Naissance de Vénus (1863)",
      texte: "Ce tableau d’Alexandre Cabanel montre Vénus allongée sur les vagues, entourée de petits anges. Il a eu un grand succès au Salon de 1863 et l’empereur Napoléon III l’a acheté. Il représente le goût officiel de l’époque. En se moquant de Vénus, Rimbaud se moque aussi de ce goût officiel."
    },
    {
      titre: "Manet, Olympia (1863, exposé en 1865)",
      texte: "Édouard Manet peint une femme nue réelle, et non une déesse. Elle regarde le spectateur en face. Le tableau a fait scandale, car le public y voyait une prostituée. Comme Rimbaud, Manet refuse le corps idéal des déesses et montre une femme ordinaire de son temps."
    }
  ],

  procedes: [
    { nom: "Parodie", citation: "Le titre et tout le poème", vers: "1-14", explication: "Imitation d’un modèle célèbre pour s’en moquer.", effet: "Le mythe de la naissance de Vénus est détruit." },
    { nom: "Comparaison", citation: "Comme d’un cercueil vert en fer blanc", vers: "1", explication: "Rapprochement avec un mot de comparaison (« comme »).", effet: "La baignoire devient un cercueil : la naissance est remplacée par la mort." },
    { nom: "Contre-rejet", citation: "une tête / De femme", vers: "1-2", explication: "Mots placés à la fin d’un vers, alors que la phrase continue au vers suivant.", effet: "Attente du lecteur ; la tête paraît séparée du corps." },
    { nom: "Animalisation", citation: "bête ; échine ; croupe", vers: "3, 9, 13", explication: "On décrit une personne avec des mots qui servent pour les animaux.", effet: "La déesse est rabaissée au rang d’un animal." },
    { nom: "Ironie", citation: "assez mal ravaudés ; prendre l’essor ; à la loupe", vers: "4, 7, 11", explication: "Moquerie qui fait semblant d’être sérieuse.", effet: "Le poète se moque du corps et de la vieillesse de la femme." },
    { nom: "Burlesque", citation: "Le sonnet décrit une femme dans une baignoire", vers: "1-14", explication: "Décalage entre une forme noble et un sujet banal.", effet: "Effet comique et provocateur." },
    { nom: "Allitération", citation: "le col gras et gris ; les rondeurs des reins", vers: "5, 7", explication: "Répétition d’un son consonne ([gr], [r]).", effet: "Les sons lourds insistent sur la graisse et la lourdeur du corps." },
    { nom: "Énumération", citation: "le col… les omoplates… le dos… les reins", vers: "5-7", explication: "Suite d’éléments, ici les parties du corps.", effet: "La description descend de la tête au bas du dos : c’est un contre-blason." },
    { nom: "Antithèse", citation: "cercueil / naissance ; qui rentre et qui ressort", vers: "1, 6", explication: "Opposition de deux idées contraires.", effet: "Le corps est déformé ; la naissance de la déesse devient une image de mort." },
    { nom: "Réification", citation: "feuilles plates ; le tout", vers: "8, 9", explication: "On présente une personne comme une chose.", effet: "La femme devient un objet observé, sans visage ni parole." },
    { nom: "Synesthésie", citation: "le tout sent un goût", vers: "9", explication: "Mélange de plusieurs sens (odorat et goût).", effet: "Tous les sens sont touchés : le dégoût est total." },
    { nom: "Rejet et inversion", citation: "Horrible étrangement", vers: "10", explication: "Mot placé au début du vers suivant ; ordre des mots inversé.", effet: "Le mot « Horrible » est mis en valeur." },
    { nom: "Antiphrase", citation: "Clara Venus", vers: "12", explication: "On dit le contraire de ce que l’on pense, pour se moquer.", effet: "« Illustre Vénus » désigne une femme qui n’a rien d’illustre." },
    { nom: "Oxymore", citation: "Belle hideusement", vers: "14", explication: "Deux mots de sens contraire réunis dans une même expression.", effet: "La laideur devient une forme de beauté : c’est le projet du poème." },
    { nom: "Chute et rime", citation: "Venus / anus", vers: "12, 14", explication: "Dernier vers surprenant ; rime entre deux mots opposés.", effet: "Le nom de la déesse est associé à la partie la plus basse du corps : provocation finale." }
  ],

  glossaire: [
    { id: "anadyomene", terme: "Anadyomène", cat: "Mots du poème", definition: "Mot grec qui signifie « qui sort de l’eau ». On l’emploie pour Vénus, née de la mer selon le mythe.", exemples: ["« Vénus Anadyomène » : Vénus qui sort de l’eau.", "Le titre annonce un tableau célèbre de la naissance de Vénus."] },
    { id: "cercueil", terme: "Cercueil", cat: "Mots du poème", definition: "Boîte allongée dans laquelle on met le corps d’un mort pour l’enterrer.", exemples: ["« Comme d’un cercueil vert en fer blanc » (v. 1).", "Le cercueil a été porté jusqu’au cimetière."] },
    { id: "fer-blanc", terme: "Fer blanc (ou fer-blanc)", cat: "Mots du poème", definition: "Métal mince et bon marché, utilisé autrefois pour les boîtes de conserve et les baignoires.", exemples: ["« En fer blanc » (v. 1) : la baignoire est pauvre.", "Une boîte en fer-blanc."] },
    { id: "pommade", terme: "Pommadé", cat: "Mots du poème", definition: "Couvert de pommade, une crème grasse qu’on met sur les cheveux.", exemples: ["« Cheveux bruns fortement pommadés » (v. 2).", "Il avait les cheveux pommadés et brillants."] },
    { id: "emerger", terme: "Émerger", cat: "Mots du poème", definition: "Sortir de l’eau, apparaître à la surface.", exemples: ["« D’une vieille baignoire émerge » (v. 3).", "Le sous-marin émerge au milieu de la mer."] },
    { id: "deficit", terme: "Déficit", cat: "Mots du poème", definition: "Manque. Ici : défaut du corps, imperfection.", exemples: ["« Avec des déficits assez mal ravaudés » (v. 4).", "Un déficit budgétaire : il manque de l’argent."] },
    { id: "ravauder", terme: "Ravauder", cat: "Mots du poème", definition: "Réparer un vêtement usé en le recousant.", exemples: ["« Assez mal ravaudés » (v. 4) : les défauts sont mal cachés.", "Sa grand-mère ravaudait les chaussettes trouées."] },
    { id: "col", terme: "Col", cat: "Mots du poème", definition: "Ici : le cou.", exemples: ["« Le col gras et gris » (v. 5).", "Le col d’une chemise entoure le cou."] },
    { id: "omoplate", terme: "Omoplate", cat: "Mots du poème", definition: "Os plat situé en haut du dos, derrière l’épaule.", exemples: ["« Les larges omoplates / Qui saillent » (v. 5-6).", "Il s’est fait mal à l’omoplate."] },
    { id: "saillir", terme: "Saillir", cat: "Mots du poème", definition: "Dépasser, faire une bosse.", exemples: ["« Qui saillent » (v. 6) : les os des épaules dépassent.", "Ses muscles saillaient sous sa chemise."] },
    { id: "reins", terme: "Reins", cat: "Mots du poème", definition: "Ici : le bas du dos.", exemples: ["« Les rondeurs des reins » (v. 7).", "J’ai mal aux reins après avoir porté ce carton."] },
    { id: "essor", terme: "Essor (prendre l’essor)", cat: "Mots du poème", definition: "S’envoler, monter dans le ciel (pour un oiseau). Au sens courant : se développer.", exemples: ["« Les rondeurs des reins semblent prendre l’essor » (v. 7) : la graisse semble sortir du corps.", "L’oiseau prend son essor."] },
    { id: "echine", terme: "Échine", cat: "Mots du poème", definition: "Colonne vertébrale, surtout chez les animaux.", exemples: ["« L’échine est un peu rouge » (v. 9).", "Le chat a le poil hérissé sur l’échine."] },
    { id: "singularite", terme: "Singularité", cat: "Mots du poème", definition: "Particularité étrange, détail bizarre.", exemples: ["« Des singularités qu’il faut voir à la loupe » (v. 11).", "Ce village a une singularité : il n’a pas de rue."] },
    { id: "loupe", terme: "Loupe", cat: "Mots du poème", definition: "Verre qui grossit ce que l’on regarde.", exemples: ["« Qu’il faut voir à la loupe » (v. 11) : il faut regarder de très près.", "Le détective examine une empreinte à la loupe."] },
    { id: "clara-venus", terme: "Clara Venus", cat: "Mots du poème", definition: "Mots latins qui signifient « illustre Vénus » ou « brillante Vénus ».", exemples: ["« Les reins portent deux mots gravés : Clara Venus » (v. 12).", "Le latin était la langue des savants et de l’Église."] },
    { id: "croupe", terme: "Croupe", cat: "Mots du poème", definition: "Partie arrière d’un cheval, au-dessus des pattes arrière.", exemples: ["« Tend sa large croupe » (v. 13).", "Le cavalier monte en croupe derrière son ami."] },
    { id: "hideusement", terme: "Hideusement", cat: "Mots du poème", definition: "D’une manière hideuse, c’est-à-dire très laide.", exemples: ["« Belle hideusement » (v. 14).", "Le masque était hideusement déformé."] },
    { id: "ulcere", terme: "Ulcère", cat: "Mots du poème", definition: "Plaie qui ne guérit pas, sur la peau ou à l’intérieur du corps.", exemples: ["« D’un ulcère à l’anus » (v. 14).", "Un ulcère à l’estomac."] },
    { id: "comparaison", terme: "Comparaison", cat: "Figures et procédés", definition: "Rapprochement de deux éléments avec un mot de comparaison (comme, tel, pareil à, ressembler à…).", exemples: ["« Comme d’un cercueil vert en fer blanc » (v. 1).", "Il est fort comme un lion."] },
    { id: "antithese", terme: "Antithèse", cat: "Figures et procédés", definition: "Opposition de deux mots ou de deux idées contraires.", exemples: ["« qui rentre et qui ressort » (v. 6).", "La naissance de Vénus / le cercueil."] },
    { id: "animalisation", terme: "Animalisation", cat: "Figures et procédés", definition: "On décrit une personne avec des mots qui s’emploient pour les animaux.", exemples: ["« bête » (v. 3), « échine » (v. 9), « croupe » (v. 13).", "« Il mange comme un cochon. »"] },
    { id: "reification", terme: "Réification", cat: "Figures et procédés", definition: "On présente une personne comme une chose, un objet.", exemples: ["« le tout » (v. 9) désigne le corps comme une chose.", "Un patron qui appelle ses employés « le matériel »."] },
    { id: "ironie", terme: "Ironie", cat: "Figures et procédés", definition: "Moquerie qui consiste à dire une chose en faisant semblant d’être sérieux, pour faire comprendre autre chose.", exemples: ["« des singularités qu’il faut voir à la loupe » (v. 11).", "Dire « Quel beau temps ! » quand il pleut."] },
    { id: "antiphrase", terme: "Antiphrase", cat: "Figures et procédés", definition: "Forme d’ironie : on dit le contraire de ce que l’on pense.", exemples: ["« Clara Venus » (illustre Vénus) pour une femme laide.", "« Bravo ! » à quelqu’un qui vient de tout casser."] },
    { id: "alliteration", terme: "Allitération", cat: "Figures et procédés", definition: "Répétition d’un même son consonne dans des mots proches.", exemples: ["« le col gras et gris » (v. 5) : [gr].", "« les rondeurs des reins » (v. 7) : [r]."] },
    { id: "enumeration", terme: "Énumération", cat: "Figures et procédés", definition: "Suite de plusieurs mots ou groupes de mots.", exemples: ["« le col… les omoplates… le dos… les reins » (v. 5-7).", "Il a acheté du pain, du lait et des œufs."] },
    { id: "synesthesie", terme: "Synesthésie", cat: "Figures et procédés", definition: "Mélange de plusieurs sens dans une même phrase (vue, ouïe, odorat, goût, toucher).", exemples: ["« le tout sent un goût » (v. 9) : odorat et goût.", "« Une couleur criarde » : vue et ouïe."] },
    { id: "oxymore", terme: "Oxymore", cat: "Figures et procédés", definition: "Deux mots de sens contraire réunis dans la même expression.", exemples: ["« Belle hideusement » (v. 14).", "« Une obscure clarté » (Corneille)."] },
    { id: "sonnet", terme: "Sonnet", cat: "Versification", definition: "Poème de 14 vers : deux quatrains (4 vers) puis deux tercets (3 vers).", exemples: ["« Vénus Anadyomène » est un sonnet.", "Le dernier vers s’appelle la chute."] },
    { id: "alexandrin", terme: "Alexandrin", cat: "Versification", definition: "Vers de 12 syllabes, avec une pause au milieu appelée césure.", exemples: ["« Puis¹ le² col³ gras⁴ et⁵ gris⁶ // les⁷ lar⁸ ges⁹ o¹⁰ mo¹¹ plates¹² ».", "C’est le vers de la poésie classique."] },
    { id: "enjambement", terme: "Enjambement", cat: "Versification", definition: "La phrase continue sur le vers suivant, sans pause à la fin du vers.", exemples: ["« une tête / De femme » (v. 1-2).", "« on remarque surtout / Des singularités » (v. 10-11)."] },
    { id: "rejet", terme: "Rejet", cat: "Versification", definition: "Un groupe de mots court est placé au début du vers suivant. Il est mis en valeur.", exemples: ["« Qui saillent » (v. 6).", "« Horrible étrangement » (v. 10)."] },
    { id: "contre-rejet", terme: "Contre-rejet", cat: "Versification", definition: "Un groupe de mots court, placé à la fin d’un vers, commence une phrase qui continue au vers suivant. Il est mis en valeur.", exemples: ["« une tête » à la fin du vers 1.", "C’est l’inverse du rejet."] },
    { id: "chute", terme: "Chute (ou pointe)", cat: "Versification", definition: "Dernier vers d’un sonnet, qui surprend le lecteur.", exemples: ["« Belle hideusement d’un ulcère à l’anus » (v. 14).", "Le sonnet se termine souvent par une chute."] },
    { id: "parodie", terme: "Parodie", cat: "Registres et notions", definition: "Imitation d’une œuvre ou d’un genre célèbre, pour s’en moquer.", exemples: ["Rimbaud parodie le mythe de la naissance de Vénus.", "Un film qui imite un film d’horreur pour faire rire."] },
    { id: "blason", terme: "Blason", cat: "Registres et notions", definition: "Poème de la Renaissance (XVIe siècle) qui fait l’éloge d’une partie du corps féminin.", exemples: ["« Blason du beau tétin » de Clément Marot (1535).", "Le blason décrit le corps avec admiration."] },
    { id: "contre-blason", terme: "Contre-blason", cat: "Registres et notions", definition: "Poème qui décrit les parties du corps de façon négative, au contraire du blason.", exemples: ["« Vénus Anadyomène » est un contre-blason.", "Chaque partie du corps y est enlaidie."] },
    { id: "burlesque", terme: "Burlesque", cat: "Registres et notions", definition: "Effet comique produit par un décalage entre un style noble et un sujet banal ou vulgaire.", exemples: ["Un sonnet (forme noble) sur une femme dans une baignoire.", "Raconter un repas de famille comme une bataille épique."] },
    { id: "mythe", terme: "Mythe", cat: "Registres et notions", definition: "Récit très ancien qui met en scène des dieux ou des héros et qui explique le monde.", exemples: ["Le mythe de la naissance de Vénus.", "Le mythe de Prométhée, qui vole le feu aux dieux."] }
  ],

  quiz: [
    { q: "Que signifie « Anadyomène » ?", options: ["Qui sort de l’eau", "Qui est vieille", "Qui est laide", "Qui est malade"], bonne: 0, justification: "C’est un mot grec. Selon le mythe, Vénus naît de la mer." },
    { q: "Qui est Vénus dans la mythologie ?", options: ["La déesse de la beauté et de l’amour", "La déesse de la guerre", "La déesse de la mer", "La déesse de la sagesse"], bonne: 0, justification: "Vénus est la déesse romaine de la beauté et de l’amour. Les Grecs l’appellent Aphrodite." },
    { q: "À quoi la baignoire est-elle comparée au vers 1 ?", options: ["À un cercueil", "À un coquillage", "À un bateau", "À un lit"], bonne: 0, justification: "« Comme d’un cercueil vert en fer blanc » : la naissance de la déesse devient une image de mort." },
    { q: "« une tête / De femme » : comment s’appelle « une tête » placé à la fin du vers 1 ?", options: ["Un contre-rejet", "Une rime", "Une césure", "Une anaphore"], bonne: 0, justification: "Les mots isolés en fin de vers commencent une phrase qui continue au vers suivant : c’est un contre-rejet." },
    { q: "Pourquoi les « cheveux bruns » s’opposent-ils au mythe ?", options: ["Vénus est traditionnellement blonde", "Vénus n’a pas de cheveux", "Les cheveux bruns sont interdits", "Vénus a les cheveux roux"], bonne: 0, justification: "Dans les tableaux, Vénus est blonde. Rimbaud refuse ce modèle." },
    { q: "Quel est le seul mot du vers 3 qui rappelle le mythe ?", options: ["« émerge »", "« baignoire »", "« lente »", "« bête »"], bonne: 0, justification: "« Émerger », c’est sortir de l’eau, comme Vénus qui sort de la mer. Mais il est suivi de « lente et bête »." },
    { q: "Que signifie « ravaudés » (v. 4) ?", options: ["Réparés en recousant", "Lavés", "Peints", "Cachés sous un tissu"], bonne: 0, justification: "« Ravauder » se dit d’un vêtement usé que l’on recoud. Ici, il désigne des défauts du corps mal cachés." },
    { q: "Comment s’appelle l’effet comique créé par une forme noble utilisée pour un sujet banal ?", options: ["Le burlesque", "Le tragique", "Le lyrisme", "L’épopée"], bonne: 0, justification: "Le burlesque naît du décalage entre le style et le sujet." },
    { q: "Quel son est répété dans « le col gras et gris » ?", options: ["[gr]", "[s]", "[l] uniquement", "[m]"], bonne: 0, justification: "L’allitération en [gr] insiste sur la lourdeur et la graisse du corps." },
    { q: "Qu’est-ce qu’un blason à la Renaissance ?", options: ["Un poème qui fait l’éloge d’une partie du corps féminin", "Un poème de guerre", "Un dessin sur un bouclier uniquement", "Une chanson à boire"], bonne: 0, justification: "Le blason célèbre le corps féminin. Rimbaud fait l’inverse : un contre-blason." },
    { q: "« L’échine », « croupe », « bête » : quel procédé ces mots forment-ils ?", options: ["Une animalisation", "Une personnification", "Une litote", "Un euphémisme"], bonne: 0, justification: "Ces mots s’emploient pour les animaux. La femme est rabaissée au rang d’animal." },
    { q: "« Le tout sent un goût » mélange deux sens. Lesquels ?", options: ["L’odorat et le goût", "La vue et l’ouïe", "Le toucher et la vue", "L’ouïe et le goût"], bonne: 0, justification: "« Sentir » (odorat) et « goût » (goût) : c’est une synesthésie." },
    { q: "Pourquoi « Horrible étrangement » est-il mis en valeur ?", options: ["Il est placé au début du vers 10 et l’ordre des mots est inversé", "Il est écrit en majuscules", "Il est répété trois fois", "Il est entre guillemets"], bonne: 0, justification: "C’est un rejet. L’ordre normal serait « étrangement horrible »." },
    { q: "Que signifie « voir à la loupe » ?", options: ["Regarder de très près", "Regarder de loin", "Fermer les yeux", "Regarder dans un miroir"], bonne: 0, justification: "La loupe grossit ce qu’on regarde. Le poète observe le corps comme un scientifique, avec ironie." },
    { q: "Que signifie « Clara Venus » en latin ?", options: ["Illustre Vénus", "Vieille Vénus", "Vénus malade", "Vénus de la mer"], bonne: 0, justification: "« Clara » signifie illustre, brillante. C’est une antiphrase, car la femme n’a rien d’illustre." },
    { q: "Qu’est-ce qu’une antiphrase ?", options: ["Dire le contraire de ce que l’on pense, pour se moquer", "Répéter un mot au début d’un vers", "Exagérer", "Comparer avec « comme »"], bonne: 0, justification: "L’antiphrase est une forme d’ironie." },
    { q: "Qu’est-ce qu’une « croupe » ?", options: ["L’arrière d’un cheval", "Le cou d’un oiseau", "Une partie d’une baignoire", "Un vêtement"], bonne: 0, justification: "Le mot termine l’animalisation de la femme." },
    { q: "« Belle hideusement » est…", options: ["un oxymore", "une comparaison", "une anaphore", "une hyperbole"], bonne: 0, justification: "Deux mots de sens contraire sont réunis : belle / hideusement (très laidement)." },
    { q: "Quels mots riment aux vers 12 et 14 ?", options: ["« Venus » et « anus »", "« tête » et « bête »", "« croupe » et « loupe »", "« goût » et « surtout »"], bonne: 0, justification: "Cette rime associe le nom de la déesse à la partie la plus basse du corps : c’est une provocation." },
    { q: "Quel poète a écrit « Une charogne », que l’on peut rapprocher de ce poème ?", options: ["Baudelaire", "Hugo", "Lamartine", "Musset"], bonne: 0, justification: "Dans « Une charogne » (Les Fleurs du mal, 1857), Baudelaire fait de la poésie avec un cadavre d’animal." }
  ],

  exercices: [
    {
      id: "situer-lire",
      titre: "Situer et lire le texte",
      critere: "Introduction et lecture expressive (lecture : 2 points)",
      objectif: "Présenter le texte en quelques phrases et le lire à voix haute en respectant le vers.",
      exemple: {
        consigne: "Compter les syllabes du vers 5.",
        etapes: [
          { titre: "1. Je découpe le vers", texte: "Puis¹ le² col³ gras⁴ et⁵ gris⁶ // les⁷ lar⁸ ges⁹ o¹⁰ mo¹¹ pla¹²(tes)" },
          { titre: "2. Je vérifie les e muets", texte: "Le e de « larges » compte : il est suivi d’un s, et on fait la liaison avec « omoplates » (lar-ge-z‿o-mo-plates). Le e final de « omoplates » ne compte pas, car il est en fin de vers." },
          { titre: "3. Je repère la césure", texte: "La pause tombe après « gris » (6e syllabe)." }
        ],
        reponse: "12 syllabes, césure après « gris »."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Combien de syllabes compte le vers 14 : « Belle hideusement d’un ulcère à l’anus. » ?", options: ["12", "11", "13", "10"], bonne: 0, correction: "Bel¹ le² hi³ deu⁴ se⁵ ment⁶ // d’un⁷ ul⁸ cè⁹ r‿à¹⁰ l’a¹¹ nus¹². Le e de « Belle » compte, car le h de « hideusement » est aspiré : on ne fait pas d’élision. Le e de « ulcère » ne compte pas, car il est suivi d’une voyelle (« à ») : il s’élide." },
        { niveau: 1, type: "multi", consigne: "Où faut-il faire attention en lisant ? (plusieurs réponses)", options: ["Ne pas s’arrêter longtemps après « une tête » (v. 1)", "Faire une pause au tiret du vers 13", "Ralentir sur les points de suspension du vers 11", "S’arrêter longtemps entre « fer » et « blanc »"], bonnes: [0, 1, 2], correction: "La phrase continue après « une tête ». Le tiret et les points de suspension demandent une pause. On ne sépare pas « fer blanc », qui forme un seul nom." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre les éléments de l’introduction.", elements: ["Accroche : Vénus, modèle de beauté depuis l’Antiquité", "Présentation de Rimbaud et du Cahier de Douai", "Le mythe et les tableaux de Botticelli et de Cabanel", "Lecture du poème", "Problématique", "Annonce des trois mouvements"], correction: "On présente, on situe, on lit, puis on pose la problématique et on annonce le plan." },
        { niveau: 3, type: "redaction", consigne: "Rédige la situation du poème en 3 ou 4 phrases.", aide: ["Que promet le titre ?", "Que décrit réellement le poème ?", "Dans quel ordre la description avance-t-elle ?", "Quel mot résume ce type de poème ?"], modele: "Le titre annonce la naissance de Vénus, déesse de la beauté. Mais le poème décrit une vieille femme laide qui sort d’une baignoire. Rimbaud décrit son corps de la tête jusqu’au bas du dos, et chaque partie est enlaidie. C’est un contre-blason.", criteres: ["J’ai expliqué le titre.", "J’ai dit ce que décrit le poème.", "J’ai parlé de l’ordre de la description.", "J’ai employé le mot « contre-blason »."] }
      ]
    },
    {
      id: "problematique-mouvements",
      titre: "Problématique et mouvements",
      critere: "Explication : projet de lecture et structure (8 points)",
      objectif: "Découper le texte en mouvements, leur donner un titre et formuler une problématique.",
      exemple: {
        consigne: "Trouver le titre du deuxième mouvement (v. 9-12).",
        etapes: [
          { titre: "1. Je cherche ce qui change", texte: "Le poète utilise d’autres sens que la vue (« sent un goût ») et il invite à regarder « à la loupe »." },
          { titre: "2. Je cherche le but", texte: "Il prépare une révélation choquante : le tatouage, puis la chute." },
          { titre: "3. Je formule un titre", texte: "« Une mise en scène provocante de la laideur »." }
        ],
        reponse: "Mouvement 2 (v. 9-12) : une mise en scène provocante de la laideur."
      },
      items: [
        { niveau: 1, type: "reperage", consigne: "Clique sur les vers qui forment la chute du poème.", bonnes: [13, 14], correction: "Les vers 13 et 14 forment la chute : le corps remue et la plaie est révélée." },
        { niveau: 2, type: "associer", consigne: "Associe chaque mouvement à son titre.", paires: [["Vers 1 à 8", "L’apparition surprenante d’une femme"], ["Vers 9 à 12", "Une mise en scène provocante de la laideur"], ["Vers 13 et 14", "La chute : le bas du dos"]], correction: "La description descend de la tête au bas du dos, puis se termine par la chute." },
        { niveau: 2, type: "qcm", consigne: "Quelle problématique convient le mieux ?", options: ["Comment Rimbaud, en reprenant le thème de Vénus sortant des eaux, se libère-t-il des codes traditionnels de la beauté ?", "Pourquoi la femme prend-elle un bain ?", "Combien de vers compte le poème ?", "Rimbaud aime-t-il la mythologie ?"], bonne: 0, correction: "Une bonne problématique porte sur le « comment » et sur le sens principal du texte." },
        { niveau: 3, type: "redaction", consigne: "Formule une autre problématique avec « En quoi… ».", aide: ["Pense à la parodie et à la provocation.", "Pense au lien laideur / beauté."], modele: "En quoi ce sonnet est-il une parodie provocante du mythe de Vénus ?", criteres: ["C’est une vraie question.", "Elle porte sur l’ensemble du poème.", "Elle utilise un mot précis (parodie, provocation, beauté…)."] }
      ]
    },
    {
      id: "reperer-procedes",
      titre: "Repérer les procédés",
      critere: "Explication : identification précise des procédés (8 points)",
      objectif: "Reconnaître et nommer correctement les procédés d’écriture.",
      exemple: {
        consigne: "Identifier le procédé dans « L’échine est un peu rouge ».",
        etapes: [
          { titre: "1. Je cherche le mot inhabituel", texte: "« Échine » s’emploie surtout pour les animaux." },
          { titre: "2. Je nomme le procédé", texte: "La femme est décrite comme un animal : c’est une animalisation." },
          { titre: "3. Je cherche les autres mots du même procédé", texte: "« bête » (v. 3), « croupe » (v. 13)." }
        ],
        reponse: "Animalisation, qui continue avec « croupe » au vers 13."
      },
      items: [
        { niveau: 1, type: "associer", consigne: "Associe chaque citation à son procédé.", paires: [["Comme d’un cercueil vert en fer blanc", "Comparaison"], ["Belle hideusement", "Oxymore"], ["Clara Venus", "Antiphrase"], ["le col gras et gris", "Allitération"], ["le tout sent un goût", "Synesthésie"]], correction: "Comparaison : mot « comme ». Oxymore : deux mots contraires. Antiphrase : dire le contraire. Allitération : son [gr]. Synesthésie : odorat et goût." },
        { niveau: 2, type: "multi", consigne: "Quels mots participent à l’animalisation de la femme ? (plusieurs réponses)", options: ["bête", "échine", "croupe", "baignoire", "loupe"], bonnes: [0, 1, 2], correction: "« Bête », « échine » et « croupe » s’emploient pour les animaux. « Baignoire » et « loupe » sont des objets." },
        { niveau: 2, type: "qcm", consigne: "Pourquoi parle-t-on de « contre-blason » ?", options: ["Le poème décrit les parties du corps une par une, mais en les enlaidissant", "Le poème parle d’un bouclier", "Le poème fait l’éloge de la beauté", "Le poème n’a pas de rimes"], bonne: 0, correction: "Le blason fait l’éloge du corps ; le contre-blason fait l’inverse." },
        { niveau: 3, type: "reperage", consigne: "Clique sur les vers où une partie du corps est nommée.", bonnes: [1, 2, 5, 6, 7, 8, 9, 12, 13, 14], correction: "tête (v. 1), cheveux (v. 2), col et omoplates (v. 5), dos (v. 6), reins (v. 7 et 12), peau (v. 8), échine (v. 9), croupe (v. 13), anus (v. 14)." }
      ]
    },
    {
      id: "analyser-procede",
      titre: "Analyser un procédé",
      critere: "Explication : interprétation, lien forme / sens (8 points)",
      objectif: "Citer, nommer, puis expliquer l’effet (méthode C-N-I : Citer, Nommer, Interpréter).",
      exemple: {
        consigne: "Analyser « Comme d’un cercueil vert en fer blanc » (v. 1).",
        etapes: [
          { titre: "Citer", texte: "« Comme d’un cercueil vert en fer blanc »" },
          { titre: "Nommer", texte: "Comparaison avec « comme » ; antithèse entre la naissance de Vénus et le cercueil." },
          { titre: "Interpréter", texte: "La naissance devient une image de mort. Le fer blanc montre une scène pauvre. Rimbaud détruit le mythe dès le premier vers." }
        ],
        reponse: "La comparaison avec un cercueil transforme la naissance de Vénus en image de mort et de pauvreté."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle est la meilleure analyse de « Clara Venus » ?", options: ["C’est une antiphrase : « illustre Vénus » désigne une femme qui n’a rien d’illustre. Cela montre que Rimbaud se moque du mythe.", "C’est du latin.", "La femme s’appelle Clara.", "C’est un compliment."], bonne: 0, correction: "Il faut nommer le procédé ET expliquer l’effet." },
        { niveau: 2, type: "qcm", consigne: "Que montre l’adverbe « fortement » dans « fortement pommadés » ?", options: ["L’excès de pommade : la femme essaie maladroitement d’être belle", "Que la femme est forte physiquement", "Que la pommade sent bon", "Que la femme est jeune"], bonne: 0, correction: "L’adverbe insiste sur l’excès. La beauté de cette femme est artificielle, contrairement à celle de Vénus." },
        { niveau: 2, type: "redaction", consigne: "Analyse « Belle hideusement » avec la méthode C-N-I.", aide: ["Citer.", "Nommer : oxymore.", "Interpréter : quel est le projet de Rimbaud ?"], modele: "Au dernier vers, Rimbaud écrit « Belle hideusement ». C’est un oxymore : deux mots de sens contraire sont réunis, « belle » et « hideusement », qui signifie « très laidement ». Cela montre que, pour Rimbaud, la laideur peut produire une forme de beauté. Cet oxymore résume le projet du poème : faire de la poésie avec ce qui est laid.", criteres: ["J’ai cité.", "J’ai nommé l’oxymore.", "J’ai expliqué le sens des deux mots.", "J’ai relié au projet du poème."] },
        { niveau: 3, type: "redaction", consigne: "Analyse la chute (v. 13-14) en au moins quatre phrases.", aide: ["Le tiret.", "« croupe » : animalisation.", "« Belle hideusement » : oxymore.", "La rime Venus / anus."], modele: "Les vers 13 et 14 forment la chute du sonnet. Le tiret marque une rupture. Le mot « croupe », qui désigne l’arrière d’un cheval, termine l’animalisation de la femme, qui montre son corps. L’oxymore « Belle hideusement » réunit la beauté et la laideur. Enfin, le mot « anus » rime avec « Venus » : le nom de la déesse est associé à la partie la plus basse du corps. Cela montre que Rimbaud termine par une provocation qui détruit complètement le mythe.", criteres: ["J’ai parlé du tiret.", "J’ai expliqué l’animalisation.", "J’ai expliqué l’oxymore.", "J’ai expliqué la rime finale.", "J’ai conclu sur la provocation."] }
      ]
    },
    {
      id: "expliquer-mouvement",
      titre: "Expliquer un mouvement à l’oral",
      critere: "Explication : progression, enchaînements et expression orale (8 points)",
      objectif: "Enchaîner plusieurs analyses avec des connecteurs et des transitions.",
      exemple: {
        consigne: "Construire l’explication orale du mouvement 2 (v. 9-12).",
        etapes: [
          { titre: "1. J’annonce l’idée", texte: "« Dans le premier tercet, le poète fait appel à tous les sens et annonce une révélation choquante. »" },
          { titre: "2. J’avance dans l’ordre", texte: "« D’abord, l’échine… Ensuite, le goût horrible… Puis, la loupe… Enfin, le tatouage. »" },
          { titre: "3. J’analyse chaque citation", texte: "Citer, nommer, interpréter." },
          { titre: "4. Je fais la transition", texte: "« Les deux derniers vers vont montrer ce que cache ce nom de Vénus. »" }
        ],
        reponse: "Idée → analyses dans l’ordre avec connecteurs → transition."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quel connecteur indique la dernière étape d’une explication ?", options: ["Enfin", "D’abord", "Ensuite", "Premièrement"], bonne: 0, correction: "« Enfin » annonce le dernier élément." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre l’explication du premier quatrain.", elements: ["Le titre : la parodie du mythe", "« Comme d’un cercueil » : la comparaison", "« une tête / De femme » : le contre-rejet", "« cheveux bruns fortement pommadés »", "« émerge, lente et bête » : la rime tête / bête", "« déficits assez mal ravaudés » : l’ironie"], correction: "On suit l’ordre du texte, en commençant par le titre." },
        { niveau: 2, type: "qcm", consigne: "Quelle transition convient entre le mouvement 1 et le mouvement 2 ?", options: ["« Rimbaud a décrit un corps vieux et gros. Dans le premier tercet, il fait appel à tous les sens et annonce une révélation encore plus choquante. »", "« Je passe au tercet. »", "« La femme est laide. »", "« Voilà. »"], bonne: 0, correction: "Une transition résume et annonce." },
        { niveau: 3, type: "redaction", consigne: "Rédige l’explication du second quatrain (v. 5-8) comme à l’oral (5 à 7 phrases).", aide: ["« Puis » : la description descend.", "v. 5 : allitération [gr], « gris ».", "v. 6 : rejet « Qui saillent », antithèse « rentre / ressort ».", "v. 7 : allitération [r], ironie de « prendre l’essor ».", "v. 8 : regard clinique, réification."], modele: "Dans le second quatrain, la description descend le long du dos, comme le montre le mot « Puis ». D’abord, l’allitération en [gr] dans « le col gras et gris » insiste sur la lourdeur du corps, et la couleur grise s’oppose à la peau blanche de Vénus. Ensuite, le rejet « Qui saillent » et l’antithèse « qui rentre et qui ressort » montrent un corps déformé. Puis l’allitération en [r] dans « les rondeurs des reins » insiste sur la grosseur, et l’expression « prendre l’essor » est ironique. Enfin, au vers 8, le poète observe la graisse comme un médecin : la femme devient un objet. Dans le premier tercet, il va faire appel à d’autres sens.", criteres: ["J’ai suivi l’ordre des vers.", "J’ai utilisé des connecteurs.", "J’ai analysé au moins trois procédés.", "J’ai fini par une transition."] }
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
          { titre: "1. Je rappelle la problématique", texte: "Comment Rimbaud se libère-t-il des codes traditionnels de la beauté ?" },
          { titre: "2. Je résume les mouvements", texte: "Apparition d’une femme laide → observation de tous les sens et tatouage → chute provocante." },
          { titre: "3. Je nomme les procédés principaux", texte: "Parodie, contre-blason, animalisation, ironie, oxymore." },
          { titre: "4. J’ouvre", texte: "Baudelaire, « Une charogne »." }
        ],
        reponse: "Question → réponse par les mouvements → procédés principaux → ouverture."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle ouverture est la plus pertinente ?", options: ["« Une charogne » de Baudelaire, qui fait aussi de la poésie avec ce qui est laid.", "Rimbaud a voyagé en Afrique.", "J’ai trouvé ce poème dégoûtant.", "Vénus est aussi une planète."], bonne: 0, correction: "Une ouverture rapproche le texte d’une autre œuvre qui partage le même enjeu : ici, la beauté de la laideur." },
        { niveau: 2, type: "multi", consigne: "Que doit contenir la conclusion ? (plusieurs réponses)", options: ["Une réponse à la problématique", "Un résumé du chemin suivi", "Une ouverture", "Une nouvelle analyse détaillée d’un vers", "Un avis du type « j’ai aimé »"], bonnes: [0, 1, 2], correction: "La conclusion répond, résume et ouvre. Elle n’ajoute pas de nouvelle analyse." },
        { niveau: 3, type: "redaction", consigne: "Rédige la conclusion complète en 5 à 6 phrases.", aide: ["Problématique.", "Trois mouvements.", "Procédés principaux.", "Lien avec l’émancipation.", "Ouverture."], modele: "Pour conclure, Rimbaud reprend le mythe de la naissance de Vénus pour le détruire. Dans les quatrains, la déesse devient une vieille femme grosse qui sort d’une baignoire comparée à un cercueil. Dans le premier tercet, le poète observe ce corps avec tous les sens et découvre un tatouage au nom de Vénus. La chute révèle une plaie à l’anus. Par la parodie, le contre-blason et l’ironie, Rimbaud se libère des codes de la beauté et montre que la laideur peut devenir poésie. On peut rapprocher ce poème d’« Une charogne » de Baudelaire.", criteres: ["J’ai répondu à la problématique.", "J’ai résumé les mouvements.", "J’ai nommé des procédés.", "J’ai proposé une ouverture."] }
      ]
    },
    {
      id: "grammaire",
      titre: "La question de grammaire",
      critere: "Question de grammaire (2 points)",
      objectif: "Analyser une phrase courte du texte selon les notions du programme de première.",
      exemple: {
        consigne: "Analyser la proposition « qu’il faut voir à la loupe » (v. 11).",
        etapes: [
          { titre: "1. Je repère le mot introducteur", texte: "« qu’ » (que) reprend le nom « singularités » : c’est un pronom relatif." },
          { titre: "2. Je donne la nature", texte: "C’est une proposition subordonnée relative. Son antécédent est « singularités »." },
          { titre: "3. Je donne la fonction", texte: "Elle est complément de l’antécédent « singularités ». Le pronom « que » est COD de « voir »." }
        ],
        reponse: "Subordonnée relative introduite par le pronom relatif « que », complément de l’antécédent « singularités »."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Au vers 6, « Qui saillent » est…", options: ["une subordonnée relative", "une subordonnée circonstancielle", "une proposition indépendante", "une subordonnée complétive"], bonne: 0, correction: "« Qui » est un pronom relatif qui reprend « les larges omoplates »." },
        { niveau: 2, type: "qcm", consigne: "Au vers 3, quel est le sujet du verbe « émerge » ?", options: ["« une tête / De femme à cheveux bruns fortement pommadés »", "« une vieille baignoire »", "« lente et bête »", "« un cercueil »"], bonne: 0, correction: "C’est la tête qui émerge. Le sujet est placé avant le verbe, mais il est long et séparé du verbe par « D’une vieille baignoire »." },
        { niveau: 2, type: "multi", consigne: "« Les reins portent deux mots gravés : Clara Venus » : quelles affirmations sont justes ? (plusieurs réponses)", options: ["« Les reins » est sujet", "« deux mots gravés » est complément d’objet direct", "Les deux-points annoncent une explication", "« gravés » est un verbe conjugué"], bonnes: [0, 1, 2], correction: "« Gravés » est un participe passé employé comme adjectif. Le seul verbe conjugué est « portent »." },
        { niveau: 3, type: "redaction", consigne: "Transforme « on remarque surtout des singularités » en interrogation totale de trois façons différentes.", aide: ["Par l’intonation.", "Avec « est-ce que ».", "Par l’inversion du sujet."], modele: "Par l’intonation : « On remarque surtout des singularités ? » Avec « est-ce que » : « Est-ce qu’on remarque surtout des singularités ? » Par l’inversion du sujet : « Remarque-t-on surtout des singularités ? »", criteres: ["J’ai utilisé l’intonation.", "J’ai utilisé « est-ce que ».", "J’ai fait l’inversion avec le -t- euphonique."] }
      ]
    },
    {
      id: "entretien",
      titre: "Préparer l’entretien",
      critere: "Deuxième partie : présentation de l’œuvre et entretien (8 points)",
      objectif: "Réagir aux questions de l’examinateur, faire des liens avec le recueil, le parcours et les arts.",
      exemple: {
        consigne: "Répondre à : « Rimbaud se moque-t-il des femmes ? »",
        etapes: [
          { titre: "1. Je réponds clairement", texte: "Non, il se moque d’une image idéale de la femme dans l’art." },
          { titre: "2. Je justifie", texte: "Le tableau de Cabanel, acheté par Napoléon III, représente le goût officiel." },
          { titre: "3. Je nuance avec le recueil", texte: "Dans « Soleil et Chair », Rimbaud célèbre au contraire Vénus." }
        ],
        reponse: "Réponse → justification → nuance avec un autre poème."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quel tableau de 1863 a été acheté par Napoléon III ?", options: ["La Naissance de Vénus de Cabanel", "Olympia de Manet", "La Joconde", "Guernica"], bonne: 0, correction: "Le tableau de Cabanel représente le goût officiel du Second Empire." },
        { niveau: 2, type: "associer", consigne: "Associe chaque œuvre à son lien avec le poème.", paires: [["Botticelli, La Naissance de Vénus", "Le modèle de beauté détruit : coquillage, cheveux blonds"], ["Cabanel, La Naissance de Vénus", "Le goût officiel de l’empereur"], ["Manet, Olympia", "Une femme réelle à la place d’une déesse"], ["Baudelaire, « Une charogne »", "La poésie de la laideur"]], correction: "Chaque lien s’appuie sur un élément précis du poème." },
        { niveau: 3, type: "redaction", consigne: "Réponds à l’oral (4 à 6 phrases) : « En quoi ce poème illustre-t-il le parcours Émancipations créatrices ? »", aide: ["Définis l’émancipation.", "Quelles règles Rimbaud refuse-t-il ?", "Que garde-t-il de la tradition ?", "Que crée-t-il ?"], modele: "S’émanciper, c’est se libérer d’une autorité. Dans « Vénus Anadyomène », Rimbaud se libère des règles de la beauté dans l’art et dans la poésie. Il garde le sonnet et un thème très connu, la naissance de Vénus. Mais il les détourne : la déesse devient une vieille femme laide, et le poème se termine par des mots crus. Il crée ainsi une poésie nouvelle, qui montre que la laideur peut devenir un sujet de poésie.", criteres: ["J’ai défini l’émancipation.", "J’ai dit ce que Rimbaud refuse.", "J’ai dit ce qu’il garde.", "J’ai dit ce qu’il crée."] }
      ]
    }
  ]
});
