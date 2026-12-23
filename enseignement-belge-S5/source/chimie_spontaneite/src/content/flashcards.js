import { GLOSSAIRE, THEMES_G } from "./glossaire.js";
import { LABELDEFS } from "../diagrams/index.jsx";

// Notions et concepts : questions-réponses (rappel actif), par partie du cours.
const NOTIONS = {
  1: [
    ["Définition d’une réaction spontanée ?", "Une réaction est spontanée lorsque les réactifs réagissent dès qu’ils sont mis en présence."],
    ["Réaction exothermique : énergie, température, signe de ΔH ?", "Elle libère de l’énergie vers le milieu extérieur ; la température monte ; ΔH < 0."],
    ["Réaction endothermique : énergie, température, signe de ΔH ?", "Elle absorbe de l’énergie du milieu extérieur ; la température baisse ; ΔH > 0."],
    ["Formule de ΔH ?", "ΔH = H(produits) − H(réactifs)."],
    ["Exp. 1 ({NaOH} + {H2SO4}) : observations ?", "La température monte (exothermique, ΔH < 0) ; la phénolphtaléine passe du rose à l’incolore au virage ; aucun gaz."],
    ["Exp. 2 ({CuSO4} + {NaOH}) : observations ?", "Précipité bleu de {Cu(OH)2} ; la température monte (ΔH < 0) ; aucun gaz."],
    ["Exp. 3 ({Ca} + {H2O}) : observations ?", "Effervescence ; le gaz fait « pop » avec une allumette (dihydrogène) ; la température monte (ΔH < 0)."],
    ["Exp. 4 ({NaHCO3} + vinaigre) : observations ?", "Forte effervescence de {CO2} ; la température baisse (endothermique, ΔH > 0)."],
    ["Exp. 5 ({Ba(OH)2·8H2O} + {NH4SCN}) : observations ?", "Mélange pâteux, température vers −20 °C (endothermique, ΔH > 0), odeur piquante d’ammoniac {NH3}."],
    ["Test d’identification du dihydrogène ?", "Une allumette enflammée provoque un petit « pop »."],
    ["Quel est le rôle de la phénolphtaléine dans l’expérience 1 ?", "C’est un indicateur coloré : son virage (rose → incolore) montre que la neutralisation est terminée."],
    ["Quelle observation commune aux réactions endothermiques spontanées des expériences ?", "Elles produisent un gaz ({CO2} ou {NH3})."],
    ["Les réactions exothermiques des expériences produisent-elles toutes un gaz ?", "Non : les expériences 1 et 2 ne produisent aucun gaz, et elles sont pourtant spontanées."],
    ["Un précipité est-il un gaz ?", "Non : un précipité est un solide (s) qui se forme dans une solution."],
  ],
  2: [
    ["Que représente un diagramme d’enthalpie ?", "L’enthalpie des réactifs et celle des produits sur un axe vertical ; la flèche des réactifs vers les produits représente ΔH."],
    ["Réaction exothermique : où sont les produits sur le diagramme d’enthalpie ?", "Plus bas que les réactifs : ils contiennent moins d’énergie."],
    ["Lien entre énergie et stabilité ?", "Moins un système contient d’énergie, plus il est stable."],
    ["Pourquoi une réaction exothermique est-elle spontanée ?", "Elle génère des produits plus stables (qui contiennent moins d’énergie) que les réactifs."],
    ["Quel est le premier facteur de spontanéité ?", "L’énergie (l’enthalpie) : le facteur énergétique."],
    ["Le facteur énergétique favorise-t-il une réaction endothermique ?", "Non : ses produits sont moins stables ; il favorise la réaction inverse."],
    ["« {N2O4(g)} + énergie → 2 {NO2(g)} » : exo ou endo ?", "Endothermique : l’énergie est absorbée (écrite du côté des réactifs)."],
    ["« {Na2S(s)} + 2 {HCl(aq)} → 2 {NaCl(aq)} + {H2S(g)} + énergie » : exo ou endo ?", "Exothermique : l’énergie est libérée (écrite du côté des produits)."],
  ],
  3: [
    ["Quel est le second facteur de spontanéité ?", "Le désordre (l’entropie) : le facteur de désordre."],
    ["Qu’est-ce que l’entropie ?", "Une grandeur mesurable qui caractérise le désordre d’un système : plus le désordre est grand, plus l’entropie est grande."],
    ["Classe solide, liquide, gaz par entropie croissante.", "S(solide) < S(liquide) < S(gaz)."],
    ["Pourquoi un gaz est-il plus désordonné qu’un solide ?", "Dans un gaz, les forces de cohésion sont pratiquement nulles : les molécules se dispersent dans tout le volume disponible."],
    ["Formule de Δn(g) ?", "Δn(g) = Σ coef(produits gazeux) − Σ coef(réactifs gazeux)."],
    ["Δn(g) > 0 signifie… ; Δn(g) < 0 signifie…", "Δn(g) > 0 : le désordre augmente ; Δn(g) < 0 : le désordre diminue."],
    ["Quelles espèces compte-t-on dans Δn(g) ?", "Uniquement les gaz (g), avec leurs coefficients. Pas les (s), (l) ni (aq)."],
    ["Δn(g) de l’expérience 4 ? de l’expérience 5 ?", "Exp. 4 : 1 − 0 = +1 ; exp. 5 : 2 − 0 = +2."],
    ["Δn(g) de 2 {Cl2(g)} + 7 {O2(g)} → 2 {Cl2O7(g)} ?", "2 − 9 = −7 : le désordre diminue (réaction endothermique : elle n’a pas lieu)."],
    ["À quelle condition une réaction endothermique est-elle spontanée ?", "S’il y a augmentation du désordre (Δn(g) > 0)."],
    ["Synthèse : une réaction est spontanée si…", "…elle est exothermique (ΔH < 0), ou endothermique (ΔH > 0) avec augmentation du nombre de moles de gaz (Δn(g) > 0)."],
    ["Endothermique et Δn(g) = 0 : spontanée ?", "Non : il n’y a pas d’augmentation du désordre (exemple : synthèse directe de {Na2CO3})."],
  ],
  4: [
    ["L’état d’équilibre dynamique est un compromis entre…", "…la tendance à la stabilité énergétique et la tendance au désordre."],
    ["Eau en flacon fermé : quelle réaction favorise chaque tendance ?", "Stabilité : {H2O(g)} → {H2O(l)} (ΔH < 0) ; désordre : {H2O(l)} → {H2O(g)} (Δn(g) = +1). D’où {H2O(l)} ⇌ {H2O(g)}."],
    ["ΔH < 0 et Δn(g) > 0 : type de réaction ?", "Les deux facteurs favorisent la réaction directe : complète (irréversible), →."],
    ["ΔH < 0 et Δn(g) < 0 : type de réaction ?", "Facteurs opposés : incomplète (réversible), état d’équilibre dynamique, ⇌."],
    ["ΔH > 0 et Δn(g) > 0 : type de réaction ?", "Facteurs opposés : incomplète (réversible), état d’équilibre dynamique, ⇌."],
    ["ΔH > 0 et Δn(g) < 0 : type de réaction ?", "Les deux facteurs défavorisent la réaction directe : elle n’a pas lieu spontanément."],
    ["{Mg(s)} + 2 {HCl(aq)} → {MgCl2(aq)} + {H2(g)}, ΔH < 0 : conclusion ?", "Δn(g) = +1 : spontanée et complète (→)."],
    ["{N2(g)} + 3 {H2(g)} … 2 {NH3(g)}, ΔH < 0 : conclusion ?", "Δn(g) = −2 : spontanée mais incomplète (⇌)."],
    ["2 {H2O(l)} + {O2(g)} … 2 {H2O2(l)}, ΔH > 0 : conclusion ?", "Δn(g) = −1 : la réaction n’a pas lieu spontanément."],
    ["Les 4 étapes de la méthode de prévision ?", "1) signe de ΔH ; 2) calcul de Δn(g) ; 3) sens favorisé par chaque facteur ; 4) conclusion et flèche (→, ⇌ ou n’a pas lieu)."],
    ["Complète, irréversible, incomplète, réversible : quelle flèche ?", "Complète = irréversible = → ; incomplète = réversible = ⇌."],
    ["Pourquoi certaines réactions sont-elles réversibles et d’autres pas ?", "Réversibles quand les facteurs énergétique et de désordre s’opposent ; irréversibles quand les deux favorisent la réaction directe."],
  ],
  5: [
    ["Pourquoi la synthèse directe {CaCO3} + 2 {NaCl} → {Na2CO3} + {CaCl2} n’a-t-elle pas lieu ?", "Elle est endothermique et Δn(g) = 0 : aucune augmentation du désordre."],
    ["Qui a mis au point le procédé de fabrication du carbonate de sodium ? Où ?", "Le Belge Ernest Solvay ; brevet en 1861, production à Couillet (Charleroi) dès 1863."],
    ["Matières premières du procédé Solvay ?", "Le sel {NaCl} et le calcaire {CaCO3}, abondants et bon marché."],
    ["Étape 1 du procédé Solvay ?", "Calcination du calcaire : {CaCO3(s)} → {CaO(s)} + {CO2(g)}."],
    ["Étape 2 du procédé Solvay ?", "{NaCl(aq)} + {CO2(g)} + {NH3(g)} + {H2O(l)} → {NaHCO3(s)} + {NH4Cl(aq)}."],
    ["Étape 3 du procédé Solvay ?", "{CaO(s)} + 2 {NH4Cl(aq)} → 2 {NH3(g)} + {CaCl2(aq)} + {H2O(l)} : l’ammoniac est régénéré."],
    ["Étape 4 du procédé Solvay ?", "2 {NaHCO3(s)} → {Na2CO3(s)} + {CO2(g)} + {H2O(l)}."],
    ["Bilan du procédé Solvay ?", "2 {NaCl(aq)} + {CaCO3(s)} → {Na2CO3(s)} + {CaCl2(aq)}."],
    ["Usages du carbonate de sodium ?", "Verre (fondant), détergents et savons, poudres à lessiver, papier, entretien des sols et sanitaires."],
    ["Usage du chlorure de calcium, sous-produit Solvay ?", "On le répand sur les routes contre le verglas."],
    ["Vrai ou faux : une réaction exothermique est toujours complète.", "Faux : elle est spontanée, mais incomplète si le désordre diminue (synthèse de l’ammoniac)."],
    ["Vrai ou faux : une réaction spontanée est toujours rapide.", "Faux : la rouille est spontanée mais très lente."],
    ["Pourquoi les prévisions « incomplète » supposent-elles un récipient fermé ?", "Un équilibre dynamique ne s’établit que dans un système isolé ; si un gaz s’échappe, la réaction inverse ne peut pas se faire."],
  ],
};

const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "_").slice(0, 44);

// dir : "md" (mot → définition), "dm" (définition → mot), "both"
export function buildDecks(dir = "md") {
  const decks = [];
  Object.entries(THEMES_G).forEach(([th, t]) => {
    const terms = GLOSSAIRE.filter(g => g.theme === th);
    const cards = [];
    terms.forEach(g => {
      if (dir !== "dm") cards.push({ id: "v_" + g.id, kind: "voc", dir: "md", front: g.terme, back: g.def, ex: g.ex });
      if (dir !== "md") cards.push({ id: "r_" + g.id, kind: "voc", dir: "dm", front: g.terme, back: g.def, ex: g.ex });
    });
    decks.push({ id: "voc_" + th, t: "Vocabulaire · " + t, kind: "voc", cards, nTerms: terms.length });
  });
  const PT = { 1: "Les réactions spontanées", 2: "Le facteur énergétique", 3: "Le facteur de désordre", 4: "Complète ou incomplète ?", 5: "Solvay et pièges" };
  Object.entries(NOTIONS).forEach(([ch, list]) => decks.push({ id: "notions_" + ch, t: "Notions · partie " + ch + " · " + PT[ch], kind: "qa", cards: list.map(([q, a], k) => ({ id: "n_" + ch + "_" + k + "_" + slug(q).slice(0, 24), kind: "qa", front: q, back: a })) }));
  Object.entries(LABELDEFS).forEach(([fig, L]) => decks.push({ id: "fig_" + fig, t: "Schéma · " + L.t, kind: "fig", cards: L.def.items.map(it => ({ id: "f_" + fig + "_" + it.id, kind: "fig", fig, item: it.id, front: "Quel est l’élément signalé sur le schéma ?", back: it.name })) }));
  return decks;
}
export const NOTIONS_ALL = NOTIONS;
