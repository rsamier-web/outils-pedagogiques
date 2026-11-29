/* =====================================================================
   Analyse linéaire · Charles Cros, « Le Hareng saur » (1873)
   Voir 01_dormeur_du_val.js et LISEZMOI.md pour le balisage.
   ===================================================================== */

AL_ENREGISTRER({
  id: "hareng-saur",
  numero: 4,
  titre: "Le Hareng saur",
  auteur: "Charles Cros",
  date: "1873",
  oeuvre: "Le Coffret de santal (1873)",
  objetEtude: {
    titre: "La poésie du XIXe siècle au XXIe siècle",
    enjeu: "Lire un recueil de poésie en entier et comprendre comment un poète travaille la langue : le rythme, les images, les sons et les formes. Il s’agit aussi de voir comment la poésie, du romantisme à aujourd’hui, invente une manière neuve de regarder le monde."
  },
  parcours: {
    titre: "Émancipations créatrices",
    oeuvre: "Arthur Rimbaud, Cahier de Douai (texte complémentaire : Charles Cros)",
    enjeu: "Le mot « émancipation » veut dire « se libérer d’une autorité ». Le parcours montre que cette libération est « créatrice » : elle produit une œuvre nouvelle. Comme le jeune Rimbaud, Charles Cros refuse l’esprit de sérieux et les règles de la poésie de son temps. Mais il le fait autrement : par le rire, la répétition et un objet ridicule, un hareng saur."
  },

  forme: "vers",
  texte: [
    { strophe: "Tercet 1", vers: ["Il était un grand mur blanc – nu, nu, nu,", "Contre le mur une échelle – haute, haute, haute,", "Et, par terre, un hareng saur – sec, sec, sec."] },
    { strophe: "Tercet 2", vers: ["Il vient, tenant dans ses mains – sales, sales, sales,", "Un marteau lourd, un grand clou – pointu, pointu, pointu,", "Un peloton de ficelle – gros, gros, gros."] },
    { strophe: "Tercet 3", vers: ["Alors il monte à l’échelle – haute, haute, haute,", "Et plante le clou pointu – toc, toc, toc,", "Tout en haut du grand mur blanc – nu, nu, nu."] },
    { strophe: "Tercet 4", vers: ["Il laisse aller le marteau – qui tombe, qui tombe, qui tombe,", "Attache au clou la ficelle – longue, longue, longue,", "Et, au bout, le hareng saur – sec, sec, sec."] },
    { strophe: "Tercet 5", vers: ["Il redescend de l’échelle – haute, haute, haute,", "L’emporte avec le marteau – lourd, lourd, lourd,", "Et puis, il s’en va ailleurs – loin, loin, loin."] },
    { strophe: "Tercet 6", vers: ["Et, depuis, le hareng saur – sec, sec, sec,", "Au bout de cette ficelle – longue, longue, longue,", "Très lentement se balance – toujours, toujours, toujours."] },
    { strophe: "Tercet 7", vers: ["J’ai composé cette histoire – simple, simple, simple,", "Pour mettre en fureur les gens – graves, graves, graves,", "Et amuser les enfants – petits, petits, petits."] }
  ],
  signature: "Charles Cros, Le Coffret de santal, 1873",

  lecture: [
    "Lis avec un grand sérieux et lentement : le comique naît du contraste entre le ton grave et l’histoire absurde.",
    "Marque une vraie pause à chaque tiret, avant le mot répété trois fois.",
    "Donne une voix différente aux triplets : sèche pour « sec, sec, sec », frappée pour « toc, toc, toc », qui s’allonge pour « qui tombe, qui tombe, qui tombe ».",
    "Ralentis beaucoup sur « toujours, toujours, toujours » : on doit entendre le balancement.",
    "Au dernier tercet, le « je » apparaît : regarde l’examinateur, comme si le poète s’adressait à lui. Le comédien Coquelin Cadet, qui récitait ce poème, restait immobile et prenait une voix très sèche."
  ],

  introduction: {
    accroche: "En 1917, l’artiste Marcel Duchamp expose un urinoir dans un salon d’art et provoque un scandale. Quarante-cinq ans plus tôt, un poète avait déjà accroché un objet aussi peu noble sur un mur blanc : un hareng saur.",
    auteur: "Ce poète, c’est **Charles Cros** (1842-1888). Il est à la fois poète et inventeur : il a imaginé un procédé de photographie en couleurs et un appareil pour enregistrer la voix, le « paléophone ». Il appartient à la bohème parisienne. En 1871, il fonde le [[cercle-zutique|Cercle zutique]] avec Verlaine et Rimbaud, un groupe qui parodie les poètes officiels.",
    oeuvre: "Le poème est écrit vers 1872 et publié en 1873 dans le recueil ***Le Coffret de santal***. Il est récité dans les cabarets, notamment par le comédien Coquelin Cadet, et on le considère comme le premier [[monologue]] comique moderne.",
    contexte: "La France sort d’une série de catastrophes : la défaite de Sedan, le [[siege-de-paris|siège de Paris]], la [[commune|Commune]] écrasée en mai 1871, puis un gouvernement très conservateur. Le hareng saur n’est pas choisi au hasard : pendant le siège de Paris, on en a beaucoup mangé, car il se conserve longtemps et coûte peu.",
    situation: "Le poème compte sept tercets. Chaque vers a la même construction : une partie de 7 syllabes, un tiret, puis un mot répété trois fois. Il n’y a aucune rime. Un homme accroche un hareng saur à un mur, puis s’en va. Dans la dernière strophe, le poète explique pourquoi il a écrit cette histoire.",
    problematique: "Comment, sous l’apparence d’une comptine absurde et volontairement « simple », Charles Cros fait-il de ce poème un véritable geste d’émancipation créatrice ?",
    variante: "Autre formulation possible : en quoi ce poème déconstruit-il le sérieux et la logique de la poésie traditionnelle ?",
    annonce: "Je suivrai quatre mouvements. Le premier tercet installe **un décor de conte**. Les tercets 2 à 5 racontent **une action minutieuse et sans but**. Le tercet 6 montre **un temps figé, entre comique et macabre**. Enfin, le dernier tercet est **l’envoi**, où le poète révèle son intention."
  },

  mouvements: [
    {
      titre: "Un décor de conte",
      sousTitre: "Trois objets, comme une nature morte",
      vers: [1, 3],
      idee: "Le poème commence comme un conte, mais sans personnage : un mur, une échelle, un poisson séché.",
      points: [
        {
          citation: "Il était un grand mur blanc",
          vers: [1],
          procedes: ["Formule du conte", "Tournure impersonnelle"],
          texte: "Le poème s’ouvre sur « Il était », la formule des contes, à un détail près : il manque « une fois ». C’est un conte hors du temps, comme une comptine. La [[tournure-impersonnelle]] « Il était un grand mur blanc » fait du mur le vrai sujet : le texte ne commence pas par un personnage, mais par un objet."
        },
        {
          citation: "– nu, nu, nu, / – haute, haute, haute, / – sec, sec, sec.",
          vers: [1, 2, 3],
          procedes: ["Épizeuxe", "Rythme ternaire", "Harmonie imitative"],
          texte: "Voici le procédé central du poème : la répétition d’un même mot trois fois de suite, qu’on appelle une [[epizeuxe]]. Ce [[rythme-ternaire]] remplace la rime : chaque vers finit comme un écho, comme dans une ritournelle. Les sons sont choisis avec soin. « Nu, nu, nu », avec la voyelle [y] fermée, rend le mur dépouillé. « Haute, haute, haute » s’allonge comme l’échelle. « Sec, sec, sec », trois mots d’une syllabe qui finissent par le son dur [k], claquent : c’est une [[harmonie-imitative]]."
        },
        {
          citation: "un grand mur blanc… Contre le mur une échelle… Et, par terre, un hareng saur",
          vers: [1, 2, 3],
          procedes: ["Composition géométrique", "Nature morte", "Antilyrisme"],
          texte: "Les trois objets forment un tableau géométrique : le mur est vertical, l’échelle est oblique, le hareng est horizontal, « par terre ». On dirait une [[nature-morte]] ; le hareng était d’ailleurs un motif courant des peintres hollandais. Le « grand mur blanc » peut aussi faire penser à la page blanche. Et le hareng saur est l’objet le moins poétique qui soit. Dès le premier tercet, Cros remplace les grands sujets lyriques, l’amour, la nature, la mort, par un poisson séché : c’est un geste [[antilyrisme|antilyrique]]."
        }
      ],
      transition: "Le décor est posé ; il ne manque qu’un personnage. Il arrive dans la deuxième strophe."
    },
    {
      titre: "Une action minutieuse et sans but",
      sousTitre: "Monter, planter, accrocher, partir",
      vers: [4, 15],
      idee: "Un homme sans nom accroche le hareng au mur avec soin, puis s’en va. Toute cette activité ne sert à rien.",
      points: [
        {
          citation: "Il vient, tenant dans ses mains – sales, sales, sales, / Un marteau lourd, un grand clou… / Un peloton de ficelle",
          vers: [4, 5, 6],
          procedes: ["Personnage anonyme", "Énumération", "Parataxe", "Présent de narration"],
          texte: "Le personnage est un simple « il », sans nom ni visage : on sait seulement qu’il a les mains « sales ». Ce n’est pas un héros, plutôt un ouvrier, un artisan. On peut y voir le poète lui-même, qui travaille avec ses mains. Ses outils forment une [[enumeration]] : un marteau, un clou, une pelote de ficelle, comme une liste de matériel. Les propositions sont posées les unes à côté des autres, sans subordination : c’est la [[parataxe]], la syntaxe des comptines. Le [[present-de-narration|présent de narration]] (« il vient ») rend la scène vivante."
        },
        {
          citation: "Alors il monte à l’échelle – haute, haute, haute, / Et plante le clou pointu – toc, toc, toc,",
          vers: [7, 8],
          procedes: ["Élévation parodique", "Onomatopée"],
          texte: "« Alors » marque la progression du récit. Le personnage monte : c’est d’habitude le mouvement de l’idéal, de l’inspiration poétique. Mais ici, on monte pour planter un clou : c’est une élévation [[parodie|parodique]]. Le triplet change de nature : « toc, toc, toc » n’est plus un adjectif, c’est une [[onomatopee]]. On entend les coups de marteau, comme un bruitage de théâtre."
        },
        {
          citation: "Tout en haut du grand mur blanc – nu, nu, nu.",
          vers: [9],
          procedes: ["Refrain", "Reprise du vers 1"],
          texte: "Le vers 9 reprend presque mot pour mot le vers 1 : « grand mur blanc – nu, nu, nu ». Ce [[refrain]] dessine une boucle. Ce ne sont pas des sons qui riment, ce sont les mêmes mots qui reviennent, comme un motif en musique."
        },
        {
          citation: "Il laisse aller le marteau – qui tombe, qui tombe, qui tombe,",
          vers: [10],
          procedes: ["Subordonnée relative", "Harmonie imitative", "Vers qui s’allonge"],
          texte: "Le geste est négligent : il « laisse aller » le marteau. Le triplet le plus long du poème, « qui tombe, qui tombe, qui tombe », s’étire : on a le temps de voir et d’entendre la chute. C’est une [[relative|proposition subordonnée relative]], dont l’antécédent est « le marteau ». La syntaxe imite le mouvement : le vers tombe lui aussi."
        },
        {
          citation: "Attache au clou la ficelle – longue, longue, longue, / Et, au bout, le hareng saur – sec, sec, sec.",
          vers: [11, 12],
          procedes: ["Écho", "Accrochage", "Lecture anachronique"],
          texte: "Puis vient le geste essentiel : la ficelle et, « au bout, le hareng saur ». L’objet qui était « par terre » au vers 3 est maintenant suspendu, et « sec, sec, sec » revient en écho. Le poème met en scène un accrochage : un objet ordinaire, fixé sur un mur blanc, devient quelque chose à regarder, comme dans un musée. On peut penser aux [[ready-made]] de Marcel Duchamp, qui exposera des objets ordinaires à partir de 1913. La lecture est [[anachronisme|anachronique]], mais elle éclaire le texte : ce n’est pas l’objet qui fait l’œuvre, c’est le geste de l’accrocher."
        },
        {
          citation: "Il redescend de l’échelle – haute, haute, haute, / L’emporte avec le marteau – lourd, lourd, lourd, / Et puis, il s’en va ailleurs – loin, loin, loin.",
          vers: [13, 14, 15],
          procedes: ["Structure en miroir", "Absurde"],
          texte: "Le mouvement s’inverse : après « il monte » (v. 7), voici « il redescend » (v. 13). C’est une [[structure-en-miroir]]. Le personnage remballe son matériel, et « loin, loin, loin » le fait disparaître, comme si la voix elle-même s’éloignait. Ce départ est capital : le créateur quitte son œuvre, qui reste seule. On ne saura jamais pourquoi il a fait cela. Toute cette activité méticuleuse ne sert à rien : c’est l’[[absurde]], un acte gratuit, sans motif ni but."
        }
      ],
      transition: "Le personnage est parti ; il ne reste que l’objet. Le poème change alors de temps et de ton."
    },
    {
      titre: "Un temps figé",
      sousTitre: "Entre comique et macabre",
      vers: [16, 18],
      idee: "Le hareng se balance pour toujours : il devient une horloge, mais aussi l’image d’un pendu.",
      points: [
        {
          citation: "Et, depuis, le hareng saur – sec, sec, sec,",
          vers: [16],
          procedes: ["Anaphore de « Et »", "Changement de temps"],
          texte: "« Et, depuis » fait basculer le récit : on passe d’actions ponctuelles à une durée sans fin. La conjonction « Et » revient en tête de vers comme une [[anaphore]] (v. 3, 12, 15, 16) : c’est l’enchaînement simple du récit enfantin. Mais « depuis » ouvre ici un temps infini."
        },
        {
          citation: "Très lentement se balance – toujours, toujours, toujours.",
          vers: [18],
          procedes: ["Harmonie imitative", "Image du pendule", "Humour noir"],
          texte: "Le dernier triplet, « toujours, toujours, toujours », est le plus lent à prononcer. Avec l’adverbe « très lentement », il imite le balancement d’un pendule : le poisson devient une horloge, une image du temps qui ne finit pas. Mais un objet suspendu à une corde, qui se balance… c’est l’image d’un pendu. Le comique tourne au macabre : c’est de l’[[humour-noir]]. André Breton fera d’ailleurs entrer « Le Hareng saur » dans son *Anthologie de l’humour noir* (1940)."
        },
        {
          citation: "Le hareng « sec », suspendu « toujours »",
          vers: [16, 17, 18],
          procedes: ["Vanité", "Ironie"],
          texte: "Le hareng mort et desséché, qui se balance pour l’éternité, peut faire penser à une [[vanite]], ces tableaux qui rappellent que tout finit par mourir. On peut aussi lire ce tercet comme un éloge ironique de l’œuvre d’art : le poète est parti, mais son œuvre lui survit « toujours ». C’est le vieux thème de l’œuvre immortelle… sauf qu’ici l’œuvre est un poisson fumé."
        }
      ],
      transition: "Jusqu’ici, le poète s’est caché derrière son récit. Dans la dernière strophe, il prend la parole."
    },
    {
      titre: "L’envoi",
      sousTitre: "L’art poétique du fumiste",
      vers: [19, 21],
      idee: "Le « je » apparaît et révèle le but du poème : provoquer les gens sérieux et amuser les enfants.",
      points: [
        {
          citation: "J’ai composé cette histoire – simple, simple, simple,",
          vers: [19],
          procedes: ["Apparition du « je »", "Envoi", "Métapoétique"],
          texte: "Rupture : le « je » apparaît pour la première fois. On passe du récit (« il ») au discours (« je »), et du présent au passé composé. C’est un [[envoi]], comme à la fin des ballades du Moyen Âge : le poète commente son propre texte. Cette strophe est donc [[metapoetique]]. Le verbe « composer » appartient à la fois à la musique et à la littérature : le poème est presque une partition à dire à voix haute. « Simple, simple, simple » est en partie une fausse modestie, car le texte est très construit ; mais c’est aussi un programme : refuser le grand style."
        },
        {
          citation: "Pour mettre en fureur les gens – graves, graves, graves, / Et amuser les enfants – petits, petits, petits.",
          vers: [20, 21],
          procedes: ["Antithèse", "Complément de but", "Pointe"],
          texte: "Le poète annonce son double but, construit sur une [[antithese]] : « mettre en fureur les gens graves » et « amuser les enfants petits ». Les gens graves, ce sont les bourgeois, les académiciens, les poètes solennels. Le groupe « Pour mettre en fureur… » est un complément circonstanciel de but : le poème affirme son intention, provoquer et jouer. Le poème se termine sur « petits, petits, petits » : la [[pointe]] va vers le minuscule, l’enfantin, à l’opposé exact du sublime. C’est en trois vers tout le programme du [[fumisme]], puis de Dada."
        }
      ],
      transition: ""
    }
  ],

  conclusion: {
    bilan: "Pour conclure, sous ses airs de comptine, « Le Hareng saur » se libère de presque toutes les règles de la poésie de son temps : de la rime, remplacée par la répétition et le refrain ; du sujet noble, remplacé par un poisson séché ; du lyrisme, puisque le poète se cache jusqu’à la dernière strophe ; du sens et de l’utilité, puisque l’action est absurde ; et de l’esprit de sérieux, que le poète provoque ouvertement. Écrit au lendemain de la défaite et de la Commune, le poème répond par le rire à une société de « gens graves ». C’est une véritable émancipation créatrice.",
    ouverture: "Cette liberté ouvre la voie au fumisme, aux Incohérents, puis à Dada et au geste de Marcel Duchamp, qui expose un objet ordinaire pour interroger ce qu’est l’art. On en retrouve l’esprit chez Prévert ou Desnos. Le lien avec Rimbaud est clair : dans « Alchimie du verbe », il dira aimer les « refrains niais » et les « rythmes naïfs ». Cros en a fait un poème."
  },

  entretien: [
    {
      question: "Pourquoi parler d’« émancipation » pour ce poème ?",
      reponse: "Parce qu’il libère la poésie de ses conventions : pas de rime, un sujet trivial (un poisson séché), une action absurde, un refus du sérieux. Mais cette libération est créatrice : elle invente une forme nouvelle, faite de répétitions, de refrains et d’effets sonores."
    },
    {
      question: "Est-ce encore de la poésie ?",
      reponse: "Oui. Il y a un rythme régulier (des vers de 7 syllabes avant le tiret), des refrains, des harmonies imitatives, une composition en miroir. C’est justement la question que pose Cros : la poésie n’a pas besoin d’un grand sujet ni de rimes pour exister."
    },
    {
      question: "Quel lien avec Rimbaud ?",
      reponse: "Ils se rencontrent en 1871 et fondent le Cercle zutique avec Verlaine, pour parodier les poètes officiels. Ils partagent le refus du sérieux (« On n’est pas sérieux, quand on a dix-sept ans », dans « Roman ») et la satire des bourgeois. Attention : le Cahier de Douai (1870) est antérieur à leur rencontre ; c’est une convergence, pas une influence."
    },
    {
      question: "Quel contexte historique éclaire le poème ?",
      reponse: "La chute du Second Empire à Sedan, le siège de Paris, où l’on mangeait du hareng saur, la Commune écrasée en mai 1871, puis un gouvernement conservateur. Face à ces « gens graves », le poète répond par le rire et l’absurde."
    },
    {
      question: "Pourquoi peut-on rapprocher le poème de Duchamp ?",
      reponse: "Parce que le poème met en scène l’accrochage d’un objet ordinaire sur un mur blanc, comme dans une exposition. Duchamp, avec ses ready-made, montrera que c’est le choix et le geste de l’artiste qui font l’œuvre. Il faut préciser que ce rapprochement est anachronique : Duchamp vient quarante ans plus tard."
    }
  ],

  arts: [
    {
      titre: "Marcel Duchamp et le ready-made",
      texte: "En 1917, Duchamp envoie un urinoir signé « R. Mutt », intitulé *Fontaine*, au Salon des Indépendants de New York ; l’œuvre est refusée. Il suspend aussi des objets de façon absurde, comme un portemanteau cloué au sol (*Trébuchet*, 1917). Comme le personnage de Cros, il prend un objet ordinaire et l’expose."
    },
    {
      titre: "Les natures mortes et les vanités",
      texte: "Les peintres hollandais du XVIIe siècle peignent souvent des poissons, des fruits et des objets du quotidien. Les vanités y ajoutent des signes du temps qui passe et de la mort. Le hareng suspendu « toujours » rappelle ces tableaux, mais sur le mode de la farce."
    },
    {
      titre: "Erik Satie et l’humour en musique",
      texte: "Le compositeur Erik Satie, qui joue du piano au cabaret du Chat Noir, partage l’esprit de Cros : une musique simple, répétitive, et des titres absurdes, comme *Véritables Préludes flasques (pour un chien)* (1912). Il provoque, lui aussi, les « gens graves »."
    },
    {
      titre: "Les Incohérents",
      texte: "Dans les années 1880, ce groupe d’artistes organise des expositions parodiques. Sapeck dessine une Joconde qui fume la pipe, bien avant la Joconde à moustache de Duchamp (*L.H.O.O.Q.*, 1919)."
    }
  ],

  procedes: [
    { nom: "Formule du conte", citation: "Il était un grand mur blanc", vers: "1", explication: "Imitation de « Il était une fois », sans « une fois ».", effet: "Un conte hors du temps, comme une comptine." },
    { nom: "Épizeuxe", citation: "nu, nu, nu ; sec, sec, sec ; petits, petits, petits", vers: "1-21", explication: "Un même mot répété immédiatement, trois fois.", effet: "Procédé central : il remplace la rime et crée une ritournelle." },
    { nom: "Absence de rime", citation: "nu… haute… sec…", vers: "1-3", explication: "Les fins de vers ne riment pas.", effet: "Émancipation : la répétition remplace la rime." },
    { nom: "Harmonie imitative", citation: "sec, sec, sec ; toujours, toujours, toujours", vers: "3, 18", explication: "Les sons imitent ce dont on parle.", effet: "On entend le poisson sec qui claque, puis le balancement lent." },
    { nom: "Nature morte", citation: "un grand mur blanc… une échelle… un hareng saur", vers: "1-3", explication: "Tableau d’objets inanimés.", effet: "Un décor géométrique, sans personnage, et un sujet trivial : geste antilyrique." },
    { nom: "Énumération", citation: "Un marteau lourd, un grand clou… / Un peloton de ficelle", vers: "5-6", explication: "Suite d’éléments.", effet: "Une liste de matériel, comme un mode d’emploi." },
    { nom: "Parataxe", citation: "Il vient… Alors il monte… Et plante…", vers: "4-15", explication: "Propositions juxtaposées, sans subordination.", effet: "La syntaxe simple des comptines et des récits enfantins." },
    { nom: "Présent de narration", citation: "Il vient ; il monte ; il plante", vers: "4, 7, 8", explication: "Présent pour raconter.", effet: "La scène se déroule sous nos yeux." },
    { nom: "Onomatopée", citation: "toc, toc, toc", vers: "8", explication: "Mot qui imite un bruit.", effet: "On entend les coups de marteau, comme un bruitage." },
    { nom: "Refrain", citation: "grand mur blanc – nu, nu, nu", vers: "1, 9", explication: "Un vers qui revient.", effet: "Une boucle musicale qui remplace la rime." },
    { nom: "Subordonnée relative qui s’allonge", citation: "qui tombe, qui tombe, qui tombe", vers: "10", explication: "Relative répétée, triplet le plus long.", effet: "Le vers tombe comme le marteau." },
    { nom: "Structure en miroir", citation: "il monte à l’échelle / Il redescend de l’échelle", vers: "7, 13", explication: "Une partie répond à une autre en sens inverse.", effet: "Une action symétrique, parfaitement inutile." },
    { nom: "Absurde", citation: "Et puis, il s’en va ailleurs – loin, loin, loin.", vers: "15", explication: "Action sans raison ni but.", effet: "L’art n’a plus besoin d’être utile ; l’œuvre reste seule." },
    { nom: "Anaphore", citation: "Et, par terre… Et, au bout… Et puis… Et, depuis…", vers: "3, 12, 15, 16", explication: "Répétition en début de vers.", effet: "Enchaînement simple du récit enfantin." },
    { nom: "Humour noir", citation: "Très lentement se balance – toujours, toujours, toujours", vers: "18", explication: "Rire d’une chose macabre.", effet: "Le hareng suspendu évoque un pendu ; le comique devient macabre." },
    { nom: "Envoi métapoétique", citation: "J’ai composé cette histoire", vers: "19", explication: "Le poète commente son propre poème.", effet: "Passage du récit au discours : le poète révèle son intention." },
    { nom: "Antithèse", citation: "mettre en fureur les gens – graves… / amuser les enfants – petits", vers: "20-21", explication: "Opposition de deux idées.", effet: "Deux publics opposés : provoquer les uns, faire rire les autres." },
    { nom: "Pointe", citation: "petits, petits, petits.", vers: "21", explication: "Fin qui frappe.", effet: "Le poème finit sur le minuscule, à l’opposé du sublime." }
  ],

  glossaire: [
    { id: "hareng-saur", terme: "Hareng saur", cat: "Mots du poème", definition: "Hareng salé puis fumé, ce qui le sèche et lui donne une couleur dorée. Il se conserve longtemps et coûte peu.", exemples: ["« un hareng saur – sec, sec, sec » (v. 3).", "Pendant le siège de Paris, on mangeait beaucoup de hareng saur."] },
    { id: "peloton", terme: "Peloton (de ficelle)", cat: "Mots du poème", definition: "Petite boule de fil enroulé, une pelote.", exemples: ["« Un peloton de ficelle – gros, gros, gros » (v. 6).", "Le chat joue avec un peloton de laine."] },
    { id: "laisser-aller", terme: "Laisser aller", cat: "Mots du poème", definition: "Lâcher, laisser tomber.", exemples: ["« Il laisse aller le marteau » (v. 10).", "Il laissa aller la corde."] },
    { id: "se-balancer", terme: "Se balancer", cat: "Mots du poème", definition: "Osciller d’un côté à l’autre, comme un pendule.", exemples: ["« Très lentement se balance » (v. 18).", "L’enfant se balance sur la balançoire."] },
    { id: "composer", terme: "Composer", cat: "Mots du poème", definition: "Créer une œuvre littéraire ou musicale.", exemples: ["« J’ai composé cette histoire » (v. 19).", "Mozart a composé des opéras."] },
    { id: "gens-graves", terme: "Gens graves", cat: "Mots du poème", definition: "Personnes sérieuses, solennelles, qui manquent d’humour.", exemples: ["« Pour mettre en fureur les gens – graves » (v. 20).", "Les académiciens étaient pour Cros des gens graves."] },
    // Versification et figures
    { id: "tercet", terme: "Tercet", cat: "Versification et figures", definition: "Strophe de trois vers.", exemples: ["Le poème compte sept tercets, soit 21 vers.", "Un sonnet se termine par deux tercets."] },
    { id: "heptasyllabe", terme: "Heptasyllabe", cat: "Versification et figures", definition: "Vers de 7 syllabes. C’est un vers impair, qui sonne moins stable que l’alexandrin. Verlaine conseille : « préfère l’Impair ».", exemples: ["Il¹ é² tait³ un⁴ grand⁵ mur⁶ blanc⁷.", "Chaque vers commence par 7 syllabes avant le tiret."] },
    { id: "epizeuxe", terme: "Épizeuxe", cat: "Versification et figures", definition: "Répétition immédiate d’un même mot, sans rien entre les occurrences.", exemples: ["« nu, nu, nu », « sec, sec, sec ».", "« Allez, allez, allez ! »"] },
    { id: "rythme-ternaire", terme: "Rythme ternaire", cat: "Versification et figures", definition: "Rythme en trois temps.", exemples: ["Chaque vers finit par un mot répété trois fois.", "« Je suis venu, j’ai vu, j’ai vaincu »."] },
    { id: "refrain", terme: "Refrain / ritournelle", cat: "Versification et figures", definition: "Élément qui revient régulièrement, comme dans une chanson.", exemples: ["« grand mur blanc – nu, nu, nu » (v. 1 et 9).", "« sec, sec, sec » (v. 3, 12, 16)."] },
    { id: "harmonie-imitative", terme: "Harmonie imitative", cat: "Versification et figures", definition: "Les sons des mots imitent ce dont on parle.", exemples: ["« sec, sec, sec » claque avec le son [k].", "« toujours, toujours, toujours » est lent, comme le balancement."] },
    { id: "onomatopee", terme: "Onomatopée", cat: "Versification et figures", definition: "Mot qui imite un bruit.", exemples: ["« toc, toc, toc » (v. 8).", "« Boum ! », « miaou »."] },
    { id: "anaphore", terme: "Anaphore", cat: "Versification et figures", definition: "Répétition d’un mot en début de vers ou de phrase.", exemples: ["« Et » aux vers 3, 12, 15 et 16.", "« Paris ! Paris outragé ! Paris brisé ! »"] },
    { id: "enumeration", terme: "Énumération", cat: "Versification et figures", definition: "Suite de plusieurs éléments.", exemples: ["« Un marteau lourd, un grand clou, […] Un peloton de ficelle ».", "Une liste de courses."] },
    { id: "parataxe", terme: "Parataxe", cat: "Versification et figures", definition: "Propositions juxtaposées, sans mots de subordination.", exemples: ["« Il redescend de l’échelle, L’emporte avec le marteau, Et puis, il s’en va ».", "« Il pleut, je reste. »"] },
    { id: "antithese", terme: "Antithèse", cat: "Versification et figures", definition: "Rapprochement de deux idées opposées.", exemples: ["« les gens graves » / « les enfants petits ».", "« mettre en fureur » / « amuser »."] },
    { id: "present-de-narration", terme: "Présent de narration", cat: "Versification et figures", definition: "Présent utilisé pour raconter une action, pour la rendre vivante.", exemples: ["« Il vient », « il monte », « il plante ».", "« Hier, je marche dans la rue, et soudain… »"] },
    { id: "structure-en-miroir", terme: "Structure en miroir", cat: "Versification et figures", definition: "Une partie du texte répond à une autre en sens inverse.", exemples: ["« il monte à l’échelle » (v. 7) / « Il redescend de l’échelle » (v. 13).", "Un palindrome est un mot en miroir : « radar »."] },
    { id: "envoi", terme: "Envoi", cat: "Versification et figures", definition: "Strophe finale où le poète s’adresse au lecteur ou commente son poème (comme dans les ballades du Moyen Âge).", exemples: ["Le dernier tercet : « J’ai composé cette histoire… ».", "Les ballades de Villon se terminent par un envoi."] },
    { id: "metapoetique", terme: "Métapoétique", cat: "Versification et figures", definition: "Se dit d’un texte qui parle de lui-même, de sa propre écriture.", exemples: ["Le dernier tercet explique pourquoi le poème a été écrit.", "« Art poétique » de Verlaine."] },
    { id: "pointe", terme: "Pointe / chute", cat: "Versification et figures", definition: "Fin d’un texte qui frappe ou surprend.", exemples: ["« petits, petits, petits » termine sur le minuscule.", "La chute d’une histoire drôle."] },
    { id: "antilyrisme", terme: "Lyrisme / antilyrisme", cat: "Versification et figures", definition: "Le lyrisme exprime les émotions du « je ». L’antilyrisme les refuse.", exemples: ["Le « je » n’apparaît qu’à la fin, sans émotion : le poème est antilyrique.", "Un poème d’amour est lyrique."] },
    { id: "parodie", terme: "Parodie", cat: "Versification et figures", definition: "Imitation moqueuse d’un style, d’un genre ou d’un geste sérieux.", exemples: ["Monter « tout en haut » pour accrocher un poisson : une élévation parodique.", "Les zutistes parodient les poètes officiels."] },
    // Grammaire
    { id: "tournure-impersonnelle", terme: "Tournure impersonnelle", cat: "Grammaire", definition: "Construction où le sujet « il » ne représente rien ; le sujet réel vient après le verbe.", exemples: ["« Il était un grand mur blanc » : le sujet réel est « un grand mur blanc ».", "« Il manque trois élèves. »"] },
    { id: "relative", terme: "Proposition subordonnée relative", cat: "Grammaire", definition: "Proposition introduite par un pronom relatif (qui, que, dont…) qui complète un nom, l’antécédent.", exemples: ["« le marteau – qui tombe » : antécédent « le marteau ».", "« Le livre que je lis »."] },
    { id: "participe-present", terme: "Participe présent", cat: "Grammaire", definition: "Forme du verbe en -ant, invariable.", exemples: ["« tenant dans ses mains » (v. 4).", "« En marchant, il chantait. »"] },
    { id: "cc-but", terme: "Complément circonstanciel de but", cat: "Grammaire", definition: "Il indique dans quel but se fait l’action (pour, afin de…).", exemples: ["« Pour mettre en fureur les gens graves » (v. 20).", "« Il travaille pour réussir. »"] },
    // Histoire littéraire et artistique
    { id: "cercle-zutique", terme: "Cercle zutique", cat: "Histoire littéraire et artistique", definition: "Groupe fondé en 1871 par Cros, Verlaine et Rimbaud. « Zut ! » exprime le refus. Ils écrivent ensemble l’Album zutique, recueil de parodies.", exemples: ["Cros et Rimbaud se retrouvent au Cercle zutique.", "Les zutistes se moquent des poètes du Parnasse."] },
    { id: "parnasse", terme: "Parnasse", cat: "Histoire littéraire et artistique", definition: "Mouvement poétique (vers 1860-1870) qui vise une poésie parfaite, travaillée et impersonnelle (« l’art pour l’art »).", exemples: ["Leconte de Lisle est un poète parnassien.", "C’est la poésie « officielle » dont se moquent les zutistes."] },
    { id: "monologue", terme: "Monologue", cat: "Histoire littéraire et artistique", definition: "Petit texte comique récité seul en scène.", exemples: ["« Le Hareng saur » est considéré comme le premier monologue moderne.", "Les sketches des humoristes sont des monologues."] },
    { id: "fumisme", terme: "Fumisme", cat: "Histoire littéraire et artistique", definition: "Forme d’humour des années 1880 faite de canulars, de non-sens et de moqueries contre le sérieux. Un « fumiste » est un farceur.", exemples: ["Le dernier tercet est un programme fumiste.", "Les Hydropathes et le Chat Noir pratiquent le fumisme."] },
    { id: "dada", terme: "Dada", cat: "Histoire littéraire et artistique", definition: "Mouvement né à Zurich en 1916 (Tzara), qui rejette l’art traditionnel et la logique, et cherche à provoquer.", exemples: ["Duchamp est proche de Dada.", "Les poèmes dada mélangent les mots au hasard."] },
    { id: "humour-noir", terme: "Humour noir", cat: "Histoire littéraire et artistique", definition: "Humour qui rit de choses graves ou macabres. Le mot est popularisé par Breton (Anthologie de l’humour noir, 1940).", exemples: ["Le hareng qui se balance comme un pendu.", "Breton fait entrer « Le Hareng saur » dans son anthologie."] },
    { id: "ready-made", terme: "Ready-made", cat: "Histoire littéraire et artistique", definition: "Objet ordinaire, fabriqué en série, que l’artiste choisit et expose comme une œuvre d’art.", exemples: ["Duchamp, Fontaine (1917).", "Duchamp, Roue de bicyclette (1913)."] },
    { id: "nature-morte", terme: "Nature morte", cat: "Histoire littéraire et artistique", definition: "Tableau qui représente des objets inanimés (fruits, poissons, vaisselle).", exemples: ["Le premier tercet ressemble à une nature morte.", "Les natures mortes de Chardin."] },
    { id: "vanite", terme: "Vanité", cat: "Histoire littéraire et artistique", definition: "Nature morte qui rappelle que la vie est courte et que tout finit par mourir.", exemples: ["Le hareng sec, suspendu « toujours ».", "Un crâne et une bougie éteinte dans un tableau."] },
    { id: "absurde", terme: "Absurde / acte gratuit", cat: "Histoire littéraire et artistique", definition: "Action sans raison ni but logique.", exemples: ["L’homme accroche un hareng puis s’en va, sans explication.", "Le théâtre de l’absurde (Ionesco)."] },
    { id: "anachronisme", terme: "Anachronisme", cat: "Histoire littéraire et artistique", definition: "Le fait de placer quelque chose à une époque qui n’est pas la sienne.", exemples: ["Lire le poème comme un ready-made est anachronique : Duchamp vient 40 ans après.", "Un téléphone dans un film sur le Moyen Âge."] },
    { id: "siege-de-paris", terme: "Siège de Paris", cat: "Histoire littéraire et artistique", definition: "Encerclement de Paris par l’armée prussienne (septembre 1870 – janvier 1871), qui provoque la famine.", exemples: ["On y mange du hareng saur, des chats, des rats.", "Le siège suit la défaite de Sedan."] },
    { id: "commune", terme: "Commune de Paris", cat: "Histoire littéraire et artistique", definition: "Insurrection parisienne (18 mars – 28 mai 1871), écrasée pendant la Semaine sanglante.", exemples: ["La Semaine sanglante a lieu du 21 au 28 mai 1871.", "Rimbaud soutient la Commune."] }
  ],

  quiz: [
    { q: "Combien de syllabes compte la première partie de chaque vers, avant le tiret ?", options: ["7", "6", "8", "12"], bonne: 0, justification: "« Il / é / tait / un / grand / mur / blanc » : ce sont des heptasyllabes, des vers impairs, plus chantants que l’alexandrin." },
    { q: "Comment s’appelle la répétition immédiate d’un même mot, comme dans « nu, nu, nu » ?", options: ["Une épizeuxe", "Une anaphore", "Un chiasme", "Une gradation"], bonne: 0, justification: "L’épizeuxe répète un mot immédiatement. L’anaphore répète un mot en début de vers." },
    { q: "Quel élément traditionnel de la poésie est absent de ce texte ?", options: ["La rime", "Les strophes", "Le rythme", "La répétition"], bonne: 0, justification: "Les fins de vers ne riment pas : la répétition et les refrains remplacent la rime." },
    { q: "« toc, toc, toc » (v. 8) est…", options: ["une onomatopée", "une allitération", "une métaphore", "une hyperbole"], bonne: 0, justification: "« toc » imite le bruit du marteau : c’est une onomatopée." },
    { q: "La formule « Il était » qui ouvre le poème rappelle…", options: ["le conte", "l’épopée", "la tragédie", "le sonnet"], bonne: 0, justification: "« Il était… » imite « Il était une fois » ; seul « une fois » manque." },
    { q: "Pourquoi le hareng saur a-t-il un écho particulier vers 1872 ?", options: ["C’était une nourriture courante pendant le siège de Paris", "C’était un mets de luxe", "C’était un symbole religieux", "C’était l’emblème de la Commune"], bonne: 0, justification: "Le hareng saur se conserve longtemps et coûte peu : on en a beaucoup mangé pendant le siège de 1870-1871." },
    { q: "Quel groupe Cros a-t-il fondé en 1871 avec Verlaine et Rimbaud ?", options: ["Le Cercle zutique", "Les Hydropathes", "Les Incohérents", "Le Parnasse"], bonne: 0, justification: "Le Cercle zutique est fondé en 1871. Le Parnasse est justement le mouvement dont les zutistes se moquent." },
    { q: "Dans « le marteau – qui tombe » (v. 10), « qui tombe » est…", options: ["une subordonnée relative", "une subordonnée complétive", "une subordonnée de temps", "une proposition indépendante"], bonne: 0, justification: "« Qui » est un pronom relatif, sujet de « tombe », dont l’antécédent est « le marteau »." },
    { q: "Les vers 7 et 13 (« il monte » / « il redescend ») forment…", options: ["une structure en miroir", "une rime embrassée", "une hyperbole", "une personnification"], bonne: 0, justification: "La montée répond à la descente : cette symétrie organise l’action." },
    { q: "Avec « J’ai composé cette histoire » (v. 19), le poème passe…", options: ["du récit au discours", "du discours au récit", "des vers à la prose", "du passé au futur"], bonne: 0, justification: "Le « je » apparaît et commente le poème : c’est le discours. L’envoi est métapoétique." },
    { q: "Quelle antithèse structure le dernier tercet ?", options: ["gens graves / enfants petits", "haut / bas", "mur / échelle", "sec / long"], bonne: 0, justification: "« Mettre en fureur » s’oppose à « amuser », et « gens graves » à « enfants petits »." },
    { q: "Quelle image macabre suggère le hareng qui se balance au bout d’une ficelle ?", options: ["Un pendu", "Un noyé", "Un guillotiné", "Un fusillé"], bonne: 0, justification: "Un objet suspendu à une corde qui se balance « toujours » évoque un pendu : c’est de l’humour noir." },
    { q: "Dans quel ouvrage André Breton fait-il entrer « Le Hareng saur » ?", options: ["L’Anthologie de l’humour noir", "Le Manifeste du surréalisme", "Nadja", "Les Champs magnétiques"], bonne: 0, justification: "Breton y reconnaît en Cros un précurseur de l’humour noir et du surréalisme." },
    { q: "Qu’est-ce qu’un ready-made ?", options: ["Un objet ordinaire choisi par l’artiste et exposé comme œuvre", "Un tableau peint très vite", "Une sculpture recyclée", "Un poème sans rature"], bonne: 0, justification: "Dans un ready-made, c’est le choix de l’artiste et le lieu d’exposition qui font l’œuvre." },
    { q: "Quelle œuvre de Duchamp (1917) est un urinoir signé « R. Mutt » ?", options: ["Fontaine", "Roue de bicyclette", "Porte-bouteilles", "L.H.O.O.Q."], bonne: 0, justification: "Fontaine est refusée au Salon des Indépendants de New York en 1917 : elle « met en fureur les gens graves »." },
    { q: "Que signifie « gens graves » ?", options: ["Des personnes sérieuses, solennelles", "Des personnes malades", "Des personnes lourdes", "Des enfants"], bonne: 0, justification: "Ce sont les gens sérieux qui manquent d’humour : bourgeois, académiciens, poètes officiels." },
    { q: "Qu’est-ce qu’un « envoi » ?", options: ["Une strophe finale où le poète commente ou s’adresse au lecteur", "Une lettre", "Le titre du poème", "Un refrain au milieu du poème"], bonne: 0, justification: "Comme dans les ballades médiévales, le dernier tercet commente le poème lui-même." },
    { q: "« toujours, toujours, toujours » imite…", options: ["le balancement lent d’un pendule", "un bruit de marteau", "un cri", "la chute du marteau"], bonne: 0, justification: "C’est le triplet le plus lent : avec « très lentement », il imite le balancement." },
    { q: "Pourquoi le personnage s’en va-t-il « loin, loin, loin » ?", options: ["Pour laisser l’œuvre seule : l’action reste absurde et sans explication", "Parce qu’il a peur", "Pour aller chercher un autre hareng", "Parce qu’il est fatigué"], bonne: 0, justification: "Le créateur quitte son œuvre ; on ne saura jamais pourquoi il a agi : c’est l’absurde." },
    { q: "Laquelle de ces lectures du poème est anachronique ?", options: ["Le poème comme l’accrochage d’un ready-made", "Le lien avec le siège de Paris", "Le lien avec le zutisme", "Le rapprochement avec la comptine"], bonne: 0, justification: "Le ready-made date de 1913-1917 : le rapprochement éclaire le texte, mais il faut dire qu’il est anachronique." }
  ],

  exercices: [
    {
      id: "situer-lire",
      titre: "Situer et lire le texte",
      critere: "Introduction et lecture expressive (lecture : 2 points)",
      objectif: "Présenter le texte et le lire avec le sérieux qui rend le comique efficace.",
      exemple: {
        consigne: "Analyser la structure du vers 1 et en tirer un conseil de lecture.",
        etapes: [
          { titre: "1. Je compte la première partie", texte: "Il¹ é² tait³ un⁴ grand⁵ mur⁶ blanc⁷ : 7 syllabes." },
          { titre: "2. Je repère le tiret", texte: "Le tiret sépare le récit du triplet « nu, nu, nu »." },
          { titre: "3. J’écoute le triplet", texte: "Trois syllabes identiques, avec la voyelle fermée [y]." },
          { titre: "4. J’en tire un conseil", texte: "Je fais une pause au tiret, puis je dis « nu, nu, nu » lentement, d’une voix neutre." }
        ],
        reponse: "7 syllabes + tiret + triplet : je marque la pause et je garde un ton sérieux."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Combien de syllabes compte « Il laisse aller le marteau » (v. 10) ?", options: ["7", "6", "8", "9"], bonne: 0, correction: "Il¹ lais² s(e) al³ ler⁴ le⁵ mar⁶ teau⁷ : le e de « laisse » s’élide devant « aller ». 7 syllabes, comme tous les vers avant le tiret." },
        { niveau: 1, type: "multi", consigne: "Comment faut-il lire ce poème ? (plusieurs réponses)", options: ["Avec sérieux et lenteur", "En marquant une pause à chaque tiret", "En ralentissant sur « toujours, toujours, toujours »", "En riant à chaque vers"], bonnes: [0, 1, 2], correction: "Le comique vient du contraste : si l’on rit soi-même, l’effet disparaît." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre les étapes du début de l’oral.", elements: ["Présenter l’auteur et l’œuvre", "Donner le contexte et situer le passage", "Lire le texte à voix haute", "Poser la problématique", "Annoncer les mouvements"], correction: "On situe d’abord le texte, puis on le lit. La problématique et l’annonce viennent après la lecture." },
        { niveau: 3, type: "redaction", consigne: "Rédige en 4 ou 5 phrases la présentation du texte, comme tu la dirais à l’oral.", aide: ["Cros, poète et inventeur, ami de Rimbaud.", "Le Coffret de santal, 1873.", "Contexte : siège de Paris, Commune.", "Résume l’histoire en une phrase."], modele: "Charles Cros est un poète et un inventeur de la bohème parisienne ; en 1871, il fonde le Cercle zutique avec Verlaine et Rimbaud. « Le Hareng saur » paraît en 1873 dans Le Coffret de santal. La France sort alors du siège de Paris, où l’on mangeait du hareng saur, et de la Commune. Le poème raconte, en sept tercets sans rime, un homme qui accroche un hareng saur sur un mur blanc, puis s’en va. Dans la dernière strophe, le poète explique qu’il a voulu « mettre en fureur les gens graves ».", criteres: ["J’ai présenté Cros et son lien avec Rimbaud.", "J’ai nommé le recueil et la date.", "J’ai donné le contexte.", "J’ai résumé le poème.", "Mes phrases sont courtes."] }
      ]
    },
    {
      id: "problematique-mouvements",
      titre: "Problématique et mouvements",
      critere: "Explication : projet de lecture et structure (8 points)",
      objectif: "Découper le texte en mouvements, leur donner un titre et formuler une problématique.",
      exemple: {
        consigne: "Trouver où commence le troisième mouvement.",
        etapes: [
          { titre: "1. Je cherche un changement de temps", texte: "Jusqu’au vers 15, on a des actions (vient, monte, plante, redescend, s’en va)." },
          { titre: "2. Je repère le mot qui fait basculer", texte: "« Et, depuis » (v. 16) : on passe à une durée infinie." },
          { titre: "3. Je donne un titre", texte: "Vers 16 à 18 : « Un temps figé, entre comique et macabre »." }
        ],
        reponse: "Le troisième mouvement commence au vers 16, avec « Et, depuis »."
      },
      items: [
        { niveau: 1, type: "reperage", consigne: "Clique sur les vers qui forment l’envoi.", bonnes: [19, 20, 21], correction: "Le dernier tercet : le « je » apparaît et explique le but du poème." },
        { niveau: 2, type: "associer", consigne: "Associe chaque mouvement à son titre.", paires: [["Vers 1 à 3", "Un décor de conte"], ["Vers 4 à 15", "Une action minutieuse et sans but"], ["Vers 16 à 18", "Un temps figé"], ["Vers 19 à 21", "L’envoi"]], correction: "Décor → action → durée infinie → commentaire du poète." },
        { niveau: 2, type: "qcm", consigne: "Quelle problématique convient le mieux ?", options: ["Comment, sous l’apparence d’une comptine absurde, Cros fait-il de ce poème un geste d’émancipation créatrice ?", "Pourquoi l’homme accroche-t-il un hareng ?", "Qu’est-ce qu’un hareng saur ?", "Combien y a-t-il de tercets ?"], bonne: 0, correction: "Une bonne problématique porte sur le « comment » du texte et le lien avec le parcours." },
        { niveau: 3, type: "redaction", consigne: "Formule une autre problématique.", aide: ["Pense à la déconstruction du sérieux et de la logique.", "Commence par « En quoi… »."], modele: "En quoi ce poème déconstruit-il le sérieux et la logique de la poésie traditionnelle ?", criteres: ["C’est une vraie question.", "Elle porte sur la manière d’écrire.", "On peut y répondre avec tout le texte."] }
      ]
    },
    {
      id: "reperer-procedes",
      titre: "Repérer les procédés",
      critere: "Explication : identification précise des procédés (8 points)",
      objectif: "Reconnaître et nommer correctement les procédés d’écriture.",
      exemple: {
        consigne: "Identifier les procédés dans « Et plante le clou pointu – toc, toc, toc ».",
        etapes: [
          { titre: "1. Je regarde le triplet", texte: "« toc » imite un bruit → onomatopée." },
          { titre: "2. Je regarde la répétition", texte: "Le même mot trois fois de suite → épizeuxe, rythme ternaire." },
          { titre: "3. Je regarde le début", texte: "« Et » en tête de vers → enchaînement simple du récit, parataxe." }
        ],
        reponse: "Onomatopée, épizeuxe, rythme ternaire et parataxe : on entend le marteau, comme dans une comptine."
      },
      items: [
        { niveau: 1, type: "associer", consigne: "Associe chaque citation au procédé principal.", paires: [["nu, nu, nu", "Épizeuxe"], ["toc, toc, toc", "Onomatopée"], ["Il était un grand mur blanc", "Formule du conte"], ["il monte… / Il redescend…", "Structure en miroir"], ["les gens graves / les enfants petits", "Antithèse"]], correction: "Chaque procédé a une fonction : rythme, bruitage, cadre du conte, symétrie, double public." },
        { niveau: 2, type: "multi", consigne: "Quels triplets sont des harmonies imitatives ? (plusieurs réponses)", options: ["sec, sec, sec", "qui tombe, qui tombe, qui tombe", "toujours, toujours, toujours", "petits, petits, petits"], bonnes: [0, 1, 2], correction: "« sec » claque, « qui tombe » s’étire comme la chute, « toujours » est lent comme le balancement." },
        { niveau: 2, type: "qcm", consigne: "Quel procédé remplace la rime dans ce poème ?", options: ["La répétition et le refrain", "L’alexandrin", "La comparaison", "La métaphore"], bonne: 0, correction: "Les triplets et les refrains (v. 1 et 9, « sec, sec, sec ») créent la musique à la place de la rime." },
        { niveau: 3, type: "reperage", consigne: "Clique sur tous les vers qui contiennent le refrain « sec, sec, sec ».", bonnes: [3, 12, 16], correction: "v. 3, 12 et 16 : le hareng revient toujours avec son triplet, comme une ritournelle." }
      ]
    },
    {
      id: "analyser-procede",
      titre: "Analyser un procédé",
      critere: "Explication : interprétation, lien forme / sens (8 points)",
      objectif: "Citer, nommer, puis expliquer l’effet (méthode C-N-I : Citer, Nommer, Interpréter).",
      exemple: {
        consigne: "Analyser « Il laisse aller le marteau – qui tombe, qui tombe, qui tombe » (v. 10).",
        etapes: [
          { titre: "Citer", texte: "« Il laisse aller le marteau – qui tombe, qui tombe, qui tombe »." },
          { titre: "Nommer", texte: "Subordonnée relative répétée, triplet le plus long, harmonie imitative." },
          { titre: "Interpréter", texte: "Le vers s’étire : on voit et on entend la chute. La syntaxe imite le mouvement. Le geste négligent (« laisse aller ») rend l’action comique." }
        ],
        reponse: "Le vers tombe comme le marteau : la forme imite le sens."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle est la meilleure analyse de « sec, sec, sec » ?", options: ["Trois monosyllabes terminés par [k] qui claquent : on entend la sécheresse du poisson (harmonie imitative).", "C’est une répétition.", "Le poète aime le poisson sec.", "C’est une rime."], bonne: 0, correction: "Il faut nommer ET interpréter." },
        { niveau: 2, type: "qcm", consigne: "Pourquoi peut-on parler d’« élévation parodique » au vers 7 ?", options: ["Le personnage monte comme vers l’idéal, mais seulement pour planter un clou", "Parce que l’échelle est haute", "Parce que le personnage tombe", "Parce que le poème parle du ciel"], bonne: 0, correction: "Monter est d’habitude le geste de l’inspiration ; ici, il sert à accrocher un poisson." },
        { niveau: 2, type: "redaction", consigne: "Analyse le tercet 6 (v. 16-18) avec la méthode C-N-I.", aide: ["« Et, depuis » : changement de temps.", "« toujours » : harmonie imitative, pendule.", "Le pendu : humour noir, Breton."], modele: "Le tercet commence par « Et, depuis » : on passe des actions ponctuelles à une durée infinie. Le triplet « toujours, toujours, toujours », le plus lent du poème, et l’adverbe « très lentement » imitent le balancement d’un pendule. Mais ce poisson suspendu à une corde évoque un pendu : le comique devient macabre. C’est de l’humour noir, et Breton fera entrer ce poème dans son Anthologie de l’humour noir.", criteres: ["J’ai cité le texte.", "J’ai nommé au moins deux procédés.", "J’ai expliqué l’image du pendu.", "J’ai parlé d’humour noir."] },
        { niveau: 3, type: "redaction", consigne: "Analyse le dernier tercet (v. 19-21) en au moins quatre phrases.", aide: ["Le « je » : récit → discours.", "L’envoi, le métapoétique.", "« simple » : fausse modestie et programme.", "L’antithèse et la pointe « petits »."], modele: "Le dernier tercet marque une rupture : le « je » apparaît pour la première fois, et l’on passe du récit au discours. C’est un envoi, comme dans les ballades : le poète commente son propre poème, qui devient métapoétique. « Simple, simple, simple » est en partie une fausse modestie, car le texte est très construit, mais c’est aussi un refus du grand style. Le poète annonce enfin un double but, construit sur une antithèse : « mettre en fureur les gens graves » et « amuser les enfants petits ». Le poème se termine sur « petits » : la pointe va vers le minuscule, à l’opposé du sublime.", criteres: ["J’ai parlé de l’apparition du « je ».", "J’ai nommé l’envoi.", "J’ai analysé « simple ».", "J’ai analysé l’antithèse et la pointe."] }
      ]
    },
    {
      id: "expliquer-mouvement",
      titre: "Expliquer un mouvement à l’oral",
      critere: "Explication : progression, enchaînements et expression orale (8 points)",
      objectif: "Enchaîner plusieurs analyses de façon fluide, avec des connecteurs et des transitions.",
      exemple: {
        consigne: "Construire l’explication du deuxième mouvement (v. 4-15).",
        etapes: [
          { titre: "1. J’annonce l’idée", texte: "« Un homme sans nom accroche le hareng avec soin, puis s’en va : toute cette activité ne sert à rien. »" },
          { titre: "2. J’avance par sous-parties", texte: "Les outils (v. 4-6), la montée et le clou (v. 7-9), la chute et l’accrochage (v. 10-12), le départ (v. 13-15)." },
          { titre: "3. Je relie procédé et sens", texte: "Énumération, onomatopée, relative, miroir, absurde." },
          { titre: "4. Je fais la transition", texte: "« Le personnage est parti ; il ne reste que l’objet. »" }
        ],
        reponse: "Un long mouvement se découpe en sous-parties, chacune avec son idée."
      },
      items: [
        { niveau: 1, type: "multi", consigne: "Quels connecteurs aident à avancer dans une explication orale ? (plusieurs réponses)", options: ["D’abord", "Ensuite", "Puis", "Enfin", "Bref, voilà"], bonnes: [0, 1, 2, 3], correction: "« D’abord, ensuite, puis, enfin » marquent la progression." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre l’explication du deuxième mouvement.", elements: ["Les outils : « un marteau lourd, un grand clou ».", "La montée : « il monte à l’échelle ».", "Le clou : « toc, toc, toc ».", "La chute du marteau : « qui tombe, qui tombe, qui tombe ».", "Le départ : « loin, loin, loin »."], correction: "L’explication linéaire suit l’ordre du texte." },
        { niveau: 2, type: "qcm", consigne: "Quelle transition convient entre le mouvement 3 et l’envoi ?", options: ["« Jusqu’ici, le poète s’est caché derrière son récit ; dans la dernière strophe, il prend la parole. »", "« Maintenant, la fin. »", "« Le hareng est mort. »", "« Il y a des répétitions. »"], bonne: 0, correction: "Une bonne transition résume et annonce." },
        { niveau: 3, type: "redaction", consigne: "Rédige l’explication complète du premier mouvement (v. 1-3), comme à l’oral (5 à 7 phrases).", aide: ["« Il était » : conte.", "Tournure impersonnelle.", "Épizeuxe, rythme ternaire, harmonie imitative.", "Nature morte, page blanche, antilyrisme."], modele: "Le poème s’ouvre sur « Il était », la formule des contes, sans « une fois » : c’est un conte hors du temps, comme une comptine. La tournure impersonnelle fait du « grand mur blanc » le vrai sujet : le texte commence par des objets, pas par un personnage. Chaque vers finit par un mot répété trois fois : c’est une épizeuxe, dont le rythme ternaire remplace la rime. Les sons imitent les choses : « nu, nu, nu » rend le mur dépouillé, « sec, sec, sec » claque comme le poisson séché. Les trois objets forment une nature morte géométrique, et le mur blanc fait penser à une page blanche. En choisissant un hareng saur, Cros remplace les grands sujets lyriques par l’objet le moins poétique qui soit.", criteres: ["J’ai suivi l’ordre des vers.", "J’ai nommé au moins quatre procédés.", "J’ai expliqué les effets.", "J’ai parlé de l’antilyrisme."] }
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
          { titre: "1. Je rappelle la question", texte: "Comment Cros fait-il d’une comptine absurde un geste d’émancipation ?" },
          { titre: "2. Je réponds par une liste claire", texte: "Il se libère de la rime, du sujet noble, du lyrisme, du sens et du sérieux." },
          { titre: "3. Je relie au contexte", texte: "Après la Commune, il répond par le rire aux « gens graves »." },
          { titre: "4. J’ouvre", texte: "Vers Duchamp, Dada, ou Rimbaud et ses « refrains niais »." }
        ],
        reponse: "Rappel → réponse → contexte → ouverture."
      },
      items: [
        { niveau: 1, type: "multi", consigne: "Que doit contenir l’introduction ? (plusieurs réponses)", options: ["L’auteur et l’œuvre", "Le contexte", "La problématique", "L’annonce des mouvements", "L’analyse détaillée du dernier vers"], bonnes: [0, 1, 2, 3], correction: "L’introduction présente, situe, pose la question et annonce le plan." },
        { niveau: 2, type: "qcm", consigne: "Quelle ouverture est la plus pertinente ?", options: ["Duchamp et le ready-made : exposer un objet ordinaire pour interroger ce qu’est l’art.", "J’aime le poisson.", "Cros était inventeur.", "Les tercets ont trois vers."], bonne: 0, correction: "Une ouverture rapproche le texte d’une autre œuvre qui éclaire le même enjeu." },
        { niveau: 3, type: "redaction", consigne: "Rédige la conclusion complète (bilan + ouverture) en 5 à 6 phrases.", aide: ["Les cinq libérations.", "Le contexte des « gens graves ».", "Une ouverture précise."], modele: "Pour conclure, sous ses airs de comptine, « Le Hareng saur » se libère de presque toutes les règles de la poésie de son temps : la rime est remplacée par la répétition, le sujet noble par un poisson séché, le lyrisme par un récit neutre. L’action elle-même est absurde, et le poète provoque ouvertement l’esprit de sérieux. Écrit après la défaite et la Commune, le poème répond par le rire à une société de « gens graves ». C’est une véritable émancipation créatrice. Cette liberté annonce le geste de Duchamp, qui exposera un objet ordinaire pour interroger ce qu’est l’art.", criteres: ["J’ai répondu à la problématique.", "J’ai résumé les libérations du poème.", "J’ai rappelé le contexte.", "Mon ouverture est précise."] }
      ]
    },
    {
      id: "grammaire",
      titre: "La question de grammaire",
      critere: "Question de grammaire (2 points)",
      objectif: "Analyser une phrase courte du texte selon les notions du programme de première.",
      exemple: {
        consigne: "Analyser « Il était un grand mur blanc » (v. 1).",
        etapes: [
          { titre: "1. Je repère le sujet grammatical", texte: "« Il » : pronom impersonnel, qui ne représente rien." },
          { titre: "2. Je repère le sujet réel", texte: "« un grand mur blanc », placé après le verbe." },
          { titre: "3. J’interprète", texte: "La tournure impersonnelle place un objet, et non un personnage, au début du conte." }
        ],
        reponse: "Tournure impersonnelle : « il » est sujet grammatical, « un grand mur blanc » est le sujet réel."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Dans « le marteau – qui tombe », le pronom « qui » est…", options: ["un pronom relatif sujet", "un pronom interrogatif", "un pronom personnel", "une conjonction"], bonne: 0, correction: "« Qui » reprend l’antécédent « le marteau » et est sujet de « tombe »." },
        { niveau: 2, type: "qcm", consigne: "« Pour mettre en fureur les gens graves » (v. 20) est…", options: ["un complément circonstanciel de but", "un complément d’objet direct", "une subordonnée relative", "un complément de cause"], bonne: 0, correction: "Le groupe infinitif introduit par « pour » exprime le but du poète." },
        { niveau: 2, type: "multi", consigne: "« Il vient, tenant dans ses mains » (v. 4) : quelles affirmations sont justes ? (plusieurs réponses)", options: ["« tenant » est un participe présent", "« tenant dans ses mains… » est apposé au sujet « il »", "« tenant » est invariable", "« tenant » est un adjectif qualificatif"], bonnes: [0, 1, 2], correction: "Le participe présent, invariable, est apposé au sujet « il » : il décrit ce que fait le personnage en arrivant." },
        { niveau: 3, type: "redaction", consigne: "Transforme « Il redescend de l’échelle » en phrase négative, puis en interrogation totale. Nomme les procédés.", aide: ["Négation : ne… pas.", "Interrogation : inversion ou « est-ce que »."], modele: "Négation totale : « Il ne redescend pas de l’échelle » (adverbes « ne… pas » encadrant le verbe). Interrogation totale : « Redescend-il de l’échelle ? » (inversion du sujet pronom, avec un trait d’union) ou « Est-ce qu’il redescend de l’échelle ? ».", criteres: ["Ma négation est correcte.", "Mon interrogation est correcte.", "J’ai nommé les procédés."] }
      ]
    },
    {
      id: "entretien",
      titre: "Préparer l’entretien",
      critere: "Deuxième partie : présentation de l’œuvre et entretien (8 points)",
      objectif: "Réagir aux relances de l’examinateur et faire des liens avec Rimbaud, le parcours et les arts.",
      exemple: {
        consigne: "Répondre à : « Est-ce encore de la poésie ? »",
        etapes: [
          { titre: "1. Je prends position", texte: "Oui, c’est de la poésie." },
          { titre: "2. Je justifie avec la forme", texte: "Rythme régulier (7 syllabes), refrains, harmonies imitatives, composition en miroir." },
          { titre: "3. Je nuance", texte: "Ce n’est pas une poésie lyrique ni rimée : Cros pose justement la question de ce qu’est la poésie." },
          { titre: "4. J’élargis", texte: "Rimbaud aimera les « refrains niais » ; Duchamp posera la même question pour l’art." }
        ],
        reponse: "Prendre position → justifier → nuancer → élargir."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quand Cros et Rimbaud se rencontrent-ils au Cercle zutique ?", options: ["En 1871", "En 1860", "En 1880", "En 1917"], bonne: 0, correction: "En 1871, à Paris. Le Cahier de Douai (1870) est donc antérieur à leur rencontre." },
        { niveau: 2, type: "associer", consigne: "Associe chaque nom à son lien avec le poème.", paires: [["Marcel Duchamp", "Exposer un objet ordinaire comme une œuvre"], ["André Breton", "L’Anthologie de l’humour noir"], ["Erik Satie", "Une musique simple aux titres absurdes"], ["Rimbaud", "Le refus du sérieux et les « refrains niais »"]], correction: "Chaque rapprochement s’appuie sur un élément précis du poème." },
        { niveau: 2, type: "qcm", consigne: "L’examinateur demande : « Ce poème est-il seulement une blague ? » Quelle réponse est la plus nuancée ?", options: ["C’est une farce, mais très construite, qui pose une vraie question : qu’est-ce que la poésie, qu’est-ce que l’art ?", "Oui, c’est seulement une blague.", "Non, c’est un poème triste.", "Je ne sais pas."], bonne: 0, correction: "Une bonne réponse reconnaît l’humour et montre sa portée." },
        { niveau: 3, type: "redaction", consigne: "Réponds à l’oral (5 à 6 phrases) : « Comparez “Le Hareng saur” et “Roman” de Rimbaud. »", aide: ["Le refus du sérieux.", "La moquerie des adultes et des « gens graves ».", "Les formes : alexandrins rimés / vers sans rime.", "Deux émancipations différentes."], modele: "Les deux poèmes refusent l’esprit de sérieux : « On n’est pas sérieux, quand on a dix-sept ans », écrit Rimbaud ; Cros veut « mettre en fureur les gens graves ». Tous deux se moquent du monde des adultes respectables, comme le « faux col effrayant » du père dans « Roman ». Mais leurs formes diffèrent : Rimbaud garde des alexandrins rimés très réguliers et joue avec l’ironie, alors que Cros supprime la rime et invente une ritournelle absurde. Ce sont donc deux émancipations : l’une de l’intérieur des règles, l’autre contre elles.", criteres: ["J’ai cité les deux textes.", "J’ai donné un point commun.", "J’ai donné une différence de forme.", "J’ai fait le lien avec l’émancipation."] }
      ]
    }
  ]
});
