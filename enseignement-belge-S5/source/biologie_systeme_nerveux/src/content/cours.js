// Cours découpé en pages courtes (segmentation), texte + schéma côte à côte (contiguïté),
// termes du glossaire signalés [[…]] (clic = définition), une question de récupération à la fin de chaque leçon.
// Visuel : { diagram: id, props } ou { photos: [clés] }.
// D'après le manuel Biologie 5e (De Boeck), chapitre 3 « Fonctions et organisation du système nerveux » (p. 60 à 84).

export const COURS = [
  {
    id: "P1", n: 1, titre: "Les fonctions et l’organisation du système nerveux", sous: "Trois fonctions · SNC et SNP · encéphale · nerfs crâniens et rachidiens · voies sensorielles et motrices",
    lecons: [
      {
        id: "p1a", titre: "Les trois fonctions du système nerveux", resume: "Elsa ouvre sa porte : sentir, analyser, réagir.",
        pages: [
          {
            titre: "Une action banale, trois fonctions",
            blocs: [
              "À tout moment, le [[système nerveux|sn]] est informé des changements, même minimes, qui se produisent à l’intérieur ou à l’extérieur de l’organisme. Il analyse ces informations et fait réagir l’organisme de manière appropriée.",
              "Pour ouvrir sa porte, Elsa cherche sa clé dans son sac et s’en saisit. Cette action machinale met en œuvre de nombreuses structures nerveuses et les **trois fonctions** du système nerveux.",
              "Suis les étapes du schéma : la peau de la main **détecte** la clé, le cerveau **analyse** et **décide**, les muscles de la main **réagissent**.",
            ],
            visuel: { diagram: "fonctions" },
            retenir: ["Le système nerveux assure trois fonctions : sensorielle, intégrative et motrice."],
          },
          {
            titre: "Sentir, intégrer, réagir",
            blocs: [
              "La [[fonction sensorielle|f_sens]] consiste à détecter toute modification du milieu intérieur ou extérieur, appelée [[stimulus]] (au pluriel : stimuli), grâce à des [[récepteurs sensoriels|recepteur]].",
              "La [[fonction intégrative|f_integ]] est assurée par l’[[encéphale]] et la [[moelle épinière]] : ils analysent les informations sensorielles, les comparent avec les données en mémoire, en stockent une partie, prennent une décision et élaborent une réponse. L’encéphale est aussi le siège de la pensée, de la mémoire et des émotions.",
              "La [[fonction motrice|f_mot]] produit la réponse : la contraction ou le relâchement de muscles (squelettiques, cardiaque ou lisses), ou une sécrétion par des glandes. Muscles et glandes sont des [[effecteurs|effecteur]].",
            ],
            table: { head: ["Fonction", "Rôle", "Chez Elsa"], rows: [
              ["Sensorielle", "détecter un stimulus grâce aux récepteurs", "les récepteurs de la peau de la main sentent la clé"],
              ["Intégrative", "analyser, comparer, mémoriser, décider", "le cerveau reconnaît la clé et décide de la prendre"],
              ["Motrice", "produire une réaction musculaire ou glandulaire", "les muscles de la main se contractent et saisissent la clé"],
            ] },
            visuel: { diagram: "fonctions" },
            retenir: ["Fonction sensorielle : détecter les stimuli (récepteurs).", "Fonction intégrative : analyser et décider (encéphale et moelle épinière).", "Fonction motrice : réagir (effecteurs : muscles et glandes)."],
          },
        ],
        check: { q: "Quand tu reconnais la voix d’un ami au téléphone, quelle fonction du système nerveux intervient surtout au moment où tu « reconnais » la voix ?", o: ["La fonction sensorielle", "La fonction intégrative", "La fonction motrice", "Aucune : c’est un réflexe"], a: 1, e: "L’oreille détecte le son (fonction sensorielle), mais reconnaître la voix, c’est comparer le message avec la mémoire : c’est la fonction intégrative, assurée par l’encéphale." },
      },
      {
        id: "p1b", titre: "SNC et SNP : l’organisation anatomique", resume: "Un centre (encéphale et moelle) et un réseau de nerfs.",
        pages: [
          {
            titre: "Système nerveux central et périphérique",
            blocs: [
              "D’un point de vue anatomique, le système nerveux est divisé en deux parties.",
              "Le [[système nerveux central (SNC)|snc]] comprend l’[[encéphale]] et la [[moelle épinière]]. C’est le centre de régulation et d’intégration : il interprète les informations sensorielles et élabore les réponses, en fonction de l’expérience, des réflexes et des conditions du moment.",
              "Le [[système nerveux périphérique (SNP)|snp]] est la partie située en dehors du SNC. Il est formé principalement des [[nerfs|nerf]] et des [[récepteurs|recepteur]]. Il relie le SNC à toutes les parties du corps.",
              "Utilise les boutons du schéma pour mettre en évidence le SNC, puis le SNP.",
            ],
            visuel: { diagram: "corps" },
            retenir: ["SNC = encéphale + moelle épinière (centre d’intégration).", "SNP = nerfs, ganglions et récepteurs (en dehors du SNC)."],
          },
          {
            titre: "L’encéphale",
            blocs: [
              "L’[[encéphale]] est la partie du SNC protégée par la boîte crânienne. Il comprend le [[cerveau]], le [[cervelet]] et le [[tronc cérébral|tronc]].",
              "Le cerveau est formé de deux [[hémisphères cérébraux|hemisphere]]. Sa couche superficielle externe, le [[cortex cérébral|cortex]], est très riche en neurones. En langage courant, le mot « cerveau » est souvent utilisé pour désigner tout l’encéphale.",
              "Le cervelet est situé à la base et à l’arrière du cerveau. Le tronc cérébral relie le cerveau à la moelle épinière.",
            ],
            visuel: { diagram: "encephale" },
            retenir: ["Encéphale = cerveau (2 hémisphères + cortex) + cervelet + tronc cérébral."],
          },
          {
            titre: "Les nerfs crâniens et rachidiens",
            blocs: [
              "Les [[nerfs|nerf]] transmettent l’information sensitive des récepteurs jusqu’à la moelle épinière et l’encéphale, et les ordres moteurs du SNC jusqu’aux effecteurs.",
              "La majorité des nerfs (31 paires) s’attachent à la moelle épinière : ce sont les [[nerfs rachidiens|rachidiens]] (ou nerfs spinaux). Seuls 12 paires de [[nerfs crâniens|craniens]] sont attachés à l’encéphale ; ils innervent surtout la tête et le haut du cou.",
              "Sur le trajet de certains nerfs se trouvent des [[ganglions|ganglion]] : des organes relais qui contiennent des corps cellulaires de neurones, des terminaisons d’axones et des cellules de soutien.",
              "Un nerf peut être sensitif, moteur ou mixte : clique sur les nerfs crâniens pour découvrir leur rôle.",
            ],
            visuel: { diagram: "craniens" },
            retenir: ["31 paires de nerfs rachidiens (moelle épinière), 12 paires de nerfs crâniens (encéphale).", "Ganglion = relais sur le trajet d’un nerf, avec des corps cellulaires."],
            note: "Les numéros I à XII des nerfs crâniens et leur rôle détaillé ne sont pas à mémoriser par cœur, sauf indication de ton professeur ; retiens surtout les nerfs optique (II), vestibulo-cochléaire (VIII) et vague (X).",
          },
        ],
        check: { q: "Le nerf sciatique, dans la jambe, fait partie…", o: ["du SNC, car il est très long", "du SNP, car il est situé en dehors de l’encéphale et de la moelle épinière", "de l’encéphale", "des ganglions"], a: 1, e: "Tout ce qui est en dehors de l’encéphale et de la moelle épinière (nerfs, ganglions, récepteurs) fait partie du système nerveux périphérique." },
      },
      {
        id: "p1c", titre: "Les voies sensorielles et motrices", resume: "Afférent, efférent, somatique, autonome : le schéma-bilan.",
        pages: [
          {
            titre: "Voie sensorielle (afférente) et voie motrice (efférente)",
            blocs: [
              "D’un point de vue fonctionnel, le système nerveux est subdivisé en une voie sensorielle et une voie motrice.",
              "La [[voie sensorielle|afferent]], dite **afférente**, transmet les informations des récepteurs **vers** le SNC. Elle comprend la [[voie somato-sensorielle|somatosensoriel]] (soma = corps), qui transmet les sensations perçues par les récepteurs de la peau, des muscles squelettiques et des articulations, et la [[voie viscéro-sensorielle|viscerosensoriel]], qui transmet les informations venant des [[viscères|visceres]], des muscles lisses et du cœur.",
              "La [[voie motrice|efferent]], dite **efférente**, transmet les ordres **depuis** le SNC vers les [[effecteurs|effecteur]].",
              "Astuce pour retenir : **a**fférent = **a**rrive au SNC ; **e**fférent = **e**xit, sort du SNC.",
            ],
            visuel: { diagram: "organisation" },
            retenir: ["Voie afférente (sensorielle) : des récepteurs vers le SNC ; somato-sensorielle (peau, muscles squelettiques, articulations) ou viscéro-sensorielle (viscères, cœur, muscles lisses).", "Voie efférente (motrice) : du SNC vers les effecteurs."],
          },
          {
            titre: "Volontaire ou involontaire ?",
            blocs: [
              "La voie motrice est plus complexe. La [[voie motrice somatique|somatique]] transmet les ordres du SNC vers les [[muscles squelettiques]]. Ces réactions peuvent, le plus souvent, être contrôlées consciemment : c’est la voie **volontaire**.",
              "La voie motrice [[autonome|sna]] (ou végétative) conduit les ordres du SNC vers les [[muscles lisses]], le cœur et les [[glandes|glande]]. Elle jouit d’une certaine indépendance : ses réactions sont **inconscientes**. C’est la voie **involontaire**.",
              "Le système nerveux autonome comporte deux subdivisions : le [[sympathique]] et le [[parasympathique]]. Les viscères reçoivent des ordres des deux systèmes, qui agissent en général à l’opposé l’un de l’autre : le sympathique favorise les processus qui demandent une dépense d’énergie, le parasympathique restaure et conserve l’énergie.",
            ],
            visuel: { diagram: "organisation" },
            retenir: ["Voie motrice somatique = volontaire → muscles squelettiques.", "Voie motrice autonome = involontaire → muscles lisses, cœur, glandes ; deux systèmes antagonistes : sympathique et parasympathique."],
          },
        ],
        check: { q: "Ton cœur accélère quand tu as peur, sans que tu le décides. Quelle voie intervient ?", o: ["La voie somato-sensorielle", "La voie motrice somatique (volontaire)", "La voie motrice autonome (involontaire), ici sympathique", "La voie viscéro-sensorielle seulement"], a: 2, e: "Le cœur est un effecteur viscéral commandé par la voie motrice autonome, involontaire. En situation de peur, c’est le système sympathique qui accélère le cœur." },
      },
    ],
  },
  {
    id: "P2", n: 2, titre: "Le départ et l’arrivée des messages nerveux", sous: "Récepteurs spécifiques · récepteurs de la peau · fuseau neuromusculaire · plaque motrice",
    lecons: [
      {
        id: "p2a", titre: "Des récepteurs sensoriels spécifiques", resume: "À chaque stimulus son récepteur.",
        pages: [
          {
            titre: "Qu’est-ce qu’un récepteur ?",
            blocs: [
              "Pour assurer ses fonctions, le système nerveux doit percevoir le moindre changement de son environnement, externe ou interne, puis y répondre de manière appropriée.",
              "Les [[récepteurs sensoriels|recepteur]] sont variés, mais ils ont tous la même caractéristique : ce sont des neurones sensoriels, ou des structures cellulaires modifiées reliées à des neurones sensoriels. Ils transforment le stimulus en message nerveux.",
              "Chaque récepteur est **spécifique** : il est sensible à un seul type de stimulus. La lumière n’agit que sur les [[photorécepteurs|photorecepteur]] de l’œil, les sons n’agissent que sur les [[cellules ciliées|cellules_ciliees]] de l’oreille interne.",
              "Explore le schéma, puis joue à « Devine le récepteur ».",
            ],
            visuel: { diagram: "recepteurs" },
            retenir: ["Récepteur sensoriel = neurone sensoriel ou cellule reliée à un neurone sensoriel, qui transforme un stimulus en message nerveux.", "Chaque récepteur est spécifique d’un type de stimulus."],
          },
          {
            titre: "Classer les récepteurs",
            blocs: [
              "On peut classer les récepteurs selon le type de stimulus qu’ils détectent.",
              "Certains captent des stimuli venant de l’extérieur (lumière, son, contact). D’autres surveillent le milieu intérieur : par exemple les [[osmorécepteurs|osmorecepteur]], dans l’encéphale, détectent la concentration du sang en sels.",
            ],
            table: { head: ["Type de récepteur", "Stimulus", "Exemple"], rows: [
              ["[[mécanorécepteur|mecanorecepteur]]", "pression, vibration, étirement", "corpuscules de Pacini, cellules ciliées, fuseaux neuromusculaires"],
              ["[[thermorécepteur|thermorecepteur]]", "chaud, froid", "terminaisons libres de la peau"],
              ["[[nocicepteur]]", "ce qui abîme les tissus (douleur)", "terminaisons libres de la peau"],
              ["[[photorécepteur|photorecepteur]]", "lumière", "cônes et bâtonnets de la rétine"],
              ["[[chimiorécepteur|chimiorecepteur]]", "molécules chimiques", "cellules du goût et de l’odorat, osmorécepteurs"],
            ] },
            visuel: { diagram: "recepteurs" },
            retenir: ["Mécanorécepteurs, thermorécepteurs, nocicepteurs, photorécepteurs, chimiorécepteurs."],
          },
        ],
        check: { q: "Si tu appuies doucement sur ton œil fermé, tu peux « voir » des taches lumineuses. Pourtant, il n’y a pas de lumière. Pourquoi ?", o: ["Parce que les récepteurs de la peau sont très sensibles", "Parce que les photorécepteurs, excités par la pression, envoient un message que l’encéphale interprète toujours comme de la lumière", "Parce que la pression produit de la lumière dans l’œil", "Parce que le nerf optique est un nerf moteur"], a: 1, e: "Le message d’un photorécepteur est toujours interprété comme « lumière » par l’encéphale. Une pression forte peut exciter ces récepteurs, mais ils sont normalement spécifiques de la lumière, beaucoup plus efficace." },
      },
      {
        id: "p2b", titre: "Les récepteurs de la peau", resume: "Meissner, Pacini et terminaisons libres.",
        pages: [
          {
            titre: "Une coupe de peau",
            blocs: [
              "L’examen de coupes microscopiques de peau révèle plusieurs types de récepteurs sensoriels.",
              "On y trouve des récepteurs de la sensibilité tactile (les [[corpuscules de Meissner|meissner]], les [[corpuscules de Pacini|pacini]]…), des récepteurs de la température, les uns sensibles au froid, les autres au chaud, et des récepteurs de la douleur ou [[nocicepteurs|nocicepteur]].",
              "Repère sur la coupe l’[[épiderme]], le [[derme]] et l’[[hypoderme]], puis les différents récepteurs. Utilise ensuite « Je m’entraîne » pour retrouver les légendes de mémoire.",
            ],
            visuel: { diagram: "peau" },
            retenir: ["La peau contient des récepteurs du toucher, de la température et de la douleur."],
          },
          {
            titre: "Chaque récepteur a son rôle",
            blocs: [
              "Les **corpuscules de Meissner**, placés juste sous l’épiderme, répondent à une pression légère : ils permettent de sentir une caresse ou le contact des vêtements sur la peau.",
              "Les **corpuscules de Pacini**, plus profonds et formés de couches emboîtées, répondent à une pression intense : ils nous avertissent que nous recevons un coup ou une forte pression.",
              "Les [[terminaisons nerveuses libres|terminaisons_libres]] détectent la température ([[thermorécepteurs|thermorecepteur]]) et la douleur (nocicepteurs).",
              "Choisis un stimulus : le schéma montre le récepteur qui réagit.",
            ],
            visuel: { diagram: "peau_stim" },
            retenir: ["Meissner = tact léger ; Pacini = pression forte ; terminaisons libres = température et douleur."],
          },
          {
            titre: "Des récepteurs inégalement répartis",
            blocs: [
              "Les récepteurs sont inégalement répartis sur la peau, et leur nombre varie selon les régions.",
              "Il y a par exemple **135 récepteurs du « toucher » par centimètre carré** de peau sur la pulpe des doigts, mais seulement **5 à 7** sur la face extérieure de la cuisse.",
              "C’est pourquoi nos doigts sont si précis pour reconnaître un objet sans le voir : dans le sac d’Elsa, ce sont eux qui identifient la clé. Teste-le avec le compas du schéma.",
            ],
            visuel: { diagram: "densite" },
            retenir: ["La densité des récepteurs varie : 135 par cm² sur la pulpe des doigts, 5 à 7 sur la cuisse. Plus ils sont nombreux, plus la zone est sensible et précise."],
          },
        ],
        check: { q: "Une personne sent à peine une plume qui lui caresse le bras, mais elle ressent vivement un coup de poing. Quels récepteurs sont surtout en cause pour le coup ?", o: ["Les corpuscules de Meissner", "Les corpuscules de Pacini", "Les photorécepteurs", "Les fuseaux neuromusculaires"], a: 1, e: "Les corpuscules de Pacini répondent à une pression intense, comme un coup. Les corpuscules de Meissner répondent aux pressions légères (la plume)." },
      },
      {
        id: "p2c", titre: "La proprioception : le fuseau neuromusculaire", resume: "Un récepteur de l’étirement dans le muscle.",
        pages: [
          {
            titre: "Le fuseau neuromusculaire",
            blocs: [
              "Un [[fuseau neuromusculaire|fuseau]] est constitué de quelques cellules musculaires particulières, autour desquelles vient s’enrouler l’extrémité sensorielle ([[dendrite]]) d’un neurone sensitif.",
              "Lorsqu’il est étiré, le fuseau émet un message nerveux qui informe le SNC de l’état d’étirement du muscle squelettique qui le contient. Plus l’étirement est grand, plus le fuseau envoie de messages.",
              "Les informations de tous les fuseaux permettent la [[proprioception]] : la perception de la position et des mouvements de notre propre corps, même les yeux fermés. Elles sont traitées par le SNC, souvent sans que nous en ayons conscience.",
            ],
            visuel: { diagram: "fuseau" },
            retenir: ["Fuseau neuromusculaire = récepteur de l’étirement d’un muscle squelettique.", "Proprioception = perception de la position et des mouvements du corps."],
          },
        ],
        check: { q: "Les yeux fermés, tu peux toucher le bout de ton nez avec ton index. Quels récepteurs le permettent surtout ?", o: ["Les photorécepteurs de la rétine", "Les fuseaux neuromusculaires (proprioception)", "Les nocicepteurs", "Les chimiorécepteurs"], a: 1, e: "Les fuseaux neuromusculaires renseignent le SNC sur l’étirement des muscles, donc sur la position du bras et de la main : c’est la proprioception." },
      },
      {
        id: "p2d", titre: "L’arrivée du message : la plaque motrice", resume: "La jonction entre un neurone moteur et le muscle.",
        pages: [
          {
            titre: "La jonction neuromusculaire",
            blocs: [
              "Les terminaisons motrices relient l’extrémité d’une cellule nerveuse à une cellule effectrice cible.",
              "Au niveau d’un muscle squelettique, l’[[axone]] du neurone moteur se ramifie : chaque ramification se termine sur une [[fibre musculaire|fibre_musculaire]] par une [[plaque motrice|plaque]], ou jonction neuromusculaire.",
              "Grâce à cette subdivision, un seul neurone moteur commande plusieurs fibres musculaires, qui se contractent ensemble.",
            ],
            visuel: { diagram: "plaque" },
            retenir: ["Plaque motrice (jonction neuromusculaire) = zone de contact entre une ramification de l’axone d’un neurone moteur et une fibre musculaire.", "Un neurone moteur commande plusieurs fibres musculaires."],
          },
          {
            titre: "Au microscope électronique",
            blocs: [
              "Au microscope électronique, on distingue la terminaison de l’axone, gonflée et collée contre la fibre musculaire, dont la membrane forme des replis.",
              "La plaque motrice est une [[synapse]] particulière : le message passe du neurone à la cellule musculaire. Son fonctionnement sera étudié au chapitre 4.",
            ],
            visuel: { photos: ["jnm"] },
            retenir: ["La plaque motrice est une synapse entre un neurone et une cellule musculaire."],
          },
        ],
        check: { q: "Pourquoi l’axone du neurone moteur se subdivise-t-il au niveau du muscle ?", o: ["Pour recevoir plus de messages sensitifs", "Pour commander plusieurs fibres musculaires en même temps", "Pour fabriquer de la myéline", "Pour se protéger des chocs"], a: 1, e: "Chaque ramification forme une plaque motrice sur une fibre musculaire : un seul neurone moteur commande ainsi un ensemble de fibres qui se contractent ensemble." },
      },
    ],
  },
  {
    id: "P3", n: 3, titre: "Les neurones et les nerfs", sous: "Structure du neurone · sens du message · formes variées · nerf · synapses et réseaux",
    lecons: [
      {
        id: "p3a", titre: "Le neurone, une cellule spécialisée", resume: "Corps cellulaire, dendrites, axone.",
        pages: [
          {
            titre: "Le plan d’un neurone",
            blocs: [
              "Le système nerveux contient des milliards de cellules hautement spécialisées : les [[neurones|neurone]]. Contrairement à la plupart des cellules de l’organisme, ils ont une forme compliquée, avec de nombreux prolongements.",
              "Tous les neurones sont construits sur le même schéma : un [[corps cellulaire|corps_cellulaire]] prolongé de deux types de prolongements, les [[dendrites|dendrite]] et l’[[axone]].",
              "Légende le neurone, puis entraîne-toi avec « Je m’entraîne » et le jeu « Où est… ? ».",
            ],
            visuel: { diagram: "neurone" },
            retenir: ["Neurone = corps cellulaire + dendrites + un axone unique."],
          },
          {
            titre: "Le corps cellulaire et ses prolongements",
            blocs: [
              "Le **corps cellulaire** ou péricaryon (péri = autour ; karyon = noyau) est le centre « vital » du neurone. Il contient un gros noyau, avec un nucléole bien visible, et des amas compacts de [[réticulum endoplasmique rugueux|rer]] : les [[corps de Nissl|nissl]], qui fabriquent notamment certains [[neurotransmetteurs|neurotransmetteur]]. Le RE rugueux, qui fabrique des protéines, y est très abondant car le neurone produit beaucoup de protéines.",
              "Les **dendrites** (dendron = arbre) sont des prolongements courts, effilés et très ramifiés : ils forment la structure réceptrice du neurone et reçoivent un grand nombre d’informations.",
              "Chaque neurone possède un **axone** unique (axôn = axe), issu d’une région du corps cellulaire appelée [[cône d’implantation|cone]]. Son diamètre est constant et sa longueur peut dépasser un mètre. Il contient de nombreuses [[mitochondries|mitochondrie]], qui produisent l’énergie nécessaire à son activité.",
              "L’extrémité de l’axone se divise en une [[arborisation terminale|arborisation]] ; chaque ramification se termine par un [[bouton synaptique|bouton]].",
            ],
            visuel: { photos: ["nissl", "neurone"] },
            retenir: ["Corps cellulaire : noyau + corps de Nissl (RE rugueux).", "Dendrites : courtes, très ramifiées, reçoivent les messages.", "Axone : unique, long, part du cône d’implantation, se termine par une arborisation terminale et des boutons synaptiques."],
          },
          {
            titre: "Dans quel sens circule le message ?",
            blocs: [
              "Les dendrites reçoivent les informations nerveuses et les transmettent de manière [[centripète|centripete]] vers le corps cellulaire (vers le centre).",
              "L’axone conduit le message nerveux de manière [[centrifuge]] : du corps cellulaire vers la périphérie, jusqu’aux boutons synaptiques.",
              "Clique sur « Envoyer un message nerveux » pour voir le trajet : dendrites → corps cellulaire → axone → boutons synaptiques.",
            ],
            visuel: { diagram: "neurone" },
            retenir: ["Le message est centripète dans les dendrites et centrifuge dans l’axone."],
          },
        ],
        check: { q: "Pourquoi le réticulum endoplasmique rugueux est-il si abondant dans le corps cellulaire du neurone ?", o: ["Parce que le neurone se divise souvent", "Parce que le neurone fabrique beaucoup de protéines, comme certains neurotransmetteurs", "Parce qu’il produit la gaine de myéline", "Parce qu’il stocke l’oxygène"], a: 1, e: "Le RE rugueux, couvert de ribosomes, fabrique les protéines. Le neurone en produit beaucoup, notamment des neurotransmetteurs : d’où l’abondance des corps de Nissl." },
      },
      {
        id: "p3b", titre: "Des neurones de formes variées", resume: "Pyramidal, Purkinje, en T… même plan de base.",
        pages: [
          {
            titre: "Une morphologie variable",
            blocs: [
              "La forme des neurones varie beaucoup selon l’endroit où ils se trouvent : neurones pyramidaux du [[cortex cérébral|cortex]], [[cellules de Purkinje|purkinje]] du [[cervelet]], [[neurones en T|neurone_t]] des [[ganglions rachidiens|ganglion]]…",
              "Mais tous respectent le même plan : un corps cellulaire, des dendrites et un seul axone. Leur forme est adaptée à leur fonction : recevoir et transmettre un message nerveux.",
              "Explore les différentes formes de neurones.",
            ],
            visuel: { diagram: "formes" },
            retenir: ["Les neurones ont des formes variées (pyramidal, Purkinje, en T, bipolaire…) mais toujours le même plan."],
          },
        ],
        check: { q: "Qu’ont en commun un neurone pyramidal du cortex et une cellule de Purkinje du cervelet ?", o: ["La même forme", "Un corps cellulaire, des dendrites et un axone unique", "L’absence d’axone", "Ils se trouvent tous les deux dans un ganglion"], a: 1, e: "Malgré leurs formes très différentes, tous les neurones sont construits sur le même plan : corps cellulaire, dendrites, axone unique." },
      },
      {
        id: "p3c", titre: "Le nerf, un ensemble de fibres nerveuses", resume: "Fascicules, épinèvre, périnèvre, endonèvre.",
        pages: [
          {
            titre: "La structure d’un nerf",
            blocs: [
              "Tout comme les petits fils électriques sont regroupés en câbles de plus fort calibre, les [[fibres nerveuses|fibre_nerveuse]] sont rassemblées au sein de [[nerfs|nerf]]. Elles sont ainsi protégées et bien organisées.",
              "Un nerf est formé de prolongements de neurones, des axones le plus souvent entourés d’une gaine de myéline, regroupés en [[fascicules|fascicule]].",
              "Chaque fibre est entourée d’[[endonèvre]], chaque fascicule de [[périnèvre|perinevre]], et le nerf entier d’[[épinèvre|epinevre]], qui contient aussi des vaisseaux sanguins.",
              "**Attention** : un nerf ne contient jamais de corps cellulaires de neurones. Ceux-ci se trouvent dans le SNC ou dans les ganglions.",
            ],
            visuel: { diagram: "nerf" },
            retenir: ["Nerf = fibres nerveuses (axones) regroupées en fascicules : endonèvre (autour d’une fibre), périnèvre (autour d’un fascicule), épinèvre (autour du nerf).", "Un nerf ne contient pas de corps cellulaires."],
          },
          {
            titre: "Un nerf, comme un câble électrique",
            blocs: [
              "On compare souvent un nerf à un câble électrique, d’un point de vue **structural** : de nombreux conducteurs (les fibres nerveuses) isolés les uns des autres sont regroupés et protégés par une enveloppe commune.",
              "Et d’un point de vue **fonctionnel** : chaque fibre transmet son propre message, comme chaque fil transporte son propre courant, sans se mélanger aux autres.",
              "La plupart des nerfs, comme les [[nerfs rachidiens|rachidiens]], sont des [[nerfs mixtes|nerf_mixte]] : ils contiennent à la fois des fibres sensitives et des fibres motrices.",
            ],
            visuel: { photos: ["nerf_gray"] },
            retenir: ["Le nerf est comparable à un câble électrique (structure et fonction).", "Un nerf mixte contient des fibres sensitives et motrices."],
          },
        ],
        check: { q: "Un élève dit : « Dans le nerf du bras, on trouve les corps cellulaires des neurones moteurs. » A-t-il raison ?", o: ["Oui, les corps cellulaires sont dans les nerfs", "Non : un nerf ne contient que des fibres nerveuses ; les corps cellulaires sont dans le SNC ou dans les ganglions", "Oui, mais seulement dans les fascicules", "Non, les neurones moteurs n’ont pas de corps cellulaire"], a: 1, e: "Un nerf est formé de fibres nerveuses (prolongements). Les corps cellulaires des neurones moteurs sont dans la substance grise de la moelle épinière ou de l’encéphale." },
      },
      {
        id: "p3d", titre: "Synapses et réseaux de neurones", resume: "Des milliers de contacts par neurone.",
        pages: [
          {
            titre: "La synapse",
            blocs: [
              "Le [[bouton synaptique|bouton]] constitue le premier élément de la [[synapse]] : le site de transmission du message nerveux entre le neurone et sa cellule cible, qui peut être un autre neurone, une cellule musculaire ou une cellule glandulaire.",
              "Le fonctionnement de la synapse sera étudié au chapitre 4. Retiens pour l’instant que c’est une zone de jonction.",
            ],
            visuel: { diagram: "synapse" },
            retenir: ["Synapse = zone de jonction entre l’extrémité d’un axone et une cellule cible (neurone, muscle, glande)."],
          },
          {
            titre: "Des réseaux gigantesques",
            blocs: [
              "Les neurones ne travaillent pas isolément : ils sont inclus dans des [[réseaux neuronaux|reseau]] où chaque cellule reçoit les informations de milliers d’autres et les envoie vers d’innombrables cibles.",
              "L’écorce cérébrale (le cortex) compte plus de 10 milliards de neurones. Chaque neurone y est en contact avec 1 000 à 10 000 de ses semblables, ce qui représente entre 10 000 et 100 000 milliards de synapses.",
              "On estime à près d’un million de milliards le nombre de synapses dans tout le système nerveux. Selon les conditions, un neurone transmet ou non l’information reçue : le nombre de circuits possibles est considérable.",
            ],
            visuel: { photos: ["purkinje"] },
            retenir: ["Chaque neurone est relié à des milliers d’autres par des synapses : le système nerveux est un immense réseau."],
            note: "Les chiffres viennent du manuel (J. Dobbing, La Recherche). Les estimations actuelles parlent d’environ 86 milliards de neurones dans l’encéphale humain, dont environ 16 milliards dans le cortex.",
          },
        ],
        check: { q: "Pourquoi dit-on que le nombre de circuits possibles dans un centre nerveux est « considérable » ?", o: ["Parce que chaque neurone n’a qu’une synapse", "Parce que chaque neurone est relié à des milliers d’autres et peut transmettre ou non l’information", "Parce que les neurones se divisent sans arrêt", "Parce que les nerfs contiennent des corps cellulaires"], a: 1, e: "Chaque neurone a des milliers de contacts et « choisit » de transmettre ou non : le nombre de combinaisons (de circuits) devient gigantesque." },
      },
    ],
  },
  {
    id: "P4", n: 4, titre: "La gaine de myéline et les cellules gliales", sous: "Myéline · Schwann et oligodendrocytes · substance blanche et grise · sclérose en plaques · glie · plasticité",
    lecons: [
      {
        id: "p4a", titre: "La gaine de myéline", resume: "Une gaine protectrice, interrompue aux nœuds de Ranvier.",
        pages: [
          {
            titre: "Où trouve-t-on la gaine de myéline ?",
            blocs: [
              "Certains prolongements des neurones, surtout les axones, sont entourés d’une gaine protectrice formée par des cellules spécialisées : la [[gaine de myéline|myeline]].",
              "Au microscope optique, une fibre myélinisée apparaît comme un manchon régulièrement interrompu. Ces interruptions sont les [[nœuds de Ranvier|ranvier]].",
              "La gaine de myéline est une enveloppe **blanchâtre** de nature [[phospholipidique|phospholipide]]. Elle joue un rôle capital dans la transmission du message nerveux (chapitre 4).",
            ],
            visuel: { diagram: "myeline" },
            retenir: ["Gaine de myéline = enveloppe blanchâtre, phospholipidique, autour de certains axones ; interrompue aux nœuds de Ranvier."],
          },
          {
            titre: "La myéline au microscope électronique",
            blocs: [
              "La micrographie électronique montre une coupe transversale de l’axone d’une cellule nerveuse périphérique entouré d’une gaine de myéline.",
              "On y voit, au centre, l’axone et ses organites, entouré d’une épaisse bande formée de **nombreuses couches concentriques** sombres. Ce sont les membranes plasmiques, serrées les unes contre les autres, d’une cellule gliale enroulée autour de l’axone.",
              "C’est la question 2 de la page 84 : l’aspect « en couches » s’explique par le mode de formation de la gaine, par enroulement.",
            ],
            visuel: { photos: ["myeline_met"] },
            retenir: ["Au microscope électronique à transmission, la myéline apparaît comme des couches concentriques : les membranes enroulées d’une cellule gliale."],
          },
          {
            titre: "La formation de la gaine",
            blocs: [
              "Dans le SN périphérique, les [[cellules de Schwann|schwann]] s’enroulent jusqu’à 100 fois autour de l’axone. L’enroulement serré de leurs membranes forme la gaine de myéline, tandis que le dernier tour est constitué du cytoplasme et des organites de la cellule, rejetés en périphérie.",
              "Jusqu’à 500 cellules de Schwann forment la gaine des axones les plus longs du corps. Les nœuds de Ranvier apparaissent à la jonction entre deux cellules de Schwann juxtaposées : à ce niveau, la membrane de l’axone est en contact direct avec le milieu extracellulaire.",
            ],
            visuel: { diagram: "enroulement" },
            retenir: ["Dans le SNP, chaque cellule de Schwann s’enroule (jusqu’à 100 fois) autour d’un segment d’axone ; noyau et cytoplasme restent dans le dernier tour.", "Nœud de Ranvier = jonction entre deux cellules de Schwann."],
          },
        ],
        check: { q: "Pourquoi la gaine de myéline apparaît-elle formée de nombreuses couches concentriques au microscope électronique ?", o: ["Parce que l’axone se divise en couches", "Parce qu’une cellule gliale s’est enroulée de nombreuses fois autour de l’axone, empilant ses membranes", "Parce qu’elle est faite de plusieurs nerfs", "Parce que les mitochondries s’y alignent"], a: 1, e: "La cellule de Schwann (ou l’oligodendrocyte) s’enroule autour de l’axone : chaque tour ajoute deux épaisseurs de membrane plasmique, d’où l’aspect en couches concentriques." },
      },
      {
        id: "p4b", titre: "Une protection différente dans le SNC et le SNP", resume: "Schwann, oligodendrocytes, fibres amyélinisées, substances blanche et grise.",
        pages: [
          {
            titre: "Schwann, oligodendrocytes et fibres amyélinisées",
            blocs: [
              "Dans le **SNP**, la gaine de myéline est formée par les [[cellules de Schwann|schwann]] : une cellule forme un segment de gaine autour d’un seul axone.",
              "Dans le **SNC**, elle est formée par l’enroulement de prolongements aplatis d’[[oligodendrocytes|oligodendrocyte]]. Un même oligodendrocyte peut participer à la gaine de jusqu’à 40 axones différents.",
              "Dans le SNP, certains fins axones ne sont pas myélinisés : ce sont des [[fibres amyélinisées|amyelinise]]. Ils sont enchâssés dans des gouttières de cellules de Schwann (jusqu’à 15 par cellule), qui assurent leur protection et leur nutrition.",
            ],
            visuel: { diagram: "schwann_oligo" },
            retenir: ["SNP : myéline formée par les cellules de Schwann (1 cellule → 1 segment d’1 axone).", "SNC : myéline formée par les oligodendrocytes (1 cellule → jusqu’à 40 axones).", "Fibres amyélinisées du SNP : logées dans des gouttières de cellules de Schwann."],
          },
          {
            titre: "Substance blanche et substance grise",
            blocs: [
              "Dans l’encéphale et la moelle épinière, on distingue à l’œil nu une [[substance blanche|blanche]] et une [[substance grise|grise]].",
              "La substance blanche contient surtout des **axones myélinisés** : c’est la myéline, riche en lipides, qui lui donne sa couleur blanchâtre.",
              "La substance grise contient surtout des **corps cellulaires** de neurones, qui ne sont pas myélinisés. Dans la moelle épinière, elle est au centre, en forme de papillon ; dans le cerveau, elle forme le cortex, en surface.",
            ],
            visuel: { diagram: "moelle" },
            retenir: ["Substance blanche = axones myélinisés ; substance grise = corps cellulaires des neurones."],
          },
        ],
        check: { q: "Dans la moelle épinière, la substance blanche entoure la substance grise. Qu’en déduis-tu ?", o: ["Les corps cellulaires sont en périphérie de la moelle", "Les axones myélinisés sont surtout en périphérie, les corps cellulaires au centre", "La moelle ne contient pas de myéline", "Les nerfs sont au centre de la moelle"], a: 1, e: "La substance blanche (en périphérie de la moelle) contient les axones myélinisés ; la substance grise (au centre) contient les corps cellulaires des neurones." },
      },
      {
        id: "p4c", titre: "Quand la myéline est détruite : la sclérose en plaques", resume: "Une maladie auto-immune du SNC.",
        pages: [
          {
            titre: "La sclérose en plaques",
            blocs: [
              "La dégénérescence de la gaine de myéline est à la base d’une grave maladie : la [[sclérose en plaques|sep]] (SEP).",
              "C’est une [[maladie auto-immune|auto_immune]] : des cellules du système immunitaire attaquent la gaine de myéline dans le SNC (encéphale, moelle épinière, nerf optique). Des zones sans myéline, les « plaques », apparaissent.",
              "Le message nerveux est alors ralenti, voire bloqué. Selon les zones atteintes : fatigue, troubles de la vue, fourmillements, faiblesse ou paralysie, troubles de l’équilibre…",
              "La maladie touche plus de 3 millions de personnes dans le monde, dont près de 13 000 en Belgique, surtout de jeunes adultes (deux fois sur trois des femmes). Elle ne se guérit pas encore, mais les traitements actuels ralentissent son évolution.",
            ],
            visuel: { diagram: "sep" },
            retenir: ["Sclérose en plaques : maladie auto-immune qui détruit la myéline du SNC ; le message nerveux est ralenti ou bloqué."],
          },
        ],
        check: { q: "Pourquoi une personne atteinte de sclérose en plaques peut-elle avoir des troubles de la vision ?", o: ["Parce que ses photorécepteurs sont détruits par le bruit", "Parce que la myéline des fibres du nerf optique ou de l’encéphale est détruite : le message visuel passe mal", "Parce que son cristallin est opaque", "Parce que ses neurones se divisent trop"], a: 1, e: "La SEP détruit la myéline dans le SNC, y compris le nerf optique : les messages venant de la rétine sont ralentis ou bloqués." },
      },
      {
        id: "p4d", titre: "Les cellules gliales", resume: "La face injustement méconnue du système nerveux.",
        pages: [
          {
            titre: "Deux types de cellules",
            blocs: [
              "Il n’existe que deux types de cellules dans le système nerveux : les neurones et les [[cellules gliales|glie]]. Celles du SNC constituent la [[névroglie|glie]].",
              "Les cellules gliales sont beaucoup plus petites et beaucoup plus nombreuses que les neurones : malgré leur petite taille, elles occupent la moitié du volume du SNC.",
              "Grande différence : les cellules gliales sont incapables de transmettre un message nerveux, mais elles peuvent se diviser, ce que la grande majorité des neurones ne peut pas faire.",
            ],
            visuel: { photos: ["glie"] },
            retenir: ["Le SN contient deux types de cellules : les neurones et les cellules gliales.", "Cellules gliales : petites, très nombreuses, capables de se diviser, mais ne transmettent pas de message nerveux."],
            note: "Le manuel indique que les cellules gliales sont « 3 à 10 fois » (p. 68) ou « 10 à 50 fois » (p. 73) plus nombreuses que les neurones. Les estimations varient beaucoup ; des études récentes pensent même qu’il y en aurait à peu près autant que de neurones dans l’encéphale humain.",
          },
          {
            titre: "Les rôles des cellules gliales",
            blocs: [
              "Leurs rôles, longtemps méconnus, sont multiples et indispensables.",
              "Elles forment la gaine de myéline ([[oligodendrocytes|oligodendrocyte]] dans le SNC, cellules de Schwann dans le SNP). Elles soutiennent et protègent mécaniquement les neurones. Les [[astrocytes|astrocyte]] isolent les [[capillaires|capillaire]] sanguins et contrôlent les échanges entre le sang et les neurones (glucose, dioxygène, ions…) ; ils stabilisent le [[milieu interstitiel|interstitiel]] et arrêtent certaines substances toxiques. Elles participent aussi à la régulation des messages au niveau des synapses.",
              "**Attention** : cette barrière n’arrête ni l’alcool, ni les drogues, ni de nombreux médicaments.",
            ],
            visuel: { diagram: "glie" },
            retenir: ["Rôles des cellules gliales : former la myéline ; soutenir et protéger les neurones ; contrôler les échanges entre sang et neurones et stabiliser le milieu ; arrêter certains toxiques ; réguler les messages aux synapses."],
          },
        ],
        check: { q: "Un neurone est détruit par un accident. Pourquoi n’est-il généralement pas remplacé, alors qu’une cellule gliale détruite peut l’être ?", o: ["Parce que les neurones sont trop gros", "Parce que la grande majorité des neurones ne peuvent plus se diviser, contrairement aux cellules gliales", "Parce que les cellules gliales transmettent le message nerveux", "Parce que la myéline empêche la division"], a: 1, e: "La plupart des neurones ne font plus de mitose. Les cellules gliales, elles, peuvent se diviser." },
      },
      {
        id: "p4e", titre: "La plasticité neuronale", resume: "Apprendre, c’est modifier ses connexions.",
        pages: [
          {
            titre: "Un réseau qui se remodèle",
            blocs: [
              "Malgré une architecture de base rigide, le système nerveux, et en particulier l’encéphale, jouit d’une qualité remarquable : la [[plasticité neuronale|plasticite]]. C’est la capacité des neurones à établir de nouvelles connexions et à réorganiser les connexions existantes.",
              "L’apprentissage et la mémorisation passent par la formation de nouveaux contacts entre neurones, et par le renforcement des contacts souvent utilisés. Les connexions inutilisées s’affaiblissent.",
              "Utilise le simulateur : entraîne-toi plusieurs fois, puis laisse passer une semaine sans pratique, et compare selon l’âge.",
            ],
            visuel: { diagram: "plasticite" },
            retenir: ["Plasticité neuronale = capacité des neurones à créer et réorganiser leurs connexions ; elle est à la base de l’apprentissage et de la mémorisation."],
          },
          {
            titre: "Plasticité, âge et récupération",
            blocs: [
              "La plasticité est maximale chez le fœtus et le nouveau-né, puis elle décroît avec l’âge. Elle permet néanmoins un apprentissage efficace chez l’adulte.",
              "Lors de la destruction d’un neurone, des synapses « de substitution » peuvent s’établir entre des neurones voisins. Ceux-ci assurent ensuite, au moins partiellement, la fonction du neurone mort : c’est ce qui permet la récupération de certaines facultés après un traumatisme ou un accident vasculaire cérébral.",
              "Le vieillissement s’accompagne souvent d’une diminution des facultés de mémorisation, car la plasticité diminue. Mais on peut y remédier en partie : continuer à apprendre, à lire, à pratiquer des activités variées, à bouger et à avoir des contacts sociaux entretient les connexions.",
            ],
            visuel: { diagram: "plasticite" },
            retenir: ["Plasticité maximale chez le fœtus et le nouveau-né, puis elle diminue avec l’âge, sans disparaître.", "Elle permet une récupération partielle après la destruction de neurones."],
          },
        ],
        check: { q: "Pourquoi réviser un peu chaque jour est-il plus efficace que de tout étudier la veille d’une interrogation ?", o: ["Parce que les neurones se divisent pendant la nuit", "Parce que la répétition espacée renforce régulièrement les mêmes connexions entre neurones, qui deviennent plus solides", "Parce que les cellules gliales stockent les leçons", "Parce que la myéline disparaît pendant les vacances"], a: 1, e: "Grâce à la plasticité, chaque nouvelle utilisation renforce les connexions (synapses) liées à ce que l’on apprend. Les connexions non réactivées s’affaiblissent." },
      },
    ],
  },
  {
    id: "P5", n: 5, titre: "Les protections du système nerveux central", sous: "Crâne et colonne vertébrale · liquide céphalo-rachidien · méninges · méningite",
    lecons: [
      {
        id: "p5a", titre: "Les os : crâne et colonne vertébrale", resume: "Une protection mécanique solide.",
        pages: [
          {
            titre: "Le crâne et la colonne vertébrale",
            blocs: [
              "Le fragile tissu nerveux doit être protégé contre toutes les agressions, notamment physiques (coups, chocs), mais aussi chimiques.",
              "La tête humaine est composée de 8 os crâniens, qui protègent l’[[encéphale]], et de 14 os de la face.",
              "La [[colonne vertébrale|colonne]] comprend 7 vertèbres cervicales, 12 vertèbres thoraciques, 5 vertèbres lombaires, 5 vertèbres fusionnées en [[sacrum]] et un [[coccyx]] issu de la fusion de 4 vertèbres. La moelle épinière s’arrête au niveau de la 2e vertèbre lombaire.",
            ],
            visuel: { diagram: "os" },
            retenir: ["Crâne : 8 os crâniens (protègent l’encéphale) + 14 os de la face.", "Colonne : 7 cervicales, 12 thoraciques, 5 lombaires, sacrum (5 soudées), coccyx (4 soudées) ; la moelle s’arrête à la 2e lombaire."],
          },
          {
            titre: "Voir le SNC dans le corps",
            blocs: [
              "L’IRM permet d’observer l’encéphale et la moelle épinière dans le corps vivant, sans rayons X.",
              "On y voit l’encéphale dans la boîte crânienne et la moelle épinière qui descend dans le canal formé par les vertèbres.",
            ],
            visuel: { photos: ["irm"] },
            retenir: ["Le SNC est entièrement enfermé dans une enveloppe osseuse : le crâne et la colonne vertébrale."],
          },
        ],
        check: { q: "Pourquoi peut-on faire une ponction de liquide dans la colonne, sous la 3e vertèbre lombaire, sans risquer de toucher la moelle épinière ?", o: ["Parce que la moelle épinière s’arrête au niveau de la 2e vertèbre lombaire", "Parce qu’il n’y a pas de vertèbres à cet endroit", "Parce que la moelle est protégée par les côtes", "Parce que la moelle est très dure"], a: 0, e: "La moelle épinière s’arrête au niveau de la 2e vertèbre lombaire ; plus bas, le canal vertébral ne contient que des racines nerveuses et du liquide céphalo-rachidien." },
      },
      {
        id: "p5b", titre: "Le liquide céphalo-rachidien", resume: "Un coussin liquide et un milieu stable.",
        pages: [
          {
            titre: "Où se trouve le LCR ?",
            blocs: [
              "Le [[liquide céphalo-rachidien|lcr]] (LCR), ou liquide cérébro-spinal, entoure la totalité du système nerveux central. Il est aussi contenu dans le [[canal de l’épendyme|ependyme]], au centre de la moelle, et dans les cavités internes de l’encéphale : les [[ventricules|ventricule]].",
              "Le LCR est sécrété à partir du plasma sanguin par des cellules gliales spécialisées des [[plexus choroïdes|plexus]]. Le SNC en contient entre 80 et 150 mL. Sa composition ionique et moléculaire reste quasi constante.",
              "Suis le trajet du LCR étape par étape.",
            ],
            visuel: { diagram: "lcr" },
            retenir: ["LCR : autour du SNC, dans les ventricules et le canal de l’épendyme ; sécrété par les plexus choroïdes à partir du plasma ; 80 à 150 mL."],
          },
          {
            titre: "Les rôles du LCR",
            blocs: [
              "Le LCR assure la **protection mécanique** du tissu nerveux contre les secousses et le soutient : l’encéphale « flotte » dans la boîte crânienne.",
              "Il offre un **milieu chimique stable**, propice à l’activité des neurones.",
              "C’est aussi le milieu où s’effectuent des **échanges** de nutriments et de déchets entre le sang et le tissu nerveux.",
              "Lors d’un choc violent, cette protection ne suffit pas : c’est pourquoi il faut porter une ceinture de sécurité en voiture et un casque à vélo, à moto ou au ski.",
            ],
            visuel: { diagram: "choc" },
            retenir: ["Rôles du LCR : amortir les chocs, offrir un milieu chimique stable, permettre des échanges entre le sang et le tissu nerveux."],
          },
        ],
        check: { q: "Le cerveau contient 60 à 100 mL de LCR, soit environ le volume d’un petit verre. Quelle conclusion peut-on en tirer ?", o: ["Le LCR ne sert à rien", "Une petite quantité de liquide suffit à former un coussin qui amortit les chocs et à baigner l’encéphale", "Le cerveau est rempli d’eau", "Le LCR remplace le sang"], a: 1, e: "Une couche de liquide, même peu abondante, entoure l’encéphale et le fait « flotter » : elle amortit les chocs et lui offre un milieu stable." },
      },
      {
        id: "p5c", titre: "Les méninges", resume: "Dure-mère, arachnoïde, pie-mère.",
        pages: [
          {
            titre: "Trois enveloppes",
            blocs: [
              "Les [[méninges|meninges]] sont des couches de tissu conjonctif qui entourent et protègent l’encéphale et la moelle épinière.",
              "De l’extérieur vers l’intérieur, on distingue l’épaisse [[dure-mère|dure_mere]], l’[[arachnoïde|arachnoide]] et la très fine [[pie-mère|pie_mere]], qui borde étroitement tous les replis de l’encéphale et de la moelle.",
              "Entre l’arachnoïde et la pie-mère se trouve l’[[espace sous-arachnoïdien|espace_sa]], dans lequel circule le liquide céphalo-rachidien. Le LCR rejoint le sang au niveau des villosités arachnoïdiennes.",
              "Astuce : de l’extérieur vers l’intérieur, « **D**ure, **A**rachnoïde, **P**ie » : **DAP**.",
            ],
            visuel: { diagram: "meninges" },
            retenir: ["Méninges (de l’extérieur vers l’intérieur) : dure-mère, arachnoïde, pie-mère.", "Le LCR circule dans l’espace sous-arachnoïdien."],
          },
          {
            titre: "La méningite",
            blocs: [
              "La [[méningite]] est une inflammation des méninges, le plus souvent due à une infection par un virus ou une bactérie.",
              "Signes d’alerte : forte fièvre, maux de tête violents, raideur de la nuque, vomissements, gêne à la lumière, parfois des taches rouges sur la peau qui ne s’effacent pas quand on appuie dessus.",
              "La méningite bactérienne est une **urgence médicale** : elle peut être mortelle ou laisser des séquelles (surdité, troubles neurologiques). Des vaccins protègent contre plusieurs bactéries responsables (méningocoques, pneumocoques, Haemophilus).",
            ],
            visuel: { photos: ["meninges"] },
            retenir: ["Méningite = inflammation des méninges, souvent infectieuse ; la forme bactérienne est une urgence ; des vaccins existent."],
          },
        ],
        check: { q: "Dans quel espace circule le liquide céphalo-rachidien autour de l’encéphale ?", o: ["Entre l’os et la dure-mère", "Entre la dure-mère et l’arachnoïde", "Entre l’arachnoïde et la pie-mère (espace sous-arachnoïdien)", "Dans la substance blanche"], a: 2, e: "Le LCR circule dans l’espace sous-arachnoïdien, entre l’arachnoïde et la pie-mère." },
      },
    ],
  },
  {
    id: "P6", n: 6, titre: "Homéostasie, système nerveux autonome et réflexe", sous: "Homéostasie · boucle de régulation · coup de chaleur · sympathique et parasympathique · cœur · arc réflexe",
    lecons: [
      {
        id: "p6a", titre: "La notion d’homéostasie", resume: "Un milieu intérieur stable, perpétuellement régulé.",
        pages: [
          {
            titre: "Un milieu intérieur stable",
            blocs: [
              "L’être humain est un être vivant coordonné : tous les processus qui se produisent dans son corps se font en coordination les uns avec les autres. Il entretient aussi des relations avec le milieu extérieur.",
              "De nombreux processus sont maintenus dans de strictes « fourchettes » de fonctionnement : la température du corps, le rythme cardiaque au repos (70 à 80 battements par minute), la [[glycémie]] (environ 1 g de glucose par litre de sang)… En dehors de ces balises surviennent des [[syncopes|syncope]], le coma, voire la mort.",
              "L’[[homéostasie]] (homéo = semblable ; stasie = position) est la capacité de l’organisme à maintenir la stabilité de son [[milieu intérieur|milieu_interieur]] dans des limites acceptables. Cet équilibre est **dynamique** : perpétuellement perturbé, il est perpétuellement régulé.",
            ],
            visuel: { diagram: "homeostasie" },
            retenir: ["Homéostasie = maintien de la stabilité du milieu intérieur dans des limites acceptables ; c’est un équilibre dynamique."],
          },
          {
            titre: "La boucle de régulation",
            blocs: [
              "Le maintien de l’homéostasie suppose deux conditions : qu’il y ait **perception** du moindre changement dans le milieu interne ou externe, et qu’une **réponse** à ce changement puisse parvenir à la région du corps concernée.",
              "Cela demande des [[systèmes de régulation|regulation]] : un [[récepteur (capteur)|recepteur]] détecte la modification d’une variable ; l’information est acheminée par une voie [[afférente|afferent]] au [[centre de régulation|centre_regulation]] ; la réponse est acheminée par une voie [[efférente|efferent]] et active un [[effecteur]], dont la réponse agit sur l’intensité du stimulus.",
              "On parle de [[rétrocontrôle négatif|retrocontrole]] (ou rétroaction négative) lorsque la réponse de l’organisme provoque l’[[inhibition]] du processus déclencheur : la variable revient vers sa valeur normale.",
            ],
            visuel: { diagram: "boucle" },
            retenir: ["Boucle de régulation : stimulus → récepteur → voie afférente → centre de régulation → voie efférente → effecteur → réponse.", "Rétrocontrôle négatif : la réponse inhibe le processus déclencheur."],
          },
          {
            titre: "Un dérèglement : le coup de chaleur",
            blocs: [
              "Un [[coup de chaleur|coup_chaleur]] a lieu lorsque la température corporelle dépasse 41 °C, soit seulement 4 °C au-dessus de la normale. Il s’accompagne de nausées, de vertiges, de confusion mentale et d’une perte du contrôle musculaire.",
              "C’est ce qui arrive à un athlète qui n’a pas pu maintenir sa température dans la gamme adéquate : la régulation (transpiration, dilatation des vaisseaux de la peau) est dépassée. Un tel dérèglement homéostatique peut entraîner une syncope, voire la mort.",
              "Déplace le curseur « Chaleur + effort » vers la droite pour voir la régulation dépassée.",
            ],
            visuel: { diagram: "boucle" },
            retenir: ["Coup de chaleur : température > 41 °C quand la régulation est dépassée ; danger de mort."],
          },
        ],
        check: { q: "Quand tu as trop chaud, tu transpires ; l’évaporation de la sueur refroidit le corps et la transpiration diminue. Comment appelle-t-on ce mécanisme ?", o: ["Un réflexe moteur volontaire", "Un rétrocontrôle négatif", "Une plasticité neuronale", "Une voie somato-sensorielle"], a: 1, e: "La réponse (transpiration) fait baisser la température, ce qui freine le processus qui l’a déclenchée : c’est un rétrocontrôle (une rétroaction) négatif." },
      },
      {
        id: "p6b", titre: "Sympathique et parasympathique", resume: "Deux systèmes antagonistes.",
        pages: [
          {
            titre: "Des effets opposés",
            blocs: [
              "Sur le plan fonctionnel, les deux systèmes du SN autonome innervent les mêmes organes mais exercent sur ceux-ci des rôles [[antagonistes|antagoniste]]. Ils se font contrepoids de manière à assurer le bon fonctionnement de l’organisme.",
              "Le système [[sympathique]] (appelé aussi orthosympathique) prépare l’organisme à la fuite ou à la lutte et le mobilise dans des situations extrêmes : peur, colère, exercice physique…",
              "Le système [[parasympathique]] s’acquitte des tâches routinières de l’organisme tout en diminuant la consommation d’énergie.",
            ],
            visuel: { diagram: "sna" },
            retenir: ["Sympathique : prépare à l’action, dépense l’énergie (cœur accéléré, pupilles dilatées, digestion ralentie).", "Parasympathique : routine et repos, économise l’énergie (cœur ralenti, digestion stimulée)."],
          },
          {
            titre: "Des différences anatomiques",
            blocs: [
              "Les nerfs sympathiques émergent de la partie médiane de la moelle épinière (régions thoracique et lombaire). Leurs [[ganglions|ganglion]] se situent à la sortie de la moelle épinière.",
              "Les nerfs parasympathiques émergent du crâne (nerfs crâniens III, VII, IX et surtout le [[nerf vague|nerf_vague]] X) ou de la région inférieure de la moelle (région sacrée). Leurs ganglions sont placés près de l’organe innervé, ou dans sa paroi.",
              "Les fibres qui vont du SNC au ganglion sont dites [[préganglionnaires|preganglionnaire]] ; celles qui vont du ganglion à l’organe sont dites [[postganglionnaires|postganglionnaire]].",
            ],
            visuel: { photos: ["sna"] },
            retenir: ["Sympathique : sort de la moelle thoracique et lombaire ; ganglions près de la moelle.", "Parasympathique : sort du crâne (dont le nerf vague) et de la région sacrée ; ganglions près des organes ou dans leur paroi."],
          },
        ],
        check: { q: "Après un bon repas, au calme, quel système du SN autonome domine ?", o: ["Le sympathique, qui accélère la digestion", "Le parasympathique, qui stimule la digestion et ralentit le cœur", "La voie motrice somatique", "Aucun : la digestion n’est pas contrôlée par le système nerveux"], a: 1, e: "Au repos, c’est le parasympathique qui domine : il stimule la digestion et économise l’énergie." },
      },
      {
        id: "p6c", titre: "Le contrôle nerveux du cœur", resume: "Une expérience historique sur le nerf vague.",
        pages: [
          {
            titre: "Freiner et accélérer le cœur",
            blocs: [
              "Le cœur reçoit des fibres nerveuses du système nerveux autonome : des fibres parasympathiques qui partent du [[bulbe rachidien|bulbe]] et gagnent le cœur par les [[nerfs vagues|nerf_vague]] (nerfs X), et des fibres sympathiques issues de la moelle épinière cervico-dorsale.",
              "Les effets de ces nerfs ont été mis en évidence chez un chien anesthésié, en enregistrant les contractions du cœur (les [[systoles|systole]] correspondent aux parties montantes du tracé, les [[diastoles|diastole]] aux parties descendantes).",
              "Réalise les expériences du simulateur et observe la [[fréquence cardiaque|frequence_cardiaque]].",
            ],
            visuel: { diagram: "coeur_exp" },
            retenir: ["La stimulation du nerf vague (parasympathique) ralentit le cœur, jusqu’à presque l’arrêter.", "La stimulation des fibres sympathiques accélère le cœur.", "La section des nerfs vagues accélère le cœur : au repos, ils le freinent en permanence."],
          },
        ],
        check: { q: "On sectionne les deux nerfs vagues d’un animal : sa fréquence cardiaque augmente nettement. Qu’en déduit-on ?", o: ["Les nerfs vagues accélèrent le cœur", "Au repos, les nerfs vagues freinent le cœur en permanence", "Le cœur ne reçoit plus d’oxygène", "Les nerfs vagues sont sympathiques"], a: 1, e: "Supprimer les nerfs vagues lève leur action : le cœur bat plus vite. Ils exercent donc normalement un freinage permanent (cardio-modérateur)." },
      },
      {
        id: "p6d", titre: "Un circuit simple : l’arc réflexe", resume: "Récepteur, neurones, centre nerveux, effecteur.",
        pages: [
          {
            titre: "Les neurones d’un arc réflexe",
            blocs: [
              "Le circuit nerveux le plus simple est l’[[arc réflexe|arc_reflexe]]. Il comprend un récepteur, un [[neurone sensoriel|neurone_sensoriel]], un [[interneurone]] (facultatif), un [[neurone moteur|neurone_moteur]] et un effecteur.",
              "Exemple : tu te piques le doigt sur une épine. Ta main se retire avant même que tu aies mal : le centre nerveux est la moelle épinière, le cerveau n’est informé qu’ensuite.",
              "Un [[réflexe|reflexe]] est une réaction involontaire, rapide et toujours identique. Le réflexe myotatique (contraction d’un muscle étiré) sera étudié au chapitre 5.",
            ],
            visuel: { diagram: "reflexe" },
            retenir: ["Arc réflexe : récepteur → neurone sensoriel → centre nerveux (moelle, avec ou sans interneurone) → neurone moteur → effecteur."],
          },
        ],
        check: { q: "Dans le réflexe de retrait de la main, où se trouve le corps cellulaire du neurone sensoriel ?", o: ["Dans la peau du doigt", "Dans le ganglion rachidien", "Dans le muscle", "Dans le cortex cérébral"], a: 1, e: "Le neurone sensoriel est un neurone en T dont le corps cellulaire se trouve dans le ganglion rachidien, sur la racine dorsale du nerf rachidien." },
      },
    ],
  },
  {
    id: "P7", n: 7, titre: "Les organes des sens et l’audition", sous: "Œil et rétine · tache aveugle · goût · odorat · oreille · équilibre · son et décibels · prévention de la surdité",
    lecons: [
      {
        id: "p7a", titre: "La vue", resume: "L’œil, la rétine et la tache aveugle.",
        pages: [
          {
            titre: "L’œil",
            blocs: [
              "La lumière traverse successivement la [[cornée]] transparente, l’[[humeur aqueuse|aqueuse]], la [[pupille]] (l’ouverture de l’[[iris]]), le [[cristallin]] et l’[[humeur vitrée|vitree]], avant d’atteindre la [[rétine|retine]].",
              "La paroi de l’œil comprend trois couches : la [[sclérotique|sclerotique]] (le « blanc de l’œil »), la [[choroïde|choroide]], riche en vaisseaux sanguins, et la rétine.",
              "Le cristallin est maintenu par des ligaments suspenseurs attachés aux [[corps ciliaires|ciliaire]]. Les messages de la rétine partent vers l’encéphale par le [[nerf optique|nerf_optique]].",
            ],
            visuel: { diagram: "oeil" },
            retenir: ["Trajet de la lumière : cornée → humeur aqueuse → pupille → cristallin → humeur vitrée → rétine.", "Paroi de l’œil : sclérotique, choroïde, rétine ; le nerf optique part vers l’encéphale."],
          },
          {
            titre: "La rétine : cônes et bâtonnets",
            blocs: [
              "La rétine contient deux sortes de [[photorécepteurs|photorecepteur]] : les [[bâtonnets|batonnet]], qui permettent la vision en nuances de gris à faible luminosité, et les [[cônes|cone_retine]], qui permettent la vision des couleurs (vert, bleu, rouge) sous forte luminosité.",
              "Les photorécepteurs sont reliés à des neurones bipolaires, eux-mêmes reliés à des neurones ganglionnaires, dont les axones forment le nerf optique.",
              "Curiosité : la lumière doit traverser les couches de neurones avant d’atteindre les photorécepteurs, placés contre la choroïde.",
            ],
            visuel: { diagram: "retine" },
            retenir: ["Bâtonnets : vision en gris, à faible luminosité. Cônes : vision des couleurs, à forte luminosité.", "Photorécepteurs → neurones bipolaires → neurones ganglionnaires → nerf optique."],
          },
          {
            titre: "La tache aveugle",
            blocs: [
              "L’expérience de Mariotte met en évidence un point aveugle : en fixant une croix d’un œil, un gros point noir placé à côté disparaît totalement à une certaine distance.",
              "À cet endroit, l’image du point se forme là où le nerf optique quitte l’œil : la papille. Il n’y a pas de photorécepteurs à cet endroit : c’est la [[tache aveugle|tache_aveugle]].",
              "Fais l’expérience sur ton écran, puis observe la papille sur la photo du fond d’œil.",
            ],
            visuel: { diagram: "mariotte" },
            retenir: ["Tache aveugle = départ du nerf optique ; aucun photorécepteur, donc aucune vision à cet endroit."],
          },
        ],
        check: { q: "La nuit, dans un jardin, tu distingues les formes mais pas les couleurs des fleurs. Pourquoi ?", o: ["Parce que les cônes fonctionnent mal à faible luminosité ; seuls les bâtonnets, qui donnent une vision en gris, fonctionnent", "Parce que le cristallin devient opaque", "Parce que la tache aveugle s’agrandit", "Parce que les bâtonnets voient les couleurs"], a: 0, e: "Les cônes (couleurs) ont besoin d’une forte luminosité. La nuit, ce sont les bâtonnets qui fonctionnent : la vision est en nuances de gris." },
      },
      {
        id: "p7b", titre: "Le goût et l’odorat", resume: "Deux sens chimiques.",
        pages: [
          {
            titre: "Le goût",
            blocs: [
              "Les [[papilles gustatives|papille_gust]] sont situées sur la langue. Elles contiennent des [[bourgeons du goût|bourgeon]].",
              "Les molécules de l’aliment dont le goût est perçu se lient aux récepteurs membranaires des cellules sensorielles du bourgeon. La cellule sensorielle transmet alors le message à un neurone sensitif.",
              "Les cellules du goût sont des [[chimiorécepteurs|chimiorecepteur]].",
            ],
            visuel: { diagram: "gout" },
            retenir: ["Goût : les molécules des aliments se lient aux récepteurs des cellules sensorielles des bourgeons du goût, dans les papilles de la langue."],
          },
          {
            titre: "L’odorat",
            blocs: [
              "Au plafond de la cavité nasale se trouve la [[muqueuse olfactive|muqueuse_olf]].",
              "Ses cellules réceptrices, munies de cils, détectent les molécules odorantes dissoutes dans le mucus. Elles transmettent l’information au nerf olfactif (I), qui traverse l’os et rejoint le bulbe olfactif de l’encéphale.",
              "Goût et odorat travaillent ensemble : quand on a le nez bouché, les aliments semblent avoir moins de goût.",
            ],
            visuel: { diagram: "odorat" },
            retenir: ["Odorat : les cellules ciliées de la muqueuse olfactive détectent les molécules odorantes et transmettent l’information au nerf olfactif."],
          },
        ],
        check: { q: "Pourquoi les aliments semblent-ils fades quand on est enrhumé ?", o: ["Parce que les papilles gustatives sont détruites", "Parce que les molécules odorantes atteignent mal la muqueuse olfactive : on perd une grande partie de la « saveur » perçue par l’odorat", "Parce que la langue ne contient pas de récepteurs", "Parce que le nerf optique est bloqué"], a: 1, e: "Une grande partie de ce que nous appelons « goût » vient de l’odorat. Avec le nez bouché, les molécules odorantes n’atteignent plus bien la muqueuse olfactive." },
      },
      {
        id: "p7c", titre: "L’oreille : audition et équilibre", resume: "Du pavillon à la cochlée, et les otolithes.",
        pages: [
          {
            titre: "Les trois parties de l’oreille",
            blocs: [
              "L’oreille externe (le [[pavillon]] et le conduit auditif) centralise le son sur la petite surface du [[tympan]].",
              "De minuscules os situés dans l’oreille moyenne, les [[osselets]] (marteau, enclume, étrier), transmettent les vibrations du tympan vers la [[cochlée|cochlee]].",
              "L’oreille interne contient la cochlée, siège de l’audition, et le [[vestibule]] avec les [[canaux semi-circulaires|canaux]], siège de l’équilibre. La [[trompe d’Eustache|trompe]] relie l’oreille moyenne à la gorge.",
            ],
            visuel: { diagram: "oreille" },
            retenir: ["Oreille externe (pavillon, conduit auditif) ; oreille moyenne (tympan, marteau, enclume, étrier) ; oreille interne (cochlée = audition ; vestibule et canaux semi-circulaires = équilibre)."],
          },
          {
            titre: "Le trajet du son",
            blocs: [
              "Dans la cochlée, des [[cellules ciliées|cellules_ciliees]] sensibles à la pression détectent les changements de pression du liquide.",
              "Elles transmettent un message nerveux au nerf vestibulo-cochléaire (VIII). Dans l’encéphale, ces changements de pression sont interprétés en tant que différentes fréquences sonores.",
            ],
            visuel: { diagram: "trajet_son" },
            retenir: ["Son → pavillon → conduit auditif → tympan → osselets → cochlée (cellules ciliées) → nerf auditif → encéphale."],
          },
          {
            titre: "L’équilibre",
            blocs: [
              "Les mouvements de la tête provoquent un déplacement de petits cristaux, les [[otolithes]], dans l’oreille interne.",
              "Ces mouvements sont ressentis par des cellules ciliées connectées à de petites cellules nerveuses. L’utricule renseigne sur les accélérations horizontales, le saccule sur les accélérations verticales ; les canaux semi-circulaires détectent les rotations.",
            ],
            visuel: { diagram: "equilibre" },
            retenir: ["Équilibre : les otolithes glissent quand la tête bouge, les cils des cellules ciliées se courbent et un message part vers l’encéphale."],
          },
        ],
        check: { q: "Quel est le rôle des osselets ?", o: ["Détecter les sons", "Transmettre les vibrations du tympan à l’oreille interne", "Assurer l’équilibre", "Fabriquer le liquide de la cochlée"], a: 1, e: "Le marteau, l’enclume et l’étrier transmettent (et amplifient) les vibrations du tympan jusqu’à l’oreille interne, où les cellules ciliées les détectent." },
      },
      {
        id: "p7d", titre: "L’ouïe des jeunes de plus en plus menacée", resume: "Fréquence, décibels, surdité et prévention.",
        pages: [
          {
            titre: "Qu’est-ce qu’un son ?",
            blocs: [
              "Un [[son]] est une vibration mécanique qui se propage dans l’air, l’eau ou un solide.",
              "La rapidité des vibrations caractérise la [[fréquence|frequence]], qui se mesure en hertz (Hz), c’est-à-dire en nombre de vibrations par seconde. Vibrations rapides = fréquence élevée = son **aigu** ; vibrations lentes = fréquence basse = son **grave**.",
              "Le niveau sonore se mesure en [[décibels|decibel]] (dB). L’échelle des décibels a une particularité : une augmentation de **3 dB** signifie que le son est **deux fois plus intense**.",
            ],
            visuel: { diagram: "son" },
            retenir: ["Son = vibration mécanique ; fréquence en hertz (Hz) : élevée = aigu, basse = grave.", "Niveau sonore en décibels (dB) : + 3 dB = son deux fois plus intense."],
          },
          {
            titre: "Durée d’exposition tolérable",
            blocs: [
              "L’exposition prolongée à des niveaux sonores intenses détruit peu à peu les récepteurs sensoriels et conduit à une [[surdité|surdite]] irréversible. Un niveau sonore constant de 85 décibels, huit heures par jour, dégrade inexorablement l’oreille.",
              "Plus le niveau est élevé, plus la durée tolérable est courte : chaque fois qu’on ajoute 3 dB, l’intensité double et la durée tolérable est divisée par deux.",
              "Exemple (question 2, p. 84) : 88 dB pendant 40 heures équivalent à 110 dB pendant une douzaine de minutes. De 88 à 110 dB, il y a 22 dB de plus, soit environ 7 fois « + 3 dB » : la durée est divisée par 2 environ 7 fois (par environ 128 à 160). C’est pourquoi un concert ou un casque très fort sont si dangereux, même peu de temps.",
            ],
            visuel: { diagram: "decibels" },
            retenir: ["Plus le son est fort, plus la durée d’exposition tolérable est courte : + 3 dB → durée divisée par 2.", "85 dB, 8 h par jour (environ 40 h par semaine) suffisent à abîmer l’oreille."],
          },
          {
            titre: "Une surdité irréversible : se protéger",
            blocs: [
              "L’usage intensif d’appareils sonores (smartphone, écouteurs) et la fréquentation régulière de concerts sont à l’origine de pertes auditives importantes. Des tests menés sur les appelés d’un régiment français montrent que seuls 56 % des jeunes avaient une audition normale.",
              "Les [[cellules ciliées|cellules_ciliees]] de la cochlée détruites ne repoussent pas. L’appareillage par des [[prothèses auditives|prothese]] est très délicat et pas toujours efficace. La crainte de surdités massives et irréversibles chez les jeunes est donc fondée.",
              "Se protéger : limiter le volume (pas plus de 60 % du volume maximal) et la durée d’écoute au casque ; faire des pauses ; s’éloigner des haut-parleurs ; porter des bouchons d’oreilles en concert ou en discothèque ; consulter en cas de sifflements ([[acouphènes|acouphene]]) qui persistent.",
              "L’OMS estime que 1,1 milliard de jeunes dans le monde risquent une perte auditive à cause de leurs habitudes d’écoute. En Belgique, Bruxelles et la Wallonie limitent le son amplifié dans les lieux publics : 85 dB(A) en règle générale, et au maximum 100 dB(A) avec information du public et protections auditives disponibles.",
            ],
            visuel: { diagram: "surdite" },
            retenir: ["La surdité due au bruit est irréversible : les cellules ciliées détruites ne se régénèrent pas.", "Prévention : baisser le volume, limiter la durée, faire des pauses, s’éloigner des haut-parleurs, porter des bouchons d’oreilles."],
            note: "Sources : manuel p. 84 (d’après le Dr Meyer-Bisch) ; OMS, initiative « Écouter sans risque » ; Bruxelles Environnement et Service public de Wallonie, règles sur le son amplifié (arrêtés de 2018).",
          },
        ],
        check: { q: "Pourquoi la prévention est-elle si importante dans la lutte contre la surdité chez les jeunes ?", o: ["Parce que les cellules ciliées détruites ne se régénèrent pas et que les prothèses sont peu efficaces", "Parce que la surdité guérit seule en quelques jours", "Parce que le cerveau remplace les cellules ciliées par des neurones", "Parce que seuls les adultes deviennent sourds"], a: 0, e: "La surdité due au bruit est irréversible : les cellules ciliées détruites ne repoussent pas et l’appareillage est délicat. Il vaut donc mieux éviter les lésions." },
      },
    ],
  },
];

export const ALL_LESSONS = COURS.flatMap(p => p.lecons.map(l => ({ ...l, part: p.id, partN: p.n })));
