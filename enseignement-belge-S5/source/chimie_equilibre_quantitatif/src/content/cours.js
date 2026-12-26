// Cours découpé en pages courtes (segmentation), texte + schéma côte à côte (contiguïté),
// termes du glossaire signalés [[…]], formules entre accolades {…}, fractions <<a // b>>,
// une question de récupération à la fin de chaque leçon.
// D'après le manuel de chimie de 5e (UAA7 « Les équilibres chimiques », chapitre 3, p. 155 à 171).

export const COURS = [
  // ============================================================= PARTIE 1
  {
    id: "P1", n: 1, titre: "Chercher une relation entre les concentrations", sous: "Prérequis · notations C(X) et [X] · deux systèmes à l’équilibre · découvrir la relation",
    lecons: [
      {
        id: "p1a", titre: "Ce que tu dois déjà savoir", resume: "Équilibre dynamique, concentration, puissances de dix.",
        pages: [
          {
            titre: "Rappel : l’état d’équilibre dynamique",
            blocs: [
              "Au chapitre 1, tu as vu qu’une [[réaction incomplète|incomplete]] aboutit à un [[état d’équilibre dynamique|equilibre]] : la [[réaction directe|directe]] et la [[réaction inverse|inverse]] se déroulent en permanence, à la **même vitesse**.",
              "Conséquence : les concentrations des réactifs et des produits restent **constantes**. Constantes ne veut pas dire égales ! Sur le graphique, chaque courbe forme un palier, mais à une hauteur différente.",
              "Dans ce chapitre, on passe aux nombres. La question est : existe-t-il une **relation mathématique** entre toutes ces concentrations à l’équilibre ?",
            ],
            visuel: { diagram: "graphe", props: { cas: "nh3", caption: "Synthèse de l’ammoniac : N₂ + 3 H₂ ⇌ 2 NH₃. Déplace le curseur : à partir d’un certain moment, plus rien ne change." } },
            retenir: ["À l’équilibre dynamique, les concentrations sont constantes, mais pas forcément égales."],
          },
          {
            titre: "La concentration : combien de moles par litre ?",
            blocs: [
              "La [[concentration molaire|concentration]] d’une espèce est sa [[quantité de matière|qte]] n divisée par le volume V du mélange. Elle s’exprime en mol/L, que l’on écrit aussi mol·L⁻¹ ou M.",
              "Le volume doit être en **litres** : 250 mL = 0,250 L. On prend toujours le volume du **mélange** (la solution ou le gaz), pas celui du récipient s’il n’est pas plein.",
              "Fais varier n et V dans le schéma. Que devient la concentration quand on double le volume sans changer n ?",
            ],
            formule: ["concentration = <<n (mol) // V (L)>>"],
            visuel: { diagram: "concentration" },
            retenir: ["Concentration = n / V, avec n en mol et V en litres (mL → L : diviser par 1000)."],
          },
          {
            titre: "Les puissances de dix",
            blocs: [
              "Dans ce chapitre, tu vas rencontrer des nombres immenses (10⁴⁰⁰) et minuscules (10⁻⁵²). On les écrit en [[notation scientifique|notation]] : un nombre entre 1 et 10, multiplié par une puissance de dix.",
              "Exemple : 0,0061 = 6,1·10⁻³ et 285 = 2,85·10².",
              "Pour **comparer** deux nombres, regarde d’abord l’exposant : 5,8·10⁻⁵ est plus grand que 3,1·10⁻⁸, car −5 est plus grand que −8.",
            ],
            visuel: { diagram: "puissances" },
            retenir: ["Un exposant négatif donne un nombre très petit, mais positif. Plus l’exposant est grand, plus le nombre est grand."],
          },
        ],
        check: { q: "Un ballon de 500 mL contient 0,20 mol de gaz. Quelle est la concentration du gaz ?", o: ["0,40 mol/L", "0,10 mol/L", "0,0004 mol/L", "100 mol/L"], a: 0, e: "500 mL = 0,500 L ; 0,20 / 0,500 = 0,40 mol/L. Si tu as trouvé 0,0004, tu as oublié de convertir les mL en L." },
      },
      {
        id: "p1b", titre: "Deux notations : C(X) et [X]", resume: "Avant réaction ou à l’équilibre ?",
        pages: [
          {
            titre: "Avant réaction ou à l’équilibre ?",
            blocs: [
              "Pour ne pas confondre les concentrations du départ et celles de la fin, les chimistes utilisent deux notations différentes. X désigne la formule de l’espèce.",
              "**{C_X}** est la concentration de X **avant réaction**, à l’[[état initial|etat_initial]]. Exemple : {C_Fe^3+} = 3,00·10⁻³ mol/L.",
              "**[X]** (avec des crochets) est la concentration de X **à l’état d’équilibre**. Exemple : [{Fe^3+}] = 2,56·10⁻³ mol/L.",
              "Dans le schéma, change d’expérience, puis passe de « Avant réaction » à « À l’équilibre ».",
            ],
            visuel: { diagram: "notation" },
            retenir: ["{C_X} : concentration avant réaction. [X] : concentration à l’état d’équilibre. Unité : mol/L."],
          },
          {
            titre: "Lire les deux notations sur un graphique",
            blocs: [
              "Sur un graphique, {C_X} se lit **au départ**, sur l’axe vertical (temps = 0). [X] se lit **sur le palier**, quand la courbe est devenue horizontale.",
              "Pour un produit absent au départ, {C_X} = 0. Pour un réactif, [X] est toujours plus petit que {C_X}, puisqu’une partie a réagi.",
              "Légende le graphique de mémoire avec « Je m’entraîne ».",
            ],
            visuel: { diagram: "graphe_leg" },
            retenir: ["Sur un graphique : {C_X} = valeur au temps 0 ; [X] = hauteur du palier."],
          },
        ],
        check: { q: "Que signifie [{SCN^-}] = 0,56·10⁻³ mol/L ?", o: ["La concentration des ions {SCN^-} à l’état d’équilibre", "La concentration des ions {SCN^-} avant réaction", "La quantité de {SCN^-} qui a réagi", "La masse de {SCN^-} dans un litre"], a: 0, e: "Les crochets désignent toujours la concentration à l’équilibre. Avant réaction, on écrirait {C_SCN^-}." },
      },
      {
        id: "p1c", titre: "Premier système : {Fe^3+} + {SCN^-}", resume: "Quatre expériences, une relation cachée.",
        pages: [
          {
            titre: "Quatre expériences à 25 °C",
            blocs: [
              "On reprend la réaction du chapitre 1, qui forme l’[[ion complexe|complexe]] rouge {FeSCN^2+} : {Fe^3+(aq)} + {SCN^-(aq)} ⇌ {FeSCN^2+(aq)}.",
              "On réalise quatre expériences, toutes à 25 °C, avec des concentrations initiales **différentes**. On mesure les concentrations à l’équilibre : c’est le tableau I du manuel.",
              "Vérifie une ligne : dans l’expérience 1, il s’est formé 0,44 de {FeSCN^2+}. Il a donc disparu 0,44 de {Fe^3+} : 3,00 − 0,44 = 2,56 ✓.",
            ],
            table: { head: ["Exp.", "{C_Fe^3+}", "{C_SCN^-}", "[{Fe^3+}]", "[{SCN^-}]", "[{FeSCN^2+}]"], rows: [["1", "3,00", "1,00", "2,56", "0,56", "0,44"], ["2", "6,00", "2,00", "4,80", "0,80", "1,20"], ["3", "9,00", "3,00", "6,95", "0,95", "2,05"], ["4", "12,00", "4,00", "9,03", "1,03", "2,97"]] },
            note: "Toutes les concentrations sont en 10⁻³ mol/L.",
            visuel: { diagram: "notation" },
            retenir: ["Avec des concentrations initiales différentes, on obtient des concentrations à l’équilibre différentes."],
          },
          {
            titre: "À toi de chercher la relation",
            blocs: [
              "Les trois concentrations à l’équilibre changent d’une expérience à l’autre. Pourtant, il existe une façon de les combiner qui donne **toujours le même nombre**.",
              "Essaie les formules proposées dans le schéma : somme, produit, quotients… Pour chacune, regarde si les quatre résultats sont (à peu près) égaux.",
              "Prends le temps de tester au moins trois formules avant de lire la suite.",
            ],
            cherche: true,
            visuel: { diagram: "relation", props: { sys: 1 } },
            retenir: ["Pour {Fe^3+} + {SCN^-} ⇌ {FeSCN^2+}, le quotient <<[{FeSCN^2+}] // [{Fe^3+}] · [{SCN^-}]>> est constant : environ 3,1·10² à 25 °C."],
          },
        ],
        check: { q: "Dans le tableau I, qu’est-ce qui reste constant d’une expérience à l’autre ?", o: ["Le quotient <<[{FeSCN^2+}] // [{Fe^3+}] · [{SCN^-}]>>", "La somme des trois concentrations", "La concentration [{FeSCN^2+}]", "Le produit des trois concentrations"], a: 0, e: "Les concentrations changent toutes, mais ce quotient vaut chaque fois environ 3,1·10²." },
      },
      {
        id: "p1d", titre: "Second système : {NO2} et {N2O4}", resume: "Un gaz brun, un gaz incolore… et un exposant.",
        pages: [
          {
            titre: "Un gaz brun dans l’air des villes",
            blocs: [
              "Quand on met du cuivre dans de l’acide nitrique concentré, il se forme un gaz brunâtre : le [[dioxyde d’azote|no2]] {NO2}.",
              "Ce gaz se forme aussi dans l’atmosphère à partir du monoxyde d’azote NO rejeté par les moteurs et les industries. Il participe au [[smog photochimique|smog]], un voile brunâtre au-dessus des grandes villes, et irrite les bronches.",
              "Deux molécules de {NO2} (brun) peuvent s’associer en [[tétraoxyde de diazote|n2o4]] {N2O4} (incolore) : 2 {NO2(g)} ⇌ {N2O4(g)}.",
            ],
            visuel: { photos: ["cu_hno3", "smog", "no2"] },
            retenir: ["2 {NO2(g)} (brun) ⇌ {N2O4(g)} (incolore)."],
          },
          {
            titre: "Chercher la relation… avec un coefficient 2",
            blocs: [
              "On recommence la recherche avec ce second système. Le quotient le plus simple, <<[{N2O4}] // [{NO2}]>>, est-il constant ? Teste-le.",
              "Regarde bien l’équation : le coefficient de {NO2} est **2**. Que faut-il faire de ce 2 ? Le multiplier, ou le mettre en exposant ?",
              "Une seule formule donne quatre fois le même résultat.",
            ],
            note: "Les pages 156-157 du manuel (tableau II) ne figuraient pas dans le document fourni : les valeurs de ce tableau ont été calculées pour l’application avec la constante donnée page 158 (5,0).",
            cherche: true,
            visuel: { diagram: "relation", props: { sys: 2 } },
            retenir: ["Pour 2 {NO2} ⇌ {N2O4}, c’est <<[{N2O4}] // [{NO2}]²>> qui est constant : le coefficient 2 devient un **exposant**."],
          },
        ],
        check: { q: "Dans 2 {NO2} ⇌ {N2O4}, que devient le coefficient 2 dans le quotient constant ?", o: ["Un exposant : [{NO2}]²", "Un facteur : 2 · [{NO2}]", "Il disparaît : [{NO2}]", "Un diviseur : [{NO2}] divisé par 2"], a: 0, e: "Le test le montre : seul <<[{N2O4}] // [{NO2}]²>> donne le même nombre pour les quatre expériences." },
      },
    ],
  },
  // ============================================================= PARTIE 2
  {
    id: "P2", n: 2, titre: "La loi de Guldberg et Waage", sous: "Énoncé · écrire l’expression de {Kc} · solides et solvant · ce qui change ou non {Kc} · signification",
    lecons: [
      {
        id: "p2a", titre: "La constante d’équilibre {Kc}", resume: "L’énoncé de la loi et l’expression générale.",
        pages: [
          {
            titre: "Une loi valable pour tous les équilibres",
            blocs: [
              "En 1864, deux scientifiques norvégiens, Cato Maximilian [[Guldberg]] et Peter [[Waage]], généralisent ce que tu viens de découvrir : la relation existe pour **tout** système à l’état d’équilibre.",
              "Pour un système d’équation a A + b B ⇌ m M + n N, la [[loi de Guldberg et Waage|loi]] s’écrit :",
            ],
            formule: ["{Kc} = <<[M]ᵐ · [N]ⁿ // [A]ᵃ · [B]ᵇ>>"],
            visuel: { diagram: "expression" },
            retenir: ["Loi de Guldberg et Waage : à l’équilibre et à une température donnée, {Kc} = <<[M]ᵐ · [N]ⁿ // [A]ᵃ · [B]ᵇ>> est constant.", "{Kc} est la **constante d’équilibre** ; l’indice c signifie « exprimée en concentrations »."],
          },
          {
            titre: "Les règles pour écrire {Kc}",
            blocs: [
              "1. Au **[[numérateur|numerateur]]** (en haut) : les concentrations des **produits** à l’équilibre.",
              "2. Au **[[dénominateur|denominateur]]** (en bas) : les concentrations des **réactifs** à l’équilibre.",
              "3. Chaque concentration est élevée à une **puissance égale à son [[coefficient stœchiométrique|coef]]**. Un coefficient 1 ne s’écrit pas.",
              "4. Entre les concentrations, on met toujours un signe **multiplier**, jamais un signe plus, même si l’équation contient des « + ».",
              "L’expression et la valeur de {Kc} sont propres à chaque réaction. Construis les expressions dans le schéma, en commençant par la première.",
            ],
            visuel: { diagram: "constructeur", props: { list: ["fescn", "no2", "hi", "nh3", "so3", "nocl"] } },
            retenir: ["Produits en haut, réactifs en bas ; coefficients en exposants ; des « fois », jamais des « plus »."],
          },
        ],
        check: { q: "Quelle est l’expression correcte de {Kc} pour {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)} ?", o: ["<<[{NH3}]² // [{N2}] · [{H2}]³>>", "<<[{N2}] · [{H2}]³ // [{NH3}]²>>", "<<2 · [{NH3}] // [{N2}] + 3 · [{H2}]>>", "<<[{NH3}]² // [{N2}] + [{H2}]³>>"], a: 0, e: "Produit en haut avec l’exposant 2 ; réactifs en bas, multipliés, avec l’exposant 3 pour {H2}." },
      },
      {
        id: "p2b", titre: "Et les solides ? Et l’eau ?", resume: "Certaines espèces n’apparaissent pas dans {Kc}.",
        pages: [
          {
            titre: "La concentration d’un solide est constante",
            blocs: [
              "Prenons la [[dissolution]] du chlorure d’argent, un solide blanc très peu soluble : {AgCl(s)} ⇌ {Ag^+(aq)} + {Cl^-(aq)}.",
              "La « concentration » du solide est [{AgCl}] = n / V = <<m // V · M>>. Or m / V est la [[masse volumique]] du solide et M sa [[masse molaire]] : deux valeurs fixes. Le résultat est donc **toujours le même**, quelle que soit la quantité de solide.",
              "Comme elle ne varie jamais, on ne la fait pas apparaître dans l’expression : il reste {Kc} = [{Ag^+}] · [{Cl^-}]. Ajoute du solide dans le schéma pour le vérifier.",
            ],
            visuel: { diagram: "solide" },
            retenir: ["Les **solides** n’apparaissent pas dans l’expression de {Kc}, car leur concentration est constante.", "{AgCl(s)} ⇌ {Ag^+(aq)} + {Cl^-(aq)} : {Kc} = [{Ag^+}] · [{Cl^-}]."],
          },
          {
            titre: "Quelques expressions sans dénominateur",
            blocs: [
              "Quand tous les réactifs sont solides, il n’y a rien à écrire au dénominateur : on écrit simplement le produit du dessus. Exemple : {CaCO3(s)} ⇌ {CaO(s)} + {CO2(g)} donne {Kc} = [{CO2}].",
              "**Et l’eau liquide ?** Quand l’eau est le [[solvant]] d’une solution diluée, elle est en si grande quantité (environ 55 mol/L) que sa concentration ne varie pratiquement pas : on ne l’écrit pas non plus.",
              "Mais si l’eau est un réactif ou un produit **parmi d’autres**, sans être le solvant (comme dans la formation d’un ester), elle apparaît dans {Kc}. De même, l’eau à l’état gazeux {H2O(g)} apparaît toujours.",
            ],
            note: "Le manuel n’énonce la règle que pour les solides. Pour l’eau solvant, c’est la convention habituelle ; vérifie avec ton professeur ce qu’il attend.",
            visuel: { diagram: "constructeur", props: { list: ["agcl", "caco3", "pbi2", "stibine", "acet", "nio"] } },
            retenir: ["Pas dans {Kc} : les solides (s) et l’eau quand elle est le solvant. Dans {Kc} : les gaz (g) et les espèces dissoutes (aq)."],
          },
        ],
        check: { q: "Quelle est l’expression de {Kc} pour {CaCO3(s)} ⇌ {CaO(s)} + {CO2(g)} ?", o: ["{Kc} = [{CO2}]", "{Kc} = <<[{CaO}] · [{CO2}] // [{CaCO3}]>>", "{Kc} = <<[{CO2}] // [{CaCO3}]>>", "{Kc} = <<1 // [{CO2}]>>"], a: 0, e: "{CaCO3} et {CaO} sont solides : ils n’apparaissent pas. Il ne reste que le gaz, un produit." },
      },
      {
        id: "p2c", titre: "Ce qui change {Kc}… et ce qui ne la change pas", resume: "Concentrations initiales, température, unité, sens d’écriture.",
        pages: [
          {
            titre: "{Kc} ne dépend pas des concentrations initiales",
            blocs: [
              "À une température donnée, la valeur de {Kc} **ne dépend pas des concentrations initiales**. C’est justement ce que montraient les quatre expériences du tableau I.",
              "Pour une même valeur de {Kc}, il existe donc une infinité de mélanges à l’équilibre : les concentrations sont différentes, mais leur quotient est le même.",
              "Déplace les curseurs. Essaie aussi de partir uniquement du produit, ou presque : l’équilibre s’établit quand même.",
            ],
            visuel: { diagram: "initiales" },
            retenir: ["La valeur de {Kc} ne dépend pas des concentrations initiales.", "Plusieurs combinaisons de concentrations à l’équilibre correspondent à la même {Kc}."],
          },
          {
            titre: "{Kc} dépend de la température",
            blocs: [
              "Le seul facteur qui modifie la valeur de {Kc} est la **température**. Donner une valeur de {Kc} sans préciser la température n’a donc pas de sens.",
              "Pour la synthèse de l’ammoniac, {Kc} passe de 4·10⁸ à 25 °C à 0,3 à 400 °C : plus d’un milliard de fois plus petite !",
              "Attention : l’**expression** de {Kc} ne change pas avec la température, seule sa **valeur** change.",
            ],
            visuel: { diagram: "temperature" },
            retenir: ["{Kc} dépend de la température du système à l’équilibre, et d’elle seule.", "Quand la température change, la valeur de {Kc} change ; son expression reste la même."],
          },
          {
            titre: "Pas d’unité, et un sens d’écriture",
            blocs: [
              "Par commodité, les chimistes **n’attribuent pas d’unité** à {Kc} : l’unité varierait d’une réaction à l’autre selon les coefficients.",
              "**Pour aller plus loin.** {Kc} correspond à une équation écrite dans un sens précis. Si tu inverses l’équation, tu inverses le quotient : {K'c} = <<1 // {Kc}>>.",
              "Un [[catalyseur]] accélère la réaction directe et la réaction inverse de la même façon : l’équilibre est atteint plus vite, mais {Kc} ne change pas.",
            ],
            table: { head: ["Ce qu’on modifie", "La valeur de {Kc}"], rows: [["les concentrations initiales", "ne change pas"], ["la quantité de solide", "ne change pas"], ["le volume du récipient", "ne change pas"], ["l’ajout d’un catalyseur", "ne change pas"], ["la **température**", "**change**"], ["le sens d’écriture de l’équation", "devient 1 / {Kc}"]] },
            visuel: { photos: ["no2"] },
            retenir: ["{Kc} n’a pas d’unité.", "Si on écrit l’équation à l’envers, la constante devient 1 / {Kc}."],
          },
        ],
        check: { q: "On double la concentration initiale d’un réactif, sans changer la température. Que devient {Kc} ?", o: ["Elle ne change pas", "Elle double", "Elle est divisée par deux", "Elle est élevée au carré"], a: 0, e: "Les concentrations à l’équilibre changent, mais leur quotient {Kc} reste le même tant que la température ne change pas." },
      },
      {
        id: "p2d", titre: "Que veut dire une grande ou une petite {Kc} ?", resume: "{Kc} renseigne sur la proportion de produits.",
        pages: [
          {
            titre: "{Kc} et la proportion de produits",
            blocs: [
              "{Kc} est un quotient : produits sur réactifs. Si {Kc} est **grande**, le numérateur l’emporte : il y a beaucoup de produits à l’équilibre. Si {Kc} est **petite**, ce sont les réactifs qui dominent.",
              "Le schéma montre la réaction la plus simple, R ⇌ P. Mets {Kc} à 0,1, puis à 1, puis à 10 : tu retrouves le graphique du manuel (9 %, 50 %, 91 % de produit).",
              "Continue jusqu’à 10³ : il ne reste presque plus de réactif.",
            ],
            visuel: { diagram: "avancement" },
            retenir: ["Plus {Kc} est élevée, plus la proportion de produits est élevée et plus la réaction tend à être complète.", "Plus {Kc} est petite, plus la réaction est incomplète."],
          },
          {
            titre: "Le degré d’avancement",
            blocs: [
              "On dit aussi que le [[degré d’avancement|avancement]] de la réaction est élevé quand {Kc} est grande, peu élevé quand {Kc} est petite. Une réaction au degré d’avancement élevé est « déplacée vers la droite », du côté des produits.",
              "Dans notre exemple, {Kc}({Fe^3+} + {SCN^-}) = 3,1·10² et {Kc}(2 {NO2}) = 5,0 : la première réaction est plus avancée que la seconde.",
              "**Attention.** On compare directement deux {Kc} quand les équations ont la même forme (mêmes coefficients). Et {Kc} ne dit **rien sur la vitesse** : une réaction peut avoir une {Kc} énorme et être extrêmement lente.",
            ],
            table: { head: ["Équation (même forme)", "{Kc}"], rows: [["{AgBrO3(s)} ⇌ {Ag^+(aq)} + {BrO3^-(aq)}", "5,8·10⁻⁵ : la plus avancée"], ["{AgIO3(s)} ⇌ {Ag^+(aq)} + {IO3^-(aq)}", "3,1·10⁻⁸"], ["{AgI(s)} ⇌ {Ag^+(aq)} + {I^-(aq)}", "1,5·10⁻¹⁶ : la moins avancée"]] },
            visuel: { photos: ["agcl", "pbi2"] },
            retenir: ["Degré d’avancement élevé = {Kc} grande = réaction déplacée vers la droite.", "{Kc} renseigne sur la proportion de produits, pas sur la vitesse."],
          },
        ],
        check: { q: "Trois réactions de même forme ont pour {Kc} : 5,8·10⁻⁵ ; 3,1·10⁻⁸ ; 1,5·10⁻¹⁶. Laquelle a le degré d’avancement le plus élevé ?", o: ["Celle dont {Kc} = 5,8·10⁻⁵", "Celle dont {Kc} = 3,1·10⁻⁸", "Celle dont {Kc} = 1,5·10⁻¹⁶", "On ne peut pas savoir"], a: 0, e: "La plus grande des trois est 5,8·10⁻⁵, car −5 est le plus grand exposant." },
      },
    ],
  },
  // ============================================================= PARTIE 3
  {
    id: "P3", n: 3, titre: "Complète ou incomplète ? Utiliser une table de {Kc}", sous: "La table des constantes · la limite 10³ · simple ou double flèche",
    lecons: [
      {
        id: "p3a", titre: "La table des constantes d’équilibre", resume: "Une limite choisie par les chimistes : 10³.",
        pages: [
          {
            titre: "Des valeurs de 10⁴⁰⁰ à 10⁻⁵²",
            blocs: [
              "Le tableau rassemble neuf réactions, classées de la plus complète à la plus incomplète. La valeur de {Kc} y prend des valeurs extrêmes.",
              "En réalité, il n’y a pas de frontière naturelle entre « complète » et « incomplète ». Les chimistes ont donc choisi une limite **arbitraire**, c’est-à-dire fixée par convention : **10³**.",
              "Clique sur chaque réaction : de quel côté de la limite se trouve-t-elle ?",
            ],
            visuel: { diagram: "echelle" },
            retenir: ["Si {Kc} > 10³, la réaction est considérée comme **complète**.", "Si {Kc} ≤ 10³, la réaction est considérée comme **incomplète** (limitée à un équilibre)."],
          },
          {
            titre: "Simple flèche ou double flèche",
            blocs: [
              "Les réactions 1, 2, 3 et 4 du tableau ont une {Kc} bien plus grande que 10³ : elles sont pratiquement complètes. On les écrit avec une **simple flèche** (→).",
              "Exemple : {C3H8(g)} + 5 {O2(g)} → 3 {CO2(g)} + 4 {H2O(g)}.",
              "Les réactions 5 à 9 ont une {Kc} inférieure à 10³ : elles sont incomplètes. On garde la **double flèche** (⇌).",
              "Attention au cas de la limite : {Kc} = 10³ exactement compte comme incomplète (signe ≤).",
            ],
            table: { head: ["Je lis", "Je conclus", "J’écris"], rows: [["{Kc} = 10³⁹", "10³⁹ > 10³ : complète", "→"], ["{Kc} = 50", "50 ≤ 10³ : incomplète", "⇌"], ["{Kc} = 10⁻¹⁰", "10⁻¹⁰ ≤ 10³ : (très) incomplète", "⇌"]] },
            visuel: { diagram: "avancement" },
            retenir: ["{Kc} > 10³ : simple flèche (→). {Kc} ≤ 10³ : double flèche (⇌)."],
          },
        ],
        check: { q: "La réaction {H2(g)} + {I2(g)} ⇌ 2 {HI(g)} a une constante {Kc} = 50. Elle est considérée comme…", o: ["incomplète, car 50 ≤ 10³", "complète, car 50 > 1", "complète, car il y a plus de produits que de réactifs", "impossible, car {Kc} doit être inférieure à 1"], a: 0, e: "La limite est 10³ = 1000, pas 1. Avec {Kc} = 50, les produits dominent, mais il reste des réactifs : la réaction est incomplète." },
      },
    ],
  },
  // ============================================================= PARTIE 4
  {
    id: "P4", n: 4, titre: "Calculer avec {Kc}", sous: "Le tableau d’avancement · calculer {Kc} · calculer les concentrations · équations du second degré · masses et solides",
    lecons: [
      {
        id: "p4a", titre: "Calculer {Kc} à partir des quantités de matière", resume: "Une seule donnée à l’équilibre suffit.",
        pages: [
          {
            titre: "L’outil : le tableau d’avancement",
            blocs: [
              "Pour calculer {Kc}, il n’est pas nécessaire de mesurer toutes les concentrations à l’équilibre : **une seule** suffit souvent. Les autres se déduisent du [[tableau d’avancement|tableau]], aussi appelé [[bilan de matière|tableau]].",
              "Il a quatre lignes : {n_i} (quantité initiale), {n_r} (quantité qui réagit ou qui apparaît), {n_éq} (quantité à l’équilibre) et [X] (concentration à l’équilibre).",
              "Le signe **−** indique ce qui disparaît (réactifs), le signe **+** ce qui apparaît (produits). Légende le tableau de mémoire.",
            ],
            formule: ["{n_éq} = {n_i} + {n_r}", "[X] = <<{n_éq} // V>>"],
            visuel: { diagram: "tableau_leg" },
            retenir: ["Les quatre lignes : {n_i}, {n_r} (− réactifs, + produits), {n_éq} = {n_i} + {n_r}, puis [X] = {n_éq} / V.", "Seule la ligne {n_r} suit les coefficients de l’équation."],
          },
          {
            titre: "Un exemple résolu : la synthèse de HI",
            blocs: [
              "Suis la résolution étape par étape dans le schéma. À chaque étape, essaie de prévoir les nombres qui vont apparaître.",
              "Les trois questions à te poser : 1) Que sais-je ? 2) Combien a réagi ? 3) Combien s’est-il formé, d’après les coefficients ?",
              "Le résultat, {Kc} = 50, est la valeur que tu as vue dans la table des constantes.",
            ],
            visuel: { diagram: "methode", props: { cas: "hi" } },
            retenir: ["Méthode : équation → tableau → concentrations (diviser par V) → expression de {Kc} → calcul."],
          },
          {
            titre: "Les coefficients et le volume : deux pièges",
            blocs: [
              "**Piège n° 1 : les coefficients.** Dans 2 {SO2} + {O2} ⇌ 2 {SO3}, il réagit deux fois moins de {O2} que de {SO2}. Le coefficient intervient deux fois : dans la ligne {n_r}, **et** en exposant dans {Kc}.",
              "**Piège n° 2 : le volume.** Prends le volume du **mélange** réactionnel. Un ballon de 500 mL qui contient 250 mL de solution : V = 0,250 L !",
              "Suis l’exemple : cette fois, on connaît la quantité de produit à l’équilibre.",
            ],
            visuel: { diagram: "methode", props: { cas: "so3" } },
            retenir: ["Le coefficient sert deux fois : dans la ligne {n_r} et comme exposant dans {Kc}.", "On remplace dans {Kc} des concentrations (mol/L), jamais des moles."],
          },
        ],
        check: { q: "Dans 2 {SO2} + {O2} ⇌ 2 {SO3}, il s’est formé 0,40 mol de {SO3}. Que vaut {n_r} pour {O2} ?", o: ["−0,20 mol", "−0,40 mol", "−0,80 mol", "+0,20 mol"], a: 0, e: "Le coefficient de {O2} (1) est la moitié de celui de {SO3} (2) : 0,40 / 2 = 0,20 mol, avec un signe − car le dioxygène disparaît." },
      },
      {
        id: "p4b", titre: "Calculer les concentrations à partir de {Kc}", resume: "L’inconnue s’appelle x.",
        pages: [
          {
            titre: "Quand on ne connaît rien à l’équilibre",
            blocs: [
              "Problème inverse : on connaît {Kc} et les quantités initiales, on cherche les concentrations à l’équilibre.",
              "On ne sait pas combien de réactif a disparu. On appelle cette [[quantité inconnue|inconnue]] **x**, et on remplit tout le tableau avec x : **−x** pour ce qui disparaît, **+x** pour ce qui apparaît. S’il y a un coefficient 2, on écrit 2x.",
              "Voici le problème du manuel : la formation d’un [[ester]], une molécule odorante.",
            ],
            visuel: { diagram: "methode", props: { cas: "ester" } },
            retenir: ["Si aucune quantité à l’équilibre n’est connue, on appelle x la quantité qui réagit.", "Un coefficient 2 donne 2x dans la ligne {n_r}."],
          },
          {
            titre: "Résoudre l’équation et choisir la bonne racine",
            blocs: [
              "En remplaçant dans {Kc}, on obtient souvent une [[équation du second degré|second_degre]] : a x² + b x + c = 0. On calcule le [[discriminant]] Δ = b² − 4ac, puis les deux racines.",
              "En mathématiques, les deux racines sont correctes. En chimie, **une seule a un sens** : x doit être **positif** et **plus petit que la quantité initiale** du réactif.",
              "Avec le schéma, vérifie le problème de l’ester : x₁ = 0,67 et x₂ = 2. Pourquoi faut-il rejeter 2 ?",
            ],
            formule: ["x = <<−b ± √Δ // 2a>> avec Δ = b² − 4ac"],
            visuel: { diagram: "second_degre" },
            retenir: ["La valeur de x qui a une signification chimique est positive et plus petite que la quantité de matière initiale."],
          },
          {
            titre: "Un raccourci : le carré parfait",
            blocs: [
              "Dans le problème de l’ester, on avait 4 = <<x² // (1,00 − x)²>>. Numérateur et dénominateur sont des carrés : on peut prendre la **racine carrée des deux membres**.",
              "On obtient 2 = <<x // 1,00 − x>>, donc 2,00 − 2x = x, puis 3x = 2,00 et x = 0,67. Plus de second degré !",
              "Ce raccourci ne marche que si tout le quotient est un [[carré parfait|carre_parfait]] : il faut que les réactifs aient la même concentration à l’équilibre. Le schéma t’aide à choisir ta méthode.",
            ],
            visuel: { diagram: "choix" },
            retenir: ["Quotient de la forme <<x² // (a − x)²>> : je prends la racine carrée des deux membres. Sinon : discriminant."],
          },
          {
            titre: "Quand ce n’est pas un carré parfait",
            blocs: [
              "Avec {SO2Cl2(g)} ⇌ {SO2(g)} + {Cl2(g)}, on obtient {Kc} = <<x² // 1,00 − x>> : le dénominateur n’est pas un carré. Il faut utiliser le discriminant.",
              "Suis l’exemple, puis observe l’effet de {Kc} (calculs du manuel, exercice C3) : quand {Kc} devient très petite, presque rien ne réagit.",
            ],
            table: { head: ["{Kc}", "[{SO2Cl2}]", "[{SO2}] = [{Cl2}]"], rows: [["1,00", "0,382", "0,618"], ["1,00·10⁻²", "0,905", "9,51·10⁻²"], ["1,00·10⁻⁵", "0,997", "3,16·10⁻³"]] },
            note: "Concentrations en mol/L, pour 1,00 mol de {SO2Cl2} au départ dans 1,00 L.",
            visuel: { diagram: "methode", props: { cas: "so2cl2" } },
            retenir: ["Toujours vérifier : je remets mes concentrations dans {Kc} et je dois retrouver la valeur donnée."],
          },
        ],
        check: { q: "On part de 0,50 mol de réactif. L’équation donne x₁ = 0,31 et x₂ = 1,40. Quelle valeur choisir ?", o: ["0,31, car elle est positive et plus petite que 0,50", "1,40, car c’est la plus grande", "Les deux, on fait la moyenne", "Aucune des deux"], a: 0, e: "Il ne peut pas disparaître 1,40 mol d’un réactif dont on n’avait que 0,50 mol." },
      },
      {
        id: "p4c", titre: "Problèmes avec des solides et des masses", resume: "Le nickel des pièces de monnaie.",
        pages: [
          {
            titre: "Solides et masses : la fabrication du nickel",
            blocs: [
              "Certains problèmes donnent ou demandent une **masse**. On passe de la masse à la quantité de matière avec la [[masse molaire]] : n = m / M, et m = n · M.",
              "S’il y a des solides, ils figurent dans le bilan de matière, mais pas dans l’expression de {Kc}. « En large excès » veut dire qu’on est sûr de ne pas en manquer.",
              "Exemple : {NiO(s)} + {CO(g)} ⇌ {Ni(s)} + {CO2(g)}. Ici, l’équation à résoudre est du premier degré.",
            ],
            formule: ["n = <<m // M>>   et   m = n · M"],
            visuel: { diagram: "methode", props: { cas: "nio" } },
            retenir: ["Masse donnée : je la convertis d’abord en moles (n = m / M).", "Un solide a sa colonne dans le bilan, mais pas sa place dans {Kc}."],
          },
        ],
        check: { q: "Dans {NiO(s)} + {CO(g)} ⇌ {Ni(s)} + {CO2(g)}, quelle est l’expression de {Kc} ?", o: ["<<[{CO2}] // [{CO}]>>", "<<[{Ni}] · [{CO2}] // [{NiO}] · [{CO}]>>", "<<[{CO}] // [{CO2}]>>", "[{CO2}]"], a: 0, e: "NiO et Ni sont solides : ils n’apparaissent pas. Le CO est un gaz, il reste au dénominateur." },
      },
    ],
  },
  // ============================================================= PARTIE 5
  {
    id: "P5", n: 5, titre: "La constante {Kp} (facultatif)", sous: "Pression partielle · expression de {Kp} · calculs avec des pressions",
    lecons: [
      {
        id: "p5a", titre: "La pression partielle", resume: "Chaque gaz exerce sa propre pression.",
        pages: [
          {
            titre: "Un mélange de gaz dans un récipient",
            blocs: [
              "Le manuel précise que tout ce qui concerne {Kp} dans ce chapitre est **facultatif** : demande à ton professeur si tu dois le connaître.",
              "Quand une réaction ne met en jeu que des **gaz**, il est parfois plus pratique d’utiliser des pressions que des concentrations.",
              "La [[pression partielle]] {p_i} d’un gaz i est la pression qu’il exercerait s’il occupait **seul** tout le volume du mélange, à la même température. La somme des pressions partielles est égale à la [[pression totale]].",
              "Dans le schéma, compare « Mélange », « A seul » et « B seul » : la pression de A ne change pas.",
            ],
            formule: ["{p_tot} = {p_A} + {p_B} + …"],
            visuel: { diagram: "pressions" },
            retenir: ["Pression partielle : pression qu’aurait le gaz s’il était seul dans tout le volume, à la même température.", "{p_tot} = somme des pressions partielles."],
          },
          {
            titre: "Mesurer une pression",
            blocs: [
              "On mesure la pression d’un gaz avec un [[manomètre|manometre]]. Le [[détendeur|detendeur]] d’une bouteille de gaz en porte souvent deux.",
              "Les unités utilisées ici sont l’[[atmosphère|atm]] (atm) et le [[bar]] : 1 atm = 1,013 bar.",
            ],
            visuel: { photos: ["detendeur"] },
            retenir: ["1 atm = 1,013 bar."],
          },
        ],
        check: { q: "Un récipient contient du {NO2} à 0,15 atm et du {N2O4} à 0,16 atm (pressions partielles). Quelle est la pression totale ?", o: ["0,31 atm", "0,024 atm", "0,155 atm", "0,01 atm"], a: 0, e: "La pression totale est la somme des pressions partielles : 0,15 + 0,16 = 0,31 atm." },
      },
      {
        id: "p5b", titre: "L’expression et le calcul de {Kp}", resume: "Même règle que {Kc}, avec des pressions.",
        pages: [
          {
            titre: "Écrire {Kp}",
            blocs: [
              "Pour a A(g) + b B(g) ⇌ m M(g) + n N(g), la loi de Guldberg et Waage peut s’écrire avec les pressions partielles. Les règles sont **les mêmes** que pour {Kc} : produits en haut, réactifs en bas, coefficients en exposants.",
              "Exemple : pour 2 {NO2(g)} ⇌ {N2O4(g)}, {Kp} = <<{p_N2O4} // ({p_NO2})²>>.",
            ],
            formule: ["{Kp} = <<({p_M})ᵐ · ({p_N})ⁿ // ({p_A})ᵃ · ({p_B})ᵇ>>"],
            visuel: { diagram: "constructeur", props: { p: true, list: ["no2", "pcl5", "meoh", "nh3", "propane"] } },
            retenir: ["{Kp} s’écrit comme {Kc}, en remplaçant les concentrations par les pressions partielles. Uniquement pour des gaz."],
          },
          {
            titre: "Calculer {Kp}",
            blocs: [
              "À 25 °C, à l’équilibre, {p_NO2} = 0,15 atm et {p_N2O4} = 0,16 atm. On remplace : {Kp} = <<0,16 // (0,15)²>> = 7,11.",
              "Contrairement à {Kc}, la valeur de {Kp} **dépend de l’unité** de pression choisie. En bars, on aurait trouvé 7,02. Dans ce cours, on utilise l’atmosphère : précise toujours l’unité.",
              "Pour calculer des pressions à partir de {Kp}, on utilise le même tableau d’avancement, directement avec les pressions (à volume et température constants, la pression d’un gaz est proportionnelle à sa quantité).",
            ],
            formule: ["{Kp} = <<0,16 // 0,15²>> = 7,11"],
            visuel: { diagram: "pressions" },
            retenir: ["{Kp} se calcule avec les pressions partielles à l’équilibre ; sa valeur dépend de l’unité de pression (ici l’atm)."],
          },
        ],
        check: { q: "Quelle est l’expression de {Kp} pour 2 {HI(g)} ⇌ {H2(g)} + {I2(g)} ?", o: ["<<{p_H2} · {p_I2} // ({p_HI})²>>", "<<{p_H2} + {p_I2} // 2 · {p_HI}>>", "<<({p_HI})² // {p_H2} · {p_I2}>>", "<<2 · {p_HI} // {p_H2} + {p_I2}>>"], a: 0, e: "Produits en haut (multipliés, pas additionnés), réactif en bas avec l’exposant 2." },
      },
    ],
  },
  // ============================================================= PARTIE 6
  {
    id: "P6", n: 6, titre: "Pour en savoir plus : les océans, et les pièges", sous: "Un équilibre chimique menacé · l’acidification · idées fausses à éviter",
    lecons: [
      {
        id: "p6a", titre: "Un équilibre menacé : l’acidification des océans", resume: "{Kc} explique pourquoi l’océan absorbe le CO₂.",
        pages: [
          {
            titre: "Des coquilles qui se dissolvent",
            blocs: [
              "Les [[ptéropodes|pteropode]] sont de petits escargots marins des mers froides, un maillon important de la chaîne alimentaire. Des scientifiques observent que leur coquille s’abîme quand l’eau devient plus acide.",
              "Leur coquille est faite d’[[aragonite]], une forme de carbonate de calcium {CaCO3}. Les coraux aussi fabriquent leur squelette avec du carbonate de calcium.",
              "Le responsable : le dioxyde de carbone rejeté par les activités humaines, dont une partie se dissout dans la mer.",
            ],
            visuel: { photos: ["ptero", "coquille", "corail"] },
            retenir: ["Les coquilles d’aragonite ({CaCO3}) sont attaquées quand l’eau de mer devient plus acide."],
          },
          {
            titre: "L’équilibre entre l’air et la mer",
            blocs: [
              "La dissolution du {CO2} dans l’eau est un équilibre : {CO2(g)} ⇌ {CO2(aq)}.",
              "Quand les activités humaines font augmenter [{CO2(g)}], le quotient doit rester égal à {Kc} : [{CO2(aq)}] augmente donc aussi. L’océan se charge en {CO2}. Augmente le {CO2} de l’air dans le schéma.",
              "{Kc} dépend de la température : elle est plus grande dans l’eau froide. C’est pourquoi les mers polaires absorbent plus facilement le {CO2}.",
            ],
            formule: ["{Kc} = <<[{CO2(aq)}] // [{CO2(g)}]>>"],
            visuel: { diagram: "ocean" },
            retenir: ["Si [{CO2(g)}] augmente, [{CO2(aq)}] augmente pour que {Kc} reste constante.", "{Kc} est plus grande dans l’eau froide : le {CO2} s’y dissout mieux."],
          },
          {
            titre: "Du CO₂ dissous à l’acide",
            blocs: [
              "Une partie du {CO2} dissous réagit avec l’eau et forme de l’[[acide carbonique|carbonique]], comme dans les boissons gazeuses : {CO2(aq)} + {H2O(l)} ⇌ {H2CO3(aq)}. Plus il y a de {CO2} dissous, plus il se forme d’acide.",
              "C’est l’[[acidification]] des océans. L’eau de mer reste légèrement basique (pH proche de 8), mais son pH diminue.",
              "D’après l’expérience citée par le manuel, un doublement du {CO2} de l’air ralentirait la fabrication des coquilles et des coraux de 10 à 40 %.",
            ],
            table: { head: ["Donnée", "Manuel", "Valeur récente"], rows: [["{CO2} dans l’air", "400 ppm", "environ 425 ppm (moyenne 2025)"], ["Part du {CO2} émis absorbée par l’océan", "environ un tiers", "environ un quart"], ["Avant l’ère industrielle", "—", "environ 280 ppm"]] },
            note: "Valeurs récentes : IPSL (base SOCAT, 2026) et Agence européenne pour l’environnement.",
            visuel: { photos: ["corail"] },
            retenir: ["Plus de {CO2} dissous → plus d’acide carbonique → pH de l’océan plus bas → coquilles et coraux fragilisés."],
          },
        ],
        check: { q: "Pourquoi l’augmentation du {CO2} dans l’air augmente-t-elle le {CO2} dissous dans la mer ?", o: ["Parce que le rapport des deux concentrations doit rester égal à {Kc}", "Parce que {Kc} augmente avec la concentration en {CO2}", "Parce que la mer se réchauffe", "Parce que le {CO2} est plus lourd que l’air"], a: 0, e: "À une température donnée, {Kc} est constante : si le dénominateur augmente, le numérateur augmente aussi." },
      },
      {
        id: "p6b", titre: "Les pièges à éviter", resume: "Dix erreurs fréquentes, et comment les corriger.",
        pages: [
          {
            titre: "Idées fausses sur l’équilibre et sur {Kc}", full: true,
            blocs: ["Lis chaque idée fausse, cache la colonne de droite et essaie de la corriger toi-même."],
            table: { head: ["On entend souvent…", "En réalité…"], rows: [
              ["« À l’équilibre, les concentrations sont égales. »", "Elles sont **constantes**, rarement égales. C’est le quotient {Kc} qui est fixé."],
              ["« Le produit des réactifs est égal au produit des produits. »", "Ce serait vrai seulement si {Kc} = 1."],
              ["« Si je mets plus de réactif, {Kc} augmente. »", "{Kc} ne dépend que de la **température**."],
              ["« Une grande {Kc} veut dire une réaction rapide. »", "{Kc} parle de la **proportion** de produits, pas de la vitesse."],
              ["« Une {Kc} négative… »", "{Kc} est toujours **positive**. 10⁻⁵² est très petit, mais positif."],
              ["« {Kc} < 1 veut dire que la réaction n’a pas lieu. »", "Elle a lieu, mais elle est très incomplète."],
              ["« J’additionne les concentrations, puisqu’il y a un + dans l’équation. »", "On les **multiplie**."],
              ["« Le coefficient se place devant : 2 · [{NO2}]. »", "Il se place en **exposant** : [{NO2}]²."],
              ["« Je remplace directement les moles dans {Kc}. »", "On divise d’abord par le volume. (Le volume ne se simplifie que s’il y a autant de concentrations en haut qu’en bas, exposants compris.)"],
              ["« Le solide est là, donc je l’écris dans {Kc}. »", "Un solide n’apparaît jamais dans {Kc}."],
            ] },
            retenir: ["{Kc} est positive, sans unité, ne dépend que de la température, et ne dit rien de la vitesse."],
          },
        ],
        check: { q: "Dans quel cas peut-on remplacer directement les quantités de matière (en mol) dans {Kc} sans diviser par V ?", o: ["Quand la somme des exposants est la même en haut et en bas", "Toujours", "Quand le volume est de 10 L", "Quand il y a un solide"], a: 0, e: "Pour {H2} + {I2} ⇌ 2 {HI}, par exemple, on a 2 en haut et 1 + 1 en bas : les V se simplifient. Pour 2 {SO2} + {O2} ⇌ 2 {SO3}, non. En cas de doute, divise toujours !" },
      },
    ],
  },
];

export const ALL_LESSONS = COURS.flatMap(p => p.lecons.map(l => ({ ...l, part: p.id, partN: p.n })));
