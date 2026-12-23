// Cours découpé en pages courtes (segmentation), texte + schéma côte à côte (contiguïté),
// termes du glossaire signalés [[…]] (clic = définition), formules entre accolades {…},
// une question de récupération à la fin de chaque leçon. Visuel : { diagram: id, props } ou { photos: [clés] }.
// D’après le manuel de chimie de 5e (UAA7 « Les équilibres chimiques », chapitre 2, p. 140 à 150).

export const COURS = [
  {
    id: "P1", n: 1, titre: "Les réactions spontanées", sous: "Prérequis sur l’énergie · cinq expériences · définition",
    lecons: [
      {
        id: "p1a", titre: "Ce que tu dois déjà savoir", resume: "Exothermique, endothermique, ΔH, états physiques, coefficients.",
        pages: [
          {
            titre: "Pourquoi ce chapitre ?",
            blocs: [
              "Au chapitre 1, tu as vu que certaines réactions sont [[complètes|complete]] (un réactif disparaît totalement) et d’autres [[incomplètes|incomplete]] : elles aboutissent à un [[état d’équilibre dynamique|equilibre]].",
              "Mais comment **prévoir**, avant l’expérience, ce que fera une réaction ? Pour y arriver, il faut d’abord trouver les **facteurs** qui doivent être réunis pour qu’une réaction ait lieu toute seule.",
              "Ce chapitre suit donc trois étapes : 1) observer cinq réactions ; 2) découvrir les deux [[facteurs de spontanéité|facteur_s]], l’énergie et le désordre ; 3) utiliser ces deux facteurs pour prévoir si une réaction est complète, incomplète ou impossible.",
            ],
            visuel: { diagram: "arbre" },
            retenir: ["Objectif du chapitre : prévoir si une réaction est spontanée, puis si elle est complète ou incomplète, à partir de deux facteurs : l’énergie (ΔH) et le désordre (Δn(g))."],
          },
          {
            titre: "Exothermique ou endothermique ?",
            blocs: [
              "Tu as étudié l’énergie des réactions dans l’UAA6. Une réaction [[exothermique|exo]] **libère** de l’[[énergie|energie]] vers le milieu extérieur : la [[température]] du mélange **monte**.",
              "Une réaction [[endothermique|endo]] **absorbe** de l’énergie du milieu extérieur : la température **baisse**.",
              "On note [[ΔH|dh]] la [[variation d’enthalpie|dh]] : ΔH = H(produits) − H(réactifs). Réaction exothermique : ΔH < 0. Réaction endothermique : ΔH > 0. Essaie le curseur : place le niveau des produits plus bas, puis plus haut que celui des réactifs.",
            ],
            visuel: { diagram: "enthalpie", props: { cas: "libre" } },
            retenir: ["Exothermique : libère de l’énergie, la température monte, ΔH < 0.", "Endothermique : absorbe de l’énergie, la température baisse, ΔH > 0."],
          },
          {
            titre: "États physiques et coefficients",
            blocs: [
              "Dans une [[équation chimique|equation]], chaque formule est suivie de son [[état physique|etat_phys]] : (s) solide, (l) liquide, (g) [[gaz]], (aq) dissous dans l’eau.",
              "Les [[coefficients stœchiométriques|coef]] indiquent les proportions en [[moles|mole]]. Dans {N2(g)} + 3 {H2(g)} → 2 {NH3(g)}, 1 mol de diazote réagit avec 3 mol de dihydrogène pour former 2 mol d’ammoniac.",
              "Ces deux informations seront essentielles : pour estimer le désordre, tu devras **repérer les gaz (g)** et **additionner leurs coefficients**.",
            ],
            visuel: { photos: ["etats"] },
            retenir: ["(s) solide, (l) liquide, (g) gaz, (aq) en solution aqueuse.", "Le coefficient stœchiométrique donne le nombre de moles ; s’il n’est pas écrit, il vaut 1."],
          },
        ],
        check: { q: "Pendant une réaction, la température du mélange passe de 20 °C à 14 °C. Que peut-on dire ?", o: ["Elle est endothermique : ΔH > 0", "Elle est exothermique : ΔH < 0", "Elle est endothermique : ΔH < 0", "Elle n’échange pas d’énergie"], a: 0, e: "La température baisse : la réaction a absorbé de l’énergie du milieu extérieur. Elle est endothermique et ΔH > 0." },
      },
      {
        id: "p1b", titre: "Expériences 1 et 2 : des réactions qui chauffent", resume: "Neutralisation et précipité : la température monte, aucun gaz.",
        pages: [
          {
            titre: "Expérience 1 : hydroxyde de sodium et acide sulfurique",
            blocs: [
              "On mélange une base, l’[[hydroxyde de sodium|naoh]], et un acide, l’[[acide sulfurique|h2so4]]. Un [[indicateur coloré|indicateur]], la [[phénolphtaléine|phenol]], permet de voir quand la [[neutralisation]] est terminée.",
              "Suis le protocole étape par étape. Observe le thermomètre : que fait la température ?",
              "2 {NaOH(aq)} + {H2SO4(aq)} → {Na2SO4(aq)} + 2 {H2O(l)}",
            ],
            visuel: { diagram: "experience", props: { n: 1 } },
            retenir: ["Expérience 1 : la température monte (20 → 27 °C) : exothermique, ΔH < 0. Aucun gaz."],
          },
          {
            titre: "Expérience 2 : formation de l’hydroxyde de cuivre(II)",
            blocs: [
              "On verse de l’hydroxyde de sodium dans une solution bleue de [[sulfate de cuivre(II)|cuso4]]. Un solide bleu clair apparaît aussitôt : un [[précipité|precipite]] d’[[hydroxyde de cuivre(II)|cuoh2]].",
              "La température monte un peu. Attention : un précipité est un **solide**, ce n’est pas un gaz.",
              "{CuSO4(aq)} + 2 {NaOH(aq)} → {Cu(OH)2(s)} + {Na2SO4(aq)}",
            ],
            visuel: { diagram: "experience", props: { n: 2 } },
            retenir: ["Expérience 2 : un précipité bleu se forme, la température monte : exothermique, ΔH < 0. Aucun gaz."],
          },
          {
            titre: "Le montage de l’expérience 2",
            blocs: [
              "Voici le montage. Légende-le d’abord en lisant les étiquettes, puis cache-les avec « Je m’entraîne » et retrouve chaque élément de mémoire.",
              "La photo montre le précipité réel : des flocons bleus dans un tube à essais.",
            ],
            visuel: { diagram: "montage_cu" },
            note: "Photo du précipité : voir la page « Ressources libres ».",
            retenir: ["Matériel : berlin, thermomètre (ou sonde de température) ; on relève la température initiale puis la température finale."],
          },
        ],
        check: { q: "Dans l’expérience 2, il se forme un solide bleu. Est-ce un gaz ?", o: ["Non, c’est un précipité (solide)", "Oui, car il y a un changement", "Oui, c’est du dihydrogène", "Non, c’est un liquide"], a: 0, e: "Le solide bleu {Cu(OH)2(s)} est un précipité. Seuls les produits notés (g) sont des gaz." },
      },
      {
        id: "p1c", titre: "Expérience 3 : l’eau sur le calcium", resume: "Effervescence de dihydrogène, la température monte.",
        pages: [
          {
            titre: "Le calcium dans l’eau",
            blocs: [
              "On introduit un petit morceau de [[calcium]] dans un tube contenant de l’eau. Une [[effervescence]] apparaît : un gaz se dégage. La solution devient laiteuse ([[hydroxyde de calcium|caoh2]], peu soluble).",
              "On recueille le gaz dans un tube retourné puis on approche une allumette enflammée : « pop » ! C’est le [[dihydrogène|h2]].",
              "{Ca(s)} + 2 {H2O(l)} → {Ca(OH)2(aq)} + {H2(g)}",
            ],
            visuel: { diagram: "experience", props: { n: 3 } },
            retenir: ["Expérience 3 : effervescence de dihydrogène (« pop »), la température monte : exothermique, ΔH < 0, formation d’un gaz."],
          },
          {
            titre: "Recueillir et identifier le gaz",
            blocs: [
              "Le dihydrogène est plus léger que l’air : il monte et s’accumule dans le tube retourné.",
              "Le test de l’allumette enflammée (le petit « pop ») est le test caractéristique du dihydrogène. Légende le montage de mémoire.",
            ],
            visuel: { diagram: "montage_ca" },
            retenir: ["Test du dihydrogène : une allumette enflammée provoque un petit « pop »."],
          },
        ],
        check: { q: "Comment identifie-t-on le gaz qui se forme dans l’expérience 3 ?", o: ["Une allumette enflammée provoque un « pop » : c’est du dihydrogène", "Il trouble l’eau de chaux : c’est du dioxyde de carbone", "Il sent très fort : c’est de l’ammoniac", "Il ravive une braise : c’est du dioxygène"], a: 0, e: "Le « pop » à l’approche d’une flamme est le test du dihydrogène {H2}." },
      },
      {
        id: "p1d", titre: "Expériences 4 et 5 : des réactions qui refroidissent", resume: "Endothermiques et pourtant spontanées : elles produisent un gaz.",
        pages: [
          {
            titre: "Expérience 4 : bicarbonate et vinaigre",
            blocs: [
              "On verse de l’[[hydrogénocarbonate de sodium|nahco3]] (le « bicarbonate ») dans du [[vinaigre]]. Une très forte effervescence se produit : du [[dioxyde de carbone|co2]] se dégage.",
              "Surprise : la température **baisse** (20 → 16 °C). La réaction est [[endothermique|endo]]… et pourtant elle a lieu toute seule !",
              "{NaHCO3(s)} + {CH3COOH(aq)} → {CH3COONa(aq)} + {H2O(l)} + {CO2(g)}",
            ],
            visuel: { diagram: "experience", props: { n: 4 } },
            retenir: ["Expérience 4 : effervescence de {CO2}, la température baisse : endothermique, ΔH > 0, formation d’un gaz."],
          },
          {
            titre: "Expérience 5 : deux solides qui gèlent l’erlenmeyer",
            blocs: [
              "On agite dans un [[erlenmeyer]] bouché deux solides : l’[[hydroxyde de baryum octahydraté|baoh2]] et le [[thiocyanate d’ammonium|nh4scn]]. Le mélange devient pâteux, presque liquide, et la température chute jusqu’à environ −20 °C : du givre se forme sur la paroi.",
              "En ventilant **prudemment** avec la main, on sent l’odeur piquante de l’[[ammoniac]], un gaz.",
              "{Ba(OH)2·8H2O(s)} + 2 {NH4SCN(s)} → 2 {NH3(g)} + {Ba(SCN)2(aq)} + 10 {H2O(l)}",
            ],
            visuel: { diagram: "experience", props: { n: 5 } },
            note: "La formule {Ba(OH)2·8H2O} signifie que, dans les cristaux, il y a en moyenne huit molécules d’eau pour une unité d’hydroxyde de baryum.",
            retenir: ["Expérience 5 : la température chute fortement, odeur d’ammoniac : endothermique, ΔH > 0, formation d’un gaz."],
          },
          {
            titre: "Dans la vie courante : la poche de froid",
            blocs: [
              "Les poches de froid instantané des trousses de secours utilisent une idée voisine : quand on plie la poche, un sel se dissout dans l’eau qu’elle contient. Cette dissolution est endothermique et elle se produit d’elle-même : la poche devient glacée.",
              "Une réaction peut donc avoir lieu toute seule même si elle **absorbe** de l’énergie. Il doit exister un autre facteur que l’énergie : c’est ce que tu vas découvrir.",
            ],
            visuel: { photos: ["coldpack", "bicarb"] },
            retenir: ["Des réactions endothermiques peuvent se produire d’elles-mêmes : l’énergie n’est pas le seul facteur."],
          },
        ],
        check: { q: "Qu’ont en commun les expériences 4 et 5 ?", o: ["Elles sont endothermiques et produisent un gaz", "Elles sont exothermiques et produisent un gaz", "Elles sont endothermiques et ne produisent aucun gaz", "Elles forment un précipité"], a: 0, e: "Dans les deux cas, la température baisse (ΔH > 0) et un gaz se forme : {CO2} pour l’expérience 4, {NH3} pour l’expérience 5." },
      },
      {
        id: "p1e", titre: "Le bilan : qu’est-ce qu’une réaction spontanée ?", resume: "Tableau des observations et définition.",
        pages: [
          {
            titre: "Le tableau des observations",
            blocs: [
              "Rassemblons les observations des cinq expériences. Avant d’afficher chaque colonne, essaie de la compléter de mémoire.",
              "Toutes ces réactions ont lieu **dès que les réactifs sont mis en présence**, sans que l’on doive intervenir.",
            ],
            visuel: { diagram: "recap" },
            retenir: ["Exp. 1, 2, 3 : ΔH < 0 (exo). Exp. 4, 5 : ΔH > 0 (endo). Gaz : exp. 3 ({H2}), 4 ({CO2}), 5 ({NH3})."],
          },
          {
            titre: "Définition d’une réaction spontanée",
            blocs: [
              "Une [[réaction est spontanée|spontanee]] lorsque les réactifs réagissent **dès qu’ils sont mis en présence**.",
              "Observation importante : des réactions exothermiques **et** des réactions endothermiques sont spontanées. Mais la production d’un gaz semble **nécessaire** pour qu’une réaction endothermique soit spontanée, alors que ce n’est pas le cas pour les réactions exothermiques (expériences 1 et 2 : aucun gaz).",
              "Il reste à expliquer cette observation : c’est l’objet des parties 2 et 3.",
            ],
            table: { head: ["Type", "Spontanée ?", "Gaz formé ?"], rows: [["Exothermique (exp. 1, 2)", "oui", "non"], ["Exothermique (exp. 3)", "oui", "oui ({H2})"], ["Endothermique (exp. 4, 5)", "oui", "oui ({CO2}, {NH3})"]] },
            retenir: ["Une réaction est spontanée lorsque les réactifs réagissent dès qu’ils sont mis en présence.", "Les réactions exothermiques et endothermiques peuvent être spontanées ; une réaction endothermique spontanée produit un gaz."],
          },
        ],
        check: { q: "Quelle est la définition d’une réaction spontanée ?", o: ["Une réaction où les réactifs réagissent dès qu’ils sont mis en présence", "Une réaction qui dégage toujours de la chaleur", "Une réaction très rapide", "Une réaction qui produit toujours un gaz"], a: 0, e: "Spontanée = les réactifs réagissent dès qu’ils sont mis en présence, sans intervention. Elle peut être exothermique ou endothermique." },
      },
    ],
  },
  {
    id: "P2", n: 2, titre: "Premier facteur : l’énergie", sous: "Enthalpie · diagramme d’enthalpie · stabilité",
    lecons: [
      {
        id: "p2a", titre: "Le diagramme d’enthalpie", resume: "Plus l’enthalpie est basse, plus le système est stable.",
        pages: [
          {
            titre: "Lire un diagramme d’enthalpie",
            blocs: [
              "Le [[diagramme d’enthalpie|diag_h]] place sur un axe vertical l’[[enthalpie]] H des réactifs (H(R)) et celle des produits (H(P)). La flèche qui va des réactifs aux produits représente ΔH.",
              "Pour une réaction exothermique (ΔH < 0), les produits ont une enthalpie **plus faible** que les réactifs : ils contiennent **moins d’énergie**.",
              "Clique sur les exemples : expérience 1, zinc dans l’acide, puis expériences 4 et 5. Compare la position des produits.",
            ],
            visuel: { diagram: "enthalpie", props: { cas: "exo1" } },
            retenir: ["Diagramme d’enthalpie : axe vertical H ; ΔH = H(P) − H(R) ; exothermique : produits plus bas que les réactifs."],
          },
          {
            titre: "Énergie et stabilité",
            blocs: [
              "Un système qui contient moins d’énergie est plus [[stable|stabilite]]. Sur le diagramme, la [[stabilité|stabilite]] augmente quand on descend.",
              "Puisque les produits d’une réaction exothermique contiennent moins d’énergie, ils sont **plus stables** que les réactifs. Comme une bille qui roule vers le bas d’une pente, le système évolue tout seul vers l’état le plus stable.",
              "Légende le diagramme de mémoire avec « Je m’entraîne », puis joue à « Où est… ? ».",
            ],
            visuel: { diagram: "diag_enth" },
            retenir: ["Moins d’énergie = plus de stabilité. Les systèmes tendent spontanément vers l’état le plus stable."],
          },
        ],
        check: { q: "Sur un diagramme d’enthalpie, les produits sont placés au-dessus des réactifs. Que peut-on dire ?", o: ["ΔH > 0 : réaction endothermique, produits moins stables", "ΔH < 0 : réaction exothermique, produits plus stables", "ΔH > 0 : réaction exothermique", "Les produits sont plus stables"], a: 0, e: "Produits plus haut : leur enthalpie est plus grande, ΔH = H(P) − H(R) > 0. La réaction est endothermique et les produits sont moins stables." },
      },
      {
        id: "p2b", titre: "L’enthalpie, premier facteur de spontanéité", resume: "Une réaction exothermique est spontanée.",
        pages: [
          {
            titre: "Une réaction exothermique est spontanée",
            blocs: [
              "Toutes les réactions exothermiques rencontrées évoluent spontanément vers un état de plus grande stabilité. D’où la règle du cours : une réaction chimique **exothermique (ΔH < 0) est spontanée**, car elle génère des produits plus stables.",
              "C’est le premier [[facteur de spontanéité|facteur_s]] : le [[facteur énergétique|facteur_e]].",
              "Exemples : {Zn(s)} + 2 {HCl(aq)} → {ZnCl2(aq)} + {H2(g)} (ΔH < 0) et 4 {Fe(s)} + 3 {O2(g)} → 2 {Fe2O3(s)} (ΔH < 0, la rouille).",
            ],
            visuel: { photos: ["zn_hcl", "rouille"] },
            retenir: ["Une réaction exothermique (ΔH < 0) est spontanée, car elle génère des produits plus stables (premier facteur : l’énergie)."],
          },
          {
            titre: "Et les réactions endothermiques ?",
            blocs: [
              "Dans une réaction endothermique, les produits contiennent **plus** d’énergie que les réactifs : ils sont **moins stables**. Le facteur énergétique **défavorise** donc la réaction directe.",
              "Pourtant, les expériences 4 et 5 sont spontanées. Le facteur énergétique ne suffit pas à tout expliquer : il existe un **second facteur**. Indice : ces deux réactions produisent un gaz.",
            ],
            visuel: { diagram: "enthalpie", props: { cas: "endo5" } },
            retenir: ["Réaction endothermique (ΔH > 0) : produits moins stables, le facteur énergétique défavorise la réaction. Il faut un second facteur pour qu’elle soit spontanée."],
          },
        ],
        check: { q: "Pourquoi une réaction exothermique est-elle spontanée ?", o: ["Elle génère des produits plus stables (qui contiennent moins d’énergie)", "Elle produit toujours un gaz", "Elle est toujours rapide", "Ses produits contiennent plus d’énergie"], a: 0, e: "ΔH < 0 : les produits ont une enthalpie plus faible, ils sont plus stables. Le système évolue vers plus de stabilité." },
      },
    ],
  },
  {
    id: "P3", n: 3, titre: "Second facteur : le désordre", sous: "Entropie · Δn(g) · synthèse de la spontanéité",
    lecons: [
      {
        id: "p3a", titre: "Le désordre et l’entropie", resume: "Les gaz sont plus désordonnés que les liquides et les solides.",
        pages: [
          {
            titre: "Pourquoi un gaz crée du désordre",
            blocs: [
              "Les expériences 4 et 5 génèrent des gaz et il apparaît ainsi un plus grand [[désordre|desordre]].",
              "La [[théorie moléculaire de la matière|theorie_mol]] nous apprend que, dans les solides et les liquides, les [[molécules|molecule]] sont fortement liées entre elles. Dans les gaz, les [[forces de cohésion|cohesion]] sont pratiquement nulles : les molécules se dispersent dans tout le volume disponible, d’où un état de plus grand désordre.",
              "Observe l’animation, puis clique sur chaque récipient.",
            ],
            visuel: { diagram: "etats" },
            retenir: ["Solide : particules liées et rangées (ordre). Gaz : particules presque libres, dispersées dans tout le volume (désordre maximal)."],
          },
          {
            titre: "L’entropie, mesure du désordre",
            blocs: [
              "Pour estimer la variation du désordre, les scientifiques utilisent une grandeur mesurable qui caractérise le désordre d’un système : l’[[entropie]] (symbole S). **Plus le désordre est grand, plus l’entropie est grande.**",
              "Un système évolue spontanément vers un état plus désordonné : retire la cloison et observe le gaz. Il ne revient jamais de lui-même dans un seul compartiment.",
              "Quand le bicarbonate réagit avec le vinaigre, il se forme du {CO2} gazeux : l’entropie du système augmente. De même pour l’ammoniac gazeux de l’expérience 5.",
            ],
            visuel: { diagram: "diffusion" },
            retenir: ["L’entropie (S) mesure le désordre : plus le désordre est grand, plus l’entropie est grande.", "Former un gaz à partir de solides ou de liquides augmente l’entropie."],
          },
          {
            titre: "Le second facteur de spontanéité",
            blocs: [
              "Le désordre (l’entropie) est le second [[facteur de spontanéité|facteur_s]] : le [[facteur de désordre|facteur_d]]. Les systèmes tendent à évoluer vers plus de désordre.",
              "D’où la règle du cours : une réaction chimique **endothermique (ΔH > 0) est spontanée s’il y a augmentation du désordre**.",
              "Exemple de la vie courante : des glaçons fondent tout seuls dans une pièce à 20 °C. La fusion absorbe de l’énergie, mais le passage du solide au liquide augmente le désordre.",
            ],
            visuel: { photos: ["glacons"] },
            retenir: ["Une réaction endothermique (ΔH > 0) est spontanée s’il y a augmentation du désordre (second facteur : le désordre)."],
          },
        ],
        check: { q: "Quelle grandeur caractérise le désordre d’un système ?", o: ["L’entropie", "L’enthalpie", "La température", "La concentration"], a: 0, e: "L’entropie (S) mesure le désordre. L’enthalpie (H) concerne l’énergie." },
      },
      {
        id: "p3b", titre: "Estimer le désordre : Δn(g)", resume: "Σ coef(produits gazeux) − Σ coef(réactifs gazeux).",
        pages: [
          {
            titre: "La formule de Δn(g)",
            blocs: [
              "Un système est dans un état de désordre plus grand qu’un autre lorsqu’il est passé d’un état ordonné à un état moins ordonné.",
              "Dans ce cours, pour estimer **simplement** la variation du désordre, on n’envisage que des réactions où des gaz sont présents. On calcule la variation du nombre de moles de gaz, {Δn(g)} : la différence entre la [[somme]] des coefficients des produits **gazeux** et celle des réactifs **gazeux**.",
              "**{Δn(g)} = Σ coef(P) − Σ coef(R)** (gaz uniquement). Si {Δn(g)} > 0, le désordre augmente ; si {Δn(g)} < 0, le désordre diminue.",
            ],
            visuel: { diagram: "delta_ng", props: { cas: "bicarb" } },
            retenir: ["{Δn(g)} = Σ coef(produits gazeux) − Σ coef(réactifs gazeux).", "{Δn(g)} > 0 : augmentation du désordre ; {Δn(g)} < 0 : diminution du désordre."],
          },
          {
            titre: "Deux exemples endothermiques spontanés",
            blocs: [
              "Expérience 4 : {NaHCO3(s)} + {CH3COOH(aq)} → {CH3COONa(aq)} + {H2O(l)} + {CO2(g)}. Seul {CO2} est un gaz : {Δn(g)} = 1 − 0 = **1**. Le désordre augmente : cette réaction endothermique est spontanée.",
              "Expérience 5 : {Ba(OH)2·8H2O(s)} + 2 {NH4SCN(s)} → 2 {NH3(g)} + {Ba(SCN)2(aq)} + 10 {H2O(l)}. {Δn(g)} = 2 − 0 = **2**. Le désordre augmente : elle est spontanée.",
              "Attention au piège : les 10 {H2O(l)} sont **liquides**, ils ne comptent pas !",
            ],
            visuel: { diagram: "delta_ng", props: { cas: "baoh2" } },
            retenir: ["On ne compte que les espèces (g), avec leur coefficient ; (s), (l) et (aq) ne comptent pas."],
          },
          {
            titre: "Quand le désordre diminue",
            blocs: [
              "La réaction endothermique du dichlore avec le dioxygène, 2 {Cl2(g)} + 7 {O2(g)} → 2 {Cl2O7(g)}, n’a pas lieu : {Δn(g)} = 2 − 9 = **−7**. Le désordre diminue.",
              "Elle est endothermique (facteur énergétique défavorable) **et** le désordre diminue (facteur de désordre défavorable) : rien ne pousse la réaction, elle n’est pas spontanée.",
            ],
            visuel: { diagram: "delta_ng", props: { cas: "cl2o7" } },
            retenir: ["Endothermique et {Δn(g)} < 0 : la réaction n’est pas spontanée (exemple : 2 {Cl2} + 7 {O2} → 2 {Cl2O7}, {Δn(g)} = −7)."],
          },
        ],
        check: { q: "Calcule {Δn(g)} pour {N2(g)} + 3 {H2(g)} → 2 {NH3(g)}.", o: ["−2", "+2", "−4", "0"], a: 0, e: "Σ coef(P gazeux) = 2 ; Σ coef(R gazeux) = 1 + 3 = 4. {Δn(g)} = 2 − 4 = −2 : le désordre diminue." },
      },
      {
        id: "p3c", titre: "Synthèse : quand une réaction est-elle spontanée ?", resume: "Exothermique, ou endothermique avec Δn(g) > 0.",
        pages: [
          {
            titre: "La synthèse",
            blocs: [
              "Une réaction chimique est spontanée si : elle est **exothermique** (ΔH < 0) ; **ou** elle est **endothermique** (ΔH > 0) **avec augmentation du nombre de moles de gaz** ({Δn(g)} > 0).",
              "Une réaction endothermique avec {Δn(g)} < 0 n’est pas spontanée : la [[réaction directe|directe]] n’a pas lieu.",
              "Utilise l’arbre de décision : choisis le type de réaction, puis le signe de {Δn(g)}.",
            ],
            visuel: { diagram: "arbre" },
            retenir: ["Une réaction est spontanée si elle est exothermique (ΔH < 0) ou si elle est endothermique (ΔH > 0) avec augmentation du nombre de moles de gaz ({Δn(g)} > 0)."],
          },
          {
            titre: "Méthode : prévoir la spontanéité",
            blocs: [
              "1) Je lis le signe de ΔH (ou je regarde où est écrit le mot « énergie » : à droite = libérée = exothermique ; à gauche = absorbée = endothermique).",
              "2) Si ΔH < 0 : la réaction est spontanée. C’est terminé pour la spontanéité.",
              "3) Si ΔH > 0 : je calcule {Δn(g)}. S’il est positif, la réaction est spontanée ; s’il est négatif (ou nul), elle ne l’est pas.",
              "Exemple : {N2O4(g)} + énergie → 2 {NO2(g)} : énergie à gauche, endothermique ; {Δn(g)} = 2 − 1 = +1 : spontanée.",
            ],
            table: { head: ["Réaction", "ΔH", "Δn(g)", "Spontanée ?"], rows: [["{Zn} + 2 {HCl} → {ZnCl2} + {H2}", "< 0", "+1", "oui"], ["3 {N2(g)} + 2 {Na(s)} → 2 {NaN3(s)}", "> 0", "−3", "non"], ["{N2O4(g)} → 2 {NO2(g)}", "> 0", "+1", "oui"], ["{CaCO3(s)} + 2 {NaCl(aq)} → {Na2CO3(s)} + {CaCl2(aq)}", "> 0", "0", "non"]] },
            retenir: ["« + énergie » à droite de la flèche : réaction exothermique ; « + énergie » à gauche : endothermique."],
          },
        ],
        check: { q: "Une réaction est endothermique et {Δn(g)} = +2. Est-elle spontanée ?", o: ["Oui, car le désordre augmente", "Non, car elle est endothermique", "Non, car {Δn(g)} est positif", "On ne peut pas savoir"], a: 0, e: "Endothermique avec augmentation du nombre de moles de gaz : le facteur de désordre la rend spontanée." },
      },
    ],
  },
  {
    id: "P4", n: 4, titre: "Prévoir le caractère complet ou incomplet", sous: "Compétition des deux facteurs · quatre cas · méthode",
    lecons: [
      {
        id: "p4a", titre: "Deux tendances en compétition", resume: "L’équilibre est un compromis entre stabilité et désordre.",
        pages: [
          {
            titre: "Deux facteurs qui peuvent s’opposer",
            blocs: [
              "Deux facteurs conditionnent la spontanéité d’une réaction : l’énergie et le désordre. Ces deux facteurs peuvent donc **favoriser** ou **défavoriser** une réaction.",
              "L’[[état d’équilibre dynamique|equilibre]] d’un système chimique est un [[compromis]] entre les deux [[tendances|tendance]] opposées des facteurs d’évolution spontanée : la [[stabilité énergétique|stabilite]] et le désordre.",
              "Exemple simple : de l’eau dans un flacon bouché ([[système isolé|isole]]). Compare ce qui se passerait avec une seule tendance, puis avec les deux.",
            ],
            visuel: { diagram: "eau_eq" },
            retenir: ["L’état d’équilibre dynamique est un compromis entre la tendance à la stabilité énergétique et la tendance au désordre."],
          },
          {
            titre: "L’exemple de l’eau",
            blocs: [
              "La tendance à la stabilité énergétique favorise la réaction {H2O(g)} → {H2O(l)} (ΔH < 0 : la condensation libère de l’énergie).",
              "La tendance au désordre favorise la réaction {H2O(l)} → {H2O(g)} ({Δn(g)} = +1).",
              "En conséquence, un compromis s’établit et un état d’équilibre s’établit entre {H2O(l)} et {H2O(g)} : {H2O(l)} ⇌ {H2O(g)}. Une [[compétition]] s’établit entre les facteurs énergétique et de désordre : c’est elle qu’il faut examiner pour savoir si une réaction est complète (irréversible) ou incomplète (réversible).",
            ],
            visuel: { diagram: "eau_eq" },
            retenir: ["Eau en flacon fermé : la stabilité favorise la condensation, le désordre l’évaporation : {H2O(l)} ⇌ {H2O(g)}."],
          },
        ],
        check: { q: "Dans un flacon fermé contenant de l’eau, quel facteur favorise l’évaporation {H2O(l)} → {H2O(g)} ?", o: ["Le désordre ({Δn(g)} = +1)", "La stabilité énergétique", "Les deux facteurs", "Aucun facteur"], a: 0, e: "L’évaporation forme un gaz : le désordre augmente. La stabilité, elle, favorise la condensation (exothermique)." },
      },
      {
        id: "p4b", titre: "Les quatre cas possibles", resume: "Complète, incomplète ou pas de réaction.",
        pages: [
          {
            titre: "Le tableau des quatre cas",
            blocs: [
              "Deux possibilités pour l’énergie (ΔH < 0 ou ΔH > 0) et deux pour le désordre ({Δn(g)} > 0 ou < 0) : il y a quatre cas.",
              "**Les deux facteurs favorisent la réaction directe** (ΔH < 0 et {Δn(g)} > 0) : la réaction est [[complète|complete]] ou [[irréversible|irreversible]].",
              "**Un des deux facteurs favorise la réaction directe, l’autre la réaction inverse** : la réaction est [[incomplète|incomplete]] ou [[réversible|reversible]] et aboutit à un état d’équilibre dynamique.",
              "**Les deux facteurs défavorisent la réaction directe** (ΔH > 0 et {Δn(g)} < 0) : la réaction directe n’a pas lieu spontanément.",
            ],
            visuel: { diagram: "quatre_cas" },
            retenir: ["ΔH < 0 et {Δn(g)} > 0 : complète (irréversible), flèche →.", "Facteurs opposés : incomplète (réversible), équilibre dynamique, double flèche ⇌.", "ΔH > 0 et {Δn(g)} < 0 : la réaction directe n’a pas lieu spontanément."],
          },
        ],
        check: { q: "ΔH < 0 et {Δn(g)} < 0 : quel est le type de réaction ?", o: ["Incomplète (réversible), elle aboutit à un équilibre", "Complète (irréversible)", "Elle n’a pas lieu", "Elle est complète car exothermique"], a: 0, e: "L’énergie favorise la réaction directe, le désordre la réaction inverse : les facteurs s’opposent, la réaction est incomplète (⇌)." },
      },
      {
        id: "p4c", titre: "Quatre exemples analysés", resume: "Mg + HCl, synthèse de l’ammoniac, Ba(OH)₂, H₂O + O₂.",
        pages: [
          {
            titre: "Complète : magnésium et acide chlorhydrique",
            blocs: [
              "La réaction entre le magnésium et l’acide chlorhydrique dégage de l’énergie (ΔH < 0) : {Mg(s)} + 2 {HCl(aq)} → {MgCl2(aq)} + {H2(g)}.",
              "Elle est spontanée et **complète** car elle est exothermique **et** le désordre augmente ({Δn(g)} = +1). Les deux facteurs poussent dans le même sens.",
            ],
            visuel: { diagram: "balance", props: { cas: "mg" } },
            retenir: ["{Mg} + 2 {HCl} → {MgCl2} + {H2} : ΔH < 0, {Δn(g)} = +1 : spontanée et complète."],
          },
          {
            titre: "Incomplète : la synthèse de l’ammoniac",
            blocs: [
              "La synthèse de l’ammoniac gazeux est également exothermique (ΔH < 0) : {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)}.",
              "Elle est spontanée et **incomplète** car elle est exothermique mais le désordre diminue ({Δn(g)} = −2). Les facteurs s’opposent : elle aboutit à un équilibre.",
              "C’est pourquoi, dans l’industrie, on ne transforme jamais tout le diazote et le dihydrogène en ammoniac en un seul passage.",
            ],
            visuel: { diagram: "balance", props: { cas: "nh3" } },
            retenir: ["{N2} + 3 {H2} ⇌ 2 {NH3} : ΔH < 0, {Δn(g)} = −2 : spontanée et incomplète."],
          },
          {
            titre: "Incomplète : l’expérience 5",
            blocs: [
              "La réaction entre l’hydroxyde de baryum et le thiocyanate d’ammonium est endothermique (ΔH > 0) : {Ba(OH)2·8H2O(s)} + 2 {NH4SCN(s)} ⇌ 2 {NH3(g)} + {Ba(SCN)2(aq)} + 10 {H2O(l)}.",
              "Elle est spontanée et **incomplète** car elle est endothermique et le désordre augmente ({Δn(g)} = 2 − 0 = +2).",
            ],
            visuel: { diagram: "balance", props: { cas: "baoh2" } },
            note: "Le manuel écrit « Δn(g) = +1 » à la page 146, mais le calcul de la page 144 donne bien 2 − 0 = 2 : c’est le signe (positif) qui compte pour conclure.",
            retenir: ["Expérience 5 : ΔH > 0, {Δn(g)} = +2 : spontanée et incomplète."],
          },
          {
            titre: "Pas de réaction : l’eau et le dioxygène",
            blocs: [
              "Enfin, la réaction entre l’eau liquide et le dioxygène gazeux est endothermique (ΔH > 0) : 2 {H2O(l)} + {O2(g)} → 2 {H2O2(l)}.",
              "Elle **n’a pas lieu spontanément** car elle est endothermique et le désordre diminue ({Δn(g)} = 0 − 1 = −1). Heureusement : sinon l’eau de nos verres se transformerait en eau oxygénée !",
            ],
            visuel: { diagram: "balance", props: { cas: "h2o2" } },
            retenir: ["2 {H2O(l)} + {O2(g)} → 2 {H2O2(l)} : ΔH > 0, {Δn(g)} = −1 : n’a pas lieu spontanément."],
          },
        ],
        check: { q: "{Mg(s)} + 2 {HCl(aq)} → {MgCl2(aq)} + {H2(g)}, ΔH < 0. Pourquoi est-elle complète ?", o: ["Elle est exothermique et le désordre augmente : les deux facteurs favorisent la réaction directe", "Elle est exothermique, c’est suffisant", "Le désordre diminue", "Elle produit un précipité"], a: 0, e: "ΔH < 0 et {Δn(g)} = +1 : les deux facteurs poussent vers la réaction directe, la réaction est complète." },
      },
      {
        id: "p4d", titre: "La méthode complète et le lien avec le chapitre 1", resume: "Quatre étapes, la bonne flèche, l’équilibre dynamique.",
        pages: [
          {
            titre: "La méthode en quatre étapes",
            blocs: [
              "1) **ΔH** : je note son signe (exo ou endo). 2) **{Δn(g)}** : je repère les gaz et je calcule Σ coef(P) − Σ coef(R). 3) **Je place les deux flèches** : chaque facteur favorise la réaction directe ou la réaction inverse. 4) **Je conclus** et j’écris la bonne flèche : → (complète), ⇌ (incomplète) ou « n’a pas lieu ».",
              "Applique la méthode à d’autres réactions avec les boutons, puis entraîne-toi dans le labo virtuel (atelier de prévision).",
            ],
            visuel: { diagram: "balance", props: { cas: "cac2" } },
            retenir: ["Méthode : signe de ΔH → calcul de {Δn(g)} → sens favorisé par chaque facteur → conclusion et flèche (→, ⇌ ou n’a pas lieu)."],
          },
          {
            titre: "Le lien avec le chapitre 1",
            blocs: [
              "Une réaction complète est **irréversible** : au moins un réactif réagit complètement ; on écrit une flèche simple →.",
              "Une réaction incomplète est **réversible** : aucun réactif ne réagit complètement ; la [[réaction directe|directe]] et la [[réaction inverse|inverse]] se poursuivent à la même vitesse dans un système isolé : c’est l’**état d’équilibre dynamique**, noté par la [[double flèche|double_fleche]] ⇌.",
              "Ce chapitre explique **pourquoi** certaines réactions sont réversibles et d’autres pas : tout dépend de la compétition entre l’énergie et le désordre.",
            ],
            visuel: { diagram: "quatre_cas" },
            retenir: ["Complète = irréversible = →. Incomplète = réversible = état d’équilibre dynamique = ⇌.", "Une réaction est réversible quand les facteurs énergétique et de désordre s’opposent."],
          },
        ],
        check: { q: "Quel symbole utiliser pour une réaction endothermique avec {Δn(g)} > 0 ?", o: ["⇌ (réaction incomplète, équilibre)", "→ (réaction complète)", "Aucun : elle n’a pas lieu", "← (réaction inverse seulement)"], a: 0, e: "Endothermique (énergie → réaction inverse) mais désordre ↑ (→ réaction directe) : facteurs opposés, réaction incomplète, double flèche." },
      },
    ],
  },
  {
    id: "P5", n: 5, titre: "Pour en savoir plus : Solvay et les pièges", sous: "Synthèse impossible · procédé Solvay · erreurs fréquentes",
    lecons: [
      {
        id: "p5a", titre: "Impossible n’est pas chimique", resume: "La synthèse directe du carbonate de sodium n’a pas lieu.",
        pages: [
          {
            titre: "Une synthèse impossible",
            blocs: [
              "Certaines réactions sont impossibles, ou du moins semblent impossibles, dans des conditions expérimentales données. Ainsi, la synthèse directe du [[carbonate de sodium|na2co3]] à partir de [[chlorure de sodium|nacl]] et de [[carbonate de calcium|caco3]] est impossible : {CaCO3(s)} + 2 {NaCl(aq)} → {Na2CO3(s)} + {CaCl2(aq)}.",
              "Avec le cours, on comprend pourquoi : elle est endothermique (ΔH > 0) et {Δn(g)} = 0 − 0 = 0 : **aucune augmentation du désordre**. Rien ne la rend spontanée.",
            ],
            visuel: { diagram: "balance", props: { cas: "na2co3" } },
            retenir: ["{CaCO3} + 2 {NaCl} → {Na2CO3} + {CaCl2} : ΔH > 0 et {Δn(g)} = 0 : la synthèse directe n’a pas lieu."],
          },
          {
            titre: "Un produit incontournable",
            blocs: [
              "Pourtant, le carbonate de sodium (la « soude ») est un produit industriel incontournable : il fait partie des substances les plus fabriquées au monde (53 millions de tonnes en 2015).",
              "Il sert à fabriquer le verre (comme [[fondant]], il abaisse la température de fusion de la [[silice]] du sable), les détergents et les savons, les poudres à lessiver, le papier, et à entretenir les sols et les sanitaires.",
            ],
            visuel: { photos: ["verre", "couillet"] },
            retenir: ["Le carbonate de sodium sert à fabriquer le verre (fondant), les savons, les détergents, le papier…"],
          },
        ],
        check: { q: "Pourquoi la synthèse directe {CaCO3} + 2 {NaCl} → {Na2CO3} + {CaCl2} n’a-t-elle pas lieu ?", o: ["Elle est endothermique et le désordre n’augmente pas ({Δn(g)} = 0)", "Elle est exothermique", "Le désordre augmente trop", "Le carbonate de sodium est un gaz"], a: 0, e: "ΔH > 0 (facteur énergétique défavorable) et aucun gaz : {Δn(g)} = 0, le facteur de désordre ne compense pas." },
      },
      {
        id: "p5b", titre: "Le procédé Solvay", resume: "Contourner l’impossible par quatre réactions.",
        pages: [
          {
            titre: "Quatre réactions successives",
            blocs: [
              "Devant l’impossibilité de la synthèse directe, le Belge Ernest Solvay (1838-1922) contourna la difficulté avec plusieurs réactions successives. Il déposa le [[brevet]] le 15 avril 1861 ; la production commença en 1863 à Couillet, près de Charleroi.",
              "Suis les quatre étapes. Repère les substances en couleur : elles sont produites par une étape et consommées par une autre.",
            ],
            visuel: { diagram: "solvay" },
            retenir: ["Procédé Solvay : 1) calcination du calcaire ; 2) carbonatation de la saumure avec {CO2} et {NH3} ; 3) régénération de l’ammoniac ; 4) calcination de {NaHCO3}."],
          },
          {
            titre: "Un procédé sans déchet",
            blocs: [
              "Le procédé est rentable : il utilise des matières premières abondantes et bon marché (le sel et le calcaire) et aucun déchet n’apparaît.",
              "Les produits intermédiaires sont [[recyclés|recycle]] ({CO2}, {NH3}, {CaO}, {NH4Cl}, {NaHCO3}) ou utilisés tels quels : le [[chlorure de calcium|cacl2]], [[sous-produit|sous_produit]], est répandu sur les routes contre le verglas.",
              "En additionnant les quatre équations, on retrouve le [[bilan]] : 2 {NaCl(aq)} + {CaCO3(s)} → {Na2CO3(s)} + {CaCl2(aq)}. Solvay réussit de manière détournée une synthèse impossible à réaliser directement.",
            ],
            visuel: { diagram: "solvay_usine" },
            note: "Les étapes 1 et 4 exigent un chauffage intense : en apportant de l’énergie et en éliminant les gaz formés, l’industrie force des réactions qui ne se feraient pas d’elles-mêmes à température ordinaire.",
            retenir: ["Bilan du procédé Solvay : 2 {NaCl(aq)} + {CaCO3(s)} → {Na2CO3(s)} + {CaCl2(aq)} ; les intermédiaires sont recyclés, {CaCl2} est un sous-produit utile."],
          },
        ],
        check: { q: "Dans le procédé Solvay, pourquoi l’ammoniac n’apparaît-il pas dans le bilan ?", o: ["Il est produit à une étape et consommé à une autre : il est recyclé", "Il ne réagit jamais", "C’est une matière première", "C’est le produit recherché"], a: 0, e: "L’ammoniac consommé à l’étape 2 est régénéré à l’étape 3 : il se simplifie dans la somme des équations." },
      },
      {
        id: "p5c", titre: "Les pièges à éviter", resume: "Erreurs fréquentes et limites du modèle.",
        pages: [
          {
            titre: "Les erreurs de calcul de Δn(g)",
            blocs: [
              "**Piège 1 : compter des espèces qui ne sont pas gazeuses.** Seules les formules suivies de (g) comptent. {H2O(l)}, {Ca(OH)2(aq)} ou un précipité (s) ne comptent pas.",
              "**Piège 2 : oublier les coefficients.** Dans 2 {Cl2(g)} + 7 {O2(g)}, Σ coef(R) = 2 + 7 = 9, pas 2.",
              "**Piège 3 : inverser la soustraction.** C’est toujours produits − réactifs. Un résultat négatif signifie que le désordre diminue.",
              "**Piège 4 : {Δn(g)} = 0.** Il n’y a pas d’augmentation du désordre : une réaction endothermique avec {Δn(g)} = 0 n’est pas spontanée (exemple : la synthèse directe de {Na2CO3}).",
            ],
            visuel: { diagram: "delta_ng", props: { cas: "kmno4" } },
            retenir: ["Δn(g) : seulement les (g), avec leurs coefficients, toujours produits − réactifs."],
          },
          {
            titre: "Les erreurs de raisonnement",
            blocs: [
              "**Piège 5 : « exothermique donc complète ».** Faux : une réaction exothermique est spontanée, mais elle peut être incomplète si le désordre diminue (synthèse de l’ammoniac).",
              "**Piège 6 : « spontanée donc complète ».** Faux : une réaction spontanée peut aboutir à un équilibre.",
              "**Piège 7 : « spontanée donc rapide ».** Faux : la rouille est spontanée mais très lente. Certaines réactions spontanées ont aussi besoin d’un petit « coup de pouce » pour démarrer (une allumette pour une combustion) : c’est une question de vitesse de réaction, pas de spontanéité.",
              "**Piège 8 : l’énergie écrite dans l’équation.** « + énergie » à droite = énergie libérée = exothermique ; à gauche = énergie absorbée = endothermique.",
            ],
            visuel: { photos: ["rouille"] },
            retenir: ["Exothermique ne veut pas dire complète ; spontanée ne veut pas dire complète, ni rapide."],
          },
          {
            titre: "Une limite du modèle : le récipient ouvert",
            blocs: [
              "Le modèle du cours prévoit qu’une réaction endothermique avec {Δn(g)} > 0 aboutit à un équilibre. Mais un équilibre dynamique ne s’établit que dans un **système isolé** (chapitre 1).",
              "Dans un berlin ouvert, le {CO2} de l’expérience 4 s’échappe dans l’air : la réaction inverse ne peut pas se produire et la réaction continue jusqu’à épuisement du bicarbonate. Dans ce chapitre, les prévisions « complète / incomplète » supposent donc un **récipient fermé**.",
              "Le modèle est aussi **simplifié** : il ne tient pas compte de la température. Les industriels jouent sur la température (procédé Solvay) pour obtenir des réactions qui ne se feraient pas d’elles-mêmes.",
            ],
            visuel: { photos: ["bicarb"] },
            retenir: ["Les prévisions complète/incomplète valent pour un système isolé (récipient fermé) ; si un gaz s’échappe, aucun équilibre ne peut s’établir."],
          },
        ],
        check: { q: "Une réaction est exothermique. Que peut-on affirmer à coup sûr ?", o: ["Elle est spontanée", "Elle est complète", "Elle est rapide", "Elle produit un gaz"], a: 0, e: "ΔH < 0 suffit pour la spontanéité. Pour savoir si elle est complète, il faut encore calculer {Δn(g)}." },
      },
    ],
  },
];

export const ALL_LESSONS = COURS.flatMap(p => p.lecons.map(l => ({ ...l, part: p.id, partN: p.n })));
