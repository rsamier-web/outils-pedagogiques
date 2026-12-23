// Exercices rangés par famille, de complexité croissante (niveau 1 restituer, 2 appliquer, 3 transférer).
// Chaque famille : une méthode, un exercice résolu étape par étape, puis des exercices corrigés.
// Types : texte, tableau, tri, ordre, legende, calcul, tabnum (tableau à compléter), multi (questions courtes).
// Les exercices du manuel (p. 147-148) y sont repris et corrigés.
const SP = ["spontanée", "non spontanée"];
const TY = ["complète (→)", "incomplète (⇌)", "n’a pas lieu"];

export const FAMILLES = [
  // =====================================================================
  {
    id: "f1", titre: "Définir et reconnaître une réaction spontanée", comp: "Connaître", chap: [1],
    but: "Restituer la définition d’une réaction spontanée et les caractéristiques des réactions exo- et endothermiques.",
    methode: [
      "Je retiens la définition : une réaction est **spontanée** lorsque les réactifs réagissent **dès qu’ils sont mis en présence**.",
      "La température **monte** : réaction **exothermique**, ΔH < 0. Elle **baisse** : réaction **endothermique**, ΔH > 0.",
      "Je n’oublie pas : une réaction spontanée peut être exothermique **ou** endothermique.",
    ],
    resolu: {
      consigne: "Des élèves dissolvent un produit pour pochette de froid dans l’eau : le mélange se fait tout seul et la température passe de 21 °C à 9 °C. Le phénomène est-il spontané ? Est-il exo- ou endothermique ? Quel est le signe de ΔH ?",
      etapes: [
        { t: "1. Spontané ?", d: "Le phénomène se produit dès que les substances sont mises en présence, sans intervention : il est spontané." },
        { t: "2. Exo ou endo ?", d: "La température baisse (21 → 9 °C) : le système absorbe de l’énergie du milieu extérieur. Il est endothermique." },
        { t: "3. Signe de ΔH", d: "Endothermique : les produits contiennent plus d’énergie que les réactifs, ΔH = H(P) − H(R) > 0." },
        { t: "4. Je vérifie la cohérence", d: "Un phénomène endothermique spontané : c’est possible (expériences 4 et 5). Il faut qu’un autre facteur, le désordre, l’emporte." },
      ],
      reponse: "Le phénomène est spontané (il a lieu dès la mise en présence). La température baisse : il est endothermique, ΔH > 0. Il est spontané malgré cela, grâce à l’augmentation du désordre.",
    },
    items: [
      { id: "f1a", niveau: 1, type: "texte", consigne: "Définis une réaction spontanée. Donne un exemple de réaction spontanée exothermique et un exemple de réaction spontanée endothermique vus au cours (avec leur équation).",
        correction: { texte: ["Une réaction est **spontanée** lorsque les réactifs réagissent dès qu’ils sont mis en présence.", "Exemple exothermique : {Ca(s)} + 2 {H2O(l)} → {Ca(OH)2(aq)} + {H2(g)} (ou la neutralisation de {NaOH} par {H2SO4}).", "Exemple endothermique : {NaHCO3(s)} + {CH3COOH(aq)} → {CH3COONa(aq)} + {H2O(l)} + {CO2(g)} (ou l’expérience 5 avec l’hydroxyde de baryum)."],
          criteres: ["« dès qu’ils sont mis en présence »", "un exemple exothermique correct", "un exemple endothermique correct", "équations pondérées avec les états physiques"] } },
      { id: "f1b", niveau: 1, type: "tri", consigne: "Classe chaque observation.", cats: ["Exothermique (ΔH < 0)", "Endothermique (ΔH > 0)"],
        etiquettes: [["La température passe de 20 °C à 27 °C.", 0], ["La température passe de 20 °C à 16 °C.", 1], ["Du givre se forme sur la paroi du récipient.", 1], ["Le récipient devient chaud au toucher.", 0], ["« … + énergie » est écrit à droite de la flèche.", 0], ["« … + énergie » est écrit à gauche de la flèche.", 1], ["Les produits sont plus bas que les réactifs sur le diagramme d’enthalpie.", 0], ["Les produits sont moins stables que les réactifs.", 1]],
        conclusion: "Exothermique : l’énergie sort, la température monte, produits plus bas et plus stables. Endothermique : l’énergie entre, la température baisse, produits plus haut et moins stables." },
      { id: "f1c", niveau: 2, type: "multi", consigne: "Le manuel (activité A.1) demande : « Une réaction chimique est spontanée lorsque… ». Pour chaque proposition, dis si elle est correcte.",
        qs: [
          { q: "elle est endothermique", choix: ["correcte", "incorrecte"], a: 1 },
          { q: "les réactifs sont gazeux", choix: ["correcte", "incorrecte"], a: 1 },
          { q: "les produits sont gazeux", choix: ["correcte", "incorrecte"], a: 1 },
          { q: "elle est endothermique avec augmentation de désordre", choix: ["correcte", "incorrecte"], a: 0 },
          { q: "elle est exothermique avec diminution de désordre", choix: ["correcte", "incorrecte"], a: 0 },
        ],
        correction: ["a) Incorrecte : endothermique seule ne suffit pas, il faut aussi une augmentation du désordre.", "b) et c) Incorrectes : ce n’est pas la présence de gaz qui compte, mais la variation du nombre de moles de gaz (et le signe de ΔH).", "d) Correcte : endothermique avec Δn(g) > 0 : spontanée.", "e) Correcte : une réaction exothermique est spontanée, même si le désordre diminue (elle sera seulement incomplète)."] },
      { id: "f1d", niveau: 3, type: "texte", consigne: "Ton petit frère affirme : « Une réaction qui refroidit, ça ne peut pas se faire tout seul, il faut forcément lui donner de l’énergie. » Réponds-lui en t’appuyant sur une expérience du cours.",
        correction: { texte: ["C’est faux. Dans l’expérience 5, on mélange deux solides (hydroxyde de baryum et thiocyanate d’ammonium) : ils réagissent tout seuls, et la température descend vers −20 °C. La réaction est endothermique et pourtant spontanée.", "Elle a lieu parce qu’un second facteur l’emporte : le désordre. Il se forme 2 mol d’ammoniac gazeux à partir de solides ({Δn(g)} = +2) ; le désordre augmente fortement."],
          criteres: ["affirmation réfutée", "exemple d’une réaction endothermique spontanée (exp. 4 ou 5)", "observation de la baisse de température", "explication par l’augmentation du désordre (gaz formé)"] } },
    ],
  },

  // =====================================================================
  {
    id: "f2", titre: "Exploiter les expériences : température, ΔH et gaz", comp: "Appliquer", chap: [1],
    but: "À partir de mesures de température et d’observations, déterminer le signe de ΔH, repérer et identifier un gaz.",
    methode: [
      "Je calcule la variation de température : ΔT = température finale − température initiale.",
      "ΔT > 0 (la température monte) : exothermique, ΔH < 0. ΔT < 0 : endothermique, ΔH > 0. Attention : ΔH et ΔT ont des signes **opposés**.",
      "Effervescence, odeur, « pop » : il se forme un **gaz**. Un solide qui apparaît dans une solution est un **précipité**, pas un gaz.",
      "J’identifie le gaz : « pop » = dihydrogène ; éteint une flamme, trouble l’eau de chaux = dioxyde de carbone ; odeur piquante = ammoniac.",
    ],
    resolu: {
      consigne: "Expérience 4 : température initiale 20 °C, température finale 16 °C ; une forte effervescence a lieu. Complète la ligne du tableau d’observations (ΔT, signe de ΔH, gaz ?).",
      etapes: [
        { t: "1. ΔT", d: "ΔT = 16 − 20 = −4 °C : la température a baissé de 4 °C." },
        { t: "2. Signe de ΔH", d: "La température baisse : la réaction absorbe de l’énergie, elle est endothermique : ΔH > 0." },
        { t: "3. Gaz", d: "L’effervescence montre un dégagement gazeux : OUI. Avec le bicarbonate et un acide, c’est du dioxyde de carbone {CO2}." },
        { t: "4. Spontanée ?", d: "La réaction a lieu dès qu’on verse le bicarbonate : elle est spontanée, bien qu’endothermique." },
      ],
      reponse: "ΔT = −4 °C ; ΔH > 0 (endothermique) ; formation d’un gaz : oui, le dioxyde de carbone ; réaction spontanée.",
    },
    items: [
      { id: "f2a", niveau: 1, type: "tableau", consigne: "Complète le tableau des cinq expériences (signe de ΔH et formation d’un gaz, avec son nom).", col1: "Expérience",
        lignes: [["1. {NaOH} + {H2SO4} (20 → 27 °C)", "ΔH < 0 ; pas de gaz"], ["2. {CuSO4} + {NaOH} (20 → 24 °C)", "ΔH < 0 ; pas de gaz (précipité de {Cu(OH)2})"], ["3. {Ca} + {H2O} (20 → 31 °C, « pop »)", "ΔH < 0 ; gaz : dihydrogène {H2}"], ["4. {NaHCO3} + vinaigre (20 → 16 °C)", "ΔH > 0 ; gaz : dioxyde de carbone {CO2}"], ["5. {Ba(OH)2·8H2O} + {NH4SCN} (20 → −20 °C)", "ΔH > 0 ; gaz : ammoniac {NH3}"]],
        conclusion: "Toutes ces réactions sont spontanées. Les deux réactions endothermiques produisent un gaz." },
      { id: "f2b", niveau: 2, type: "multi", consigne: "Pour chaque mesure, calcule ΔT (en °C) puis donne le signe de ΔH.",
        qs: [
          { q: "ΔT pour 18 °C → 25 °C", a: 7, unite: "°C" },
          { q: "Signe de ΔH pour a)", choix: ["ΔH < 0", "ΔH > 0"], a: 0 },
          { q: "ΔT pour 22 °C → 15 °C", a: -7, unite: "°C" },
          { q: "Signe de ΔH pour c)", choix: ["ΔH < 0", "ΔH > 0"], a: 1 },
          { q: "ΔT pour 20 °C → −18 °C", a: -38, unite: "°C" },
        ],
        correction: ["a) ΔT = 25 − 18 = +7 °C : la température monte. b) Exothermique : ΔH < 0.", "c) ΔT = 15 − 22 = −7 °C : la température baisse. d) Endothermique : ΔH > 0.", "e) ΔT = −18 − 20 = −38 °C : réaction très endothermique, comme l’expérience 5."] },
      { id: "f2c", niveau: 1, type: "legende", fig: "montage_ca", consigne: "Légende le montage de l’expérience 3 (l’eau sur le calcium).", conclusion: "On recueille le dihydrogène dans un tube retourné (il est plus léger que l’air), puis on l’identifie avec une allumette enflammée." },
      { id: "f2d", niveau: 2, type: "tri", consigne: "Associe chaque observation au gaz qu’elle met en évidence.", cats: ["Dihydrogène", "Dioxyde de carbone", "Ammoniac", "Aucun gaz"],
        etiquettes: [["Petit « pop » à l’approche d’une allumette enflammée.", 0], ["Odeur très piquante en ventilant au-dessus du récipient.", 2], ["L’eau de chaux se trouble.", 1], ["Un solide bleu se dépose au fond du berlin.", 3], ["Le gaz éteint une allumette enflammée.", 1], ["Un papier indicateur humide bleuit au-dessus du récipient.", 2], ["La phénolphtaléine passe du rose à l’incolore.", 3]],
        conclusion: "Le précipité et le virage d’un indicateur ne sont pas des signes de gaz. Le papier indicateur humide bleuit car l’ammoniac est basique." },
      { id: "f2e", niveau: 3, type: "texte", consigne: "Un élève réalise l’expérience 1 en versant l’acide sulfurique très lentement, en plusieurs minutes, dans un berlin non isolé. Il trouve une température finale de 21 °C seulement (initiale : 20 °C). Il conclut que la réaction n’échange presque pas d’énergie. Critique sa conclusion et propose une amélioration.",
        correction: { texte: ["La réaction libère bien de l’énergie (elle est exothermique), mais en versant très lentement dans un récipient non isolé, une grande partie de la chaleur s’échappe vers l’air et le verre pendant l’expérience : la température monte peu.", "Amélioration : verser l’acide plus rapidement (jusqu’au virage), utiliser un récipient isolé (gobelet en polystyrène) ou une sonde de température qui suit la température maximale atteinte. La conclusion correcte reste : réaction exothermique, ΔH < 0."],
          criteres: ["la réaction est quand même exothermique", "explication par les pertes de chaleur vers l’extérieur", "une amélioration pertinente (isolation, rapidité, température maximale)"] } },
    ],
  },

  // =====================================================================
  {
    id: "f3", titre: "Le diagramme d’enthalpie et la stabilité", comp: "Connaître · Appliquer", chap: [2],
    but: "Lire, légender et construire un diagramme d’enthalpie ; relier énergie, stabilité et spontanéité.",
    methode: [
      "Axe vertical : l’enthalpie H. On place le niveau des réactifs et celui des produits.",
      "Flèche ΔH : **des réactifs vers les produits**. Vers le bas : ΔH < 0 (exothermique). Vers le haut : ΔH > 0 (endothermique).",
      "Plus bas = moins d’énergie = **plus stable**. Une réaction exothermique donne des produits plus stables : elle est spontanée.",
    ],
    resolu: {
      consigne: "Pour la réaction {Ba(OH)2·8H2O(s)} + 2 {NH4SCN(s)} → 2 {NH3(g)} + {Ba(SCN)2(aq)} + 10 {H2O(l)} (ΔH > 0), décris le diagramme d’enthalpie et dis si le facteur énergétique favorise la réaction.",
      etapes: [
        { t: "1. Le signe de ΔH", d: "ΔH > 0 : la réaction est endothermique." },
        { t: "2. Les niveaux", d: "H(P) > H(R) : le niveau des produits est **au-dessus** de celui des réactifs ; la flèche ΔH monte." },
        { t: "3. La stabilité", d: "Les produits contiennent plus d’énergie : ils sont moins stables que les réactifs." },
        { t: "4. Conclusion", d: "Le facteur énergétique défavorise la réaction directe. Si elle est spontanée (et elle l’est), c’est grâce au désordre." },
      ],
      reponse: "Sur le diagramme, les produits sont au-dessus des réactifs et la flèche ΔH (> 0) monte. Les produits, plus énergétiques, sont moins stables : le facteur énergétique défavorise la réaction ; c’est l’augmentation du désordre qui la rend spontanée.",
    },
    items: [
      { id: "f3a", niveau: 1, type: "legende", fig: "diag_enth", consigne: "Légende le diagramme d’enthalpie de cette réaction exothermique.", conclusion: "Exothermique : le niveau des produits est sous celui des réactifs ; la stabilité augmente vers le bas." },
      { id: "f3b", niveau: 2, type: "multi", consigne: "Un diagramme d’enthalpie place les réactifs à H(R) = 150 kJ et les produits à H(P) = 60 kJ (valeurs fictives).",
        qs: [
          { q: "Calcule ΔH = H(P) − H(R).", a: -90, unite: "kJ" },
          { q: "La réaction est…", choix: ["exothermique", "endothermique"], a: 0 },
          { q: "Les produits sont…", choix: ["plus stables que les réactifs", "moins stables que les réactifs"], a: 0 },
          { q: "Le facteur énergétique…", choix: ["favorise la réaction directe", "défavorise la réaction directe"], a: 0 },
        ],
        correction: ["a) ΔH = 60 − 150 = −90 kJ.", "b) ΔH < 0 : exothermique.", "c) Les produits ont moins d’énergie : plus stables.", "d) Le système évolue vers plus de stabilité : le facteur énergétique favorise la réaction directe, qui est spontanée."] },
      { id: "f3c", niveau: 2, type: "ordre", consigne: "Remets dans l’ordre le raisonnement qui explique pourquoi une réaction exothermique est spontanée.",
        etapes: ["La réaction est exothermique : ΔH < 0.", "Les produits ont donc une enthalpie plus faible que les réactifs.", "Ils contiennent moins d’énergie : ils sont plus stables.", "Le système évolue spontanément vers l’état le plus stable.", "La réaction est spontanée."] },
      { id: "f3d", niveau: 3, type: "texte", consigne: "Explique avec l’image d’une bille dans un paysage de collines pourquoi une réaction exothermique est spontanée et pourquoi une réaction endothermique a besoin d’un « autre facteur ».",
        correction: { texte: ["Une bille posée sur une pente roule toute seule vers le bas : elle va vers une position d’énergie plus faible, plus stable. Une réaction exothermique fait de même : les produits sont « plus bas » que les réactifs sur le diagramme d’enthalpie, la réaction se fait spontanément.", "Une réaction endothermique ressemble à une bille qui devrait monter la pente : l’énergie ne l’y pousse pas. Si elle se fait quand même, c’est qu’un autre facteur intervient : l’augmentation du désordre (formation de gaz)."],
          criteres: ["bille qui descend = vers plus de stabilité", "lien avec ΔH < 0 et produits plus bas", "réaction endothermique = monter la pente", "second facteur : le désordre"] } },
    ],
  },

  // =====================================================================
  {
    id: "f4", titre: "Calculer Δn(g) et conclure sur le désordre", comp: "Appliquer", chap: [3],
    but: "Calculer la variation du nombre de moles de gaz et en déduire si le désordre augmente ou diminue.",
    methode: [
      "J’entoure les espèces suivies de **(g)**. Les (s), (l) et (aq) ne comptent pas.",
      "J’additionne les **coefficients** des produits gazeux : Σ coef(P). Puis ceux des réactifs gazeux : Σ coef(R). Un coefficient non écrit vaut 1.",
      "Je calcule **Δn(g) = Σ coef(P) − Σ coef(R)** (toujours produits − réactifs).",
      "Δn(g) > 0 : le désordre augmente. Δn(g) < 0 : il diminue. Δn(g) = 0 : pas d’augmentation du désordre.",
    ],
    resolu: {
      consigne: "Calcule Δn(g) pour 2 {KMnO4(s)} + 16 {HCl(aq)} → 2 {MnCl2(aq)} + 2 {KCl(aq)} + 5 {Cl2(g)} + 8 {H2O(l)} et conclus sur le désordre.",
      etapes: [
        { t: "1. Les gaz", d: "Seul {Cl2} est suivi de (g). {HCl} est (aq), {H2O} est (l) : ils ne comptent pas, malgré leurs gros coefficients." },
        { t: "2. Les sommes", d: "Σ coef(P gazeux) = 5. Σ coef(R gazeux) = 0." },
        { t: "3. Le calcul", d: "Δn(g) = 5 − 0 = +5." },
        { t: "4. La conclusion", d: "Δn(g) > 0 : le désordre augmente." },
      ],
      reponse: "Δn(g) = 5 − 0 = +5 > 0 : la réaction s’accompagne d’une augmentation du désordre.",
    },
    items: [
      { id: "f4a", niveau: 1, type: "calcul", consigne: "Calcule Δn(g) pour {NaHCO3(s)} + {CH3COOH(aq)} → {CH3COONa(aq)} + {H2O(l)} + {CO2(g)}.", reponse: 1, unite: "mol",
        correction: ["Seul {CO2} est gazeux : Σ coef(P) = 1 ; aucun réactif gazeux : Σ coef(R) = 0.", "Δn(g) = 1 − 0 = +1 : le désordre augmente."] },
      { id: "f4b", niveau: 1, type: "calcul", consigne: "Calcule Δn(g) pour 2 {Cl2(g)} + 7 {O2(g)} → 2 {Cl2O7(g)}.", reponse: -7, unite: "mol",
        correction: ["Σ coef(P) = 2 ; Σ coef(R) = 2 + 7 = 9.", "Δn(g) = 2 − 9 = −7 : le désordre diminue."] },
      { id: "f4c", niveau: 2, type: "tabnum", consigne: "Complète le tableau (nombres entiers ou décimaux, avec le signe pour Δn(g)).",
        head: ["Équation", "Σ coef(P) gaz", "Σ coef(R) gaz", "Δn(g)"],
        rows: [
          ["{N2(g)} + 3 {H2(g)} → 2 {NH3(g)}", 2, { a: 4 }, { a: -2 }],
          ["{Ca(s)} + 2 {H2O(l)} → {Ca(OH)2(aq)} + {H2(g)}", { a: 1 }, 0, { a: 1 }],
          ["2 {NO(g)} + {O2(g)} → 2 {NO2(g)}", { a: 2 }, { a: 3 }, { a: -1 }],
          ["{(NH4)2Cr2O7(s)} → {N2(g)} + {Cr2O3(s)} + 4 {H2O(l)}", { a: 1 }, { a: 0 }, { a: 1 }],
          ["2 {NH4Cl(s)} + {Ca(OH)2(s)} → 2 {NH3(g)} + 2 {H2O(l)} + {CaCl2(aq)}", { a: 2 }, { a: 0 }, { a: 2 }],
          ["2 {Na(s)} + ½ {O2(g)} → {Na2O(s)}", { a: 0 }, { a: 0.5 }, { a: -0.5 }],
        ],
        correction: ["Ligne 1 : Σ(R) = 1 + 3 = 4 ; Δn(g) = 2 − 4 = −2.", "Ligne 2 : seul {H2} est gazeux : 1 − 0 = +1 (l’eau est liquide).", "Ligne 3 : 2 − (2 + 1) = −1.", "Ligne 4 : seul {N2} est gazeux : 1 − 0 = +1 (l’eau est liquide).", "Ligne 5 : 2 − 0 = +2.", "Ligne 6 : 0 − 0,5 = −0,5."] },
      { id: "f4d", niveau: 2, type: "tri", consigne: "Classe chaque réaction selon l’évolution du désordre.", cats: ["Désordre ↑ (Δn(g) > 0)", "Désordre ↓ (Δn(g) < 0)", "Δn(g) = 0"],
        etiquettes: [["{N2O4(g)} → 2 {NO2(g)}", 0], ["3 {N2(g)} + 2 {Na(s)} → 2 {NaN3(s)}", 1], ["{CaCO3(s)} + 2 {NaCl(aq)} → {Na2CO3(s)} + {CaCl2(aq)}", 2], ["{Na2S(s)} + 2 {HCl(aq)} → 2 {NaCl(aq)} + {H2S(g)}", 0], ["{FeCl2(aq)} + {H2(g)} → {Fe(s)} + 2 {HCl(aq)}", 1], ["{CaC2(s)} + 2 {H2O(l)} → {Ca(OH)2(aq)} + {C2H2(g)}", 0], ["2 {H2O(l)} + {O2(g)} → 2 {H2O2(l)}", 1]],
        conclusion: "On ne compte que les gaz, avec leurs coefficients. Les espèces (aq) comme {HCl(aq)} ne comptent pas." },
      { id: "f4e", niveau: 3, type: "texte", consigne: "Pour la vaporisation de l’eau, {H2O(l)} → {H2O(g)}, et la condensation, {H2O(g)} → {H2O(l)}, calcule Δn(g). Que remarques-tu ? Énonce une règle générale.",
        correction: { texte: ["Vaporisation : Δn(g) = 1 − 0 = +1 (le désordre augmente). Condensation : Δn(g) = 0 − 1 = −1 (le désordre diminue).", "Les deux valeurs sont opposées. Règle : pour la réaction inverse, Δn(g) change de signe (et ΔH aussi). Si une réaction augmente le désordre, sa réaction inverse le diminue."],
          criteres: ["+1 pour la vaporisation", "−1 pour la condensation", "Δn(g) change de signe pour la réaction inverse"] } },
      { id: "f4f", niveau: 3, type: "calcul", consigne: "Situation nouvelle : la combustion de l’éthane dans un réchaud, 2 {C2H6(g)} + 7 {O2(g)} → 4 {CO2(g)} + 6 {H2O(l)}. Calcule Δn(g) (l’eau est obtenue à l’état liquide).", reponse: -5, unite: "mol",
        correction: ["Produits gazeux : 4 {CO2(g)} → Σ coef(P) = 4 ({H2O} est liquide). Réactifs gazeux : 2 + 7 = 9.", "Δn(g) = 4 − 9 = −5 : le désordre diminue. (La combustion reste spontanée, car elle est très exothermique ; elle a seulement besoin d’une étincelle pour démarrer.)"] },
    ],
  },

  // =====================================================================
  {
    id: "f5", titre: "Prévoir la spontanéité d’une réaction", comp: "Appliquer", chap: [2, 3],
    but: "Utiliser les deux facteurs (ΔH et Δn(g)) pour décider si une réaction est spontanée ou non (activités A.2 et A.3 du manuel).",
    methode: [
      "Je lis le signe de ΔH (ou la place du mot « énergie » : à droite = exothermique, à gauche = endothermique).",
      "**ΔH < 0** : la réaction est spontanée. C’est tout.",
      "**ΔH > 0** : je calcule Δn(g). Si Δn(g) > 0 : spontanée. Si Δn(g) ≤ 0 : non spontanée.",
      "Je justifie toujours avec les deux informations utiles.",
    ],
    resolu: {
      consigne: "Activité A.3 c) du manuel : 2 {NH3(g)} + 2 {H2O(l)} + {CaCl2(aq)} + énergie → 2 {NH4Cl(aq)} + {Ca(OH)2(s)}. La réaction est-elle spontanée ? Justifie.",
      etapes: [
        { t: "1. Exo ou endo ?", d: "Le mot « énergie » est du côté des réactifs : il faut fournir de l’énergie. La réaction est endothermique, ΔH > 0." },
        { t: "2. Je calcule Δn(g)", d: "Gaz : seulement 2 {NH3(g)} du côté des réactifs. Σ coef(P) = 0 ; Σ coef(R) = 2. Δn(g) = 0 − 2 = −2." },
        { t: "3. J’applique la règle", d: "Endothermique : il faudrait Δn(g) > 0 pour qu’elle soit spontanée. Ici le désordre diminue." },
        { t: "4. Je conclus", d: "Les deux facteurs sont défavorables : la réaction n’est pas spontanée." },
      ],
      reponse: "La réaction est endothermique (énergie absorbée) et Δn(g) = 0 − 2 = −2 < 0 (le désordre diminue) : elle n’est pas spontanée.",
    },
    items: [
      { id: "f5a", niveau: 2, type: "multi", consigne: "Activité A.2 du manuel : réactions spontanées ou non spontanées à température ordinaire ?",
        qs: [
          { q: "Réaction 1 : Carbonate de cuivre(II) vert : 2 {Cu(s)} + 2 {CO2(g)} + {O2(g)} → 2 {CuCO3(s)}, ΔH < 0", choix: SP, a: 0 },
          { q: "Réaction 2 : Azoture de sodium (airbag) : 3 {N2(g)} + 2 {Na(s)} → 2 {NaN3(s)}, ΔH > 0", choix: SP, a: 1 },
          { q: "Réaction 3 : Carbonate de sodium : {CaCO3(s)} + 2 {NaCl(aq)} → {Na2CO3(s)} + {CaCl2(aq)}, ΔH > 0", choix: SP, a: 1 },
          { q: "Réaction 4 : {Zn(s)} + 2 {HCl(aq)} → {ZnCl2(aq)} + {H2(g)}, ΔH < 0", choix: SP, a: 0 },
          { q: "Réaction 5 : Oxydation du sodium : 2 {Na(s)} + ½ {O2(g)} → {Na2O(s)}, ΔH < 0", choix: SP, a: 0 },
        ],
        correction: ["1. Exothermique : spontanée (Δn(g) = −3 n’y change rien pour la spontanéité).", "2. Endothermique et Δn(g) = 0 − 3 = −3 : non spontanée. (L’azoture de sodium des airbags est fabriqué autrement.)", "3. Endothermique et Δn(g) = 0 : pas d’augmentation du désordre : non spontanée. C’est la synthèse « impossible » contournée par Solvay.", "4. Exothermique : spontanée.", "5. Exothermique : spontanée."] },
      { id: "f5b", niveau: 2, type: "multi", consigne: "Activité A.3 du manuel : spontanée ou non spontanée ?",
        qs: [
          { q: "{Na2S(s)} + 2 {HCl(aq)} → 2 {NaCl(aq)} + {H2S(g)} + énergie", choix: SP, a: 0 },
          { q: "{N2O4(g)} + énergie → 2 {NO2(g)}", choix: SP, a: 0 },
          { q: "2 {NH3(g)} + 2 {H2O(l)} + {CaCl2(aq)} + énergie → 2 {NH4Cl(aq)} + {Ca(OH)2(s)}", choix: SP, a: 1 },
          { q: "{(NH4)2Cr2O7(s)} → {N2(g)} + {Cr2O3(s)} + 4 {H2O(l)} + énergie", choix: SP, a: 0 },
        ],
        correction: ["a) Énergie libérée : exothermique, donc spontanée (et Δn(g) = +1).", "b) Énergie absorbée : endothermique ; Δn(g) = 2 − 1 = +1 > 0 : spontanée.", "c) Endothermique ; Δn(g) = 0 − 2 = −2 : non spontanée.", "d) Exothermique : spontanée (Δn(g) = +1)."] },
      { id: "f5c", niveau: 1, type: "tri", consigne: "Classe chaque situation.", cats: ["Spontanée", "Non spontanée"],
        etiquettes: [["ΔH < 0 ; Δn(g) = +2", 0], ["ΔH < 0 ; Δn(g) = −3", 0], ["ΔH > 0 ; Δn(g) = +1", 0], ["ΔH > 0 ; Δn(g) = −1", 1], ["ΔH > 0 ; Δn(g) = 0", 1], ["ΔH < 0 ; Δn(g) = 0", 0]],
        conclusion: "Exothermique : toujours spontanée. Endothermique : spontanée seulement si Δn(g) > 0." },
      { id: "f5d", niveau: 3, type: "texte", consigne: "On ouvre une bouteille d’eau gazeuse : le dioxyde de carbone dissous s’échappe en bulles, {CO2(aq)} → {CO2(g)}, et ce phénomène absorbe un peu d’énergie (ΔH > 0). Explique pourquoi il est spontané.",
        correction: { texte: ["Le phénomène est endothermique : le facteur énergétique le défavorise.", "Mais il forme un gaz à partir d’une espèce dissoute : Δn(g) = 1 − 0 = +1 > 0, le désordre augmente. Selon la synthèse du cours, une transformation endothermique avec augmentation du désordre est spontanée."],
          criteres: ["ΔH > 0 : facteur énergétique défavorable", "Δn(g) = +1 calculé", "augmentation du désordre", "conclusion : spontané"] } },
      { id: "f5e", niveau: 2, type: "multi", consigne: "Situations nouvelles : spontanée ou non spontanée à température ordinaire ?",
        qs: [
          { q: "Décomposition de l’eau oxygénée : 2 {H2O2(l)} → 2 {H2O(l)} + {O2(g)} + énergie", choix: SP, a: 0 },
          { q: "Combustion du méthane : {CH4(g)} + 2 {O2(g)} → {CO2(g)} + 2 {H2O(l)} + énergie", choix: SP, a: 0 },
          { q: "Formation du monoxyde d’azote : {N2(g)} + {O2(g)} + énergie → 2 {NO(g)}", choix: SP, a: 1 },
          { q: "Décomposition de l’ammoniac : 2 {NH3(g)} + énergie → {N2(g)} + 3 {H2(g)}", choix: SP, a: 0 },
        ],
        correction: ["a) Énergie libérée : exothermique, donc spontanée (Δn(g) = +1). L’eau oxygénée se décompose lentement dans son flacon.", "b) Exothermique : spontanée, même si Δn(g) = 1 − 3 = −2. Elle a besoin d’une étincelle pour démarrer : spontanée ne veut pas dire « qui démarre seule instantanément ».", "c) Endothermique et Δn(g) = 2 − 2 = 0 : pas d’augmentation du désordre, non spontanée. (Le monoxyde d’azote se forme dans les moteurs, à très haute température.)", "d) Endothermique mais Δn(g) = 4 − 2 = +2 : spontanée (et incomplète)."] },
    ],
  },

  // =====================================================================
  {
    id: "f6", titre: "Prévoir le caractère complet ou incomplet", comp: "Appliquer · Transférer", chap: [4],
    but: "Utiliser la compétition entre l’énergie et le désordre pour décider si une réaction est complète, incomplète ou n’a pas lieu, et écrire la bonne flèche (activités B.1 et B.2 du manuel).",
    methode: [
      "**Énergie** : ΔH < 0 → favorise la réaction directe ; ΔH > 0 → favorise la réaction inverse.",
      "**Désordre** : Δn(g) > 0 → favorise la réaction directe ; Δn(g) < 0 → favorise la réaction inverse.",
      "Les deux favorisent la directe : **complète** (→). Ils s’opposent : **incomplète**, équilibre (⇌). Les deux la défavorisent : **n’a pas lieu**.",
    ],
    resolu: {
      consigne: "Activité B.2, réaction 3 : {FeCl2(aq)} + {H2(g)} … {Fe(s)} + 2 {HCl(aq)}, ΔH > 0. Complète ou incomplète ? Quelle flèche ?",
      etapes: [
        { t: "1. L’énergie", d: "ΔH > 0 : réaction endothermique ; le facteur énergétique favorise la réaction inverse." },
        { t: "2. Le désordre", d: "Gaz : seulement {H2(g)} chez les réactifs. Δn(g) = 0 − 1 = −1 : le désordre diminue ; ce facteur favorise aussi la réaction inverse." },
        { t: "3. La compétition", d: "Il n’y a pas de compétition : les deux facteurs défavorisent la réaction directe." },
        { t: "4. La conclusion", d: "La réaction directe n’a pas lieu spontanément. C’est au contraire la réaction inverse, {Fe(s)} + 2 {HCl(aq)} → {FeCl2(aq)} + {H2(g)}, qui se fait, et elle est complète (ΔH < 0, Δn(g) = +1)." },
      ],
      reponse: "ΔH > 0 et Δn(g) = −1 : les deux facteurs défavorisent la réaction directe, qui n’a pas lieu spontanément. (Le fer réagit en revanche complètement avec l’acide chlorhydrique.)",
    },
    items: [
      { id: "f6a", niveau: 1, type: "multi", consigne: "Activité B.1 du manuel : pour chaque affirmation, dis si elle est correcte.",
        qs: [
          { q: "Une réaction complète s’accompagne d’un dégagement d’énergie et d’une augmentation de désordre.", choix: ["correcte", "incorrecte"], a: 0 },
          { q: "Les facteurs enthalpie et désordre varient en sens opposé dans une réaction aboutissant à un état d’équilibre dynamique.", choix: ["correcte", "incorrecte"], a: 0 },
          { q: "Une réaction n’aura pas lieu lorsque l’état final est plus énergétique et présente un désordre plus faible que l’état initial.", choix: ["correcte", "incorrecte"], a: 0 },
          { q: "Une réaction exothermique sera toujours complète, quelle que soit l’évolution du désordre.", choix: ["correcte", "incorrecte"], a: 1 },
          { q: "Il faut une augmentation du désordre pour qu’une réaction endothermique soit complète.", choix: ["correcte", "incorrecte"], a: 1 },
        ],
        correction: ["a) Correcte : ΔH < 0 et Δn(g) > 0, les deux facteurs favorisent la réaction directe.", "b) Correcte : un facteur favorise la réaction directe, l’autre la réaction inverse.", "c) Correcte : ΔH > 0 et désordre qui diminue : les deux facteurs défavorisent la réaction.", "d) Incorrecte : si le désordre diminue, la réaction exothermique est incomplète (synthèse de l’ammoniac).", "e) Incorrecte : une réaction endothermique n’est jamais complète. Avec une augmentation du désordre, elle est spontanée mais incomplète."] },
      { id: "f6b", niveau: 2, type: "multi", consigne: "Activité B.2 du manuel (première partie) : complète, incomplète ou n’a pas lieu ?",
        qs: [
          { q: "Réaction 1 : {Zn(s)} + 2 {HCl(aq)} … {ZnCl2(aq)} + {H2(g)}, ΔH < 0", choix: TY, a: 0 },
          { q: "Réaction 2 : {N2(g)} + 3 {H2(g)} … 2 {NH3(g)}, ΔH < 0", choix: TY, a: 1 },
          { q: "Réaction 3 : {FeCl2(aq)} + {H2(g)} … {Fe(s)} + 2 {HCl(aq)}, ΔH > 0", choix: TY, a: 2 },
          { q: "Réaction 4 : 2 {NO(g)} + {O2(g)} … 2 {NO2(g)}, ΔH < 0", choix: TY, a: 1 },
          { q: "Réaction 5 : {(NH4)2Cr2O7(s)} … {N2(g)} + {Cr2O3(s)} + 4 {H2O(l)}, ΔH < 0", choix: TY, a: 0 },
        ],
        correction: ["1. ΔH < 0, Δn(g) = +1 : complète, →.", "2. ΔH < 0, Δn(g) = −2 : incomplète, ⇌.", "3. ΔH > 0, Δn(g) = −1 : la réaction directe n’a pas lieu.", "4. ΔH < 0, Δn(g) = 2 − 3 = −1 : incomplète, ⇌.", "5. ΔH < 0, Δn(g) = +1 : complète, →."] },
      { id: "f6c", niveau: 2, type: "multi", consigne: "Activité B.2 du manuel (suite) : complète, incomplète ou n’a pas lieu ?",
        qs: [
          { q: "Réaction 6 : 2 {NH4Cl(s)} + {Ca(OH)2(s)} … 2 {NH3(g)} + 2 {H2O(l)} + {CaCl2(aq)}, ΔH > 0", choix: TY, a: 1 },
          { q: "Réaction 7 : 2 {KOH(s)} + {H2(g)} … 2 {K(s)} + 2 {H2O(l)}, ΔH > 0", choix: TY, a: 2 },
          { q: "Réaction 8 : 2 {KMnO4(s)} + 16 {HCl(aq)} … 2 {MnCl2(aq)} + 2 {KCl(aq)} + 5 {Cl2(g)} + 8 {H2O(l)}, ΔH > 0", choix: TY, a: 1 },
          { q: "Réaction 9 : {CaC2(s)} + 2 {H2O(l)} … {Ca(OH)2(aq)} + {C2H2(g)}, ΔH < 0", choix: TY, a: 0 },
        ],
        correction: ["6. ΔH > 0 mais Δn(g) = +2 : facteurs opposés, incomplète, ⇌.", "7. ΔH > 0 et Δn(g) = −1 : la réaction directe n’a pas lieu.", "8. ΔH > 0 mais Δn(g) = +5 : incomplète, ⇌.", "9. ΔH < 0 et Δn(g) = +1 : complète, →."] },
      { id: "f6d", niveau: 1, type: "tri", consigne: "Classe chaque combinaison.", cats: ["Complète", "Incomplète", "N’a pas lieu"],
        etiquettes: [["ΔH < 0 et Δn(g) > 0", 0], ["ΔH < 0 et Δn(g) < 0", 1], ["ΔH > 0 et Δn(g) > 0", 1], ["ΔH > 0 et Δn(g) < 0", 2], ["Les deux facteurs favorisent la réaction directe", 0], ["Un facteur favorise la réaction directe, l’autre la réaction inverse", 1], ["Les deux facteurs défavorisent la réaction directe", 2]],
        conclusion: "C’est le tableau des quatre cas du manuel (p. 145)." },
      { id: "f6e", niveau: 3, type: "texte", consigne: "Explique pourquoi, dans un flacon bouché à température constante, il reste toujours de l’eau liquide et de la vapeur d’eau. Utilise les deux facteurs et écris l’équation.",
        correction: { texte: ["La tendance à la stabilité énergétique favorise la condensation {H2O(g)} → {H2O(l)}, qui libère de l’énergie (ΔH < 0).", "La tendance au désordre favorise l’évaporation {H2O(l)} → {H2O(g)} (Δn(g) = +1).", "Les deux facteurs s’opposent : un compromis s’établit, c’est un état d’équilibre dynamique où l’évaporation et la condensation se poursuivent à la même vitesse : {H2O(l)} ⇌ {H2O(g)}."],
          criteres: ["stabilité → condensation (ΔH < 0)", "désordre → évaporation (Δn(g) = +1)", "facteurs opposés : compromis", "équilibre dynamique avec la double flèche"] } },
      { id: "f6f", niveau: 3, type: "texte", consigne: "On donne : {H2(g)} + {Cl2(g)} → 2 {HCl(g)}, ΔH < 0. Un élève dit : « Δn(g) = 0, donc le désordre ne change pas : la réaction n’a pas lieu. » Que penses-tu de son raisonnement ?",
        correction: { texte: ["Le raisonnement est faux. La réaction est exothermique (ΔH < 0) : elle est spontanée, quel que soit le désordre. La règle « Δn(g) ≤ 0 : n’a pas lieu » ne s’applique qu’aux réactions endothermiques.", "Avec Δn(g) = 0, la méthode simplifiée du cours ne permet pas de trancher entre « complète » et « incomplète » : ce cas limite n’est pas dans le tableau des quatre cas."],
          criteres: ["exothermique donc spontanée", "la règle Δn(g) ≤ 0 concerne les réactions endothermiques", "Δn(g) = 0 : cas limite, la méthode ne tranche pas pour complet/incomplet"] } },
      { id: "f6g", niveau: 3, type: "multi", consigne: "Situations nouvelles (récipient fermé) : complète, incomplète ou n’a pas lieu ?",
        qs: [
          { q: "2 {H2O2(l)} … 2 {H2O(l)} + {O2(g)}, ΔH < 0", choix: TY, a: 0 },
          { q: "2 {SO2(g)} + {O2(g)} … 2 {SO3(g)}, ΔH < 0 (fabrication de l’acide sulfurique)", choix: TY, a: 1 },
          { q: "{PCl5(g)} … {PCl3(g)} + {Cl2(g)}, ΔH > 0", choix: TY, a: 1 },
          { q: "2 {NH3(g)} … {N2(g)} + 3 {H2(g)}, ΔH > 0", choix: TY, a: 1 },
        ],
        correction: ["a) ΔH < 0 et Δn(g) = +1 : complète, →.", "b) ΔH < 0 mais Δn(g) = 2 − 3 = −1 : incomplète, ⇌. C’est pourquoi l’industrie recycle le dioxyde de soufre qui n’a pas réagi.", "c) ΔH > 0 mais Δn(g) = 2 − 1 = +1 : incomplète, ⇌.", "d) C’est la réaction inverse de la synthèse de l’ammoniac : ΔH et Δn(g) (+2) changent de signe. Endothermique mais désordre ↑ : incomplète, ⇌ ; on retrouve le même équilibre, vu dans l’autre sens."] },
    ],
  },

  // =====================================================================
  {
    id: "f7", titre: "Expliquer, argumenter et corriger des erreurs", comp: "Transférer", chap: [3, 4, 5],
    but: "Rédiger des explications complètes, repérer les idées fausses et appliquer le modèle à des situations nouvelles.",
    methode: [
      "Je cite les **deux facteurs** et je dis pour chacun quelle réaction il favorise.",
      "Je donne les **valeurs** (signe de ΔH, calcul de Δn(g)) qui justifient mes affirmations.",
      "Je conclus avec le **vocabulaire exact** : spontanée, complète (irréversible), incomplète (réversible), équilibre dynamique, n’a pas lieu.",
      "Pour corriger une erreur, je cite la règle exacte puis un contre-exemple.",
    ],
    resolu: {
      consigne: "Explique pourquoi la synthèse de l’ammoniac, {N2(g)} + 3 {H2(g)} → 2 {NH3(g)} (ΔH < 0), est spontanée mais ne transforme jamais tout le diazote et le dihydrogène en ammoniac.",
      etapes: [
        { t: "1. Spontanée ?", d: "ΔH < 0 : la réaction est exothermique, donc spontanée (ses produits sont plus stables)." },
        { t: "2. Le désordre", d: "Δn(g) = 2 − (1 + 3) = −2 : le désordre diminue ; ce facteur favorise la réaction inverse." },
        { t: "3. La compétition", d: "L’énergie favorise la réaction directe, le désordre la réaction inverse : les facteurs s’opposent." },
        { t: "4. La conclusion", d: "La réaction est incomplète (réversible) : elle aboutit à un état d’équilibre dynamique où il reste des réactifs. On écrit {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)}." },
      ],
      reponse: "La réaction est spontanée car exothermique. Mais le désordre diminue (Δn(g) = −2) : les deux facteurs s’opposent, la réaction est incomplète et aboutit à un équilibre dynamique, {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)}, où il reste toujours du diazote et du dihydrogène.",
    },
    items: [
      { id: "f7a", niveau: 2, type: "tri", consigne: "Vrai ou faux ?", cats: ["Vrai", "Faux"],
        etiquettes: [["Une réaction exothermique est toujours spontanée.", 0], ["Une réaction exothermique est toujours complète.", 1], ["Une réaction spontanée est toujours rapide.", 1], ["Une réaction endothermique peut être spontanée.", 0], ["Une réaction endothermique peut être complète.", 1], ["Une réaction incomplète aboutit à un état d’équilibre dynamique.", 0], ["Dans Δn(g), on compte toutes les espèces de l’équation.", 1], ["L’entropie mesure le désordre d’un système.", 0]],
        conclusion: "Une réaction endothermique n’est jamais complète : au mieux (Δn(g) > 0), elle est spontanée et incomplète." },
      { id: "f7b", niveau: 3, type: "texte", consigne: "Le fer rouille spontanément à l’air (4 {Fe(s)} + 3 {O2(g)} → 2 {Fe2O3(s)}, ΔH < 0), mais une grille neuve met des mois à rouiller. Un élève en conclut que la réaction n’est pas spontanée. Corrige-le.",
        correction: { texte: ["La réaction est exothermique (ΔH < 0) : elle est spontanée, le facteur énergétique la favorise.", "« Spontanée » signifie qu’elle se fait d’elle-même, pas qu’elle est rapide. La vitesse d’une réaction est une autre question (température, surface de contact, catalyseur…). La rouille est une réaction spontanée lente."],
          criteres: ["ΔH < 0 : spontanée", "spontanée ≠ rapide", "la vitesse dépend d’autres facteurs"] } },
      { id: "f7c", niveau: 3, type: "texte", consigne: "Dans l’expérience 4 réalisée dans un berlin ouvert, tout le bicarbonate finit par disparaître. Pourtant, le modèle du cours (ΔH > 0 et Δn(g) > 0) prévoit une réaction incomplète. Comment expliquer cette différence ?",
        correction: { texte: ["Un état d’équilibre dynamique ne peut s’établir que dans un système isolé (récipient fermé), comme vu au chapitre 1.", "Dans le berlin ouvert, le {CO2} gazeux s’échappe dans l’air : il ne peut pas réagir en sens inverse. La réaction directe continue donc jusqu’à épuisement du bicarbonate. La prévision « incomplète » suppose un récipient fermé."],
          criteres: ["équilibre seulement en système isolé", "le CO₂ s’échappe", "la réaction inverse ne peut pas avoir lieu", "prévision valable en récipient fermé"] } },
      { id: "f7d", niveau: 2, type: "ordre", consigne: "Remets dans l’ordre la méthode complète pour prévoir le comportement d’une réaction.",
        etapes: ["Je lis le signe de ΔH (ou la place du mot « énergie »).", "J’entoure les espèces gazeuses (g) et leurs coefficients.", "Je calcule Δn(g) = Σ coef(P) − Σ coef(R).", "Je dis quelle réaction (directe ou inverse) chaque facteur favorise.", "Je conclus : complète (→), incomplète (⇌) ou n’a pas lieu."] },
    ],
  },

  // =====================================================================
  {
    id: "f8", titre: "Le procédé Solvay", comp: "Connaître · Transférer", chap: [5],
    but: "Comprendre pourquoi la synthèse directe du carbonate de sodium est impossible et comment le procédé Solvay la contourne.",
    methode: [
      "Pour la synthèse directe, j’applique la méthode : signe de ΔH, calcul de Δn(g), conclusion.",
      "Pour le procédé, je repère pour chaque étape les **réactifs**, les **produits** et ce qui est **recyclé** (produit par une étape, consommé par une autre).",
      "Pour le bilan, j’additionne les équations (l’étape 2 deux fois) et je simplifie ce qui apparaît des deux côtés.",
    ],
    resolu: {
      consigne: "Montre que l’addition des quatre équations du procédé Solvay donne bien le bilan 2 {NaCl(aq)} + {CaCO3(s)} → {Na2CO3(s)} + {CaCl2(aq)}.",
      etapes: [
        { t: "1. J’écris les équations", d: "(1) {CaCO3} → {CaO} + {CO2} ; (2) × 2 : 2 {NaCl} + 2 {CO2} + 2 {NH3} + 2 {H2O} → 2 {NaHCO3} + 2 {NH4Cl} ; (3) {CaO} + 2 {NH4Cl} → 2 {NH3} + {CaCl2} + {H2O} ; (4) 2 {NaHCO3} → {Na2CO3} + {CO2} + {H2O}." },
        { t: "2. Je repère ce qui se simplifie", d: "{CaO} : 1 à droite (1), 1 à gauche (3). {CO2} : 2 à gauche (2), 1 + 1 à droite (1) et (4). {NH3} : 2 et 2. {NH4Cl} : 2 et 2. {NaHCO3} : 2 et 2. {H2O} : 2 à gauche, 1 + 1 à droite." },
        { t: "3. Ce qui reste", d: "À gauche : {CaCO3} + 2 {NaCl}. À droite : {Na2CO3} + {CaCl2}." },
        { t: "4. Conclusion", d: "On retrouve le bilan : les substances simplifiées sont recyclées dans le procédé." },
      ],
      reponse: "En additionnant (1) + 2 × (2) + (3) + (4), {CaO}, {CO2}, {NH3}, {NH4Cl}, {NaHCO3} et {H2O} apparaissent autant de fois à gauche qu’à droite et se simplifient : il reste 2 {NaCl(aq)} + {CaCO3(s)} → {Na2CO3(s)} + {CaCl2(aq)}.",
    },
    items: [
      { id: "f8a", niveau: 1, type: "ordre", consigne: "Remets dans l’ordre les étapes du procédé Solvay.",
        etapes: ["Calcination du calcaire : {CaCO3(s)} → {CaO(s)} + {CO2(g)}.", "Le {CO2} et l’ammoniac barbotent dans la saumure : {NaHCO3} précipite.", "La chaux vive régénère l’ammoniac à partir du chlorure d’ammonium.", "L’hydrogénocarbonate de sodium est calciné : on obtient {Na2CO3}."] },
      { id: "f8b", niveau: 1, type: "legende", fig: "solvay_usine", consigne: "Légende le schéma simplifié de l’installation Solvay.", items: ["four", "caco3", "nacl", "tour", "nh3", "na2co3", "cacl2"], conclusion: "Les matières premières entrent (calcaire, saumure) ; les produits sortent (Na₂CO₃ et le sous-produit CaCl₂) ; le reste circule en boucle." },
      { id: "f8c", niveau: 2, type: "multi", consigne: "Questions sur le procédé.",
        qs: [
          { q: "Δn(g) de la synthèse directe {CaCO3(s)} + 2 {NaCl(aq)} → {Na2CO3(s)} + {CaCl2(aq)}", a: 0 },
          { q: "Sachant que ΔH > 0, cette synthèse directe…", choix: ["a lieu spontanément", "n’a pas lieu spontanément"], a: 1 },
          { q: "Δn(g) de l’étape 2 : {NaCl(aq)} + {CO2(g)} + {NH3(g)} + {H2O(l)} → {NaHCO3(s)} + {NH4Cl(aq)}", a: -2 },
          { q: "Quelle substance est un sous-produit utile ?", choix: ["{CaCl2}", "{NH3}", "{CO2}", "{NaHCO3}"], a: 0 },
          { q: "Combien de fois faut-il compter l’étape 2 pour obtenir le bilan ?", a: 2 },
        ],
        correction: ["a) Aucun gaz : Δn(g) = 0.", "b) Endothermique sans augmentation du désordre : n’a pas lieu.", "c) 0 − (1 + 1) = −2.", "d) Le chlorure de calcium, répandu sur les routes contre le verglas. {NH3} et {CO2} sont recyclés, {NaHCO3} est un intermédiaire.", "e) Deux fois : il faut 2 {NaHCO3} pour l’étape 4 et 2 {NH4Cl} pour l’étape 3."] },
      { id: "f8d", niveau: 3, type: "texte", consigne: "Explique en quelques phrases pourquoi on peut dire que Solvay a réussi « de manière détournée » une synthèse impossible, et pourquoi son procédé est rentable.",
        correction: { texte: ["La synthèse directe {CaCO3} + 2 {NaCl} → {Na2CO3} + {CaCl2} n’a pas lieu : elle est endothermique et Δn(g) = 0.", "Solvay passe par quatre réactions successives (avec des chauffages et du refroidissement) dont la somme donne le même bilan : il obtient le même résultat par un autre chemin.", "Le procédé est rentable : les matières premières (sel et calcaire) sont abondantes et bon marché, les intermédiaires ({NH3}, {CO2}, {CaO}…) sont recyclés et le sous-produit {CaCl2} est utilisé : presque aucun déchet."],
          criteres: ["synthèse directe impossible justifiée (ΔH > 0, Δn(g) = 0)", "plusieurs réactions dont la somme donne le bilan", "matières premières bon marché", "recyclage et absence de déchet"] } },
      { id: "f8e", niveau: 2, type: "tri", consigne: "Classe chaque substance selon son rôle dans le procédé Solvay.", cats: ["Matière première", "Produit recherché", "Sous-produit", "Intermédiaire recyclé"],
        etiquettes: [["{NaCl} (saumure)", 0], ["{CaCO3} (calcaire)", 0], ["{Na2CO3}", 1], ["{CaCl2}", 2], ["{NH3}", 3], ["{CO2}", 3], ["{CaO}", 3], ["{NH4Cl}", 3], ["{NaHCO3}", 3]],
        conclusion: "Seuls {NaCl} et {CaCO3} entrent dans le procédé ; seuls {Na2CO3} et {CaCl2} en sortent : ce sont eux qu’on retrouve dans le bilan. Toutes les autres substances sont produites puis consommées à l’intérieur du procédé." },
    ],
  },
];
