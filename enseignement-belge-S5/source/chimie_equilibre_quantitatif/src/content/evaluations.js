// Bibliothèque d’évaluations corrigées, construites pour l’application d’après les attendus du programme FWB
// (connaître · appliquer · transférer) et les formats rencontrés dans des correctifs belges de 5e.
const TAB = (lab, head, rows) => ({ lab, table: { head, rows } });
const adv = (V, nR, sp, rows) => ({ adv: { V, nR, sp, rows } });
const f = s => ({ f: s });

export const EVALUATIONS = [
  // ===================================================================
  {
    id: "ev1", titre: "Interrogation 1 · Notations et expression de {Kc}", type: "Interrogation (parties 1 et 2)", duree: "25 min", total: 20,
    consignes: "Sans calculatrice. Écris les expressions de {Kc} avec des crochets et des exposants bien lisibles.",
    questions: [
      { part: "Connaître", q: "Énonce la loi de Guldberg et Waage pour le système a A + b B ⇌ m M + n N. Que signifie l’indice c ?", pts: 4, lignes: 4,
        corrige: ["Pour tout système à l’état d’équilibre, à une température donnée, le quotient suivant est constant :", f("{Kc} = <<[M]ᵐ · [N]ⁿ // [A]ᵃ · [B]ᵇ>>"), "L’indice c signifie que la constante est exprimée en termes de **concentrations** molaires."],
        bareme: "expression 2 (produits en haut 1, exposants 1) ; « à l’équilibre » et « à une température donnée » 1 ; indice c 1." },
      { q: "Quelle est la différence entre {C_X} et [X] ? Donne l’unité.", pts: 2, lignes: 2,
        corrige: ["{C_X} : concentration de X avant réaction (état initial). [X] : concentration de X à l’état d’équilibre. Les deux en mol/L."], bareme: "0,75 par définition ; 0,5 pour l’unité." },
      { q: "Cite un facteur qui modifie la valeur de {Kc} et deux facteurs qui ne la modifient pas.", pts: 3, lignes: 2,
        corrige: ["Modifie {Kc} : la température.", "Ne modifient pas {Kc} : les concentrations initiales, la quantité de solide, un catalyseur, le volume (deux au choix)."], bareme: "1 point par facteur." },
      { part: "Appliquer", q: "Écris l’expression de {Kc} pour chaque système : a) {N2(g)} + {O2(g)} ⇌ 2 {NO(g)} ; b) 4 {NH3(g)} + 5 {O2(g)} ⇌ 4 {NO(g)} + 6 {H2O(g)} ; c) {PbI2(s)} ⇌ {Pb^2+(aq)} + 2 {I^-(aq)} ; d) {Zn(s)} + {Cu^2+(aq)} ⇌ {Zn^2+(aq)} + {Cu(s)}.", pts: 8, lignes: 8,
        corrige: ["a) {Kc} = <<[{NO}]² // [{N2}] · [{O2}]>>", "b) {Kc} = <<[{NO}]⁴ · [{H2O}]⁶ // [{NH3}]⁴ · [{O2}]⁵>> (l’eau est gazeuse : elle apparaît)", "c) {Kc} = [{Pb^2+}] · [{I^-}]²", "d) {Kc} = <<[{Zn^2+}] // [{Cu^2+}]>>"], bareme: "2 points par expression ; −1 par erreur (solide présent, exposant oublié, signe +, fraction inversée)." },
      { part: "Transférer", q: "Explique, avec la formule de la concentration, pourquoi {AgCl(s)} n’apparaît pas dans l’expression de {Kc} de sa dissolution.", pts: 3, lignes: 4,
        corrige: ["[{AgCl}] = <<n // V>> = <<m // V · M>> = <<masse volumique // masse molaire>>.", "La masse volumique et la masse molaire d’un solide sont fixes : [{AgCl}] est donc une constante, quelle que soit la quantité de solide. On ne la fait pas apparaître."], bareme: "n = m / M (1) ; masse volumique / masse molaire (1) ; conclusion « constante » (1)." },
    ],
  },
  // ===================================================================
  {
    id: "ev2", titre: "Interrogation 2 · Signification de {Kc}, table des constantes", type: "Interrogation (parties 2 et 3)", duree: "25 min", total: 20,
    consignes: "Justifie chaque réponse par une comparaison chiffrée.",
    questions: [
      { part: "Connaître", q: "Quel est le critère utilisé pour distinguer une réaction complète d’une réaction incomplète ? Quelle flèche utilise-t-on dans chaque cas ?", pts: 3, lignes: 3,
        corrige: ["Si {Kc} > 10³ : réaction considérée comme complète, simple flèche (→). Si {Kc} ≤ 10³ : réaction considérée comme incomplète, double flèche (⇌)."], bareme: "1 point par critère ; 0,5 point par flèche." },
      { part: "Appliquer", q: "À l’aide de la table, recopie les équations a, b et c avec la flèche correcte et justifie.", pts: 6, lignes: 5,
        docs: [TAB("Table de constantes (25 °C)", ["", "Réaction", "{Kc}"], [["a", "2 {H2(g)} + {O2(g)} … 2 {H2O(g)}", "10⁸⁰"], ["b", "{HF(aq)} + {H2O(l)} … {F^-(aq)} + {H3O^+(aq)}", "6,6·10⁻⁴"], ["c", "{Fe^3+(aq)} + {SCN^-(aq)} … {FeSCN^2+(aq)}", "3,1·10²"]])],
        corrige: ["a) 10⁸⁰ > 10³ : complète, 2 {H2(g)} + {O2(g)} → 2 {H2O(g)}.", "b) 6,6·10⁻⁴ ≤ 10³ : incomplète, {HF(aq)} + {H2O(l)} ⇌ {F^-(aq)} + {H3O^+(aq)}.", "c) 3,1·10² = 310 ≤ 10³ : incomplète, {Fe^3+(aq)} + {SCN^-(aq)} ⇌ {FeSCN^2+(aq)}."], bareme: "2 points par réaction (flèche 1, justification 1)." },
      { q: "Trois sels peu solubles, de même forme, ont pour {Kc} : {AgCl} 1,8·10⁻¹⁰ ; {AgBr} 5,0·10⁻¹³ ; {AgI} 1,5·10⁻¹⁶. Lequel libère le plus d’ions {Ag^+} dans l’eau ? Justifie.", pts: 3, lignes: 3,
        corrige: ["{AgCl} : sa {Kc} est la plus grande (−10 est le plus grand exposant). Pour ces trois sels, {Kc} = [{Ag^+}] · [anion], avec [{Ag^+}] = [anion] : plus {Kc} est grande, plus [{Ag^+}] est grande."], bareme: "réponse 1 ; comparaison des exposants 1 ; lien {Kc} – proportion d’ions 1." },
      { q: "Vrai ou faux ? Corrige si c’est faux. a) À l’équilibre, les concentrations de tous les composants sont égales. b) Si on double {C_Fe^3+}, {Kc} double. c) Une grande {Kc} signifie que la réaction est rapide. d) Pour une même {Kc}, il existe plusieurs compositions du mélange à l’équilibre.", pts: 4, lignes: 5,
        corrige: ["a) Faux : elles sont constantes, pas forcément égales.", "b) Faux : {Kc} ne dépend que de la température.", "c) Faux : {Kc} renseigne sur la proportion de produits, pas sur la vitesse.", "d) Vrai."], bareme: "1 point par affirmation (0,5 si « faux » sans correction)." },
      { part: "Transférer", q: "La {Kc} d’une réaction vaut 4·10⁸ à 25 °C et 3 à 300 °C. Un élève conclut : « À 300 °C, l’expression de {Kc} a changé. » A-t-il raison ? Que peut-on dire de la réaction à ces deux températures ?", pts: 4, lignes: 4,
        corrige: ["Non : l’expression littérale reste la même ; c’est la **valeur** de {Kc} qui a changé, car elle dépend de la température.", "À 25 °C, 4·10⁸ > 10³ : la réaction est considérée comme complète. À 300 °C, 3 ≤ 10³ : elle est incomplète."], bareme: "expression inchangée 1 ; valeur modifiée par la température 1 ; conclusion à chaque température 2 × 1." },
    ],
  },
  // ===================================================================
  {
    id: "ev3", titre: "Interrogation 3 · Calculer {Kc}", type: "Interrogation (partie 4)", duree: "35 min", total: 20,
    consignes: "Calculatrice autorisée. Présente un tableau d’avancement complet et écris l’expression littérale avant de remplacer.",
    questions: [
      { part: "Appliquer", q: "Dans un récipient de 2,0 L, on place 0,80 mol de {SO2} et 0,50 mol de {O2}. À l’équilibre, il s’est formé 0,60 mol de {SO3}. Calcule {Kc} de 2 {SO2(g)} + {O2(g)} ⇌ 2 {SO3(g)}.", pts: 7, lignes: 9,
        corrige: [adv("V = 2,0 L", 2, ["2 {SO2}", "{O2}", "2 {SO3}"], [["ni", "0,80", "0,50", "0"], ["nr", "−0,60", "−0,30", "+0,60"], ["ne", "0,20", "0,20", "0,60"], ["c", "0,10", "0,10", "0,30"]]), f("{Kc} = <<[{SO3}]² // [{SO2}]² · [{O2}]>> = <<0,30² // 0,10² · 0,10>> = 90")],
        bareme: "ligne n r 2 ; ligne n éq 1 ; concentrations 1,5 ; expression 1,5 ; calcul 1." },
      { q: "3,00 mol de {N2O4} sont placées dans 5,00 L. À l’équilibre, il se trouve 1,00 mol de {NO2}. Calcule {Kc} de {N2O4(g)} ⇌ 2 {NO2(g)}.", pts: 6, lignes: 8,
        corrige: ["Pour former 1,00 mol de {NO2}, il a fallu 0,50 mol de {N2O4} (coefficients 1 et 2).", adv("V = 5,00 L", 1, ["{N2O4}", "2 {NO2}"], [["ni", "3,00", "0"], ["nr", "−0,50", "+1,00"], ["ne", "2,50", "1,00"], ["c", "0,500", "0,200"]]), f("{Kc} = <<0,200² // 0,500>> = 0,080")],
        bareme: "0,50 mol qui réagit 1,5 ; tableau 1,5 ; concentrations 1 ; expression 1 ; calcul 1." },
      { part: "Transférer", q: "{NH4Cl(s)} ⇌ {NH3(g)} + {HCl(g)}. On chauffe 10,7 g de {NH4Cl} dans un récipient fermé et vide de 4,0 L. À l’équilibre, on mesure 0,040 mol de {NH3}. a) Calcule {Kc}. b) Quelle masse de {NH4Cl} reste-t-il ? (M = 53,5 g/mol) c) La réaction est-elle complète ?", pts: 7, lignes: 9,
        corrige: ["a) Le solide n’apparaît pas. Il se forme autant de {HCl} que de {NH3} : [{NH3}] = [{HCl}] = 0,040 / 4,0 = 0,010 mol/L.", f("{Kc} = [{NH3}] · [{HCl}] = 0,010² = 1,0·10⁻⁴"), "b) n initial = 10,7 / 53,5 = 0,200 mol ; il a réagi 0,040 mol ; il reste 0,160 mol, soit 0,160 · 53,5 = 8,56 g.", "c) Non : 1,0·10⁻⁴ ≤ 10³, et il reste du réactif. Elle est limitée à un équilibre."],
        bareme: "a) expression sans solide 1,5, concentrations 1, calcul 1 ; b) moles 1, masse 1 ; c) 1,5 (comparaison à 10³)." },
    ],
  },
  // ===================================================================
  {
    id: "ev4", titre: "Interrogation 4 · Concentrations à l’équilibre", type: "Interrogation (partie 4)", duree: "40 min", total: 20,
    consignes: "Calculatrice autorisée. Justifie le choix de la racine et vérifie tes résultats dans {Kc}.",
    questions: [
      { part: "Appliquer", q: "À une température donnée, {H2(g)} + {I2(g)} ⇌ 2 {HI(g)} a {Kc} = 50. On place 0,50 mol de {H2} et 0,50 mol de {I2} dans 1,0 L. Calcule les concentrations à l’équilibre.", pts: 8, lignes: 10,
        corrige: [adv("V = 1,0 L", 2, ["{H2}", "{I2}", "2 {HI}"], [["ni", "0,50", "0,50", "0"], ["nr", "−x", "−x", "+2x"], ["ne", "0,50 − x", "0,50 − x", "2x"], ["c", "0,50 − x", "0,50 − x", "2x"]]), f("50 = <<(2x)² // (0,50 − x)²>>"), "Carré parfait : 7,07 = <<2x // 0,50 − x>>, donc 3,54 − 7,07x = 2x et x = 3,54 / 9,07 = 0,39.", "[{H2}] = [{I2}] = 0,50 − 0,39 = 0,11 mol/L ; [{HI}] = 2 · 0,39 = 0,78 mol/L.", "Vérification : 0,78² / 0,11² = 50 ✓."],
        bareme: "tableau avec 2x : 2 ; {Kc} remplacée : 2 ; résolution : 2 ; concentrations : 1,5 ; vérification : 0,5." },
      { q: "{PCl5(g)} ⇌ {PCl3(g)} + {Cl2(g)}, {Kc} = 3,8·10⁻². On place 1,00 mol de {PCl5} dans 2,00 L. Calcule les concentrations à l’équilibre.", pts: 8, lignes: 11,
        corrige: ["Concentration initiale de {PCl5} : 1,00 / 2,00 = 0,500 mol/L. J’appelle y la concentration qui réagit.", adv("V = 2,00 L", 1, ["{PCl5}", "{PCl3}", "{Cl2}"], [["ci", "0,500", "0", "0"], ["cr", "−y", "+y", "+y"], ["c", "0,500 − y", "y", "y"]]), f("0,038 = <<y² // 0,500 − y>> donc y² + 0,038y − 0,019 = 0"), "Δ = 0,038² + 4 · 0,019 = 0,0774 ; √Δ = 0,278. Racines : −0,158 et 0,120.", "Je garde 0,120 (positive et plus petite que 0,500).", "[{PCl3}] = [{Cl2}] = 0,120 mol/L ; [{PCl5}] = 0,380 mol/L. Vérification : 0,120² / 0,380 = 0,038 ✓."],
        bareme: "tableau 2 ; équation du second degré 2 ; discriminant et racines 2 ; choix justifié 1 ; concentrations 1." },
      { part: "Transférer", q: "Un élève résout un problème avec 2,0 mol de réactif au départ et trouve x₁ = 1,3 et x₂ = 4,0. Il choisit 4,0 « parce que c’est un nombre entier ». Explique-lui le critère à utiliser et son sens concret.", pts: 4, lignes: 4,
        corrige: ["x est la quantité de réactif qui a disparu. Elle doit être positive et plus petite que la quantité initiale.", "Avec 2,0 mol au départ, il est impossible d’en faire disparaître 4,0 : il resterait 2,0 − 4,0 = −2,0 mol, ce qui n’existe pas. Il faut garder x = 1,3 mol."], bareme: "sens de x 1 ; critère 1,5 ; explication concrète (quantité négative) 1 ; bonne racine 0,5." },
    ],
  },
  // ===================================================================
  {
    id: "ev5", titre: "Évaluation de laboratoire · Déterminer {Kc} par la couleur", type: "Laboratoire (processus)", duree: "40 min", total: 25,
    consignes: "Lis d’abord tout le document. Les concentrations sont en mol/L. Tu peux réaliser l’expérience dans le labo virtuel avant de répondre.",
    docs: [TAB("Résultats de trois mélanges à 25 °C (V total = 20,0 mL)", ["Mélange", "{C_Fe^3+}", "{C_SCN^-}", "[{FeSCN^2+}] mesurée"], [["1", "2,00·10⁻³", "2,00·10⁻³", "6,0·10⁻⁴"], ["2", "4,00·10⁻³", "2,00·10⁻³", "9,7·10⁻⁴"], ["3", "4,00·10⁻³", "1,00·10⁻³", "5,2·10⁻⁴"]])],
    questions: [
      { part: "Connaître", q: "Écris l’équation de la réaction et l’expression de {Kc}. Quelle espèce peut-on doser grâce à sa couleur ?", pts: 4, lignes: 3,
        corrige: [f("{Fe^3+(aq)} + {SCN^-(aq)} ⇌ {FeSCN^2+(aq)} et {Kc} = <<[{FeSCN^2+}] // [{Fe^3+}] · [{SCN^-}]>>"), "On dose l’ion {FeSCN^2+}, qui est rouge : plus il est concentré, plus la couleur est intense."], bareme: "équation 1,5 (double flèche comprise) ; expression 1,5 ; ion rouge 1." },
      { part: "Appliquer", q: "Pour chaque mélange, calcule [{Fe^3+}] et [{SCN^-}] à l’équilibre.", pts: 6, lignes: 5,
        corrige: ["Chaque ion {FeSCN^2+} formé a consommé un {Fe^3+} et un {SCN^-}.", "Mélange 1 : [{Fe^3+}] = [{SCN^-}] = 2,00·10⁻³ − 0,60·10⁻³ = 1,40·10⁻³.", "Mélange 2 : [{Fe^3+}] = 3,03·10⁻³ ; [{SCN^-}] = 1,03·10⁻³.", "Mélange 3 : [{Fe^3+}] = 3,48·10⁻³ ; [{SCN^-}] = 0,48·10⁻³."], bareme: "1 point par concentration." },
      { q: "Calcule {Kc} pour chaque mélange, puis la valeur moyenne.", pts: 5, lignes: 5,
        corrige: ["1 : <<6,0·10⁻⁴ // (1,40·10⁻³)²>> = 306. 2 : <<9,7·10⁻⁴ // 3,03·10⁻³ · 1,03·10⁻³>> = 311. 3 : <<5,2·10⁻⁴ // 3,48·10⁻³ · 0,48·10⁻³>> = 311.", "Moyenne : environ 309, soit 3,1·10²."], bareme: "1,5 point par valeur (un oubli de puissance de dix : −0,5) ; moyenne 0,5." },
      { q: "Que montrent ces trois résultats à propos de {Kc} et des concentrations initiales ?", pts: 3, lignes: 3,
        corrige: ["Les concentrations initiales sont différentes, mais {Kc} est pratiquement la même : elle ne dépend pas des concentrations initiales (à température constante). Les petits écarts viennent des incertitudes de mesure."], bareme: "constat 1 ; conclusion 1 ; incertitudes ou température constante 1." },
      { q: "Pour quelles raisons faut-il garder la même température pendant les trois mesures ?", pts: 2, lignes: 2,
        corrige: ["Parce que {Kc} dépend de la température : si elle changeait, les trois valeurs ne seraient plus comparables."], bareme: "2 points." },
      { part: "Transférer", q: "Tu veux obtenir [{FeSCN^2+}] = 5,0·10⁻⁴ mol/L avec {C_SCN^-} = 1,00·10⁻³ mol/L. Quelle valeur de {C_Fe^3+} faut-il choisir ? ({Kc} = 310)", pts: 5, lignes: 6,
        corrige: ["[{SCN^-}] = 1,00·10⁻³ − 0,50·10⁻³ = 5,0·10⁻⁴.", "J’isole [{Fe^3+}] dans {Kc} : [{Fe^3+}] = <<[{FeSCN^2+}] // {Kc} · [{SCN^-}]>> = <<5,0·10⁻⁴ // 310 · 5,0·10⁻⁴>> = 3,2·10⁻³.", "{C_Fe^3+} = [{Fe^3+}] + [{FeSCN^2+}] = 3,2·10⁻³ + 0,5·10⁻³ = 3,7·10⁻³ mol/L."], bareme: "concentration de SCN⁻ 1 ; isoler celle de Fe³⁺ 2 ; ajouter ce qui a réagi 1,5 ; unité 0,5." },
    ],
  },
  // ===================================================================
  {
    id: "ev6", titre: "Évaluation-bilan · L’équilibre chimique, approche quantitative", type: "Bilan (parties 1 à 4)", duree: "50 min", total: 40,
    consignes: "Calculatrice autorisée. Toutes les réponses doivent être justifiées. Les tableaux d’avancement sont exigés.",
    questions: [
      { part: "Connaître (10 points)", q: "Définis la constante d’équilibre {Kc} et cite trois de ses caractéristiques.", pts: 5, lignes: 5,
        corrige: ["{Kc} est le quotient des concentrations des produits par celles des réactifs à l’état d’équilibre, chacune élevée à une puissance égale à son coefficient stœchiométrique.", "Caractéristiques : elle dépend de la température ; elle ne dépend pas des concentrations initiales ; elle n’a pas d’unité ; elle est propre à chaque réaction ; elle renseigne sur la proportion de produits."], bareme: "définition 2 ; 1 point par caractéristique." },
      { q: "Relie : a) numérateur, b) dénominateur, c) exposant, d) {n_r} — avec : 1) réactifs, 2) coefficient stœchiométrique, 3) produits, 4) ligne du tableau qui suit les coefficients. Puis précise ce que l’on met dans {Kc} : des moles ou des concentrations ?", pts: 5, lignes: 3,
        corrige: ["a-3 ; b-1 ; c-2 ; d-4. Dans {Kc}, on met des concentrations (mol/L)."], bareme: "1 point par réponse." },
      { part: "Appliquer (20 points)", q: "Écris l’expression de {Kc} : a) {CO(g)} + 3 {H2(g)} ⇌ {CH4(g)} + {H2O(g)} ; b) {Fe3O4(s)} + 4 {H2(g)} ⇌ 3 {Fe(s)} + 4 {H2O(g)}.", pts: 4, lignes: 4,
        corrige: ["a) {Kc} = <<[{CH4}] · [{H2O}] // [{CO}] · [{H2}]³>>", "b) {Kc} = <<[{H2O}]⁴ // [{H2}]⁴>>"], bareme: "2 points par expression." },
      { q: "Le graphique montre l’évolution des concentrations pour 2 {NO(g)} + {Cl2(g)} ⇌ 2 {NOCl(g)}. a) Donne {C_NO}, [{NO}], [{Cl2}] et [{NOCl}]. b) Calcule {Kc}. c) La réaction est-elle considérée comme complète ?", pts: 8, lignes: 7,
        docs: [{ diagram: "graphe", props: { cas: "nocl", read: false } }],
        corrige: ["a) {C_NO} = 0,50 ; [{NO}] = 0,10 ; [{Cl2}] = 0,10 ; [{NOCl}] = 0,40 mol/L.", f("{Kc} = <<[{NOCl}]² // [{NO}]² · [{Cl2}]>> = <<0,40² // 0,10² · 0,10>> = 160"), "c) Non : 160 ≤ 10³. Elle est incomplète (il reste d’ailleurs les deux réactifs)."], bareme: "a) 4 × 1 ; b) expression 1, calcul 1,5 ; c) 1,5." },
      { q: "On fait réagir 2,0 mol d’acide et 2,0 mol d’alcool : acide + alcool ⇌ ester + eau, {Kc} = 4,0. Calcule les quantités de matière à l’équilibre et le pourcentage d’acide transformé.", pts: 8, lignes: 9,
        corrige: [adv("{Kc} = 4,0", 2, ["acide", "alcool", "ester", "eau"], [["ni", "2,0", "2,0", "0", "0"], ["nr", "−x", "−x", "+x", "+x"], ["ne", "2,0 − x", "2,0 − x", "x", "x"]]), "Le volume n’est pas donné, mais il se simplifie (même nombre de concentrations en haut et en bas).", f("4,0 = <<x² // (2,0 − x)²>> donc 2,0 = <<x // 2,0 − x>>"), "4,0 − 2,0x = x : x = 1,33 mol (< 2,0 ✓).", "À l’équilibre : 0,67 mol d’acide et d’alcool ; 1,33 mol d’ester et d’eau. Pourcentage transformé : 1,33 / 2,0 = 67 %."], bareme: "tableau 2 ; simplification de V 1 ; résolution 2,5 ; quantités 1,5 ; pourcentage 1." },
      { part: "Transférer (10 points)", q: "Le nickel est produit selon {NiO(s)} + {CO(g)} ⇌ {Ni(s)} + {CO2(g)}, {Kc} = 400. On introduit 5,00 mol de {CO} dans un réacteur de 10,0 L contenant un large excès de {NiO}. a) Quelle masse de nickel obtient-on ? (M = 58,7 g/mol) b) Un technicien propose de doubler la quantité de {NiO} pour augmenter la production. Que lui réponds-tu ? c) Propose une modification efficace.", pts: 10, lignes: 10,
        corrige: ["a) {Kc} = <<[{CO2}] // [{CO}]>> ; 400 = <<x // 5,00 − x>> ; x = <<2000 // 401>> = 4,99 mol. m(Ni) = 4,99 · 58,7 = 293 g.", "b) C’est inutile : {NiO} est un solide déjà en excès. Il n’apparaît pas dans {Kc} ; en ajouter ne change pas l’équilibre.", "c) Introduire plus de {CO} : le rapport [{CO2}] / [{CO}] reste égal à 400, donc il se forme plus de {CO2} et plus de nickel. (On accepte aussi : changer la température pour obtenir une {Kc} plus grande.)"], bareme: "a) expression 1,5, équation 1,5, x 1, masse 1 ; b) 2,5 (solide, excès, pas dans {Kc}) ; c) 2,5 (proposition 1, justification 1,5)." },
    ],
  },
  // ===================================================================
  {
    id: "ev7", titre: "Examen blanc · Les équilibres chimiques (UAA7, chapitres 1 à 3)", type: "Examen blanc", duree: "90 min", total: 60,
    consignes: "Calculatrice autorisée. Cet examen reprend les trois chapitres. La question 9 ({Kp}) est un bonus facultatif : ses 4 points s’ajoutent à ta note.",
    questions: [
      { part: "Connaître (15 points)", q: "Définis : réaction incomplète, état d’équilibre dynamique, réaction spontanée.", pts: 6, lignes: 6,
        corrige: ["Réaction incomplète : réaction au cours de laquelle aucun réactif ne réagit complètement.", "État d’équilibre dynamique : état d’un système isolé où la réaction directe et la réaction inverse se déroulent en même temps, à la même vitesse ; les concentrations restent constantes.", "Réaction spontanée : réaction qui se produit dès que les réactifs sont mis en présence."], bareme: "2 points par définition." },
      { q: "Énonce la loi de Guldberg et Waage et applique-la à {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)}.", pts: 5, lignes: 4,
        corrige: ["À l’équilibre et à une température donnée, le quotient des concentrations des produits par celles des réactifs, élevées à la puissance de leurs coefficients, est constant.", f("{Kc} = <<[{NH3}]² // [{N2}] · [{H2}]³>>")], bareme: "énoncé 3 ; application 2." },
      { q: "Complète : {Kc} dépend de … ; elle ne dépend pas de … ; les solides … ; si {Kc} > 10³, la réaction est considérée comme …", pts: 4, lignes: 3,
        corrige: ["la température ; des concentrations initiales ; n’apparaissent pas dans l’expression ; complète."], bareme: "1 point par réponse." },
      { part: "Appliquer (30 points)", q: "Synthèse de l’ammoniac : ΔH < 0. a) Calcule {Δn(g)}. b) La réaction est-elle spontanée ? complète ou incomplète ? Justifie avec les deux facteurs (chapitre 2). c) La valeur {Kc} = 60 à 200 °C confirme-t-elle ta prévision ?", pts: 7, lignes: 7,
        corrige: ["a) {Δn(g)} = 2 − (1 + 3) = −2.", "b) Spontanée, car exothermique (ΔH < 0). Mais le désordre diminue ({Δn(g)} < 0) : les deux facteurs s’opposent, la réaction est incomplète et aboutit à un équilibre.", "c) Oui : 60 ≤ 10³, la réaction est limitée à un équilibre."], bareme: "a) 1,5 ; b) 3,5 (spontanée 1, facteurs 1,5, incomplète 1) ; c) 2." },
      { q: "Le graphique représente la dissociation de {PCl5(g)} ⇌ {PCl3(g)} + {Cl2(g)}. a) Comment voit-on que la réaction est incomplète ? b) Calcule {Kc}.", pts: 6, lignes: 5,
        docs: [{ diagram: "graphe", props: { cas: "pcl5", read: false } }],
        corrige: ["a) La courbe du réactif {PCl5} ne rencontre pas l’abscisse : elle forme un palier à 0,30 mol/L. Il reste du réactif.", "b) [{PCl3}] = [{Cl2}] = 0,10 mol/L (coefficients 1 et 1).", f("{Kc} = <<0,10 · 0,10 // 0,30>> = 0,033")], bareme: "a) 2 ; b) lecture 1,5 (dont [Cl₂] = [PCl₃]), expression 1, calcul 1,5." },
      { q: "Dans 5,00 L, on place 1,50 mol de {CO} et 3,00 mol de {H2}. À l’équilibre, il reste 0,50 mol de {CO}. Calcule {Kc} de {CO(g)} + 2 {H2(g)} ⇌ {CH3OH(g)}.", pts: 8, lignes: 9,
        corrige: [adv("V = 5,00 L", 2, ["{CO}", "2 {H2}", "{CH3OH}"], [["ni", "1,50", "3,00", "0"], ["nr", "−1,00", "−2,00", "+1,00"], ["ne", "0,50", "1,00", "1,00"], ["c", "0,10", "0,20", "0,20"]]), f("{Kc} = <<[{CH3OH}] // [{CO}] · [{H2}]²>> = <<0,20 // 0,10 · 0,20²>> = 50")], bareme: "tableau 4 ; concentrations 1,5 ; expression 1,5 ; calcul 1." },
      { q: "{H2(g)} + {CO2(g)} ⇌ {H2O(g)} + {CO(g)} : {Kc} = 0,36 à une certaine température. On place 1,00 mol de {H2} et 1,00 mol de {CO2} dans 2,00 L. Calcule les concentrations à l’équilibre.", pts: 9, lignes: 10,
        corrige: [adv("V = 2,00 L", 2, ["{H2}", "{CO2}", "{H2O}", "{CO}"], [["ni", "1,00", "1,00", "0", "0"], ["nr", "−x", "−x", "+x", "+x"], ["ne", "1,00 − x", "1,00 − x", "x", "x"]]), f("0,36 = <<x² // (1,00 − x)²>> donc 0,60 = <<x // 1,00 − x>>"), "0,60 − 0,60x = x, donc x = 0,60 / 1,60 = 0,375 mol (positif et plus petit que 1,00 ✓).", "[{H2}] = [{CO2}] = 0,625 / 2,00 = 0,313 mol/L ; [{H2O}] = [{CO}] = 0,375 / 2,00 = 0,188 mol/L.", "Vérification : 0,188² / 0,313² = 0,36 ✓."], bareme: "tableau 3 ; équation 2 ; résolution 2 ; concentrations 1,5 ; vérification 0,5." },
      { part: "Transférer (15 points)", q: "Document : « Les océans absorbent environ un quart du dioxyde de carbone émis par les activités humaines. » a) Écris l’équilibre entre le {CO2} de l’air et le {CO2} dissous, et son {Kc}. b) Explique, avec {Kc}, pourquoi l’océan absorbe davantage de {CO2} quand sa teneur dans l’air augmente. c) Pourquoi les mers froides sont-elles plus touchées ? d) Quel effet cela a-t-il sur les organismes à coquille ?", pts: 15, lignes: 14,
        corrige: [f("a) {CO2(g)} ⇌ {CO2(aq)} et {Kc} = <<[{CO2(aq)}] // [{CO2(g)}]>>"), "b) À une température donnée, {Kc} est constante. Si [{CO2(g)}] augmente, du {CO2} se dissout jusqu’à ce que [{CO2(aq)}] ait augmenté dans la même proportion et que le rapport soit de nouveau égal à {Kc}.", "c) {Kc} dépend de la température : elle est plus grande dans l’eau froide. Pour une même teneur dans l’air, il y a donc plus de {CO2} dissous dans les mers froides.", "d) Le {CO2} dissous forme de l’acide carbonique avec l’eau : le pH baisse. Dans cette eau plus acide, l’aragonite ({CaCO3}) des coquilles se forme moins bien et peut se dissoudre : les ptéropodes et les coraux sont fragilisés, ainsi que les animaux qui s’en nourrissent."], bareme: "a) 3 ; b) 5 ({Kc} constante 2, conséquence sur [CO₂(aq)] 3) ; c) 3 ; d) 4 (acide carbonique 1,5, pH 1, coquilles 1,5)." },
      { part: "Bonus facultatif : {Kp}", bonus: true, q: "À l’équilibre, un mélange contient {p_N2} = 1,0 atm, {p_H2} = 2,0 atm et {p_NH3} = 4,0 atm. Écris l’expression de {Kp} de {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)}, calcule sa valeur et la pression totale.", pts: 4, lignes: 4,
        corrige: [f("{Kp} = <<({p_NH3})² // {p_N2} · ({p_H2})³>> = <<4,0² // 1,0 · 2,0³>> = <<16 // 8,0>> = 2,0"), "{p_tot} = 1,0 + 2,0 + 4,0 = 7,0 atm."], bareme: "expression 1,5 ; calcul 1,5 ; pression totale 1." },
    ],
  },
];
