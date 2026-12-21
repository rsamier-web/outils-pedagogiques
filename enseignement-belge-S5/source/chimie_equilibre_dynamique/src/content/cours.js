// Cours découpé en pages courtes (segmentation), texte + schéma côte à côte (contiguïté),
// termes du glossaire signalés [[…]] (clic = définition), formules entre accolades {…},
// une question de récupération à la fin de chaque leçon. Visuel : { diagram: id, props } ou { photos: [clés] }.
// D'après le manuel de chimie de 5e (UAA7 « Les équilibres chimiques », chapitre 1, p. 124 à 137).

export const COURS = [
  {
    id: "P1", n: 1, titre: "Réactions complètes et incomplètes", sous: "Prérequis · magnésium et acide chlorhydrique · ions fer(III) et thiocyanate · définitions",
    lecons: [
      {
        id: "p1a", titre: "Ce que tu dois déjà savoir", resume: "Réactifs, produits, coefficients, mole, réactif limitant.",
        pages: [
          {
            titre: "Réactifs, produits et équation",
            blocs: [
              "Lors d’une [[réaction chimique|reaction]], des [[réactifs|reactif]] se transforment en [[produits|produit]]. On la modélise par une [[équation chimique|equation]] : les réactifs à gauche, les produits à droite, séparés par une flèche.",
              "Les [[coefficients stœchiométriques|coef]] indiquent dans quelles proportions les entités réagissent et se forment. Dans 2 {SO2(g)} + {O2(g)} → 2 {SO3(g)}, 2 mol de {SO2} réagissent avec 1 mol de {O2} pour former 2 mol de {SO3}.",
              "Les quantités qui réagissent et qui se forment sont donc **proportionnelles aux coefficients**. Essaie le calculateur : si 0,14 mol de {SO2} réagissent, combien de {O2} réagit ? combien de {SO3} se forme ?",
            ],
            visuel: { diagram: "stoechio" },
            retenir: ["Réactifs → produits ; les coefficients stœchiométriques donnent les proportions dans lesquelles les entités réagissent et se forment."],
          },
          {
            titre: "Quantité de matière et réactif limitant",
            blocs: [
              "La [[quantité de matière|qte]] (symbole n) se mesure en [[moles|mole]] (mol). En solution, on utilise aussi la [[concentration]] en mol/L.",
              "Les indices (s), (l), (g) et (aq) donnent l’[[état physique|etat_phys]] : solide, liquide, gazeux ou dissous dans l’eau ([[aqueux]]).",
              "Jusqu’ici, tu as toujours considéré qu’une réaction s’arrête quand un réactif, le [[réactif limitant|limitant]], est épuisé ; l’autre réactif est éventuellement [[en excès|exces]]. Observe le modèle : avec 3 Mg et 10 HCl, tout le magnésium disparaît et il reste 4 HCl.",
            ],
            visuel: { diagram: "avant_apres", props: { cas: "mg" } },
            retenir: ["n en mol ; concentration en mol/L ; (s) solide, (l) liquide, (g) gaz, (aq) en solution aqueuse.", "Le réactif limitant est celui qui est épuisé le premier ; l’autre est en excès."],
          },
        ],
        check: { q: "Dans 2 {SO2} + {O2} → 2 {SO3}, 0,20 mol de {SO2} ont réagi. Quelle quantité de {SO3} s’est formée ?", o: ["0,10 mol", "0,20 mol", "0,40 mol", "0,07 mol"], a: 1, e: "Les coefficients de {SO2} et de {SO3} sont égaux (2 et 2) : il se forme autant de {SO3} que de {SO2} qui a réagi, soit 0,20 mol." },
      },
      {
        id: "p1b", titre: "Expérience 1 : le magnésium dans l’acide chlorhydrique", resume: "Le magnésium disparaît complètement.",
        pages: [
          {
            titre: "Le matériel et les réactifs",
            blocs: [
              "Au cours de toutes les transformations rencontrées jusqu’à présent, on considérait que les réactifs se transformaient **complètement** en produits. Ce chapitre va montrer que ce n’est pas toujours le cas.",
              "Pour les deux expériences du laboratoire, on utilise : 3 tubes à essais, un porte-tubes, une pipette graduée de 10 mL, une poire à pipeter, une pince pour tube à essais, des allumettes et un erlenmeyer de 250 mL.",
              "Réactifs : du magnésium {Mg(s)}, de l’[[acide chlorhydrique|hcl]] {HCl} à 1 mol/L, du [[nitrate de fer(III)|nitrate_fer]] {Fe(NO3)3} à 0,1 mol/L, du [[thiocyanate d’ammonium|thiocyanate_amm]] {NH4SCN} à 0,1 mol/L et de l’[[eau déminéralisée|eau_demin]]. Légende le matériel de mémoire avec « Je m’entraîne ».",
            ],
            visuel: { diagram: "materiel" },
            retenir: ["Matériel : tube à essais, porte-tubes, pipette graduée, poire à pipeter, pince, erlenmeyer, allumettes."],
          },
          {
            titre: "Le magnésium disparaît complètement",
            blocs: [
              "On introduit un petit morceau de ruban de [[magnésium|magnesium]] dans l’acide chlorhydrique. Il se produit une [[effervescence]] due au dégagement de [[dihydrogène|dihydrogene]] {H2} : une allumette enflammée provoque un petit « pop ».",
              "Lorsque tout le magnésium a disparu, la réaction est terminée. Si on ajoute un second morceau de magnésium, la réaction redémarre : cela prouve qu’il restait de l’acide chlorhydrique.",
              "{Mg(s)} + 2 {HCl(aq)} → {MgCl2(aq)} + {H2(g)}",
            ],
            visuel: { diagram: "mg_hcl" },
            retenir: ["Le magnésium réagit complètement : la réaction est complète. On ne peut pas revenir au magnésium : elle est irréversible."],
          },
          {
            titre: "Une réaction complète",
            blocs: [
              "Cette réaction est considérée comme [[complète|complete]] car **un des réactifs** (le magnésium) a réagi complètement. Peu importe qu’il reste de l’acide : il suffit qu’au moins un réactif ait disparu.",
              "Elle est aussi dite [[irréversible|irreversible]] : les produits ({MgCl2} et {H2}) ne se retransforment pas en réactifs.",
              "D’autres métaux réagissent de la même manière avec l’acide chlorhydrique : la photo montre du zinc qui produit lui aussi une effervescence de dihydrogène.",
            ],
            visuel: { photos: ["zn_hcl"] },
            retenir: ["Une réaction complète est une réaction au cours de laquelle au moins un des réactifs réagit complètement."],
          },
        ],
        check: { q: "Pourquoi ajoute-t-on un second morceau de magnésium quand le premier a disparu ?", o: ["Pour vérifier s’il reste de l’acide chlorhydrique", "Pour accélérer la réaction", "Pour produire de l’eau", "Pour refroidir le tube"], a: 0, e: "La reprise de l’effervescence prouve qu’il restait de l’acide chlorhydrique : c’est le magnésium qui a été complètement consommé." },
      },
      {
        id: "p1c", titre: "Expérience 2 : les ions fer(III) et thiocyanate", resume: "Le rouge s’intensifie : les réactifs n’ont pas tout réagi.",
        pages: [
          {
            titre: "Des ions qui colorent la solution",
            blocs: [
              "La solution de nitrate de fer(III) {Fe(NO3)3} est jaune : c’est dû aux [[ions fer(III)|fe3]] {Fe^3+(aq)} ; les ions nitrate {NO3^-} ne colorent pas la solution.",
              "La solution de thiocyanate d’ammonium {NH4SCN} est incolore : elle contient des ions {NH4^+(aq)} et des [[ions thiocyanate|scn]] {SCN^-(aq)}, qui ne colorent pas la solution.",
              "Quand on mélange les deux solutions, il se forme des ions {FeSCN^2+} par association d’ions {Fe^3+} et d’ions {SCN^-} : ils colorent la solution en rouge. {Fe^3+(aq)} + {SCN^-(aq)} → {FeSCN^2+(aq)}",
            ],
            visuel: { diagram: "fe_scn" },
            retenir: ["{Fe^3+} : jaune ; {SCN^-} : incolore ; {FeSCN^2+} : rouge."],
          },
          {
            titre: "Le témoin de coloration",
            blocs: [
              "On verse 2 mL de chaque solution dans environ 150 mL d’eau : on obtient la [[solution initiale|sol_initiale]], rouge orangé. On la répartit dans trois tubes : le tube 1 sert de [[témoin de coloration|temoin]].",
              "Dans le tube 2, on ajoute 3 mL de nitrate de fer(III) (des ions {Fe^3+}) : le rouge s’intensifie. Il s’est formé plus d’ions {FeSCN^2+} : il restait donc des ions {SCN^-} libres.",
              "Dans le tube 3, on ajoute 3 mL de thiocyanate d’ammonium (des ions {SCN^-}) : le rouge s’intensifie aussi. Il restait donc des ions {Fe^3+} libres. Fais l’expérience dans le schéma, puis coche « Et si la réaction était complète ? ».",
            ],
            visuel: { diagram: "fe_scn" },
            retenir: ["Comparer avec un témoin de coloration permet de voir si la couleur s’intensifie, donc s’il restait un réactif."],
          },
          {
            titre: "Une réaction incomplète",
            blocs: [
              "Lors de la formation des ions {FeSCN^2+} dans la solution initiale, **tous** les ions {Fe^3+} et {SCN^-} n’ont pas réagi : il en reste des deux sortes, alors que plus rien ne semble se passer.",
              "C’est pourquoi la réaction entre les ions {Fe^3+} et {SCN^-} est dite [[incomplète|incomplete]] : aucun des réactifs n’a réagi complètement.",
              "Dans la solution, réactifs et produit **coexistent** : coche « Voir les ions » pour l’observer au niveau microscopique.",
            ],
            visuel: { diagram: "fe_scn" },
            retenir: ["Une réaction incomplète est une réaction au cours de laquelle aucun des réactifs ne réagit complètement."],
          },
        ],
        check: { q: "On ajoute des ions {SCN^-} à la solution rouge et la couleur devient plus foncée. Qu’en conclut-on ?", o: ["Il restait des ions {Fe^3+} libres dans la solution", "Il ne restait plus aucun ion {Fe^3+}", "Les ions {SCN^-} sont rouges", "La réaction est complète"], a: 0, e: "Les ions {SCN^-} ajoutés ont réagi avec des ions {Fe^3+} qui étaient encore libres : de nouveaux ions {FeSCN^2+} rouges se sont formés." },
      },
      {
        id: "p1d", titre: "Complète ou incomplète, irréversible ou réversible", resume: "Les définitions et comment trancher par une expérience.",
        pages: [
          {
            titre: "Deux définitions à bien distinguer",
            blocs: [
              "Une réaction est **complète** quand **au moins un** réactif a réagi complètement : il a totalement disparu à la fin de la réaction.",
              "Une réaction est **incomplète** quand **aucun** réactif n’a réagi complètement : à la fin, il reste de chaque réactif, en présence des produits.",
              "Compare les trois cas du schéma, avant et après la réaction. Attention : avec {Mg} et {HCl}, il reste de l’acide, et pourtant la réaction est complète !",
            ],
            table: { head: ["", "Réaction complète (irréversible)", "Réaction incomplète (réversible)"], rows: [
              ["À la fin", "au moins un réactif a totalement disparu", "il reste de chaque réactif"],
              ["Exemples", "{Mg} + {HCl} ; {Fe} + {S}", "{Fe^3+} + {SCN^-} ; {H2} + {I2}"],
              ["Si on ajoute un réactif", "seul l’ajout du réactif épuisé relance la réaction", "l’ajout de l’un ou l’autre réactif forme encore du produit"],
            ] },
            visuel: { diagram: "avant_apres", props: { cas: "hi" } },
            retenir: ["Complète : au moins un réactif a réagi complètement. Incomplète : aucun réactif n’a réagi complètement."],
          },
          {
            titre: "Distinguer expérimentalement",
            blocs: [
              "Une réaction complète est aussi appelée [[irréversible|irreversible]] ; une réaction incomplète, [[réversible|reversible]] : tu comprendras pourquoi dans la partie 3 (les produits se retransforment en réactifs).",
              "**Méthode** pour distinguer expérimentalement les deux phénomènes : quand la réaction semble terminée, on ajoute un peu de chaque réactif, séparément, en comparant avec un témoin.",
              "Si l’ajout de **chacun** des réactifs fait encore réagir le système (effervescence, couleur plus intense…), c’est qu’il restait de chaque réactif : la réaction est incomplète. Si un réactif ajouté ne provoque aucun changement, c’est qu’il ne restait rien de l’autre : il avait réagi complètement.",
            ],
            visuel: { diagram: "fe_scn" },
            retenir: ["Pour tester le caractère complet ou incomplet : ajouter séparément chaque réactif quand la réaction semble finie, et comparer à un témoin."],
          },
        ],
        check: { q: "Une réaction est complète lorsque…", o: ["au moins un des réactifs a réagi complètement", "tous les réactifs ont complètement disparu", "il reste de chaque réactif", "elle a duré longtemps"], a: 0, e: "Il suffit qu’un réactif ait totalement disparu. L’autre peut être en excès, comme l’acide chlorhydrique dans l’expérience 1." },
      },
    ],
  },
  {
    id: "P2", n: 2, titre: "Lire un graphique et un tableau", sous: "n en fonction du temps · courbe qui rencontre l’abscisse ou non · identifier les courbes · tableau d’évolution",
    lecons: [
      {
        id: "p2a", titre: "Le graphique d’une réaction complète", resume: "La courbe du réactif rencontre l’abscisse.",
        pages: [
          {
            titre: "Le fer et le soufre",
            blocs: [
              "Un [[graphique]] représentant la quantité de matière n d’un réactif en fonction du temps t permet de déterminer si une réaction est complète ou incomplète.",
              "Une mole de fer et une mole de soufre réagissent pour donner du [[sulfure de fer|sulfure_fer]] : {Fe(s)} + {S(s)} → {FeS(s)}. La [[courbe]] représente la quantité de matière d’un réactif (Fe ou S).",
              "Déplace le curseur du temps : à un certain instant, la courbe rencontre l’[[abscisse]]. La quantité de matière est alors nulle : le réactif a réagi complètement. La réaction est complète.",
              "À cet instant, 1 mol de fer et 1 mol de soufre ont disparu. D’après les coefficients de l’équation, il s’est formé 1 mol de {FeS}.",
            ],
            visuel: { diagram: "graphe", props: { cas: "fes", caption: "Manuel p. 127 : évolution de la quantité de matière d’un réactif (Fe ou S) au cours du temps." } },
            retenir: ["Si la courbe d’un réactif rencontre l’abscisse (n = 0), la réaction est complète."],
          },
        ],
        check: { q: "Sur le graphique n = f(t) d’un réactif, la courbe rencontre l’axe du temps. Que peut-on conclure ?", o: ["La réaction est complète", "La réaction est incomplète", "La réaction n’a pas commencé", "Le réactif est en excès"], a: 0, e: "Si la courbe rencontre l’abscisse, la quantité de ce réactif devient nulle : il a réagi complètement, donc la réaction est complète." },
      },
      {
        id: "p2b", titre: "Le graphique d’une réaction incomplète", resume: "La courbe se stabilise sans toucher l’abscisse.",
        pages: [
          {
            titre: "Le dihydrogène et le diiode",
            blocs: [
              "Une mole de dihydrogène et une mole de [[diiode]] réagissent pour donner de l’[[iodure d’hydrogène|iodure_h]] : {H2(g)} + {I2(g)} → 2 {HI(g)}.",
              "À l’instant t, la courbe ne rencontre pas l’abscisse. Par la suite, la quantité de matière de {H2} et de {I2} n’évolue plus : la courbe forme un [[palier]] à 0,2 mol. La réaction est terminée.",
              "Puisqu’il reste 0,2 mol de chaque réactif, la réaction est incomplète.",
            ],
            visuel: { diagram: "graphe", props: { cas: "hi", caption: "Manuel p. 127 : évolution de la quantité de matière d’un réactif ({H2} ou {I2}) au cours du temps." } },
            retenir: ["Si la courbe d’un réactif ne rencontre pas l’abscisse (elle se stabilise au-dessus de zéro), la réaction est incomplète."],
          },
          {
            titre: "Calculer la quantité de produit formé",
            blocs: [
              "Après réaction, il reste 0,2 mol de chaque réactif. Il a donc **réagi** 1 − 0,2 = 0,8 mol de {H2} et 0,8 mol de {I2}.",
              "L’équation montre qu’il se forme **deux fois plus** d’iodure d’hydrogène que de dihydrogène qui a réagi (coefficients 1 et 2) : 2 × 0,8 = 1,6 mol de {HI}.",
              "Vérifie sur le graphique : la courbe rouge du produit se stabilise à 1,6 mol. Attention : à la fin, il n’y a pas autant de réactifs que de produits (0,2 mol contre 1,6 mol) !",
            ],
            visuel: { diagram: "graphe", props: { cas: "hi2", caption: "Évolution de la quantité de matière d’un réactif ({H2} ou {I2}) et du produit ({HI})." } },
            retenir: ["Quantité qui a réagi = quantité initiale − quantité restante.", "Quantité de produit formé = quantité qui a réagi × (coefficient du produit ÷ coefficient du réactif)."],
          },
        ],
        check: { q: "Au départ, 1 mol de {H2} et 1 mol de {I2}. À la fin, il reste 0,3 mol de {H2}. Quelle quantité de {HI} s’est formée ?", o: ["0,7 mol", "1,4 mol", "0,6 mol", "2 mol"], a: 1, e: "Il a réagi 1 − 0,3 = 0,7 mol de {H2} ; il se forme deux fois plus de {HI} : 2 × 0,7 = 1,4 mol." },
      },
      {
        id: "p2c", titre: "Identifier les courbes", resume: "Réactif ou produit ? Quel réactif ? Quel produit ?",
        pages: [
          {
            titre: "Réactif ou produit ?",
            blocs: [
              "Sur un graphique qui montre plusieurs courbes, la courbe d’un **réactif descend** (il est consommé) et la courbe d’un **produit monte** (il se forme).",
              "Pour attribuer chaque courbe à une espèce précise, on compare les **quantités qui ont varié** avec les **coefficients** de l’équation.",
              "Exemple : {N2O4} → 2 {NO2}. Si la courbe descendante passe de 2,0 à 0,5 mol (1,5 mol a réagi), la courbe montante doit atteindre 2 × 1,5 = 3,0 mol. Entraîne-toi avec les graphiques : nomme chaque courbe, puis conclus.",
            ],
            visuel: { diagram: "lire_graphe" },
            retenir: ["Courbe qui descend : réactif ; courbe qui monte : produit.", "On attribue les courbes grâce aux variations de quantité et aux coefficients de l’équation."],
          },
        ],
        check: { q: "Pour {Cl2} → 2 {Cl}, une courbe descend de 2,0 à 1,6 mol. Jusqu’à quelle valeur doit monter la courbe de {Cl} ?", o: ["0,4 mol", "0,8 mol", "1,6 mol", "3,2 mol"], a: 1, e: "Il a réagi 2,0 − 1,6 = 0,4 mol de {Cl2} ; il se forme deux fois plus de {Cl} : 0,8 mol." },
      },
      {
        id: "p2d", titre: "Compléter un tableau d’évolution", resume: "Une méthode en 5 étapes.",
        pages: [
          {
            titre: "La méthode pas à pas",
            blocs: [
              "Un [[tableau d’évolution|tableau_evol]] donne les quantités de matière des réactifs et des produits à différents instants.",
              "Pour le compléter : 1) lire les coefficients de l’équation ; 2) calculer la quantité d’un réactif qui a réagi (quantité initiale − quantité à l’instant t) ; 3) en déduire, avec les coefficients, ce qui a réagi pour les autres réactifs et ce qui s’est formé pour les produits ; 4) vérifier avec une autre ligne ; 5) conclure.",
              "Pour conclure : si les quantités ne varient plus et qu’il reste de chaque réactif, la réaction est incomplète ; si un réactif atteint 0, elle est complète.",
            ],
            visuel: { diagram: "tableau" },
            retenir: ["Tableau d’évolution : quantité qui a réagi = n initial − n à l’instant t ; puis rapport des coefficients.", "Quantités constantes avec des réactifs restants : réaction incomplète."],
          },
        ],
        check: { q: "Pour 2 {N2O} → 2 {N2} + {O2}, il a réagi 0,18 mol de {N2O}. Combien de {O2} s’est formé ?", o: ["0,18 mol", "0,36 mol", "0,09 mol", "0,29 mol"], a: 2, e: "Coefficients 2 (pour {N2O}) et 1 (pour {O2}) : il se forme deux fois moins de {O2} : 0,18 ÷ 2 = 0,09 mol." },
      },
    ],
  },
  {
    id: "P3", n: 3, titre: "L’état d’équilibre dynamique", sous: "Macroscopique et microscopique · dichromate de potassium · système isolé · modèle dynamique",
    lecons: [
      {
        id: "p3a", titre: "Que se passe-t-il quand une réaction incomplète est terminée ?", resume: "Plus rien ne se passe… en apparence.",
        pages: [
          {
            titre: "Deux niveaux d’observation",
            blocs: [
              "Dans l’expérience 2, des ions {Fe^3+} et {SCN^-} sont toujours présents dans la solution et **coexistent** avec les ions {FeSCN^2+}.",
              "Au [[niveau macroscopique|macro]] (ce qu’on voit à l’œil nu), plus rien ne se produit quand la réaction semble terminée : pas de changement de couleur, pas de gaz, pas de précipité.",
              "Mais en est-il de même au [[niveau microscopique|micro]] (celui des ions et des molécules) ? Y a-t-il encore des interactions entre les substances présentes ? Comment décrire l’état du [[système|systeme]] ? Pour répondre, on va étudier une expérience avec du dichromate de potassium.",
            ],
            visuel: { diagram: "fe_scn" },
            retenir: ["Macroscopique : ce qu’on observe à notre échelle. Microscopique : l’échelle des ions et des molécules."],
          },
        ],
        check: { q: "Le niveau macroscopique, c’est…", o: ["ce qu’on peut observer à notre échelle (couleur, masse, gaz…)", "l’échelle des atomes et des ions", "ce qu’on voit au microscope électronique", "la vitesse des molécules"], a: 0, e: "Le niveau macroscopique correspond aux propriétés observables à notre échelle : couleur, masse, température, volume…" },
      },
      {
        id: "p3b", titre: "La dissolution du dichromate de potassium", resume: "Solution saturée, puis saturée avec excès.",
        pages: [
          {
            titre: "On ajoute le sel petit à petit",
            blocs: [
              "On met progressivement 29,4 g (0,1 mol) de [[dichromate de potassium|dichromate]] {K2Cr2O7} dans 100 mL d’eau à 20 °C. Le sel se dissout selon l’équation de [[dissociation]] : {K2Cr2O7(s)} → 2 {K^+(aq)} + {Cr2O7^2-(aq)}. La solution est orange (ions dichromate).",
              "Au départ, le sel se dissout entièrement : la [[dissolution]] est **complète**, tout le réactif a été transformé en produits.",
              "Lorsque 12,1 g (0,041 mol) de sel ont été versés, tout le sel s’est dissous et la solution est [[saturée|saturee]] : c’est la quantité maximale qu’on peut dissoudre à 20 °C (la [[solubilité|solubilite]]). Utilise le curseur.",
            ],
            visuel: { diagram: "dichromate" },
            retenir: ["Solution saturée : elle contient la quantité maximale de soluté dissous à une température donnée (12,1 g de {K2Cr2O7} dans 100 mL d’eau à 20 °C)."],
          },
          {
            titre: "La solution saturée avec excès",
            blocs: [
              "Si on verse encore du sel dans la solution saturée, il ne se dissout plus : il reste du réactif solide en présence des produits. La solution est dite [[saturée avec excès|saturee_exces]].",
              "Dans cette solution, les propriétés macroscopiques restent **constantes** : l’intensité de la couleur orange (due aux ions dichromate) et la masse de dichromate de potassium solide ne changent pas, si la température reste constante.",
              "Légende le schéma du flacon, puis entraîne-toi avec « Je m’entraîne » et « Où est… ? ».",
            ],
            visuel: { diagram: "flacon" },
            retenir: ["Solution saturée avec excès : du soluté solide reste au fond, en présence de la solution saturée ; couleur et masse de solide restent constantes."],
          },
        ],
        check: { q: "On a dissous 12,1 g de {K2Cr2O7} dans 100 mL d’eau à 20 °C et on en ajoute encore 5 g. Que se passe-t-il ?", o: ["Les 5 g restent au fond : la solution est saturée avec excès", "Les 5 g se dissolvent et l’orange devient plus foncé", "La solution devient incolore", "Le sel déjà dissous recristallise entièrement"], a: 0, e: "La solution était déjà saturée : le sel ajouté ne se dissout plus. On obtient une solution saturée avec excès, de couleur constante." },
      },
      {
        id: "p3c", titre: "L’état d’équilibre d’un système", resume: "Propriétés constantes… dans un système isolé.",
        pages: [
          {
            titre: "Le cristal qui change de forme",
            blocs: [
              "Un cristal extrait de la solution est maintenu dans une solution saturée de {K2Cr2O7}, en [[système isolé|isole]]. On l’observe au [[binoculaire]] de semaine en semaine : **il change de forme**.",
              "D’autres mesures montrent pourtant que la **masse** de ce cristal ne varie pas et que l’**intensité de la coloration** orange reste la même.",
              "Comment le cristal peut-il changer de forme sans changer de masse ? Garde cette question en tête : la réponse se trouve au niveau microscopique.",
            ],
            visuel: { diagram: "cristal" },
            retenir: ["Le cristal change de forme mais sa masse et la couleur de la solution restent constantes."],
          },
          {
            titre: "Propriétés macroscopiques constantes",
            blocs: [
              "Un système a atteint son [[état d’équilibre|etat_eq]] lorsque ses [[propriétés macroscopiques|prop_macro]] restent constantes.",
              "Cette condition est **nécessaire mais pas suffisante**. Dans notre exemple, si le volume de solvant ou la température varie, les propriétés macroscopiques varient aussi : le système ne sera plus dans le même état d’équilibre.",
              "Pour maintenir un même état d’équilibre, il faut **isoler** le système : faire en sorte que sa masse totale et sa température ne varient pas. Teste : ouvre le flacon, ou change la température, puis attends une semaine.",
            ],
            visuel: { diagram: "isole" },
            retenir: ["Un système a atteint son état d’équilibre lorsque ses propriétés macroscopiques restent constantes.", "Pour rester à l’état d’équilibre, un système chimique doit être isolé (masse totale et température constantes)."],
          },
        ],
        check: { q: "Pourquoi un verre d’eau pétillante posé sur la table n’est-il pas à l’état d’équilibre ?", o: ["Le système n’est pas isolé : le gaz carbonique s’échappe", "Parce que l’eau est incolore", "Parce qu’il n’y a pas de solide", "Parce que la température est trop basse"], a: 0, e: "Le verre est ouvert : du dioxyde de carbone s’échappe (les bulles), la masse du système diminue et ses propriétés changent. Il n’est pas isolé." },
      },
      {
        id: "p3d", titre: "Le modèle de l’équilibre dynamique", resume: "Deux réactions inverses à la même vitesse.",
        pages: [
          {
            titre: "Au niveau microscopique",
            blocs: [
              "Dans la solution saturée avec excès, les ions {K^+}, {Cr2O7^2-} et les molécules d’eau sont perpétuellement en mouvement. Il y a donc des chocs entre ces particules et le cristal.",
              "Lors de la réaction de [[dissolution]], des ions {K^+} et {Cr2O7^2-} quittent le cristal : {K2Cr2O7(s)} → 2 {K^+(aq)} + {Cr2O7^2-(aq)}.",
              "Lors de la réaction de [[cristallisation]], des ions {K^+} et {Cr2O7^2-} se déposent sur le cristal : 2 {K^+(aq)} + {Cr2O7^2-(aq)} → {K2Cr2O7(s)}. Passe au niveau microscopique et suis l’ion marqué.",
            ],
            visuel: { diagram: "dynamique" },
            retenir: ["Dissolution et cristallisation se produisent en même temps : ce sont deux réactions inverses."],
          },
          {
            titre: "Le modèle dynamique",
            blocs: [
              "Les propriétés macroscopiques étant constantes, il faut admettre que ces deux réactions se passent **à la même vitesse** : autant d’ions quittent le cristal qu’il en arrive. C’est pourquoi la masse du cristal ne change pas, alors que sa forme change (les ions ne se redéposent pas au même endroit).",
              "Ce modèle, selon lequel les propriétés macroscopiques du système isolé ne changent pas, et où il se produit constamment des transformations inverses à vitesse égale au niveau microscopique, est appelé [[modèle dynamique|modele_dyn]]. Il s’applique aux réactions incomplètes.",
              "Dans un système chimique à l’état d’équilibre, deux réactions inverses se déroulent à vitesse égale : c’est un [[système chimique à l’état d’équilibre dynamique|sys_eq]]. Puisque deux réactions inverses se produisent, la réaction liée à ce système est dite [[réversible|reversible]].",
            ],
            visuel: { diagram: "dynamique" },
            retenir: ["Dans un système chimique à l’état d’équilibre dynamique, deux réactions inverses se déroulent à vitesse égale.", "La réaction liée à un système à l’équilibre dynamique est réversible."],
          },
          {
            titre: "Trois conditions pour reconnaître un équilibre dynamique",
            blocs: [
              "Trois conditions sont nécessaires pour reconnaître un [[système à l’état d’équilibre dynamique|sys_eq]] :",
              "1. le système est **isolé** ; 2. les **propriétés macroscopiques** du système ne varient pas ; 3. **deux réactions inverses** s’y produisent en permanence **à vitesse égale**.",
              "Équilibre ne veut pas dire immobilité : au niveau macroscopique tout semble figé, mais au niveau microscopique tout bouge. C’est ce qui distingue un équilibre dynamique d’un [[équilibre statique|eq_statique]] (une balance immobile, un livre posé sur une table).",
            ],
            visuel: { diagram: "flacon" },
            retenir: ["Trois conditions : système isolé ; propriétés macroscopiques constantes ; deux réactions inverses en permanence à vitesse égale."],
          },
        ],
        check: { q: "Pourquoi la masse du cristal de {K2Cr2O7} reste-t-elle constante alors que sa forme change ?", o: ["Parce que la dissolution et la cristallisation se produisent à la même vitesse", "Parce que plus aucun ion ne bouge", "Parce que le cristal est insoluble", "Parce que la réaction est complète"], a: 0, e: "Autant d’ions quittent le cristal qu’il en arrive : la masse est constante. Comme ils ne se redéposent pas au même endroit, la forme change." },
      },
    ],
  },
  {
    id: "P4", n: 4, titre: "Écrire l’équation d’un équilibre", sous: "Double flèche · réaction directe et inverse · Fe³⁺ + SCN⁻ · analogies du canot et des berlins",
    lecons: [
      {
        id: "p4a", titre: "La double flèche", resume: "Réaction directe et réaction inverse.",
        pages: [
          {
            titre: "Une seule équation pour deux réactions",
            blocs: [
              "Dans la solution saturée avec excès de dichromate de potassium à l’équilibre dynamique, deux réactions inverses s’effectuent à la même vitesse. On les représente par **une seule équation** : {K2Cr2O7(s)} ⇌ 2 {K^+(aq)} + {Cr2O7^2-(aq)}.",
              "Les deux flèches de même longueur, mais de sens contraire (la [[double flèche|double_fleche]] ⇌), indiquent que les deux réactions sont simultanées, inverses et s’effectuent à la même vitesse.",
              "La [[réaction directe|directe]] est la réaction de gauche à droite ; la [[réaction inverse|inverse]] est celle de droite à gauche. Choisis un exemple et observe chaque réaction.",
            ],
            visuel: { diagram: "equation" },
            retenir: ["La réaction directe va de gauche à droite (R → P), la réaction inverse de droite à gauche (P → R).", "La double flèche ⇌ indique deux réactions inverses simultanées, à la même vitesse."],
          },
          {
            titre: "Lire et légender une équation d’équilibre",
            blocs: [
              "Cette écriture est utilisée pour toute équation de **réaction incomplète** aboutissant à un état d’équilibre dynamique. Une réaction complète, elle, s’écrit avec une simple flèche →.",
              "Ainsi, la réaction entre les ions fer(III) et thiocyanate s’écrit : {Fe^3+(aq)} + {SCN^-(aq)} ⇌ {FeSCN^2+(aq)}. Et la réaction du dihydrogène avec le diiode : {H2(g)} + {I2(g)} ⇌ 2 {HI(g)}.",
              "Légende l’équation de dissolution du dichromate de potassium : réactif, produits, réaction directe et inverse, coefficient, état physique.",
            ],
            visuel: { diagram: "equation_eq" },
            retenir: ["Réaction incomplète aboutissant à un équilibre : double flèche ⇌. Réaction complète : flèche simple →."],
          },
        ],
        check: { q: "Dans {N2O4(g)} ⇌ 2 {NO2(g)}, la réaction inverse est…", o: ["2 {NO2} → {N2O4}", "{N2O4} → 2 {NO2}", "{NO2} → {N2O4} + {O2}", "il n’y a pas de réaction inverse"], a: 0, e: "La réaction inverse se lit de droite à gauche : 2 {NO2} se combinent pour reformer {N2O4}." },
      },
      {
        id: "p4b", titre: "L’équilibre {Fe^3+} + {SCN^-} ⇌ {FeSCN^2+}", resume: "Les concentrations se stabilisent ; les réactions continuent.",
        pages: [
          {
            titre: "L’évolution des concentrations",
            blocs: [
              "L’évolution de la [[concentration]] des réactifs et du produit de la réaction {Fe^3+(aq)} + {SCN^-(aq)} ⇌ {FeSCN^2+(aq)} peut être suivie graphiquement.",
              "La concentration des réactifs **décroît** régulièrement et se stabilise. La concentration du produit, par contre, **augmente** et finit, elle aussi, par se stabiliser.",
              "Lorsque les concentrations des réactifs et des produits n’évoluent plus, on dit que la réaction incomplète aboutit à un **état d’équilibre dynamique** (zone jaune).",
            ],
            visuel: { diagram: "graphe", props: { cas: "fescn", read: false, caption: "Manuel p. 130 : évolution des concentrations de {Fe^3+} ou {SCN^-} (rouge) et de {FeSCN^2+} (bleu) au cours du temps." } },
            retenir: ["Un système chimique à l’état d’équilibre dynamique est un système dans lequel deux réactions inverses se déroulent à vitesse égale et où les concentrations des réactifs et des produits demeurent constantes."],
          },
          {
            titre: "Simuler l’équilibre au niveau microscopique",
            blocs: [
              "Lance la simulation. Au début, il n’y a que des ions {Fe^3+} et {SCN^-} : beaucoup de rencontres, la réaction directe est rapide. Comme il y a peu d’ions {FeSCN^2+}, la réaction inverse est lente.",
              "Peu à peu, la vitesse de la réaction directe diminue (il reste moins de réactifs) et celle de la réaction inverse augmente (il y a plus de produit). Quand les deux vitesses sont égales, les nombres d’ions ne changent plus : c’est l’état d’équilibre dynamique.",
              "Ajoute ensuite des ions {Fe^3+} : il se forme davantage de {FeSCN^2+}, jusqu’à un nouvel équilibre. C’est exactement ce que tu as observé dans le tube 2 de l’expérience !",
            ],
            visuel: { diagram: "simulation" },
            retenir: ["À l’équilibre, les vitesses de la réaction directe et de la réaction inverse sont égales : les concentrations restent constantes, mais les réactions continuent."],
          },
        ],
        check: { q: "Dans un système chimique à l’état d’équilibre dynamique, les concentrations des réactifs et des produits…", o: ["demeurent constantes", "sont toujours égales entre elles", "deviennent nulles", "augmentent toutes"], a: 0, e: "Elles demeurent constantes, mais elles ne sont pas forcément égales (par exemple 0,2 mol de {H2} pour 1,6 mol de {HI})." },
      },
      {
        id: "p4c", titre: "Deux analogies : le canot et les berlins", resume: "Un niveau constant malgré les échanges.",
        pages: [
          {
            titre: "Le naufragé dans son canot",
            blocs: [
              "Imagine un [[naufragé]] sur l’océan, dans un canot qui prend l’eau. L’eau qui s’introduit dans le bateau est [[analogue|analogie]] à une réaction directe ; l’eau rejetée par-dessus bord est assimilée à la réaction inverse.",
              "Si l’eau est rejetée aussi vite qu’elle entre dans le canot, le niveau de l’eau à l’intérieur du bateau reste constant, tout comme les concentrations des réactifs et des produits d’une réaction à l’équilibre.",
              "Lance l’animation : plus il y a d’eau, plus le naufragé en rejette, jusqu’à ce que les deux débits soient égaux. Change la taille du trou : un nouvel équilibre s’installe.",
            ],
            visuel: { diagram: "canot" },
            retenir: ["Analogie du canot : eau qui entre = réaction directe ; eau rejetée = réaction inverse ; niveau constant = concentrations constantes."],
          },
          {
            titre: "La simulation des berlins",
            blocs: [
              "On dispose de deux [[berlins|berlin]] identiques et de deux tubes de diamètres différents. Le berlin de gauche contient 80 mL d’eau (100 mL dans la simulation informatique) ; celui de droite est vide.",
              "À chaque [[transvasement]], le gros tube transporte de l’eau de gauche à droite et le fin tube de droite à gauche. Au début, le volume de gauche diminue vite et celui de droite augmente.",
              "Après une douzaine de transvasements, les volumes ne varient plus (17 mL et 83 mL) : on atteint un état d’équilibre dynamique. L’eau continue pourtant de passer dans les deux sens, en quantités égales. Et les volumes ne sont pas égaux !",
            ],
            visuel: { diagram: "berlins" },
            retenir: ["Simulation des berlins : à l’équilibre, les volumes sont constants (mais pas égaux) et les transvasements continuent dans les deux sens, en quantités égales."],
          },
        ],
        check: { q: "Dans la simulation des berlins, à l’équilibre…", o: ["les deux tubes transportent la même quantité d’eau à chaque transvasement", "on arrête les transvasements", "les deux berlins contiennent le même volume", "le fin tube transporte plus d’eau que le gros tube"], a: 0, e: "Les transvasements continuent, mais les quantités transportées dans les deux sens sont égales : les volumes ne changent plus (17 mL et 83 mL), sans être égaux." },
      },
    ],
  },
  {
    id: "P5", n: 5, titre: "Bilan et pour aller plus loin", sous: "Les pièges à éviter · exemples de la vie courante · température et équilibre",
    lecons: [
      {
        id: "p5a", titre: "Les pièges à éviter", resume: "Les erreurs les plus fréquentes des élèves.",
        pages: [
          {
            titre: "Vrai ou faux ?",
            blocs: [
              "Des études menées auprès d’élèves belges de 5e montrent que certaines idées fausses résistent à l’enseignement. Lis chaque affirmation, cache la colonne de droite et dis si elle est vraie ou fausse.",
            ],
            table: { head: ["Idée fausse", "Ce qu’il faut retenir"], rows: [
              ["Toutes les réactions chimiques sont complètes.", "Beaucoup de réactions sont incomplètes : à la fin, il reste de chaque réactif."],
              ["Une réaction complète consomme tous les réactifs.", "Il suffit qu’UN réactif (le limitant) ait complètement réagi ; l’autre peut rester en excès."],
              ["À l’équilibre, il y a 50 % de réactifs et 50 % de produits.", "Les concentrations sont constantes, pas égales (0,2 mol de {H2} pour 1,6 mol de {HI} ; 17 mL et 83 mL dans les berlins)."],
              ["À l’équilibre, les réactions sont arrêtées.", "Les réactions directe et inverse continuent, à la même vitesse : l’équilibre est dynamique."],
              ["La réaction inverse commence quand la réaction directe est finie.", "Dès que du produit se forme, la réaction inverse commence ; à l’équilibre, les deux se déroulent en même temps."],
              ["Si la réaction est incomplète, c’est qu’on n’a pas attendu assez longtemps.", "Même après très longtemps, les quantités ne changent plus : il restera toujours des réactifs."],
              ["Si les propriétés sont constantes, c’est forcément un équilibre dynamique.", "C’est nécessaire mais pas suffisant : il faut aussi un système isolé et deux réactions inverses à vitesse égale."],
              ["Un système ouvert peut rester à l’équilibre.", "Un système doit être isolé (masse totale et température constantes) pour rester à l’équilibre."],
            ] },
            retenir: ["À l’équilibre dynamique : concentrations constantes (pas égales), réactions directe et inverse simultanées à vitesse égale, système isolé."],
            note: "Sources : mémoire de N. Hanssen, « Les équilibres chimiques dans l’enseignement secondaire francophone belge » (ULiège, 2024) ; OpenStax Chimie, chapitre 13 (traduction LibreTexts).",
          },
          {
            titre: "Équilibres de la vie courante",
            blocs: [
              "Dans une bouteille d’**eau gazeuse fermée**, à température constante, le dioxyde de carbone du gaz au-dessus du liquide est en équilibre avec le dioxyde de carbone dissous : {CO2(g)} ⇌ {CO2(aq)}. Dès qu’on ouvre la bouteille, le système n’est plus isolé : le gaz s’échappe, des bulles apparaissent.",
              "Une **solution saturée avec excès** de sel de cuisine, dans un erlenmeyer bouché, à température constante : {NaCl(s)} ⇌ {Na^+(aq)} + {Cl^-(aq)}.",
              "À l’inverse, de l’essence qui brûle, de l’éther qui s’évapore sur la main ou un verre d’eau pétillante ne sont pas des systèmes isolés : ils ne sont pas à l’état d’équilibre.",
            ],
            visuel: { photos: ["solutions"] },
            retenir: ["Exemples d’équilibres : solution saturée avec excès dans un flacon bouché ; gaz dissous dans une bouteille fermée, à température constante."],
          },
        ],
        check: { q: "Lequel de ces systèmes est à l’état d’équilibre dynamique ?", o: ["Une solution saturée avec excès de sel dans un erlenmeyer bouché, à température constante", "De l’essence qui brûle", "De l’éther qui s’évapore sur la main", "Un verre d’eau pétillante sur la table"], a: 0, e: "Seul l’erlenmeyer bouché à température constante est un système isolé dont les propriétés restent constantes, avec dissolution et cristallisation à la même vitesse." },
      },
      {
        id: "p5b", titre: "Pour aller plus loin : la température et l’équilibre", resume: "Le dioxyde d’azote change de couleur.",
        pages: [
          {
            titre: "Un gaz brun, un gaz incolore",
            blocs: [
              "Le [[dioxyde d’azote|no2]] {NO2} est un gaz brun ; le [[tétraoxyde de diazote|n2o4]] {N2O4} est incolore. Dans une ampoule scellée, ils forment un équilibre dynamique : {N2O4(g)} ⇌ 2 {NO2(g)}.",
              "À température constante, la couleur ne change pas : les propriétés macroscopiques sont constantes. Si on chauffe l’ampoule, elle devient plus brune ; si on la refroidit, elle pâlit : le système évolue vers un **nouvel** état d’équilibre.",
              "C’est une nouvelle preuve que la température doit rester constante pour qu’un système reste dans le même état d’équilibre. Tu étudieras plus tard comment prévoir le sens de cette évolution.",
            ],
            visuel: { diagram: "no2" },
            retenir: ["Une variation de température modifie l’état d’équilibre : le système évolue vers un nouvel équilibre."],
          },
        ],
        check: { q: "On chauffe une ampoule scellée contenant l’équilibre {N2O4} ⇌ 2 {NO2} : la couleur brune s’intensifie. Que peut-on dire ?", o: ["Le système a évolué vers un nouvel état d’équilibre, plus riche en {NO2}", "La réaction s’est arrêtée", "Le système est resté dans le même état d’équilibre", "Le {NO2} a complètement disparu"], a: 0, e: "La couleur change : les propriétés macroscopiques varient, donc l’état d’équilibre a changé. Plus de {NO2} brun s’est formé." },
      },
    ],
  },
];

export const ALL_LESSONS = COURS.flatMap(p => p.lecons.map(l => ({ ...l, part: p.id, partN: p.n })));
