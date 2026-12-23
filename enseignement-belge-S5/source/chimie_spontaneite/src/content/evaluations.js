// Bibliothèque d’évaluations corrigées, construites pour l’application au format des interrogations de 5e
// (connaître · appliquer · transférer), d’après les savoirs, savoir-faire et processus du chapitre 2.
const TAB = (lab, head, rows) => ({ lab, table: { head, rows } });

export const EVALUATIONS = [
  // ===================================================================
  {
    id: "ev1", titre: "Interrogation 1 · Réactions spontanées et facteur énergétique", type: "Interrogation (parties 1 et 2)", duree: "25 min", total: 20,
    consignes: "Réponds en phrases complètes. Justifie chaque conclusion par une observation ou une donnée.",
    questions: [
      { part: "Connaître", q: "Définis une réaction spontanée.", pts: 2, lignes: 2,
        corrige: ["Une réaction est spontanée lorsque les réactifs réagissent dès qu’ils sont mis en présence."], bareme: "2 points ; 1 seul point si la définition parle seulement de « réaction qui se fait toute seule » sans l’idée de mise en présence des réactifs." },
      { q: "Cite les deux facteurs de spontanéité d’une réaction chimique.", pts: 2, lignes: 1,
        corrige: ["Le facteur énergétique (l’enthalpie, ΔH) et le facteur de désordre (l’entropie, estimée par Δn(g))."], bareme: "1 point par facteur." },
      { q: "Complète : une réaction exothermique … de l’énergie, la température …, ΔH est … ; une réaction endothermique … de l’énergie, la température …, ΔH est ….", pts: 3, lignes: 2,
        corrige: ["Exothermique : libère de l’énergie, la température monte, ΔH < 0.", "Endothermique : absorbe de l’énergie, la température baisse, ΔH > 0."], bareme: "0,5 point par case." },
      { part: "Appliquer", q: "Voici les mesures de quatre expériences. Complète pour chacune le signe de ΔH et indique si un gaz se forme.", pts: 6, lignes: 4,
        docs: [TAB("Document 1 · Observations", ["Expérience", "T initiale", "T finale", "Observation"], [["A. {NaOH} + {H2SO4} (phénolphtaléine)", "20 °C", "27 °C", "virage rose → incolore"], ["B. {Ca} + eau", "20 °C", "31 °C", "effervescence ; « pop » avec une allumette"], ["C. {NaHCO3} + vinaigre", "20 °C", "16 °C", "forte effervescence"], ["D. {Ba(OH)2·8H2O} + {NH4SCN}", "20 °C", "−20 °C", "odeur piquante"]])],
        corrige: ["A : ΔH < 0 ; pas de gaz.", "B : ΔH < 0 ; gaz : dihydrogène {H2}.", "C : ΔH > 0 ; gaz : dioxyde de carbone {CO2}.", "D : ΔH > 0 ; gaz : ammoniac {NH3}."], bareme: "0,75 point par signe de ΔH ; 0,75 point par gaz (présence et nom)." },
      { q: "Dessine le diagramme d’enthalpie de la réaction A et explique pourquoi elle est spontanée.", pts: 4, lignes: 5,
        corrige: ["Axe vertical « enthalpie » ; niveau des réactifs ({NaOH} + {H2SO4}) en haut, niveau des produits ({Na2SO4} + {H2O}) plus bas ; flèche ΔH < 0 vers le bas.", "Les produits contiennent moins d’énergie : ils sont plus stables que les réactifs. Une réaction exothermique est spontanée car elle génère des produits plus stables."], bareme: "Diagramme : axe (0,5), deux niveaux placés correctement (1), flèche ΔH < 0 (0,5) ; explication : stabilité (1,5), conclusion (0,5)." },
      { part: "Transférer", q: "Les réactions C et D sont endothermiques et pourtant spontanées. Quel point commun observes-tu entre elles ? Que peux-tu en déduire ?", pts: 3, lignes: 3,
        corrige: ["Les deux produisent un gaz ({CO2}, {NH3}).", "L’énergie ne suffit pas à expliquer la spontanéité : il existe un second facteur, lié à la formation d’un gaz, c’est-à-dire à l’augmentation du désordre."], bareme: "Point commun (1) ; second facteur nécessaire (1) ; lien avec le désordre (1)." },
    ],
  },

  // ===================================================================
  {
    id: "ev2", titre: "Interrogation 2 · Le désordre et le calcul de Δn(g)", type: "Interrogation (partie 3)", duree: "25 min", total: 20,
    consignes: "Écris toutes les étapes du calcul de Δn(g) (gaz repérés, sommes, soustraction).",
    questions: [
      { part: "Connaître", q: "Qu’est-ce que l’entropie ? Range solide, liquide et gaz par entropie croissante.", pts: 3, lignes: 3,
        corrige: ["L’entropie est une grandeur mesurable qui caractérise le désordre d’un système : plus le désordre est grand, plus l’entropie est grande.", "S(solide) < S(liquide) < S(gaz)."], bareme: "Définition (2) ; classement (1)." },
      { q: "Écris la formule qui permet de déterminer la variation de désordre au cours d’une réaction chimique et explique la signification de son signe.", pts: 3, lignes: 3,
        corrige: ["Δn(g) = Σ coef(produits gazeux) − Σ coef(réactifs gazeux).", "Δn(g) > 0 : le désordre augmente ; Δn(g) < 0 : le désordre diminue."], bareme: "Formule (2 ; −1 si « gazeux » est oublié) ; signification du signe (1)." },
      { q: "Explique, à l’aide de la théorie moléculaire de la matière, pourquoi la formation d’un gaz augmente le désordre.", pts: 2, lignes: 3,
        corrige: ["Dans les solides et les liquides, les molécules sont fortement liées. Dans un gaz, les forces de cohésion sont pratiquement nulles et les molécules se dispersent dans tout le volume disponible : l’état est plus désordonné."], bareme: "Liaisons fortes dans les solides/liquides (1) ; dispersion dans le gaz (1)." },
      { part: "Appliquer", q: "Calcule Δn(g) et conclus sur l’évolution du désordre : a) {NaHCO3(s)} + {CH3COOH(aq)} → {CH3COONa(aq)} + {H2O(l)} + {CO2(g)} ; b) 2 {Cl2(g)} + 7 {O2(g)} → 2 {Cl2O7(g)} ; c) 2 {KMnO4(s)} + 16 {HCl(aq)} → 2 {MnCl2(aq)} + 2 {KCl(aq)} + 5 {Cl2(g)} + 8 {H2O(l)} ; d) {CaCO3(s)} + 2 {NaCl(aq)} → {Na2CO3(s)} + {CaCl2(aq)}.", pts: 8, lignes: 6,
        corrige: ["a) 1 − 0 = +1 : le désordre augmente.", "b) 2 − 9 = −7 : le désordre diminue.", "c) 5 − 0 = +5 : le désordre augmente ({HCl} est aqueux, {H2O} liquide).", "d) 0 − 0 = 0 : pas d’augmentation du désordre."], bareme: "Par réaction : calcul (1,5) + conclusion (0,5)." },
      { part: "Transférer", q: "Un élève calcule pour l’expérience 5, {Ba(OH)2·8H2O(s)} + 2 {NH4SCN(s)} → 2 {NH3(g)} + {Ba(SCN)2(aq)} + 10 {H2O(l)} : « Δn(g) = (2 + 1 + 10) − (1 + 2) = 10 ». Repère son erreur et corrige le calcul.", pts: 4, lignes: 3,
        corrige: ["Il a compté toutes les espèces, alors que seules les espèces gazeuses (g) comptent. {Ba(SCN)2} est aqueux, {H2O} liquide, les réactifs solides.", "Calcul correct : Δn(g) = 2 − 0 = +2 : le désordre augmente."], bareme: "Erreur identifiée (2) ; calcul correct (2)." },
    ],
  },

  // ===================================================================
  {
    id: "ev3", titre: "Interrogation 3 · Prévoir le caractère complet ou incomplet", type: "Interrogation (partie 4)", duree: "30 min", total: 20,
    consignes: "Pour chaque réaction, indique le signe de ΔH, calcule Δn(g), précise le sens favorisé par chaque facteur et conclus.",
    questions: [
      { part: "Connaître", q: "Cite les deux facteurs qui permettent de déterminer le caractère complet ou incomplet d’une réaction et complète le tableau des quatre cas.", pts: 5, lignes: 5,
        docs: [TAB("Document · À compléter", ["ΔH", "Δn(g)", "Type de réaction"], [["< 0", "> 0", "…"], ["< 0", "< 0", "…"], ["> 0", "> 0", "…"], ["> 0", "< 0", "…"]])],
        corrige: ["Le facteur énergétique (ΔH) et le facteur de désordre (Δn(g)).", "ΔH < 0, Δn(g) > 0 : complète (irréversible).", "ΔH < 0, Δn(g) < 0 : incomplète (réversible), équilibre dynamique.", "ΔH > 0, Δn(g) > 0 : incomplète (réversible), équilibre dynamique.", "ΔH > 0, Δn(g) < 0 : la réaction directe n’a pas lieu spontanément."], bareme: "Facteurs (1) ; 1 point par ligne du tableau." },
      { part: "Appliquer", q: "Complète l’équation avec le bon symbole (→ ou ⇌) ou écris « n’a pas lieu ». Justifie. a) {Mg(s)} + 2 {HCl(aq)} … {MgCl2(aq)} + {H2(g)}, ΔH < 0 ; b) {N2(g)} + 3 {H2(g)} … 2 {NH3(g)}, ΔH < 0 ; c) 2 {H2O(l)} + {O2(g)} … 2 {H2O2(l)}, ΔH > 0 ; d) 2 {NH4Cl(s)} + {Ca(OH)2(s)} … 2 {NH3(g)} + 2 {H2O(l)} + {CaCl2(aq)}, ΔH > 0.", pts: 10, lignes: 8,
        corrige: ["a) Δn(g) = +1 ; les deux facteurs favorisent la réaction directe : complète, →.", "b) Δn(g) = −2 ; énergie → directe, désordre → inverse : incomplète, ⇌.", "c) Δn(g) = 0 − 1 = −1 ; les deux facteurs défavorisent la réaction directe : n’a pas lieu.", "d) Δn(g) = +2 ; énergie → inverse, désordre → directe : incomplète, ⇌."], bareme: "Par réaction : Δn(g) (1) + raisonnement sur les deux facteurs (0,5) + conclusion et symbole (1)." },
      { part: "Transférer", q: "Dans un flacon bouché à température constante, on trouve toujours de l’eau liquide et de la vapeur. Explique cette observation à l’aide des deux facteurs et écris l’équation.", pts: 5, lignes: 5,
        corrige: ["La tendance à la stabilité énergétique favorise la condensation {H2O(g)} → {H2O(l)} (ΔH < 0).", "La tendance au désordre favorise l’évaporation {H2O(l)} → {H2O(g)} (Δn(g) = +1).", "Les deux tendances s’opposent : un compromis s’établit, l’état d’équilibre dynamique {H2O(l)} ⇌ {H2O(g)} où évaporation et condensation se poursuivent à la même vitesse."], bareme: "Stabilité (1,5) ; désordre (1,5) ; compromis / équilibre dynamique (1) ; équation avec ⇌ (1)." },
    ],
  },

  // ===================================================================
  {
    id: "ev4", titre: "Évaluation de laboratoire · Les cinq expériences", type: "Évaluation de laboratoire (rapport)", duree: "50 min", total: 25,
    consignes: "Tu disposes des observations d’une séance de laboratoire. Rédige un rapport : tableau, interprétation, conclusion. Travaille avec le vocabulaire du cours.",
    docs: [TAB("Document · Observations de la séance", ["Exp.", "Mode opératoire résumé", "T initiale", "T finale", "Autres observations"], [["1", "20 mL de {NaOH} 1 M + phénolphtaléine ; on verse {H2SO4} 1 M jusqu’au virage", "20 °C", "27 °C", "rose → incolore"], ["2", "20 mL de {CuSO4} 1 M + 20 mL de {NaOH} 1 M", "20 °C", "24 °C", "solide bleu clair"], ["3", "eau + petit morceau de calcium ; gaz recueilli dans un tube retourné", "20 °C", "31 °C", "bulles ; « pop » avec une allumette"], ["4", "100 mL de vinaigre + 5 g de bicarbonate", "20 °C", "16 °C", "forte effervescence, mousse"], ["5", "5 g de {Ba(OH)2·8H2O} + 2 g de {NH4SCN} dans un erlenmeyer bouché, agité", "20 °C", "−20 °C", "mélange pâteux, givre, odeur piquante"]])],
    questions: [
      { part: "Exploiter les observations", q: "Pour chaque expérience, calcule ΔT, donne le signe de ΔH et indique si un gaz se forme (nomme-le).", pts: 7.5, lignes: 6,
        corrige: ["1 : ΔT = +7 °C ; ΔH < 0 ; pas de gaz.", "2 : ΔT = +4 °C ; ΔH < 0 ; pas de gaz (le solide bleu est un précipité de {Cu(OH)2}).", "3 : ΔT = +11 °C ; ΔH < 0 ; dihydrogène {H2}.", "4 : ΔT = −4 °C ; ΔH > 0 ; dioxyde de carbone {CO2}.", "5 : ΔT = −40 °C ; ΔH > 0 ; ammoniac {NH3}."], bareme: "0,5 point par ΔT, 0,5 par signe de ΔH, 0,5 par gaz (présence et nom)." },
      { q: "Écris l’équation pondérée, avec les états physiques, des expériences 3 et 4.", pts: 4, lignes: 3,
        corrige: ["3 : {Ca(s)} + 2 {H2O(l)} → {Ca(OH)2(aq)} + {H2(g)}", "4 : {NaHCO3(s)} + {CH3COOH(aq)} → {CH3COONa(aq)} + {H2O(l)} + {CO2(g)}"], bareme: "Par équation : formules (1), pondération et états (1)." },
      { q: "Quel est le rôle de la phénolphtaléine dans l’expérience 1 ? Pourquoi verse-t-on l’acide « à la même température » ?", pts: 2.5, lignes: 3,
        corrige: ["La phénolphtaléine est un indicateur coloré : son virage (rose → incolore) montre que la neutralisation est terminée.", "Si l’acide était plus chaud ou plus froid, la variation de température ne serait pas due seulement à la réaction : la mesure serait faussée."], bareme: "Rôle de l’indicateur (1,5) ; même température (1)." },
      { part: "Interpréter", q: "Toutes ces réactions sont-elles spontanées ? Justifie avec la définition.", pts: 2, lignes: 2,
        corrige: ["Oui : dans chaque cas, les réactifs réagissent dès qu’ils sont mis en présence, sans intervention."], bareme: "Oui (0,5) ; justification par la définition (1,5)." },
      { q: "Explique pourquoi les réactions 4 et 5 sont spontanées alors qu’elles sont endothermiques. Calcule Δn(g) pour la réaction 5.", pts: 5, lignes: 5,
        corrige: ["Elles sont endothermiques : le facteur énergétique les défavorise (produits moins stables).", "Mais elles forment un gaz : le désordre (l’entropie) augmente. Une réaction endothermique est spontanée s’il y a augmentation du désordre.", "Réaction 5 : {Ba(OH)2·8H2O(s)} + 2 {NH4SCN(s)} → 2 {NH3(g)} + {Ba(SCN)2(aq)} + 10 {H2O(l)} : Δn(g) = 2 − 0 = +2."], bareme: "Facteur énergétique défavorable (1) ; augmentation du désordre (2) ; calcul de Δn(g) (2)." },
      { part: "Conclure et sécurité", q: "Rédige la conclusion générale de la séance (au moins deux phrases) et cite deux règles de sécurité propres aux expériences 3 et 5.", pts: 4, lignes: 4,
        corrige: ["Conclusion : des réactions exothermiques et endothermiques peuvent être spontanées. Les réactions exothermiques le sont toujours (produits plus stables) ; une réaction endothermique n’est spontanée que si le désordre augmente, par exemple par formation d’un gaz.", "Sécurité : lunettes de protection ; utiliser un très petit morceau de calcium et tenir la flamme loin du visage (dihydrogène inflammable) ; ne pas respirer l’ammoniac directement, ventiler prudemment avec la main ; ne pas toucher l’hydroxyde de baryum (toxique, corrosif)."], bareme: "Conclusion (2) ; deux règles pertinentes (2)." },
    ],
  },

  // ===================================================================
  {
    id: "ev5", titre: "Évaluation formative · Vrai ou faux justifié", type: "Évaluation formative", duree: "20 min", total: 16,
    consignes: "Dis si chaque affirmation est vraie ou fausse. Une réponse fausse doit être corrigée par une phrase ou un contre-exemple.",
    questions: [
      { q: "Une réaction endothermique n’est jamais spontanée.", pts: 2, lignes: 2, corrige: ["Faux : elle est spontanée s’il y a augmentation du désordre (exemple : expérience 4, bicarbonate + vinaigre)."], bareme: "Vrai/faux (0,5) ; correction ou contre-exemple (1,5)." },
      { q: "Une réaction exothermique est toujours spontanée.", pts: 2, lignes: 2, corrige: ["Vrai : elle génère des produits plus stables que les réactifs."], bareme: "Vrai/faux (0,5) ; justification (1,5)." },
      { q: "Une réaction exothermique est toujours complète.", pts: 2, lignes: 2, corrige: ["Faux : si le désordre diminue (Δn(g) < 0), elle est incomplète, comme la synthèse de l’ammoniac {N2} + 3 {H2} ⇌ 2 {NH3}."], bareme: "Vrai/faux (0,5) ; contre-exemple (1,5)." },
      { q: "Pour calculer Δn(g), on additionne les coefficients de tous les produits.", pts: 2, lignes: 2, corrige: ["Faux : on n’additionne que les coefficients des produits gazeux (g), et on soustrait ceux des réactifs gazeux."], bareme: "Vrai/faux (0,5) ; correction (1,5)." },
      { q: "L’entropie mesure l’énergie contenue dans un système.", pts: 2, lignes: 2, corrige: ["Faux : l’entropie mesure le désordre ; c’est l’enthalpie qui concerne l’énergie."], bareme: "Vrai/faux (0,5) ; correction (1,5)." },
      { q: "Une réaction spontanée est forcément rapide.", pts: 2, lignes: 2, corrige: ["Faux : la formation de la rouille est spontanée (exothermique) mais très lente."], bareme: "Vrai/faux (0,5) ; contre-exemple (1,5)." },
      { q: "Lorsque les facteurs énergétique et de désordre s’opposent, la réaction aboutit à un état d’équilibre dynamique.", pts: 2, lignes: 2, corrige: ["Vrai : un facteur favorise la réaction directe, l’autre la réaction inverse ; la réaction est incomplète (réversible)."], bareme: "Vrai/faux (0,5) ; justification (1,5)." },
      { q: "Une réaction endothermique peut être complète si le désordre augmente beaucoup.", pts: 2, lignes: 2, corrige: ["Faux : le facteur énergétique favorise toujours la réaction inverse ; avec Δn(g) > 0, la réaction est spontanée mais incomplète."], bareme: "Vrai/faux (0,5) ; correction (1,5)." },
    ],
  },

  // ===================================================================
  {
    id: "ev6", titre: "Évaluation-bilan · Spontanéité et prévision", type: "Évaluation-bilan (chapitre 2)", duree: "50 min", total: 40,
    consignes: "Les réponses doivent être justifiées. Les équations comportent les états physiques. Écris tes calculs.",
    questions: [
      { part: "Connaître", q: "Définis : réaction spontanée ; entropie ; réaction complète ; réaction incomplète.", pts: 6, lignes: 5,
        corrige: ["Réaction spontanée : les réactifs réagissent dès qu’ils sont mis en présence.", "Entropie : grandeur mesurable qui caractérise le désordre d’un système.", "Réaction complète (irréversible) : au moins un des réactifs réagit complètement.", "Réaction incomplète (réversible) : aucun des réactifs ne réagit complètement ; elle aboutit à un état d’équilibre dynamique."], bareme: "1,5 point par définition." },
      { q: "Énonce la synthèse : à quelles conditions une réaction chimique est-elle spontanée ?", pts: 3, lignes: 2,
        corrige: ["Elle est spontanée si elle est exothermique (ΔH < 0), ou si elle est endothermique (ΔH > 0) avec augmentation du nombre de moles de gaz (Δn(g) > 0)."], bareme: "Cas exothermique (1) ; cas endothermique avec la condition (2)." },
      { part: "Appliquer", q: "Pour chaque réaction : la réaction est-elle spontanée ? Si oui, est-elle complète ou incomplète ? Écris la flèche. a) {Zn(s)} + 2 {HCl(aq)} … {ZnCl2(aq)} + {H2(g)}, ΔH < 0 ; b) 2 {NO(g)} + {O2(g)} … 2 {NO2(g)}, ΔH < 0 ; c) {N2O4(g)} + énergie … 2 {NO2(g)} ; d) 3 {N2(g)} + 2 {Na(s)} … 2 {NaN3(s)}, ΔH > 0 ; e) {CaC2(s)} + 2 {H2O(l)} … {Ca(OH)2(aq)} + {C2H2(g)}, ΔH < 0.", pts: 15, lignes: 10,
        corrige: ["a) Δn(g) = +1, exothermique : spontanée et complète, →.", "b) Δn(g) = 2 − 3 = −1, exothermique : spontanée, incomplète, ⇌.", "c) Endothermique (énergie à gauche), Δn(g) = 2 − 1 = +1 : spontanée, incomplète, ⇌.", "d) Endothermique, Δn(g) = −3 : non spontanée, la réaction n’a pas lieu.", "e) Δn(g) = +1, exothermique : spontanée et complète, →."], bareme: "Par réaction : Δn(g) (1) ; spontanéité justifiée (1) ; type et flèche (1)." },
      { q: "Construis le diagramme d’enthalpie de la réaction c) et indique quel sens favorise le facteur énergétique.", pts: 4, lignes: 5,
        corrige: ["Axe de l’enthalpie ; niveau des réactifs ({N2O4}) en bas, niveau des produits (2 {NO2}) plus haut ; flèche ΔH > 0 vers le haut.", "Les produits sont moins stables : le facteur énergétique favorise la réaction inverse (2 {NO2} → {N2O4})."], bareme: "Diagramme (2,5) ; sens favorisé (1,5)." },
      { part: "Transférer", q: "Les poches de froid instantané contiennent deux compartiments. Quand on les mélange, la poche se refroidit fortement, sans aucune intervention. a) Le phénomène est-il spontané ? b) Quel est le signe de ΔH ? c) Comment est-il possible qu’il se produise malgré ce signe ? d) Les poches ne dégagent pas de gaz : quelle autre forme d’augmentation du désordre peut expliquer le phénomène ?", pts: 7, lignes: 6,
        corrige: ["a) Oui : il se produit dès la mise en présence des substances.", "b) La température baisse : endothermique, ΔH > 0.", "c) Le facteur énergétique est défavorable ; c’est donc l’augmentation du désordre (de l’entropie) qui rend le phénomène spontané.", "d) Un solide ordonné (cristal) se disperse dans l’eau : ses particules passent d’un état rangé à un état dispersé, le désordre augmente. (Le calcul de Δn(g) du cours ne s’applique qu’aux réactions avec des gaz.)"], bareme: "a) 1 ; b) 1,5 ; c) 2 ; d) 2,5." },
      { q: "Pourquoi la synthèse directe du carbonate de sodium, {CaCO3(s)} + 2 {NaCl(aq)} → {Na2CO3(s)} + {CaCl2(aq)} (ΔH > 0), est-elle impossible ? Comment Ernest Solvay a-t-il contourné cette difficulté ?", pts: 5, lignes: 5,
        corrige: ["Elle est endothermique et Δn(g) = 0 : il n’y a pas d’augmentation du désordre, aucun facteur ne la rend spontanée.", "Solvay a utilisé quatre réactions successives (calcination du calcaire, carbonatation de la saumure avec {CO2} et {NH3}, régénération de l’ammoniac, calcination de {NaHCO3}) dont la somme donne le même bilan ; les intermédiaires sont recyclés."], bareme: "Impossibilité justifiée (2,5) ; principe du procédé (2,5)." },
    ],
  },

  // ===================================================================
  {
    id: "ev7", titre: "Examen blanc · Spontanéité des réactions et prévision", type: "Examen blanc", duree: "60 min", total: 50,
    consignes: "Lis attentivement les documents. Justifie toutes tes réponses avec le vocabulaire du cours. Calculatrice autorisée.",
    questions: [
      { part: "Partie 1 · Savoirs", q: "Cite les deux facteurs de spontanéité d’une réaction chimique et précise pour chacun la grandeur qui le caractérise.", pts: 4, lignes: 3,
        corrige: ["Le facteur énergétique : l’enthalpie (sa variation ΔH).", "Le facteur de désordre : l’entropie, que l’on estime par Δn(g)."], bareme: "1 point par facteur, 1 point par grandeur." },
      { q: "Écris la formule de Δn(g) et donne la signification de Δn(g) > 0 et de Δn(g) < 0.", pts: 4, lignes: 3,
        corrige: ["Δn(g) = Σ coef(produits gazeux) − Σ coef(réactifs gazeux).", "Δn(g) > 0 : augmentation du désordre ; Δn(g) < 0 : diminution du désordre."], bareme: "Formule (2) ; significations (2)." },
      { q: "Explique l’influence du facteur énergétique sur la spontanéité d’une réaction (utilise la notion de stabilité).", pts: 4, lignes: 4,
        corrige: ["Lors d’une réaction exothermique (ΔH < 0), les produits ont une enthalpie plus faible que les réactifs : ils contiennent moins d’énergie et sont plus stables. Les systèmes évoluent spontanément vers plus de stabilité : une réaction exothermique est spontanée.", "Lors d’une réaction endothermique, les produits sont moins stables : le facteur énergétique défavorise la réaction directe."], bareme: "Exothermique et stabilité (3) ; endothermique (1)." },
      { part: "Partie 2 · Savoir-faire", q: "Document 1 : la synthèse de l’ammoniac (procédé Haber), {N2(g)} + 3 {H2(g)} … 2 {NH3(g)}, ΔH < 0. a) La réaction est-elle spontanée ? b) Calcule Δn(g). c) La réaction est-elle complète ou incomplète ? Écris l’équation avec le bon symbole. d) Un industriel peut-il espérer transformer tout le diazote en ammoniac en un seul passage ? Explique.", pts: 10, lignes: 7,
        docs: [{ photos: ["haber"] }],
        corrige: ["a) Oui : elle est exothermique.", "b) Δn(g) = 2 − (1 + 3) = −2.", "c) Énergie → réaction directe ; désordre (diminue) → réaction inverse : les facteurs s’opposent, la réaction est incomplète : {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)}.", "d) Non : la réaction aboutit à un état d’équilibre dynamique où il reste toujours du diazote et du dihydrogène. (L’industrie récupère l’ammoniac formé et recycle les réactifs restants.)"], bareme: "a) 2 ; b) 2 ; c) 3 (raisonnement 2, équation 1) ; d) 3." },
      { q: "Document 2 : complète le tableau.", pts: 12, lignes: 6,
        docs: [TAB("Document 2", ["Réaction", "ΔH", "Δn(g)", "Spontanée ?", "Type"], [["{Na2S(s)} + 2 {HCl(aq)} → 2 {NaCl(aq)} + {H2S(g)} + énergie", "…", "…", "…", "…"], ["2 {KOH(s)} + {H2(g)} → 2 {K(s)} + 2 {H2O(l)}", "> 0", "…", "…", "…"], ["2 {KMnO4(s)} + 16 {HCl(aq)} → 2 {MnCl2(aq)} + 2 {KCl(aq)} + 5 {Cl2(g)} + 8 {H2O(l)}", "> 0", "…", "…", "…"], ["{(NH4)2Cr2O7(s)} → {N2(g)} + {Cr2O3(s)} + 4 {H2O(l)} + énergie", "…", "…", "…", "…"]])],
        corrige: ["{Na2S} + {HCl} : ΔH < 0 (énergie libérée) ; Δn(g) = +1 ; spontanée ; complète (→).", "{KOH} + {H2} : Δn(g) = −1 ; non spontanée ; n’a pas lieu.", "{KMnO4} + {HCl} : Δn(g) = +5 ; spontanée ; incomplète (⇌).", "Dichromate d’ammonium : ΔH < 0 ; Δn(g) = +1 ; spontanée ; complète (→)."], bareme: "3 points par ligne (ΔH 0,5 quand il est demandé, Δn(g) 1, spontanéité 0,5 à 1, type 1)." },
      { part: "Partie 3 · Processus", q: "Explique pourquoi certaines réactions chimiques sont réversibles et d’autres pas. Illustre ta réponse par un exemple de chaque.", pts: 8, lignes: 6,
        corrige: ["Deux facteurs déterminent l’évolution d’une réaction : la tendance à la stabilité énergétique (ΔH) et la tendance au désordre (Δn(g)).", "Lorsque les deux facteurs favorisent la réaction directe (ΔH < 0 et Δn(g) > 0), elle est complète, donc irréversible. Exemple : {Mg(s)} + 2 {HCl(aq)} → {MgCl2(aq)} + {H2(g)}.", "Lorsqu’un facteur favorise la réaction directe et l’autre la réaction inverse, aucun sens ne l’emporte complètement : un compromis s’établit, la réaction est réversible et aboutit à un état d’équilibre dynamique. Exemple : {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)}."], bareme: "Deux facteurs (2) ; cas irréversible expliqué (2) + exemple (1) ; cas réversible expliqué (2) + exemple (1)." },
      { q: "Document 3 : le procédé Solvay. Montre, en additionnant les équations des quatre étapes, que le bilan est 2 {NaCl(aq)} + {CaCO3(s)} → {Na2CO3(s)} + {CaCl2(aq)}, et explique pourquoi on dit que le procédé ne produit pas de déchet.", pts: 8, lignes: 8,
        docs: [{ diagram: "solvay_usine" }],
        corrige: ["(1) {CaCO3} → {CaO} + {CO2} ; (2) × 2 : 2 {NaCl} + 2 {CO2} + 2 {NH3} + 2 {H2O} → 2 {NaHCO3} + 2 {NH4Cl} ; (3) {CaO} + 2 {NH4Cl} → 2 {NH3} + {CaCl2} + {H2O} ; (4) 2 {NaHCO3} → {Na2CO3} + {CO2} + {H2O}.", "Les espèces {CaO}, {CO2}, {NH3}, {H2O}, {NH4Cl} et {NaHCO3} apparaissent en mêmes quantités des deux côtés et se simplifient : il reste 2 {NaCl} + {CaCO3} → {Na2CO3} + {CaCl2}.", "Les intermédiaires sont recyclés dans le procédé et le seul autre produit, le chlorure de calcium, est utilisé (sel de déneigement)."], bareme: "Équations (2) ; multiplication de l’étape 2 (1) ; simplification (3) ; absence de déchet (2)." },
    ],
  },
];
