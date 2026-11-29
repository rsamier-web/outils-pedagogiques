// Cours découpé en pages courtes (segmentation), texte + schéma côte à côte (contiguïté),
// termes du glossaire signalés [[…]] (clic = définition), une question de récupération à la fin de chaque leçon.
// Visuel : { diagram: id, props } ou { photos: [clés] }.

export const COURS = [
  {
    id: "C1", n: 1, titre: "L’organisme face aux micro-organismes", sous: "Microbes pathogènes et non pathogènes · types de microbes · multiplication · antibiotiques et antiviraux",
    lecons: [
      {
        id: "c1a", titre: "Épidémies et pandémies", resume: "Huit pandémies qui ont marqué l’histoire, et la Covid-19.",
        pages: [
          {
            titre: "Épidémie ou pandémie ?",
            blocs: [
              "Les [[micro-organismes]] peuvent infecter les êtres vivants, y compris l’être humain, avec parfois des conséquences graves : handicaps, voire la mort.",
              "On parle d’[[épidémie]] quand une maladie infectieuse se propage rapidement d’une personne à l’autre, mais reste concentrée dans une région ou sur un continent.",
              "On parle de [[pandémie]] quand la maladie part d’une région du globe et se propage très rapidement à l’échelle **mondiale**.",
              "La Covid-19 est apparue fin 2019 à Wuhan, en Chine, et a touché toute la planète en 2020 : c’est une pandémie.",
            ],
            visuel: { diagram: "pandemies" },
            retenir: ["Épidémie : propagation rapide, mais limitée à une région ou un continent.", "Pandémie : propagation rapide à l’échelle mondiale."],
          },
          {
            titre: "Ce que nous apprennent ces pandémies",
            blocs: [
              "**Leurs causes** : toutes ces maladies sont provoquées par des micro-organismes : des bactéries (peste, choléra) ou des virus (fièvre jaune, grippes, sida, Covid-19).",
              "**Leur transmission** : piqûre de puce ou de moustique, eau et aliments souillés, voie respiratoire, voie sexuelle ou sanguine. Le commerce, les guerres, puis les voyages en bateau et en avion accélèrent la propagation.",
              "**Leur bilan** : la Covid-19 n’est pas la pandémie la plus meurtrière. Plus de 7 millions de décès ont été déclarés à l’OMS ; la grippe espagnole de 1918 aurait tué 25 à 100 millions de personnes.",
              "**Aujourd’hui encore**, la fièvre jaune, le choléra, le sida et la Covid-19 provoquent des décès dans le monde.",
            ],
            visuel: { diagram: "pandemies" },
            retenir: ["Les maladies infectieuses sont causées par des micro-organismes pathogènes.", "La grippe espagnole (1918) est la pandémie la plus dévastatrice de l’histoire."],
          },
        ],
        check: { q: "Une grippe touche en même temps beaucoup d’habitants de Belgique, des Pays-Bas et de France, sans s’étendre aux autres continents. De quoi s’agit-il ?", o: ["D’une pandémie, car plusieurs pays sont touchés.", "D’une épidémie, car la propagation reste limitée à un continent.", "D’une pandémie, car c’est une grippe.", "Ni l’une ni l’autre : une grippe n’est pas une maladie infectieuse."], a: 1, e: "Le critère est l’étendue de la propagation : limitée à une région ou à un continent (ici l’Europe), c’est une épidémie ; à l’échelle mondiale, c’est une pandémie." },
      },
      {
        id: "c1b", titre: "Qu’est-ce qu’un microbe ?", resume: "Des êtres vivants invisibles, partout autour et dans nous.",
        pages: [
          {
            titre: "Des êtres vivants invisibles à l’œil nu",
            blocs: [
              "Un [[micro-organisme]], ou microbe (du grec mikros, petit, et bios, la vie), est un être vivant invisible à l’œil nu : on ne peut l’observer qu’au microscope.",
              "Les microbes colonisent **tous les milieux** : l’eau, le sol, l’air, et même les milieux extrêmes comme les pôles ou les déserts.",
              "Une expérience le montre : après 15 jours de culture, les microbes présents sur un billet de banque forment des taches visibles. Les petites taches blanches ou colorées sont des [[colonies]] de bactéries ; les grandes taches poudreuses grisâtres sont des [[mycètes]] (champignons). On obtiendrait la même chose avec un GSM, une souris d’ordinateur ou une clenche de porte.",
            ],
            visuel: { photos: ["candida"] },
            retenir: ["Microbe = être vivant microscopique.", "Les microbes sont présents partout, y compris sur les objets du quotidien."],
          },
          {
            titre: "Notre microbiote",
            blocs: [
              "Les microbes vivent aussi sur toutes les surfaces de notre corps : la peau, la bouche, l’intestin… Cet ensemble s’appelle le [[microbiote]].",
              "Notre corps abrite environ **39 000 milliards de bactéries**, contre **30 000 milliards** de cellules humaines : il y a plus de bactéries que de cellules !",
              "La plus grande concentration se trouve dans le gros intestin. La plupart de ces microbes vivent en bonne entente avec nous : nous leur offrons un habitat et leur présence nous est utile. Mais certains cherchent à envahir l’organisme.",
            ],
            visuel: { diagram: "microbiote" },
            retenir: ["Microbiote : environ 39 000 milliards de bactéries pour 30 000 milliards de cellules humaines."],
          },
        ],
        check: { q: "Sur une boîte de culture, que représentent les grandes taches poudreuses grisâtres ?", o: ["Des colonies de bactéries", "Des mycètes (champignons)", "Des virus", "Des globules blancs"], a: 1, e: "Les grandes taches poudreuses grises sont des champignons ; les petites taches blanches ou colorées sont des colonies de bactéries. Les virus, trop petits et incapables de vivre seuls, ne forment pas de colonies visibles sur une gélose." },
      },
      {
        id: "c1c", titre: "Pathogènes ou non pathogènes ?", resume: "Certains microbes nous rendent malades, beaucoup nous sont utiles.",
        pages: [
          {
            titre: "Le liquide interstitiel : un milieu rêvé pour les microbes",
            blocs: [
              "Les cellules de notre organisme baignent dans un liquide, le [[liquide interstitiel]]. Il leur apporte tout ce qui est nécessaire à leur fonctionnement et évacue leurs déchets.",
              "C’est aussi un milieu de vie idéal pour les micro-organismes. Certains tentent de pénétrer dans notre corps pour s’y multiplier : ils provoquent des maladies et tuent des milliers de personnes chaque jour dans le monde. Ce sont les micro-organismes [[pathogènes]].",
              "Les autres sont considérés, a priori, comme [[non pathogènes]]. Beaucoup sont même très utiles à l’être humain.",
            ],
            table: { head: ["Domaine", "Exemples de micro-organismes utiles"], rows: [
              ["Alimentation", "bactéries du yaourt et du fromage ; levures du pain, de la bière et du vin ; choucroute"],
              ["Santé", "flore intestinale (digestion, vitamines) ; flore de la peau qui empêche les pathogènes de s’installer ; antibiotiques produits par des champignons (pénicilline)"],
              ["Environnement", "décomposition des déchets (compost), épuration des eaux usées"],
              ["Industrie", "production de médicaments (insuline) par des bactéries modifiées"],
            ] },
            retenir: ["Pathogène = qui provoque une maladie.", "La plupart des microbes sont non pathogènes et beaucoup sont utiles (aliments, digestion, médicaments, environnement)."],
          },
        ],
        check: { q: "Pourquoi le liquide interstitiel attire-t-il les microbes ?", o: ["Parce qu’il est très acide.", "Parce qu’il apporte tout ce qu’il faut pour vivre : c’est un milieu idéal pour se multiplier.", "Parce qu’il ne contient aucune cellule.", "Parce qu’il est exposé à l’air."], a: 1, e: "Le liquide interstitiel apporte eau, nutriments et dioxygène aux cellules : les microbes y trouvent aussi de quoi se multiplier." },
      },
      {
        id: "c1d", titre: "Cinq maladies infectieuses", resume: "Tétanos, mycoses, toxoplasmose, grippe et sida.",
        pages: [
          {
            titre: "Le tableau des cinq maladies",
            blocs: [
              "Les fiches du dossier (site mongeneraliste.be de la Société Scientifique de Médecine Générale) permettent de comparer cinq [[maladies infectieuses]]. Lis le tableau ligne par ligne, puis colonne par colonne.",
            ],
            table: { head: ["Maladie", "Micro-organisme", "Contamination / voie d’entrée", "Prévention", "Traitement"], rows: [
              ["[[Tétanos]]", "bactérie Clostridium tetani (spores dans la terre)", "plaie souillée : piqûre, coupure, morsure, griffure (voie cutanée)", "[[vaccination]] avec rappel tous les 10 ans ; désinfecter les plaies", "nettoyer la plaie ; sérum antitétanique, antibiotiques ; hospitalisation"],
              ["[[Mycoses]]", "champignons microscopiques (ex. : Candida albicans, champignons du pied d’athlète)", "contact avec la peau ou les muqueuses (sols humides, piscines, serviettes, chaussures fermées)", "hygiène, bien sécher la peau, ne pas partager serviettes et chaussures", "médicaments [[antifongiques]] (crèmes, vernis, comprimés)"],
              ["[[Toxoplasmose]]", "protozoaire Toxoplasma gondii", "voie digestive : viande crue ou peu cuite, crudités mal lavées, excréments de chat ; de la mère au fœtus", "bien cuire la viande, laver fruits et légumes, gants pour le jardin et la litière (surtout pendant la grossesse)", "souvent aucun (maladie bénigne) ; antiparasitaires pour la femme enceinte ou la personne immunodéprimée"],
              ["[[Grippe]]", "virus influenza", "voie respiratoire : gouttelettes (toux, éternuements), mains et objets", "vaccin annuel pour les personnes à risque, lavage des mains, tousser dans son coude, aérer", "repos, boire, médicament contre la fièvre ; antiviraux dans certains cas ; antibiotiques inutiles"],
              ["[[Sida]]", "virus VIH", "rapports sexuels non protégés, sang (seringues partagées), de la mère à l’enfant", "préservatif, dépistage, matériel d’injection stérile ; pas de vaccin", "antiviraux (trithérapie) : ils contrôlent le virus mais ne le font pas disparaître"],
            ] },
            retenir: ["Chaque maladie a son microbe, sa voie d’entrée, sa prévention et son traitement.", "Bactérie → antibiotique ; virus → antiviral (pas d’antibiotique) ; champignon → antifongique."],
          },
          {
            titre: "Les agents de ces maladies au microscope",
            blocs: [
              "Dans ces exemples, les maladies infectieuses sont provoquées par **quatre types de microbes** (la liste n’est pas complète) : les **bactéries** (tétanos), les **champignons microscopiques** (mycoses), les **protozoaires** (toxoplasmose) et les **virus** (grippe, sida).",
              "Observe les photos : les bactéries du tétanos ont la forme de bâtonnets ; le VIH est si petit qu’il faut un microscope électronique pour le voir sortir d’un lymphocyte.",
            ],
            visuel: { photos: ["tetani", "toxo", "vih", "candida"] },
            retenir: ["4 types de microbes : bactéries, champignons (mycètes), protozoaires, virus."],
          },
        ],
        check: { q: "Pourquoi un médecin ne prescrit-il pas d’antibiotique contre la grippe ?", o: ["Parce que la grippe guérit toujours seule.", "Parce que la grippe est due à un virus, sur lequel les antibiotiques n’agissent pas.", "Parce que les antibiotiques sont réservés aux enfants.", "Parce que la grippe est due à un champignon."], a: 1, e: "Les antibiotiques n’agissent que sur les bactéries. Les prendre contre un virus est inutile et favorise les bactéries résistantes." },
      },
      {
        id: "c1e", titre: "Champignons et protozoaires : des eucaryotes", resume: "Le noyau, les points communs et les différences.",
        pages: [
          {
            titre: "Des cellules eucaryotes",
            blocs: [
              "En 4e année, tu as vu que la plus petite unité vivante est la **cellule** : tout être vivant est formé de cellules. Qu’en est-il des microbes ?",
              "Les mycètes (champignons) et les protozoaires ont beaucoup de points communs avec les plantes et les animaux : ce sont tous des cellules [[eucaryotes]]. Eucaryote signifie que la cellule possède un **vrai noyau** qui contient l’ADN.",
              "Toutes les cellules eucaryotes ont un noyau, une membrane qui délimite le cytoplasme, et dans ce cytoplasme des organites : mitochondries, réticulum endoplasmique, appareil de Golgi…",
              "**Les différences** : les [[protozoaires]] ressemblent aux cellules animales. Les cellules de mycètes ressemblent plutôt aux cellules végétales : elles ont des vacuoles et une [[paroi]], mais pas de chloroplastes.",
            ],
            visuel: { diagram: "cellules" },
            retenir: ["Eucaryote = cellule avec un vrai noyau.", "Protozoaire ≈ cellule animale ; mycète ≈ cellule végétale (paroi, vacuole) sans chloroplaste."],
          },
          {
            titre: "Une question de taille",
            blocs: [
              "Une cellule animale ou une levure (mycète formé d’une seule cellule) mesure de l’ordre de **10 à 100 µm** (micromètres) ; une cellule végétale, 10 à 200 µm ; les protozoaires, de 1 à 600 µm.",
              "Un micromètre (µm), c’est un millième de millimètre. Un nanomètre (nm), c’est un millième de micromètre.",
              "L’œil nu ne voit pas en dessous d’environ 0,1 mm (100 µm) : la plupart de ces cellules ne se voient qu’au microscope.",
            ],
            visuel: { diagram: "tailles" },
            retenir: ["1 mm = 1 000 µm ; 1 µm = 1 000 nm.", "Cellule animale et levure : 10 à 100 µm ; végétale : 10 à 200 µm ; protozoaires : 1 à 600 µm."],
          },
        ],
        check: { q: "À quelle cellule une cellule de champignon ressemble-t-elle le plus, et pourquoi ?", o: ["À une cellule animale, car elle n’a pas de paroi.", "À une cellule végétale, car elle a une paroi et des vacuoles.", "À une bactérie, car elle n’a pas de noyau.", "À un virus, car elle est très petite."], a: 1, e: "Comme la cellule végétale, la cellule de mycète a une paroi et des vacuoles (mais pas de chloroplastes). Elle a un noyau : c’est une cellule eucaryote." },
      },
      {
        id: "c1f", titre: "Les bactéries", resume: "Des procaryotes de 1 à 10 µm : structure à connaître.",
        pages: [
          {
            titre: "Des êtres unicellulaires procaryotes",
            blocs: [
              "Les [[bactéries]] sont des êtres vivants [[unicellulaires]] et [[procaryotes]] : leur cellule n’a **pas de noyau**. Leur ADN, un chromosome en forme de boucle, baigne directement dans le cytoplasme.",
              "Une bactérie mesure environ **1 à 10 µm** : environ 10 fois moins qu’une cellule animale.",
              "De l’extérieur vers l’intérieur, on trouve souvent une capsule, puis la [[paroi]] et la membrane plasmique, qui entourent le cytoplasme (avec les ribosomes, le chromosome et parfois des [[plasmides]]). Des [[pili]] et un [[flagelle]] permettent de se fixer et de se déplacer.",
              "Utilise le bouton « Je m’entraîne » pour légender le schéma de mémoire.",
            ],
            visuel: { diagram: "bacterie" },
            retenir: ["Bactérie : procaryote unicellulaire, 1 à 10 µm, ADN libre dans le cytoplasme.", "Légendes : capsule, paroi, membrane plasmique, cytoplasme, chromosome (ADN), plasmide, ribosomes, pili, flagelle."],
          },
          {
            titre: "Au microscope électronique",
            blocs: [
              "Au microscope électronique, on distingue bien la forme des bactéries. Les Escherichia coli de notre intestin sont des bâtonnets d’environ 2 µm.",
              "Les bactéries ont des formes variées : bâtonnets (bacilles), sphères (coques, comme les streptocoques et les staphylocoques) ou spirales.",
            ],
            visuel: { photos: ["ecoli", "tetani"] },
            retenir: ["Formes : bacilles (bâtonnets), coques (sphères), spirilles (spirales)."],
          },
        ],
        check: { q: "Quelle structure ne trouve-t-on PAS dans une bactérie ?", o: ["Une paroi", "Un noyau", "Des ribosomes", "Un chromosome"], a: 1, e: "Une bactérie est procaryote : elle n’a pas de noyau. Son chromosome (ADN) est libre dans le cytoplasme." },
      },
      {
        id: "c1g", titre: "Les virus", resume: "Les plus petits microbes, qui ne sont pas des cellules.",
        pages: [
          {
            titre: "Pas des cellules, et pas vraiment vivants",
            blocs: [
              "Les [[virus]] sont les plus petits microbes : **10 à 100 nm** (1 nm = 10⁻⁹ m). Ils sont environ 100 fois plus petits qu’une bactérie.",
              "Ils ne sont **pas formés de cellules** : une coque de protéines, la [[capside]], entoure leur matériel génétique (ADN ou ARN). Ils n’ont pas les structures nécessaires pour vivre seuls.",
              "Pour se reproduire, un virus doit entrer dans une cellule et détourner ses structures à son profit, ce qui entraîne la mort de la cellule infectée. C’est pourquoi on ne les considère **pas comme des êtres vivants**.",
              "Ils causent de nombreuses maladies : grippe, rhume, méningites, hépatites, sida, mononucléose, varicelle, oreillons, rubéole, rougeole, poliomyélite, zona…",
            ],
            visuel: { diagram: "phage" },
            retenir: ["Virus : 10 à 100 nm, pas de cellule, une capside + un acide nucléique (ADN ou ARN).", "Il ne peut se multiplier que dans une cellule hôte : ce n’est pas un être vivant."],
          },
          {
            titre: "Des virus en action",
            blocs: [
              "Sur la première photo, de nombreux [[bactériophages]] sont fixés sur la paroi d’une bactérie : ils y injectent leur matériel génétique.",
              "Sur la seconde, de nouveaux virus VIH (en vert) sortent d’un lymphocyte qu’ils ont infecté.",
            ],
            visuel: { photos: ["phage", "vih"] },
            retenir: ["Un bactériophage infecte des bactéries ; le VIH infecte des lymphocytes."],
          },
        ],
        check: { q: "Pourquoi les virus ne sont-ils pas considérés comme des êtres vivants ?", o: ["Parce qu’ils sont trop petits.", "Parce qu’ils ne sont pas formés de cellules et ne peuvent pas se reproduire seuls.", "Parce qu’ils n’ont pas de matériel génétique.", "Parce qu’ils ne provoquent pas de maladies."], a: 1, e: "Un virus n’est pas une cellule et ne peut se multiplier qu’en détournant une cellule hôte." },
      },
      {
        id: "c1h", titre: "La multiplication des bactéries", resume: "La scissiparité et deux façons de rendre malade.",
        pages: [
          {
            titre: "La scissiparité",
            blocs: [
              "Virus et bactéries peuvent envahir très vite une blessure ou notre corps : ils [[prolifèrent]], c’est-à-dire qu’ils se multiplient en se reproduisant.",
              "Une bactérie se divise par [[scissiparité]] : la bactérie mère donne deux cellules filles. D’abord, elle **réplique son ADN** ; puis une **cloison médiane** se forme (nouvelle membrane et nouvelle paroi) ; enfin, un **étranglement** sépare les deux cellules filles.",
              "Les bactéries filles sont identiques : elles forment des colonies de [[clones]]. Le temps entre deux divisions dépend de l’espèce : environ **20 minutes** pour Escherichia coli.",
              "En 3 heures, il y a 180 ÷ 20 = 9 divisions, soit 2⁹ = **512 bactéries**. En une dizaine d’heures (30 divisions), une seule bactérie peut donner **un milliard** de descendants.",
            ],
            visuel: { diagram: "scissiparite" },
            retenir: ["Scissiparité : réplication de l’ADN → cloison médiane → étranglement → 2 cellules filles identiques.", "Après n divisions : 2ⁿ bactéries (E. coli : 1 division toutes les 20 min ; 3 h → 512)."],
          },
          {
            titre: "Comment les bactéries pathogènes rendent malade",
            blocs: [
              "**1. Par multiplication et invasion** : certaines bactéries se multiplient et envahissent peu à peu les tissus ou se disséminent. Dans les cas graves, l’infection se généralise : c’est la [[septicémie]] (sepsis). Exemple : certains streptocoques.",
              "**2. Par production de toxines** : d’autres bactéries restent dans le foyer infectieux, mais fabriquent des [[toxines]], des substances toxiques qui agissent à distance.",
              "Exemple : Clostridium tetani, la bactérie du [[tétanos]], produit une neurotoxine qui atteint le système nerveux et dérègle le contrôle des muscles : contractions involontaires et spasmes.",
            ],
            visuel: { diagram: "modes" },
            retenir: ["Deux modes d’action : invasion (→ septicémie) ou toxines qui agissent à distance (tétanos)."],
          },
        ],
        check: { q: "E. coli se divise toutes les 20 minutes. Combien de bactéries une seule bactérie donne-t-elle après 2 heures ?", o: ["12", "32", "64", "120"], a: 2, e: "2 h = 120 min ; 120 ÷ 20 = 6 divisions ; 2⁶ = 64 bactéries." },
      },
      {
        id: "c1i", titre: "La multiplication des virus", resume: "Le cycle viral en trois grandes étapes.",
        pages: [
          {
            titre: "Le cycle viral",
            blocs: [
              "Les virus sont des [[parasites intracellulaires obligatoires]] : ils ne peuvent pas se reproduire hors d’une cellule. Certains infectent beaucoup de types de cellules ; d’autres ciblent une [[cellule hôte]] précise, qu’ils reconnaissent grâce à des [[récepteurs]] de surface complémentaires.",
              "**1. Attachement, pénétration et décapsidation** : le virus détecte la cellule hôte, y pénètre, puis sa capside est détruite et son ADN ou ARN est libéré ([[décapsidation]]).",
              "**2. Expression des gènes viraux et réplication** : l’ADN de la cellule hôte est détruit ; ses structures et ses enzymes sont détournées pour copier le matériel génétique du virus.",
              "**3. Assemblage et sortie** : les composants viraux sont fabriqués et assemblés en nouveaux virus ([[virions]]) ; 100 à 200 virus sont libérés et vont parasiter de nouvelles cellules.",
            ],
            visuel: { diagram: "cycle_viral" },
            retenir: ["Cycle viral : attachement → pénétration → décapsidation → réplication (cellule détournée) → assemblage → libération de 100 à 200 virus."],
          },
        ],
        check: { q: "Pendant le cycle viral, à quoi sert la cellule hôte ?", o: ["À détruire le virus.", "À fournir les structures et les enzymes qui copient le matériel génétique viral et fabriquent de nouveaux virus.", "À produire des antibiotiques.", "À rien : le virus se multiplie seul."], a: 1, e: "Le virus détourne la machinerie de la cellule hôte, qui fabrique de nouveaux virus et finit par mourir." },
      },
      {
        id: "c1j", titre: "Antibiotiques et antiviraux", resume: "Choisir le bon médicament et éviter les résistances.",
        pages: [
          {
            titre: "Un médicament pour chaque type de microbe",
            blocs: [
              "Il est important de distinguer une infection **virale** d’une infection **bactérienne**.",
              "On traite les infections bactériennes avec des [[antibiotiques]], qui tuent les bactéries ou ralentissent leur croissance.",
              "Les [[antiviraux]] agissent contre les virus de trois façons : ils empêchent l’entrée du virus dans la cellule (certains récepteurs servent de cible), ils bloquent la copie du génome viral (la réplication), ou ils empêchent la formation des nouveaux virions ou leur sortie de la cellule.",
            ],
            visuel: { diagram: "cycle_viral", props: { antiviraux: true } },
            retenir: ["Antibiotique → bactéries ; antiviral → virus.", "3 cibles des antiviraux : entrée, réplication, formation ou sortie des virions."],
          },
          {
            titre: "Le danger des abus : les résistances",
            blocs: [
              "Les antibiotiques et les antiviraux doivent être prescrits et utilisés avec précaution : leur abus favorise les **mutants résistants** des bactéries et des virus.",
              "Dans une population de bactéries, quelques-unes sont, par hasard, [[résistantes]]. L’antibiotique tue les autres : les résistantes survivent et se multiplient.",
              "Les risques sont **individuels** (un traitement qui ne marche plus), **collectifs** (bactéries résistantes transmises aux autres, infections nosocomiales à l’hôpital) et **environnementaux** (antibiotiques donnés aux animaux d’élevage qui se retrouvent dans la chaîne alimentaire et les eaux).",
              "Les bons gestes : ne prendre un antibiotique que sur prescription, respecter la dose et la durée, ne jamais en prendre contre un rhume ou une grippe.",
            ],
            visuel: { diagram: "resistance" },
            retenir: ["L’abus d’antibiotiques sélectionne les bactéries résistantes.", "Risques individuels, collectifs (hôpital) et environnementaux (élevage, chaîne alimentaire)."],
          },
        ],
        check: { q: "Pourquoi l’abus d’antibiotiques rend-il les infections plus difficiles à soigner ?", o: ["Parce que les antibiotiques renforcent les virus.", "Parce qu’ils tuent les bactéries sensibles et laissent survivre et se multiplier les bactéries résistantes.", "Parce qu’ils détruisent les globules blancs.", "Parce qu’ils transforment les bactéries en virus."], a: 1, e: "C’est une sélection : l’antibiotique élimine les bactéries sensibles ; les résistantes survivent et deviennent majoritaires." },
      },
    ],
  },
  {
    id: "C2", n: 2, titre: "Les composants du système immunitaire", sous: "Système lymphatique · cellules du sang · leucocytes · cellules souches et hématopoïèse",
    lecons: [
      {
        id: "c2a", titre: "Sang, liquide interstitiel et lymphe", resume: "Les échanges qui renouvellent le milieu de vie des cellules.",
        pages: [
          {
            titre: "Du sang au liquide interstitiel",
            blocs: [
              "En plus du système sanguin, un autre système fait circuler des liquides et des cellules dans tout le corps et joue un rôle important dans notre défense : le [[système lymphatique]].",
              "Les cellules baignent dans le [[liquide interstitiel]]. Elles y puisent le **dioxygène** et les **nutriments** (glucose…) et y rejettent le **dioxyde de carbone** et leurs **déchets**.",
              "Sous l’effet de la pression sanguine, une partie du contenu du sang traverse la paroi des [[capillaires]] : c’est la [[filtration]]. Le plasma (eau, nutriments, dioxygène, hormones) et des globules blancs sortent et forment le liquide interstitiel.",
              "Les **globules rouges**, les **plaquettes** et les grosses protéines restent dans le sang. Le liquide interstitiel est clair et incolore ; il est composé à 90 % d’eau.",
            ],
            visuel: { diagram: "echanges" },
            retenir: ["Filtration : plasma + globules blancs sortent des capillaires → liquide interstitiel.", "Restent dans le sang : globules rouges, plaquettes, grosses protéines."],
          },
          {
            titre: "Du liquide interstitiel à la lymphe",
            blocs: [
              "Le liquide interstitiel est drainé dans des [[capillaires lymphatiques]], fermés à un bout. Canalisé, il prend alors le nom de [[lymphe]].",
              "La lymphe circule dans **un seul sens** : des capillaires lymphatiques situés dans les organes vers des vaisseaux plus gros, les [[vaisseaux lymphatiques]], dont le trajet est parallèle à celui des veines. L’ensemble forme le réseau lymphatique.",
              "Tous ces vaisseaux se rejoignent en deux gros vaisseaux, le [[canal thoracique]] et la [[grande veine lymphatique]], qui ramènent la lymphe dans le sang, au niveau des veines sous-clavières.",
              "Grâce à cette circulation entre sang, liquide interstitiel et lymphe, le liquide interstitiel garde une composition presque constante.",
            ],
            visuel: { diagram: "echanges" },
            retenir: ["Liquide interstitiel canalisé = lymphe ; elle circule dans un seul sens.", "Canal thoracique + grande veine lymphatique → veines sous-clavières."],
          },
        ],
        check: { q: "Qu’est-ce qui reste dans le sang lors de la filtration ?", o: ["L’eau et les nutriments", "Le dioxygène et les hormones", "Les globules rouges, les plaquettes et les grosses protéines", "Les globules blancs uniquement"], a: 2, e: "Le plasma et des globules blancs passent dans le liquide interstitiel ; les globules rouges, les plaquettes et les grosses protéines restent dans les capillaires." },
      },
      {
        id: "c2b", titre: "L’anatomie du système lymphatique", resume: "Vaisseaux sans pompe, organes lymphoïdes primaires et secondaires.",
        pages: [
          {
            titre: "Les éléments du système lymphatique",
            blocs: [
              "**Un réseau vasculaire sans pompe** : contrairement au système sanguin, qui a le cœur, la lymphe s’écoule lentement grâce aux contractions des muscles.",
              "**Des [[organes lymphoïdes primaires]]** : lieux de production et de maturation des globules blancs (leucocytes). Ce sont la [[moelle osseuse rouge]] et le [[thymus]].",
              "**Des [[organes lymphoïdes secondaires]]** : lieux de stockage et d’activation des globules blancs en cas d’infection. Ce sont les [[ganglions lymphatiques]], la [[rate]], les [[amygdales]], les végétations, l’appendice et les follicules lymphoïdes de l’intestin grêle.",
              "Le système lymphatique a deux grandes fonctions : **drainer** le liquide interstitiel et le ramener dans le sang ; **défendre** l’organisme contre les agents pathogènes (microbes, toxines…).",
            ],
            visuel: { diagram: "lymph" },
            retenir: ["Primaires (production, maturation) : moelle osseuse rouge, thymus.", "Secondaires (stockage, activation) : ganglions, rate, amygdales, végétations, appendice, follicules de l’intestin.", "Deux fonctions : drainer et défendre."],
          },
          {
            titre: "Une vue d’ensemble",
            blocs: [
              "Cette illustration montre le réseau des vaisseaux lymphatiques et les principaux ganglions, regroupés au cou, aux aisselles, dans l’abdomen et à l’aine.",
              "Quand une infection se déclare, les ganglions proches gonflent : les globules blancs s’y multiplient et s’y activent. C’est ce qu’on sent dans le cou pendant une angine.",
            ],
            visuel: { photos: ["lymph"] },
            retenir: ["Ganglions gonflés = signe que les défenses s’activent près d’une infection."],
          },
        ],
        check: { q: "Quels sont les deux organes lymphoïdes primaires ?", o: ["La rate et les ganglions", "La moelle osseuse rouge et le thymus", "Les amygdales et l’appendice", "Le cœur et les poumons"], a: 1, e: "Les organes lymphoïdes primaires produisent les globules blancs et les rendent capables de défendre l’organisme : moelle osseuse rouge et thymus." },
      },
      {
        id: "c2c", titre: "Les cellules du sang", resume: "Lire une analyse de sang et découvrir le rôle des leucocytes.",
        pages: [
          {
            titre: "Une analyse de sang normale",
            blocs: [
              "Le sang est composé à **55 % de plasma** et à **45 % de cellules**. On y trouve trois sortes de cellules : les [[hématies]] (globules rouges ou érythrocytes), les [[leucocytes]] (globules blancs) et les [[plaquettes]].",
              "Parmi les leucocytes, on distingue les [[granulocytes]] (ou polynucléaires) neutrophiles, éosinophiles et basophiles, les [[lymphocytes]] et les [[monocytes]].",
              "Pour savoir si une analyse est normale, on compare chaque valeur aux [[valeurs de référence]] (VR), qui varient selon le laboratoire, le sexe et l’âge. Ici, toutes les valeurs sont dans les normes : l’analyse est normale.",
            ],
            visuel: { diagram: "hemogramme" },
            retenir: ["Sang = 55 % de plasma + 45 % de cellules (hématies, leucocytes, plaquettes).", "Une valeur est normale si elle se trouve entre les valeurs de référence."],
          },
          {
            titre: "Le rôle des leucocytes",
            blocs: [
              "Les érythrocytes transportent le dioxygène et le dioxyde de carbone ; les plaquettes interviennent dans la coagulation du sang. Mais quel est le rôle des leucocytes ?",
              "Compare deux patients. Le patient 1, sans infection, a 8 600 leucocytes par mm³ : c’est normal (4 400 à 10 000). Le patient 2, qui a une **infection**, en a **14 600** par mm³ : c’est au-dessus des valeurs de référence. Les hématies et les plaquettes sont normales chez les deux.",
              "On en déduit que les leucocytes augmentent en cas d’infection : ce sont les **cellules de défense** de l’organisme.",
            ],
            visuel: { diagram: "hemogramme", props: { start: "p2" } },
            retenir: ["Infection → augmentation du nombre de leucocytes.", "Les leucocytes sont les cellules de défense de l’organisme."],
          },
        ],
        check: { q: "Une analyse indique 13 000 leucocytes par mm³ (VR : 4 400 à 10 000). Que peut-on supposer ?", o: ["Une anémie (manque de globules rouges).", "Une infection : les leucocytes, cellules de défense, sont plus nombreux.", "Un problème de coagulation.", "Rien : c’est normal."], a: 1, e: "Une valeur au-dessus des valeurs de référence indique que les défenses sont mobilisées : on soupçonne une infection." },
      },
      {
        id: "c2d", titre: "Les grands types de leucocytes", resume: "Monocytes, granulocytes, lymphocytes… et les leucocytes des tissus.",
        pages: [
          {
            titre: "Reconnaître les leucocytes",
            blocs: [
              "Les leucocytes circulent dans le sang mais aussi partout dans l’organisme, prêts à intervenir.",
              "Les plus gros ont un noyau en forme de haricot et un cytoplasme abondant ; ce sont les moins nombreux : les [[monocytes]]. Quand ils quittent le sang pour entrer dans les tissus, ils deviennent des [[macrophages]].",
              "Les plus nombreux ont un cytoplasme granuleux et un noyau lobé qui donne l’impression d’en avoir plusieurs (d’où l’ancien nom de polynucléaires) : les [[granulocytes]].",
              "Les plus petits, de la taille d’un globule rouge, ont un noyau rond et peu de cytoplasme ; ils sont les seuls à agir de manière **spécifique** selon l’agresseur : les [[lymphocytes]].",
              "Dans les tissus se trouvent aussi les [[mastocytes]] et les [[cellules dendritiques]] (cellules à ramifications). La durée de vie des leucocytes va de quelques heures (granulocytes) à plusieurs années (lymphocytes).",
            ],
            visuel: { diagram: "leucocytes" },
            retenir: ["Monocyte : le plus gros, noyau en haricot → macrophage dans les tissus.", "Granulocyte : le plus nombreux, cytoplasme granuleux, noyau lobé.", "Lymphocyte : le plus petit, noyau rond, réponse spécifique.", "Dans les tissus : macrophages, mastocytes, cellules dendritiques."],
          },
        ],
        check: { q: "Quel leucocyte, le plus petit, est le seul à agir de manière spécifique ?", o: ["Le monocyte", "Le granulocyte", "Le lymphocyte", "Le mastocyte"], a: 2, e: "Le lymphocyte est petit (taille d’un globule rouge), à noyau rond : c’est l’acteur de la réponse spécifique." },
      },
      {
        id: "c2e", titre: "Les cellules souches", resume: "Auto-renouvellement, différenciation et expérience de Till et McCulloch.",
        pages: [
          {
            titre: "Qu’est-ce qu’une cellule souche ?",
            blocs: [
              "Une [[cellule souche]] n’est pas encore spécialisée (sanguine, nerveuse, du foie…). Elle a deux propriétés : l’[[auto-renouvellement]] (elle donne deux cellules filles identiques à elle) et la [[différenciation]] (elle peut donner différents types de cellules).",
              "Selon leurs possibilités, on distingue quatre types de cellules souches. Les [[totipotentes]] donnent tous les types de cellules ; elles n’existent que chez le [[zygote]] et pendant les premières divisions de l’embryon.",
              "Les [[pluripotentes]] donnent tous les types sauf les annexes embryonnaires ; on les trouve entre le 4e et le 8e jour après la fécondation. Les [[multipotentes]] ne donnent qu’une seule lignée de cellules, selon le tissu ; elles existent chez l’embryon et chez l’adulte.",
              "Les [[unipotentes]] ne donnent qu’un seul type de cellule (par exemple, les kératinocytes ne donnent que des cellules de la peau).",
            ],
            visuel: { diagram: "souches" },
            retenir: ["Cellule souche : auto-renouvellement + différenciation.", "Totipotente > pluripotente > multipotente > unipotente."],
          },
          {
            titre: "L’expérience de Till et McCulloch (1961)",
            blocs: [
              "Comment se forment les lymphocytes ? Till et McCulloch ont travaillé sur des souris.",
              "**Observations** : des souris irradiées à dose létale meurent, car le tissu qui fabrique les cellules du sang (tissu hématopoïétique) est détruit. Des souris irradiées de la même façon, mais qui reçoivent ensuite une injection de moelle osseuse d’une souris de même lignée, survivent : toutes les lignées de cellules sanguines se reconstituent.",
              "**Conclusion** : la moelle osseuse contient des cellules souches capables de produire toutes les cellules du sang, dont les leucocytes. On les appelle cellules souches [[hématopoïétiques]].",
            ],
            visuel: { diagram: "till" },
            retenir: ["Till et McCulloch : la moelle osseuse injectée reconstitue toutes les cellules du sang → elle contient des cellules souches hématopoïétiques."],
          },
        ],
        check: { q: "Dans l’expérience de Till et McCulloch, pourquoi les souris du lot 2 survivent-elles ?", o: ["Parce qu’elles ont reçu moins de rayons.", "Parce que la moelle osseuse injectée contient des cellules souches qui reconstituent toutes les cellules du sang.", "Parce qu’on leur a donné des antibiotiques.", "Parce que leur thymus a été retiré."], a: 1, e: "Seule différence avec le lot 1 : l’injection de moelle. Elle apporte des cellules souches hématopoïétiques." },
      },
      {
        id: "c2f", titre: "L’origine des cellules du sang", resume: "L’arbre de l’hématopoïèse et la maturation des lymphocytes B et T.",
        pages: [
          {
            titre: "L’hématopoïèse",
            blocs: [
              "Toutes les cellules du sang (hématies, leucocytes, plaquettes) dérivent de cellules souches **multipotentes** de la moelle osseuse, les cellules souches hématopoïétiques.",
              "Elles donnent d’abord des cellules souches [[myéloïdes]] et [[lymphoïdes]], aux possibilités plus restreintes.",
              "Les cellules **myéloïdes** donnent les globules rouges, les plaquettes et trois catégories de globules blancs : les granulocytes, les monocytes et les mastocytes. Les monocytes se différencient à leur tour en macrophages et en cellules dendritiques.",
              "Les cellules **lymphoïdes** donnent les lymphocytes B et T.",
            ],
            visuel: { diagram: "hematopoiese" }, full: true,
            retenir: ["Myéloïdes → globules rouges, plaquettes, granulocytes, monocytes (→ macrophages, cellules dendritiques), mastocytes.", "Lymphoïdes → lymphocytes B et T."],
          },
          {
            titre: "La maturation des lymphocytes",
            blocs: [
              "Les lymphocytes B et T naissent tous dans la moelle osseuse. Seuls les **lymphocytes B** y achèvent leur [[maturation]] : « B » comme bone marrow, moelle osseuse en anglais.",
              "Les **lymphocytes T** migrent vers le **thymus** pour y mûrir : « T » comme thymus.",
              "La maturation consiste à devenir capable de défendre l’organisme : [[immunocompétent]]. Ensuite, les lymphocytes migrent vers les organes lymphoïdes secondaires, où les réponses immunitaires seront engagées.",
            ],
            visuel: { diagram: "hematopoiese" }, full: true,
            retenir: ["LB : naissance et maturation dans la moelle osseuse.", "LT : naissance dans la moelle osseuse, maturation dans le thymus.", "Puis migration vers les organes lymphoïdes secondaires."],
          },
        ],
        check: { q: "Où les lymphocytes T achèvent-ils leur maturation ?", o: ["Dans la moelle osseuse", "Dans la rate", "Dans le thymus", "Dans les ganglions"], a: 2, e: "« T » comme thymus. Les lymphocytes B, eux, mûrissent dans la moelle osseuse (bone marrow)." },
      },
    ],
  },
  {
    id: "C3", n: 3, titre: "Notion de soi, de non-soi et réponse immunitaire", sous: "Expériences de greffe · marqueurs du soi (CMH) · antigènes · réponses innée et adaptative",
    lecons: [
      {
        id: "c3a", titre: "Les expériences de greffe", resume: "Quand une greffe réussit-elle ?",
        pages: [
          {
            titre: "Quatre types de greffe",
            blocs: [
              "Une [[greffe]] consiste à transplanter un organe ou un tissu (le greffon) d’un **donneur** dans l’organisme d’un **receveur**. On a greffé de la peau chez des animaux et observé le greffon jour après jour.",
              "**Autogreffe** : donneur et receveur sont le même individu. **Isogreffe** : ce sont de vrais jumeaux. Dans les deux cas, le greffon devient rose et vascularisé, puis se confond avec les tissus au 10e jour : la greffe **réussit**.",
              "**Allogreffe** : deux individus différents de la même espèce. Après quelques jours, le greffon brunit, gonfle, rougit et saigne, puis se dessèche et se détache au 12e jour : c’est le **rejet**.",
              "**Xénogreffe** : deux espèces différentes. Le rejet est encore plus rapide (10e jour).",
            ],
            visuel: { diagram: "greffes" },
            retenir: ["Réussite : autogreffe, isogreffe.", "Rejet : allogreffe (12e jour), xénogreffe (10e jour, plus rapide)."],
          },
          {
            titre: "La condition de réussite",
            blocs: [
              "La greffe réussit seulement quand le donneur et le receveur sont **génétiquement identiques** (même individu ou vrais jumeaux).",
              "Un organe est un ensemble de tissus formés de cellules. Pour que la greffe réussisse, il faut donc que les **cellules** du greffon soient reconnues comme appartenant au receveur.",
              "Plus le donneur est différent du receveur, plus le rejet est rapide : c’est pourquoi la xénogreffe est rejetée avant l’allogreffe.",
            ],
            visuel: { diagram: "greffes" },
            retenir: ["Condition : les cellules du greffon doivent être reconnues comme « soi » par le receveur (identité génétique)."],
          },
        ],
        check: { q: "Pourquoi une isogreffe réussit-elle ?", o: ["Parce que le greffon est plus petit.", "Parce que de vrais jumeaux ont les mêmes gènes, donc les mêmes marqueurs : le greffon est reconnu comme soi.", "Parce que le receveur prend des antibiotiques.", "Parce que les deux individus sont de la même espèce."], a: 1, e: "Être de la même espèce ne suffit pas (l’allogreffe est rejetée) : il faut une identité génétique, comme chez de vrais jumeaux." },
      },
      {
        id: "c3b", titre: "Les marqueurs du soi", resume: "Le CMH, notre carte d’identité biologique.",
        pages: [
          {
            titre: "Soi et non-soi",
            blocs: [
              "L’[[immunité]] repose sur la capacité de **reconnaître** le [[soi]] et le [[non-soi]], de **tolérer** le soi et de **rejeter** le non-soi.",
              "Toutes les cellules de notre corps proviennent d’une même cellule de départ, le [[zygote]]. Sur leur membrane se trouve donc la même « carte d’identité biologique » : des molécules propres à l’individu, les [[marqueurs du soi]].",
              "Les **marqueurs majeurs** sont les molécules du complexe majeur d’histocompatibilité, le [[CMH]], appelé **HLA** chez l’humain (Human Leucocyte Antigens). Ce sont des [[glycoprotéines]] : des protéines enchâssées dans la membrane, sur lesquelles sont fixés des sucres.",
              "Leur combinaison est **unique** à chaque individu : deux personnes ont très rarement les mêmes marqueurs HLA. La compatibilité entre un donneur et un receveur n’est donc jamais de 100 %, ce qui peut entraîner le rejet d’une greffe.",
            ],
            visuel: { diagram: "soi" },
            retenir: ["Immunité : reconnaître le soi et le non-soi ; tolérer le soi, rejeter le non-soi.", "Marqueurs majeurs : CMH (HLA), glycoprotéines dont la combinaison est unique à chaque individu."],
          },
          {
            titre: "Les marqueurs mineurs",
            blocs: [
              "Les [[marqueurs mineurs]] sont toutes les autres molécules de l’organisme, comme celles des globules rouges qui déterminent les **groupes sanguins** (système ABO et Rhésus).",
              "Contrairement au CMH, ils sont **communs à plusieurs individus** : des millions de personnes sont du groupe A+.",
              "C’est pourquoi, pour une transfusion, il suffit de respecter la compatibilité des groupes sanguins, alors qu’une greffe d’organe demande de rechercher le donneur dont le HLA ressemble le plus à celui du receveur.",
            ],
            visuel: { diagram: "soi" },
            retenir: ["Marqueurs mineurs (ex. : groupes sanguins ABO, Rhésus) : communs à plusieurs individus."],
          },
        ],
        check: { q: "Quelle est la différence entre marqueurs majeurs et marqueurs mineurs ?", o: ["Les majeurs sont sur les globules rouges, les mineurs sur les autres cellules.", "Les majeurs (CMH) forment une combinaison unique à chaque individu ; les mineurs (ex. : groupes sanguins) sont communs à plusieurs individus.", "Les mineurs sont plus importants pour les greffes.", "Il n’y a pas de différence."], a: 1, e: "Le CMH est propre à chaque individu (sauf vrais jumeaux) ; les groupes sanguins sont partagés par beaucoup de personnes." },
      },
      {
        id: "c3c", titre: "Les antigènes", resume: "Les molécules du non-soi.",
        pages: [
          {
            titre: "Le non-soi : les antigènes",
            blocs: [
              "Le non-soi est formé de toutes les molécules reconnues comme étrangères et capables de déclencher une réaction immunitaire : ce sont les [[antigènes]].",
              "Ces molécules peuvent être **fixées à la surface de cellules** : bactéries, cellules infectées par un virus, cellules cancéreuses, cellules d’un greffon ou d’un autre organisme étranger.",
              "Elles peuvent aussi **circuler librement** dans les liquides de l’organisme : par exemple, les [[toxines]] bactériennes.",
            ],
            visuel: { diagram: "antigenes" },
            retenir: ["Antigène : molécule du non-soi qui déclenche une réaction immunitaire.", "Fixé sur une cellule (bactérie, cellule infectée ou cancéreuse) ou libre (toxine)."],
          },
        ],
        check: { q: "Parmi ces éléments, lequel est un antigène libre ?", o: ["Une molécule à la surface d’une bactérie", "La toxine du tétanos", "Un marqueur du CMH d’une de nos cellules", "Un globule rouge de notre groupe sanguin"], a: 1, e: "La toxine circule librement dans les liquides de l’organisme. Nos propres marqueurs font partie du soi : ce ne sont pas des antigènes pour nous." },
      },
      {
        id: "c3d", titre: "Deux types de réponse immunitaire", resume: "Innée et adaptative, en synergie.",
        pages: [
          {
            titre: "Réponse innée et réponse adaptative",
            blocs: [
              "Dans l’organisme, les leucocytes reconnaissent les antigènes et réagissent s’ils les jugent dangereux : c’est la [[réponse immunitaire]].",
              "La [[réponse innée]] existe dès la naissance : elle est permanente et prête à agir immédiatement. Elle intervient la première et joue un rôle essentiel lors d’un premier contact avec un microbe (la [[primo-infection]]). Mais ses armes ne sont pas spécifiques d’un agresseur : elle manque parfois d’efficacité. Elle fait intervenir les mastocytes, les macrophages, les cellules dendritiques et les granulocytes.",
              "La [[réponse adaptative]] est plus élaborée : **spécifique** d’un agresseur précis, elle est parfaitement ciblée et efficace. Mais elle est plus lente : elle comporte plusieurs étapes et demande au moins une dizaine de jours. Elle fait intervenir les cellules présentatrices d’antigènes et les lymphocytes B et T.",
              "Les deux réponses agissent en **synergie** : c’est pourquoi nous sommes rarement malades, alors que nous vivons entourés de micro-organismes potentiellement pathogènes.",
            ],
            visuel: { diagram: "deux_reponses" },
            table: { head: ["", "Réponse innée", "Réponse adaptative"], rows: [["Présente", "dès la naissance", "se construit après le contact"], ["Rapidité", "immédiate", "lente (≥ 10 jours)"], ["Cible", "non spécifique", "spécifique d’un agresseur"], ["Cellules", "mastocytes, macrophages, cellules dendritiques, granulocytes", "cellules présentatrices d’antigènes, lymphocytes B et T"]] },
            retenir: ["Innée : immédiate, non spécifique, dès la naissance.", "Adaptative : lente (≥ 10 jours), spécifique, lymphocytes B et T.", "Elles agissent en synergie."],
          },
        ],
        check: { q: "Quel est l’avantage principal de la réponse innée ?", o: ["Elle est spécifique d’un microbe précis.", "Elle agit immédiatement.", "Elle fait intervenir les lymphocytes B.", "Elle met dix jours à se mettre en place."], a: 1, e: "La réponse innée est prête dès la naissance et agit tout de suite ; son point faible : elle n’est pas spécifique." },
      },
    ],
  },
  {
    id: "C4", n: 4, titre: "La réponse immunitaire innée", sous: "Voies d’entrée · barrières naturelles · réaction inflammatoire · phagocytose · fièvre · médicaments",
    lecons: [
      {
        id: "c4a", titre: "Les voies d’entrée des microbes", resume: "Six modes de contamination.",
        pages: [
          {
            titre: "Comment les microbes entrent dans l’organisme",
            blocs: [
              "La réponse immunitaire innée est présente dès la naissance et ne demande aucun apprentissage : elle est **génétiquement héritée**.",
              "Avant de nous défendre, voyons comment les microbes entrent. On distingue six grandes voies de [[contamination]] : **respiratoire** (grippe), **féco-orale et alimentaire** (choléra, toxoplasmose), **sanguine** (sida, hépatites, maladies transmises par des insectes), **par traumatisme de la peau** (tétanos), **sexuelle** (sida et autres infections sexuellement transmissibles) et **fœto-maternelle**, de la mère au fœtus (toxoplasmose, rubéole).",
              "Clique sur chaque voie pour voir des exemples tirés du tableau des maladies.",
            ],
            visuel: { diagram: "voies" },
            retenir: ["6 voies : respiratoire, féco-orale/alimentaire, sanguine, cutanée (blessure), sexuelle, fœto-maternelle."],
          },
        ],
        check: { q: "Par quelle voie le tétanos contamine-t-il l’organisme ?", o: ["Respiratoire", "Alimentaire", "Par traumatisme de la peau (plaie)", "Sexuelle"], a: 2, e: "Les spores de Clostridium tetani entrent par une plaie souillée : piqûre, coupure, morsure." },
      },
      {
        id: "c4b", titre: "Les barrières naturelles", resume: "Mécaniques, biochimiques et biologiques : la première ligne de défense.",
        pages: [
          {
            titre: "Les barrières mécaniques",
            blocs: [
              "La première ligne de défense est faite d’obstacles qui empêchent les microbes d’entrer : les [[barrières naturelles]].",
              "**La peau** est le plus grand organe (15 % de la masse du corps). Son [[épiderme]], épais de 10 à 30 couches de cellules [[kératinisées]], forme une barrière physique. Les cellules sont sans cesse remplacées et la [[desquamation]] évacue les microbes.",
              "**Les [[muqueuses]]** tapissent les cavités ouvertes sur l’extérieur (voies digestives, respiratoires, urogénitales). Plus fines et fragiles que la peau, elles sécrètent un [[mucus]] visqueux qui piège les microbes, par exemple dans les bronches.",
              "**Les poils et les cils** : les poils du nez, couverts de mucus, filtrent l’air ; les [[cils]] des voies respiratoires poussent le mucus vers la gorge. La toux et les éternuements accélèrent ce nettoyage. Attention : la nicotine paralyse les cellules ciliées !",
              "**Le lavage** : larmes, urine, sécrétions vaginales, salive et sueur évacuent les microbes ; vomissements, diarrhée, toux et éternuements expulsent les pathogènes.",
            ],
            visuel: { diagram: "barrieres", props: { filter: "m" } },
            retenir: ["Barrières mécaniques : peau, muqueuses et mucus, poils et cils, lavage (larmes, salive, urine, sueur), expulsion (toux, vomissements…)."],
          },
          {
            titre: "Les barrières biochimiques",
            blocs: [
              "Des agents chimiques rendent la peau et les muqueuses très résistantes aux microbes.",
              "**Le [[lysozyme]]** est un antibiotique naturel : une [[enzyme]] qui détruit la paroi des bactéries. On le trouve dans la salive, les larmes, les sécrétions nasales, le lait maternel, la sueur et le liquide interstitiel.",
              "**L’[[acidité]]** freine de nombreux microbes, comme les champignons et les bactéries pathogènes. La sueur et le [[sébum]] donnent à la peau un **pH de 3 à 5**. L’urine et les sécrétions vaginales sont aussi légèrement acides.",
              "**Le [[suc gastrique]]**, mélange d’acide chlorhydrique, d’enzymes et de mucus, détruit beaucoup de bactéries et la plupart des toxines bactériennes.",
              "D’autres substances antimicrobiennes se trouvent dans le sperme, les sécrétions vaginales et le mucus respiratoire.",
            ],
            visuel: { diagram: "barrieres", props: { filter: "c" } },
            retenir: ["Barrières biochimiques : lysozyme, acidité (peau pH 3 à 5, urine, vagin), suc gastrique, substances antimicrobiennes."],
          },
          {
            titre: "Les barrières biologiques",
            blocs: [
              "Des micro-organismes **non pathogènes** (notamment certains staphylocoques et streptocoques) vivent à la surface de la peau et des muqueuses (vagin, intestin…), où ils sont bien adaptés.",
              "Ils nous protègent : les pathogènes ne parviennent pas à entrer en compétition avec eux pour coloniser ces milieux. Certaines bactéries produisent même des [[bactériocines]], qui freinent la croissance des germes pathogènes.",
              "Ils forment avec nous une [[flore commensale]] : chacun profite de l’autre, sans lui nuire.",
              "C’est pourquoi un traitement antibiotique, qui détruit aussi ces bonnes bactéries, peut favoriser une mycose ou une diarrhée.",
            ],
            visuel: { diagram: "barrieres", props: { filter: "b" } },
            retenir: ["Barrière biologique : la flore commensale occupe la place des pathogènes et produit des bactériocines."],
          },
        ],
        check: { q: "Le lysozyme des larmes est une barrière…", o: ["mécanique", "biochimique", "biologique", "adaptative"], a: 1, e: "Le lysozyme est une enzyme qui détruit la paroi des bactéries : c’est une barrière chimique (biochimique). Le lavage par les larmes, lui, est une barrière mécanique." },
      },
      {
        id: "c4c", titre: "La réaction inflammatoire", resume: "Rougeur, chaleur, gonflement, douleur : la deuxième ligne de défense.",
        pages: [
          {
            titre: "Mise en situation et les quatre signes",
            blocs: [
              "Ton petit frère s’est blessé en roller. Quelques jours plus tard, sa plaie est **gonflée**, **rouge**, elle lui fait **mal** et du pus s’en écoule. Le médecin nettoie la plaie et prescrit un anti-inflammatoire. « Pourquoi un médicament, puisque je ne suis pas malade ? »",
              "Quand les barrières naturelles sont franchies, la [[réaction inflammatoire]] forme la **deuxième ligne de défense**. Présente dès la naissance, elle est **stéréotypée** et constante dans le temps : elle est la même quel que soit le microbe. C’est une réponse **non spécifique**.",
              "Elle est locale et brève, mais elle peut se généraliser et devenir chronique.",
              "Ses quatre manifestations sont la **rougeur**, la **chaleur**, le **gonflement** et la **douleur**. Clique sur chacune pour voir son explication.",
            ],
            visuel: { diagram: "inflammation" },
            retenir: ["Réaction inflammatoire : 2e ligne de défense, innée, non spécifique.", "4 signes : rougeur, chaleur, gonflement, douleur."],
          },
          {
            titre: "Le déroulement, étape par étape",
            blocs: [
              "**1.** Le clou blesse la peau : des bactéries pathogènes pénètrent dans les tissus. Des [[cellules sentinelles]] y résident : mastocytes, macrophages et cellules dendritiques. Elles reconnaissent les microbes comme non-soi et dangereux, et même leur type (virus, bactérie, mycète…).",
              "**2. L’alerte chimique** : les sentinelles libèrent des [[médiateurs chimiques]] (des cytokines, dont l’[[histamine]]).",
              "**3.** Ces médiateurs dilatent les vaisseaux sanguins proches : c’est la [[vasodilatation]]. Plus de sang arrive : rougeur et chaleur (la température locale peut monter d’environ 1 °C).",
              "**4.** Les capillaires deviennent plus [[perméables]] : le plasma et des leucocytes (monocytes, granulocytes) en sortent, c’est la [[diapédèse]]. Le gonflement ([[œdème]]) comprime les nerfs : douleur.",
              "**5.** Les médiateurs attirent des phagocytes en renfort (macrophages, granulocytes, cellules dendritiques), qui détruisent les microbes par [[phagocytose]].",
            ],
            visuel: { diagram: "inflammation" },
            retenir: ["Sentinelles → médiateurs (histamine) → vasodilatation (rougeur, chaleur) → diapédèse + œdème (gonflement, douleur) → phagocytose."],
          },
          {
            titre: "Expliquer à ton petit frère",
            blocs: [
              "Voici une réponse possible : « Quand tu es tombé, ta peau s’est ouverte et des bactéries sont entrées. Ton corps s’est défendu : c’est la réaction inflammatoire. Des cellules de garde ont donné l’alerte avec des messagers chimiques. Tes vaisseaux sanguins se sont élargis : ta plaie est devenue rouge et chaude. Du liquide et des globules blancs sont sortis des vaisseaux : ta plaie a gonflé, ce qui appuie sur les nerfs et fait mal. Les globules blancs mangent les bactéries ; le pus, ce sont des globules blancs morts et des bactéries. »",
              "« Tu n’es pas malade, mais ton corps se défend. L’anti-inflammatoire diminue la rougeur, le gonflement et la douleur ; c’est surtout le nettoyage de la plaie qui élimine les bactéries. »",
              "Le [[pus]] est le mélange de globules blancs morts ou affaiblis, de cellules mortes de l’épiderme et de microbes.",
            ],
            visuel: { diagram: "inflammation" },
            retenir: ["Pus = globules blancs morts ou affaiblis + cellules mortes + microbes.", "L’anti-inflammatoire soulage les signes ; il ne tue pas les bactéries."],
          },
        ],
        check: { q: "Quelle est la cause du gonflement lors de l’inflammation ?", o: ["La multiplication des bactéries", "La sortie du plasma des capillaires devenus plus perméables (œdème)", "La fièvre", "La destruction des globules rouges"], a: 1, e: "Les médiateurs rendent les capillaires plus perméables : le plasma sort et s’accumule dans le tissu, c’est l’œdème, qui comprime aussi les nerfs (douleur)." },
      },
      {
        id: "c4d", titre: "La phagocytose", resume: "Adhésion, ingestion, digestion, rejet.",
        pages: [
          {
            titre: "Les étapes de la phagocytose",
            blocs: [
              "La [[phagocytose]] est l’ingestion et la destruction de microbes, de particules étrangères ou de débris de cellules par un [[phagocyte]].",
              "**a) Adhésion** : l’élément étranger se colle à la membrane du phagocyte, qui possède des récepteurs reconnaissant la plupart des micro-organismes.",
              "**b) Ingestion** : la cellule se déforme et envoie des prolongements de cytoplasme, les [[pseudopodes]], qui englobent l’élément étranger dans une vésicule, le [[phagosome]].",
              "**c) Digestion** : le phagosome fusionne avec un [[lysosome]], petite vésicule riche en enzymes digestives, et devient un [[phagolysosome]] : le microbe est digéré.",
              "**d) Rejet des déchets** : les restes sont rejetés hors de la cellule par [[exocytose]].",
            ],
            visuel: { diagram: "phagocytose" },
            retenir: ["Phagocytose : adhésion → ingestion (pseudopodes, phagosome) → digestion (lysosome → phagolysosome) → rejet (exocytose)."],
          },
          {
            titre: "Une phagocytose photographiée",
            blocs: [
              "Cette image au microscope électronique à balayage montre un granulocyte neutrophile (en jaune) en train d’englober des bactéries (en orange).",
              "On voit bien les pseudopodes qui s’étendent autour des bactéries.",
            ],
            visuel: { photos: ["phagocytose"] },
            retenir: ["Les granulocytes et les macrophages sont les principaux phagocytes."],
          },
        ],
        check: { q: "Comment s’appelle la vésicule formée par la fusion du phagosome et d’un lysosome ?", o: ["Un pseudopode", "Un phagolysosome", "Un ribosome", "Une vacuole"], a: 1, e: "Phagosome + lysosome = phagolysosome : les enzymes digestives du lysosome y détruisent le microbe." },
      },
      {
        id: "c4e", titre: "La fièvre", resume: "Une défense utile… jusqu’à un certain point.",
        pages: [
          {
            titre: "Qu’est-ce que la fièvre ? Quel est son rôle ?",
            blocs: [
              "Certains médiateurs, les [[pyrogènes endogènes]], libérés par les cellules endommagées et les cellules de défense, alertent l’[[hypothalamus]], la zone du cerveau qui règle la température du corps. La température générale augmente : c’est la [[fièvre]].",
              "La fièvre est **bénéfique** : elle augmente la fréquence cardiaque et la vitesse de circulation du sang (plus de défenseurs sur place) ; elle facilite la phagocytose et augmente la production d’anticorps ; elle freine la croissance des microbes ; elle accélère la réparation des lésions.",
              "Mais une fièvre **élevée (41 °C) ou prolongée** est nocive, voire mortelle : elle détruit certaines enzymes indispensables au fonctionnement du corps ([[dénaturation]]).",
            ],
            visuel: { diagram: "fievre" },
            retenir: ["Pyrogènes endogènes → hypothalamus → hausse de la température.", "4 effets utiles : circulation plus rapide, phagocytose et anticorps renforcés, microbes freinés, réparation accélérée.", "Danger : 41 °C ou fièvre prolongée (enzymes dénaturées)."],
          },
        ],
        check: { q: "Pourquoi une fièvre de 41 °C est-elle dangereuse ?", o: ["Parce qu’elle favorise la multiplication des bactéries.", "Parce qu’elle dénature des enzymes indispensables au fonctionnement du corps.", "Parce qu’elle arrête la circulation du sang.", "Parce qu’elle détruit le thymus."], a: 1, e: "La chaleur excessive déforme (dénature) les enzymes, qui ne peuvent plus fonctionner." },
      },
      {
        id: "c4f", titre: "Antalgiques et anti-inflammatoires", resume: "Soulager les symptômes quand l’inflammation devient invalidante.",
        pages: [
          {
            titre: "Deux familles de médicaments",
            blocs: [
              "Si l’inflammation se prolonge anormalement ([[inflammation chronique]]), elle peut abîmer les tissus et les organes. Des médicaments aident à en limiter les symptômes.",
              "Les [[antalgiques]] (ou analgésiques) atténuent ou suppriment la **douleur**. Les antalgiques **non opiacés** sont destinés aux douleurs légères à modérées : aspirine, paracétamol (Dafalgan, Doliprane), ibuprofène (Nurofen, Brufen, Spidifen).",
              "Les antalgiques **[[opiacés]]**, issus de l’opium, agissent sur les récepteurs aux opiacés. Les faibles (codéine, tramadol) sont pour les douleurs modérées ou sévères ; les forts (morphine, fentanyl) sont réservés aux douleurs intenses qui résistent aux autres antalgiques. Ils rendent facilement et rapidement **dépendant**.",
              "Les [[anti-inflammatoires]] (aspirine, ibuprofène) empêchent la fabrication de certains médiateurs chimiques de l’inflammation : ils limitent la vasodilatation, la douleur et la chaleur. Beaucoup d’antalgiques non opiacés sont aussi anti-inflammatoires.",
            ],
            visuel: { diagram: "medicaments" },
            retenir: ["Antalgique : contre la douleur (non opiacés ; opiacés faibles ou forts, risque de dépendance).", "Anti-inflammatoire : bloque des médiateurs de l’inflammation (aspirine, ibuprofène).", "Antibiotique / antiviral : contre la cause (le microbe)."],
          },
          {
            titre: "Comparer antalgique, anti-inflammatoire et antibiotique",
            blocs: [
              "Ces trois médicaments n’agissent pas au même niveau. L’**antalgique** agit sur la douleur. L’**anti-inflammatoire** agit sur la réaction inflammatoire (rougeur, chaleur, gonflement, douleur). L’**antibiotique** agit sur la cause : les bactéries.",
              "Pour la plaie infectée de ton frère, un antalgique soulagerait seulement la douleur ; un anti-inflammatoire limite les quatre signes ; seul un antibiotique (si le médecin le juge nécessaire) s’attaque aux bactéries.",
              "**Pour en savoir plus** : depuis 2016, des surdoses de fentanyl, un opiacé fort, ont causé la mort de plusieurs célébrités (Prince, Tom Petty, Lil Peep, Dolores O’Riordan). Ces médicaments ne se prennent que sur prescription et sous surveillance.",
            ],
            table: { head: ["Médicament", "Agit sur…", "Exemples"], rows: [["Antalgique", "la douleur (symptôme)", "paracétamol ; codéine, morphine (opiacés)"], ["Anti-inflammatoire", "les médiateurs de l’inflammation (symptômes)", "aspirine, ibuprofène"], ["Antibiotique", "les bactéries (cause)", "amoxicilline"], ["Antiviral", "les virus (cause)", "traitements contre le VIH"]] },
            retenir: ["Antalgique et anti-inflammatoire soulagent ; antibiotique et antiviral soignent la cause."],
          },
        ],
        check: { q: "Quel médicament est à la fois antalgique et anti-inflammatoire ?", o: ["Le paracétamol", "L’ibuprofène", "La morphine", "L’amoxicilline"], a: 1, e: "L’ibuprofène (comme l’aspirine) soulage la douleur et bloque des médiateurs de l’inflammation. La morphine est un antalgique opiacé ; l’amoxicilline est un antibiotique." },
      },
      {
        id: "c4g", titre: "Synthèse : les lignes de défense", resume: "Toute l’immunité innée en un schéma.",
        pages: [
          {
            titre: "Comment l’organisme se protège",
            blocs: [
              "Face à une agression du milieu extérieur (une écharde, une piqûre de rosier, un virus de la grippe…), l’organisme se défend en plusieurs lignes.",
              "**1re ligne : les barrières naturelles** (mécaniques, biochimiques, biologiques) empêchent les microbes d’entrer.",
              "**2e ligne : la réaction inflammatoire**, innée et non spécifique, se déclenche si les barrières sont franchies : sentinelles, médiateurs, vasodilatation, diapédèse, phagocytose, et parfois fièvre.",
              "**3e ligne : la réponse adaptative**, spécifique, prend le relais si l’infection persiste. Elle fera l’objet de la suite du cours.",
            ],
            visuel: { diagram: "defense" },
            retenir: ["Barrières → réaction inflammatoire (+ phagocytose, fièvre) → réponse adaptative."],
          },
        ],
        check: { q: "Dans quel ordre les défenses interviennent-elles ?", o: ["Réponse adaptative, barrières, inflammation", "Inflammation, barrières, réponse adaptative", "Barrières, inflammation, réponse adaptative", "Barrières, réponse adaptative, inflammation"], a: 2, e: "Les barrières empêchent l’entrée ; si elles sont franchies, l’inflammation agit immédiatement ; la réponse adaptative, plus lente, vient ensuite." },
      },
    ],
  },
  {
    id: "C7", n: 7, titre: "La vaccination et la sérothérapie", sous: "Mémoire immunitaire · vaccins classiques, à ARN messager et à vecteur viral · immunité collective · sérum · plasma de convalescent · sérovaccination",
    lecons: [
      {
        id: "c7a", titre: "La vaccination et la mémoire immunitaire", resume: "Pourquoi un vaccin protège pendant des années.",
        pages: [
          {
            titre: "Qu’est-ce que la vaccination ?",
            blocs: [
              "La [[vaccination]] est une technique **préventive** : on injecte une préparation, le [[vaccin]], qui contient des microbes, des morceaux de microbes ou des [[toxines]] **rendus inoffensifs**.",
              "Ces [[antigènes]] ne rendent pas malade, mais ils déclenchent la [[réponse immunitaire adaptative|adaptative]] : l’organisme produit des [[anticorps]] spécifiques et, surtout, il installe une [[mémoire immunitaire]].",
              "Au **premier contact** avec un antigène, les anticorps n’apparaissent qu’après **environ une semaine** : c’est la [[réponse primaire]]. Lors d’un **nouveau contact**, la réaction est **plus rapide et plus forte** grâce aux [[cellules mémoire]] : c’est la [[réponse secondaire]].",
              "Avance pas à pas dans le graphique pour voir les deux réponses.",
            ],
            visuel: { diagram: "memoire" },
            retenir: ["Vaccination = injection préventive d’antigènes rendus inoffensifs → anticorps spécifiques + mémoire immunitaire.", "2e contact : réponse secondaire plus rapide, plus forte, plus durable."],
          },
          {
            titre: "Pourquoi faut-il des rappels ?",
            blocs: [
              "Le taux d’anticorps **diminue avec le temps**. Pour certains vaccins, la protection devient insuffisante : un [[rappel]] (une nouvelle dose) est alors nécessaire.",
              "Chaque rappel provoque une réponse secondaire : le taux d’anticorps remonte haut et longtemps, et de nouvelles cellules mémoire se forment.",
              "**Exemple** : contre le tétanos, en Belgique, un rappel est recommandé **tous les 10 ans** chez toute personne de plus de 15 ans.",
            ],
            visuel: { diagram: "memoire" },
            retenir: ["Le rappel relance une réponse secondaire : il « rafraîchit » la protection quand les anticorps ont diminué."],
          },
        ],
        check: { q: "Pourquoi une personne vaccinée ne tombe-t-elle pas malade quand elle rencontre le vrai microbe ?", o: ["Le vaccin tue tous les microbes du corps pendant des années", "Ses cellules mémoire déclenchent une réponse secondaire rapide et forte", "Le vaccin rend la peau imperméable aux microbes", "Elle reçoit des anticorps tout prêts à chaque contact"], a: 1, e: "Grâce aux lymphocytes B et T mémoire formés après la vaccination, la réponse secondaire élimine le microbe avant qu’il ne rende malade." },
      },
      {
        id: "c7b", titre: "Comment fonctionne un vaccin classique", resume: "Des antigènes inoffensifs pour entraîner le système immunitaire.",
        pages: [
          {
            titre: "Les étapes d’un vaccin classique",
            blocs: [
              "**1. Récupérer l’antigène** : soit l’agresseur entier, **tué** ([[inactivé]]) ou **affaibli** ([[atténué]]), soit **un morceau de l’agresseur** qui porte ses antigènes, soit sa toxine rendue inoffensive (une [[anatoxine]]).",
              "**2. Préparer le vaccin** : on ajoute souvent des [[adjuvants]], qui renforcent la réaction de l’organisme.",
              "**3. Injecter le vaccin.**",
              "**4. Laisser l’organisme réagir** : la réponse innée donne l’alerte, puis la réponse adaptative fabrique des anticorps et des **lymphocytes B et T mémoire**.",
            ],
            visuel: { diagram: "vaccin_classique" },
            retenir: ["Antigène inoffensif (+ adjuvant) → injection → réponse adaptative → anticorps + LB et LT mémoire."],
          },
          {
            titre: "Les grandes familles de vaccins",
            blocs: [
              "Il existe plusieurs sortes de vaccins, mais **tous ont le même but** : présenter un antigène au système immunitaire sans provoquer la maladie.",
              "Les vaccins **vivants atténués** donnent une protection forte et longue, mais ne conviennent pas aux personnes dont l’immunité est très affaiblie. Les vaccins **inactivés**, **sous-unitaires** et les **anatoxines** demandent souvent plusieurs doses et des rappels.",
              "**Les vaccins que tu connais peut-être** : Covid-19, tétanos, diphtérie, coqueluche, polio, rougeole, oreillons, rubéole, grippe, méningite C, hépatite B, papillomavirus (HPV)…",
            ],
            visuel: { diagram: "types_vaccins" },
            full: true,
            retenir: ["Vivant atténué · inactivé · anatoxine · sous-unitaire · ARN messager · vecteur viral : un même but, présenter un antigène sans rendre malade."],
          },
        ],
        check: { q: "À quoi servent les adjuvants ajoutés à un vaccin ?", o: ["À tuer le microbe dans le vaccin", "À renforcer la réaction immunitaire au vaccin", "À remplacer les anticorps", "À conserver le vaccin au froid"], a: 1, e: "Les adjuvants stimulent la réaction de l’organisme : la réponse immunitaire au vaccin est plus forte." },
      },
      {
        id: "c7c", titre: "Les vaccins à ARN messager et à vecteur viral", resume: "L’exemple des vaccins contre la Covid-19.",
        pages: [
          {
            titre: "Faire fabriquer l’antigène par nos cellules",
            blocs: [
              "Ces vaccins n’apportent pas l’antigène lui-même, mais **les instructions pour le fabriquer** : le [[gène]] de la [[protéine Spike]]. C’est cette protéine qui permet au coronavirus SARS-CoV-2 d’entrer dans nos cellules et de s’y multiplier.",
              "**Vaccin à [[ARN messager]]** (Pfizer-BioNTech, Moderna) : l’ARNm, enfermé dans une enveloppe de lipides, entre dans les cellules proches du point d’injection et **reste dans le cytoplasme**. La cellule le lit et fabrique des protéines Spike, puis l’ARNm est détruit.",
              "**Vaccin à [[vecteur viral]]** (AstraZeneca, Janssen) : un virus rendu inoffensif transporte le gène de Spike. Son [[ADN]] **entre dans le noyau**, y est transcrit en ARN, puis traduit dans le cytoplasme en protéines Spike.",
              "Dans les deux cas, les protéines Spike, **inoffensives**, activent le système immunitaire. **Ni l’ARNm ni l’ADN du vecteur ne modifient le génome** de la cellule.",
            ],
            visuel: { diagram: "arnm_vecteur" },
            retenir: ["ARNm : reste dans le cytoplasme. Vecteur viral : son ADN entre dans le noyau.", "Les deux font fabriquer la protéine Spike, qui active la réponse immunitaire ; le génome n’est pas modifié."],
          },
        ],
        check: { q: "Quelle différence entre un vaccin à ARN messager et un vaccin à vecteur viral ?", o: ["Seul le vaccin à ARNm contient le gène de la protéine Spike", "L’ARNm reste dans le cytoplasme, alors que l’ADN du vecteur entre dans le noyau", "Le vaccin à vecteur viral contient le vrai coronavirus", "L’ARNm modifie l’ADN de la cellule"], a: 1, e: "Les deux apportent le gène de Spike, mais l’ARNm est lu directement dans le cytoplasme, alors que l’ADN du vecteur doit d’abord être transcrit dans le noyau." },
      },
      {
        id: "c7d", titre: "Vacciner pour soi et pour les autres", resume: "Vaccins obligatoires, recommandés et immunité collective.",
        pages: [
          {
            titre: "Une nécessité collective",
            blocs: [
              "Les maladies infectieuses sont souvent **contagieuses**. Quand une grande partie de la population est vaccinée, le microbe ne trouve plus assez de personnes à infecter et l’épidémie s’arrête : c’est l’[[immunité collective]].",
              "Elle protège aussi les personnes **qui ne peuvent pas être vaccinées** : nouveau-nés, personnes très malades ou dont l’immunité est affaiblie.",
              "Lance la simulation avec une faible [[couverture vaccinale]], puis augmente-la : observe à partir de quel pourcentage l’épidémie s’éteint d’elle-même.",
            ],
            visuel: { diagram: "collective" },
            retenir: ["Immunité collective : si assez de personnes sont vaccinées, le microbe circule peu, ce qui protège aussi les personnes non vaccinées."],
          },
          {
            titre: "Obligatoires, réglementés ou recommandés",
            blocs: [
              "Pour des maladies graves, **certains vaccins sont obligatoires**. La liste dépend du pays et change avec le temps.",
              "**En Belgique**, seul le vaccin contre la **poliomyélite** est légalement obligatoire ; les autres vaccins du calendrier de la Fédération Wallonie-Bruxelles sont fortement recommandés et gratuits, et certains sont exigés pour fréquenter un milieu d’accueil de la petite enfance.",
              "**Au Maroc**, le Programme national d’immunisation (PNI) offre gratuitement les vaccins du calendrier national contre une douzaine de maladies : tuberculose (BCG), poliomyélite, diphtérie, tétanos, coqueluche, hépatite B, Haemophilus influenzae b, rotavirus, pneumocoque, rougeole, rubéole et papillomavirus (HPV).",
              "D’autres vaccins sont **imposés dans certaines situations** (hépatite B pour certaines professions de santé, vaccins exigés pour entrer dans certains pays…) ou simplement **conseillés**, chez nous ou lors de voyages.",
            ],
            table: { head: ["Statut", "Exemples"], rows: [["Obligatoire", "Poliomyélite (Belgique)"], ["Réglementé (profession, milieu d’accueil, voyage)", "Hépatite B (soignants), fièvre jaune (certains pays)"], ["Recommandé", "Tétanos, diphtérie, coqueluche, rougeole-oreillons-rubéole, HPV, grippe…"]] },
            retenir: ["Vacciner protège la personne vaccinée et les autres : c’est pourquoi certains vaccins sont obligatoires ou réglementés."],
            note: "Sources : Sécurité sociale belge et ONE (vaccin polio seul obligatoire en Belgique) ; ministère de la Santé du Maroc (PNI, Semaine de la vaccination 2026).",
          },
        ],
        check: { q: "Un bébé de 2 mois ne peut pas encore être vacciné contre la rougeole. Qu’est-ce qui le protège le mieux ?", o: ["Des antibiotiques en continu", "Une forte couverture vaccinale autour de lui (immunité collective)", "Rester au chaud", "Une injection de vaccin contre la grippe"], a: 1, e: "Si presque toutes les personnes autour de lui sont vaccinées, le virus ne circule pas et ne peut pas l’atteindre." },
      },
      {
        id: "c7e", titre: "La sérothérapie", resume: "Des anticorps tout prêts, quand il faut agir tout de suite.",
        pages: [
          {
            titre: "Injecter des anticorps tout prêts",
            blocs: [
              "Lorsqu’une maladie est **déclarée**, il est **trop tard pour vacciner** : la réponse adaptative mettrait des semaines à se mettre en place.",
              "On injecte alors au malade un **concentré d’anticorps « tout prêts »**, extrait de plasma : le [[sérum]]. Il est **spécifique** de l’antigène responsable de la maladie. C’est la [[sérothérapie]].",
              "L’[[immunité passive]] obtenue est **immédiate mais temporaire** : les anticorps du sérum disparaissent en quelques semaines, et l’organisme n’a fabriqué ni anticorps ni cellules mémoire. La sérothérapie **ne remplace donc pas** la vaccination, qui donne une [[immunité active]] et durable.",
              "Compare les deux courbes en cochant et décochant chaque traitement.",
            ],
            visuel: { diagram: "active_passive" },
            retenir: ["Sérum = concentré d’anticorps spécifiques, extrait de plasma.", "Sérothérapie : immunité passive, immédiate mais temporaire, curative. Vaccination : immunité active, lente mais durable, préventive."],
          },
          {
            titre: "Le cas particulier de la rage",
            blocs: [
              "La [[rage]] est une exception : on peut vacciner **après** la morsure d’un animal suspect. Le virus progresse lentement le long des nerfs vers le cerveau, ce qui laisse au vaccin le temps d’agir avant les premiers symptômes.",
              "Pour les morsures les plus graves, le médecin associe au vaccin un **sérum antirabique** : les anticorps du sérum protègent tout de suite, en attendant que le vaccin fasse effet.",
              "Une fois les symptômes apparus, la rage est presque toujours mortelle : il faut consulter **immédiatement** après une morsure, une griffure ou un léchage sur une plaie par un animal suspect. La rage du chien est encore présente au Maroc.",
            ],
            visuel: { diagram: "active_passive" },
            retenir: ["Rage : vaccination possible après la morsure (incubation longue), avec un sérum pour les expositions graves."],
            note: "Sources : Institut Pasteur (prophylaxie post-exposition de la rage) ; Vidal (rage canine endémique au Maroc).",
          },
        ],
        check: { q: "Pourquoi la sérothérapie n’assure-t-elle pas une protection à long terme ?", o: ["Parce que le sérum contient des microbes affaiblis", "Parce que les anticorps injectés disparaissent et qu’aucune cellule mémoire n’est formée", "Parce que le sérum est éliminé par la fièvre", "Parce que le sérum ne contient pas d’anticorps"], a: 1, e: "L’organisme n’a rien fabriqué lui-même : les anticorps étrangers sont dégradés en quelques semaines et il n’y a pas de mémoire immunitaire." },
      },
      {
        id: "c7f", titre: "Le plasma de convalescent", resume: "Un exemple de sérothérapie contre la Covid-19.",
        pages: [
          {
            titre: "Soigner avec le plasma des personnes guéries",
            blocs: [
              "Une personne infectée par un nouveau virus n’a pas d’anticorps au départ. Son système immunitaire en fabrique peu à peu : elle guérit grâce à une **immunité active**. On dit qu’elle est [[convalescente]].",
              "Son [[plasma]], la partie liquide du sang, contient alors des anticorps spécifiques du virus. Par une [[transfusion]], on peut le donner à un autre malade infecté par le même virus : celui-ci bénéficie d’une **immunité passive**.",
              "Au début de la pandémie de Covid-19, ces recherches semblaient prometteuses. Le grand essai britannique **RECOVERY** (plus de 11 000 patients hospitalisés, publié en 2021) n’a toutefois montré **aucune baisse de la mortalité** avec le plasma de convalescent. Aujourd’hui, la vaccination reste le meilleur moyen de se protéger.",
            ],
            visuel: { diagram: "plasma" },
            retenir: ["Plasma de convalescent = anticorps d’une personne guérie (immunité active) transfusés à un malade (immunité passive)."],
            note: "Source : RECOVERY Collaborative Group, The Lancet, mai 2021.",
          },
        ],
        check: { q: "Le malade qui reçoit le plasma d’une personne guérie bénéficie…", o: ["d’une immunité active, car il fabrique ses anticorps", "d’une immunité passive, car il reçoit des anticorps tout prêts", "d’une vaccination", "d’une greffe de moelle osseuse"], a: 1, e: "Les anticorps ont été fabriqués par une autre personne : l’immunité du receveur est passive (et temporaire)." },
      },
      {
        id: "c7g", titre: "Un exemple de sérovaccination : le tétanos", resume: "Sérum et vaccin en même temps, en urgence.",
        pages: [
          {
            titre: "Le tétanos, une maladie grave",
            blocs: [
              "Le [[tétanos]] est une maladie infectieuse grave : selon le cours, **40 à 50 %** des personnes infectées en meurent. Elle se développe quand une blessure est contaminée par la bactérie **Clostridium tetani**, présente dans les objets rouillés, mais aussi dans la terre, la poussière, les détritus de rue et les excréments.",
              "Le tétanos tue encore des dizaines de milliers de personnes par an dans le monde, surtout dans les pays où la vaccination est insuffisante. Une grande partie de ces décès concerne le **tétanos néonatal** (le bébé est infecté à la naissance) et le tétanos maternel.",
              "En Belgique, la vaccination est généralisée depuis **1959** et un rappel est recommandé **tous les 10 ans** après 15 ans. La maladie ne s’observe plus qu’occasionnellement, surtout chez des personnes âgées qui ont oublié leurs rappels : près de la moitié des plus de 50 ans ne sont plus couverts.",
            ],
            visuel: { photos: ["tetani"] },
            retenir: ["Tétanos : bactérie Clostridium tetani, entrée par une plaie souillée ; prévention par la vaccination et des rappels tous les 10 ans."],
            note: "Le cours cite 213 000 décès par an (Planetoscope, 2021). Les estimations récentes sont plus basses : environ 35 000 décès en 2019 (Global Burden of Disease, cité par le Manuel MSD) et environ 25 000 nouveau-nés morts du tétanos néonatal en 2018 (OMS).",
          },
          {
            titre: "La sérovaccination antitétanique",
            blocs: [
              "Une personne qui n’est plus couverte par le vaccin se blesse en jardinant. Le médecin pratique une [[sérovaccination]] : il injecte, **à deux endroits du corps**, un **sérum antitétanique** et un **vaccin antitétanique**. Deux injections de **vaccin seul** suivent **après 4 et après 8 semaines**.",
              "Le **sérum** apporte des [[antitoxines]] (anticorps contre la toxine tétanique) : la protection est **immédiate**, mais les anticorps du sérum disparaissent en **environ 3 semaines**.",
              "Le **vaccin** contient l’**anatoxine** tétanique : l’organisme fabrique lui-même ses anticorps. Ils augmentent **lentement** pendant les premières semaines, puis **beaucoup plus vite et plus fort** après chaque rappel (réponse secondaire).",
              "Déplace le curseur : à chaque semaine, la personne reste protégée, d’abord grâce au sérum, puis grâce à ses propres anticorps.",
            ],
            visuel: { diagram: "serovaccination" },
            retenir: ["Sérovaccination = sérum (protection immédiate, temporaire) + vaccin (protection lente, durable). Les deux se relaient : aucune période sans protection."],
          },
        ],
        check: { q: "Pourquoi injecte-t-on à la fois un sérum et un vaccin à un blessé non vacciné contre le tétanos ?", o: ["Pour doubler la dose d’antigène", "Le sérum protège tout de suite pendant que le vaccin met en place une protection durable", "Le vaccin empêche le sérum d’être rejeté", "Le sérum tue la bactérie et le vaccin soigne la plaie"], a: 1, e: "Le sérum couvre les premières semaines (immunité passive) ; le vaccin, plus lent, prend le relais et installe la mémoire (immunité active)." },
      },
    ],
  },
];

export const ALL_LESSONS = COURS.flatMap(p => p.lecons.map(l => ({ ...l, part: p.id, partN: p.n })));
