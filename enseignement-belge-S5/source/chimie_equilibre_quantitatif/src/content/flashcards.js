import { GLOSSAIRE, THEMES_G } from "./glossaire.js";
import { LABELDEFS } from "../diagrams/index.jsx";

// Notions et concepts : questions-réponses (rappel actif), par partie du cours.
const NOTIONS = {
  1: [
    ["Que veut dire {C_X} ?", "La concentration de X **avant réaction** (état initial), en mol/L."],
    ["Que veut dire [X] ?", "La concentration de X **à l’état d’équilibre**, en mol/L."],
    ["À l’équilibre dynamique, les concentrations sont-elles égales ?", "Non : elles sont constantes, mais pas forcément égales."],
    ["Formule de la concentration ?", "Concentration = <<n // V>>, avec n en mol et V en litres."],
    ["250 mL = combien de litres ?", "0,250 L (on divise par 1000)."],
    ["Où lit-on {C_X} et [X] sur un graphique ?", "{C_X} : au temps 0, sur l’axe vertical. [X] : sur le palier."],
    ["Pour {Fe^3+} + {SCN^-} ⇌ {FeSCN^2+}, quel quotient est constant ?", "<<[{FeSCN^2+}] // [{Fe^3+}] · [{SCN^-}]>>, environ 3,1·10² à 25 °C."],
    ["Pour 2 {NO2} ⇌ {N2O4}, quel quotient est constant ?", "<<[{N2O4}] // [{NO2}]²>>."],
    ["Couleurs de {NO2} et de {N2O4} ?", "{NO2} est brun ; {N2O4} est incolore."],
    ["Lequel est le plus grand : 5,8·10⁻⁵ ou 3,1·10⁻⁸ ?", "5,8·10⁻⁵, car −5 est plus grand que −8."],
  ],
  2: [
    ["Énonce la loi de Guldberg et Waage pour a A + b B ⇌ m M + n N.", "À l’équilibre et à une température donnée, {Kc} = <<[M]ᵐ · [N]ⁿ // [A]ᵃ · [B]ᵇ>> est constant."],
    ["Que signifie l’indice c de {Kc} ?", "La constante est exprimée avec des **concentrations** molaires."],
    ["Dans {Kc}, que met-on au numérateur ? au dénominateur ?", "Numérateur (haut) : les produits. Dénominateur (bas) : les réactifs."],
    ["Que deviennent les coefficients de l’équation dans {Kc} ?", "Des **exposants**."],
    ["Quelles espèces n’apparaissent pas dans {Kc} ?", "Les solides (et l’eau quand elle est le solvant)."],
    ["Pourquoi un solide n’apparaît-il pas dans {Kc} ?", "Sa concentration est constante : masse volumique divisée par masse molaire."],
    ["Expression de {Kc} pour {N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)} ?", "{Kc} = <<[{NH3}]² // [{N2}] · [{H2}]³>>."],
    ["Expression de {Kc} pour {AgCl(s)} ⇌ {Ag^+(aq)} + {Cl^-(aq)} ?", "{Kc} = [{Ag^+}] · [{Cl^-}]."],
    ["Expression de {Kc} pour {CaCO3(s)} ⇌ {CaO(s)} + {CO2(g)} ?", "{Kc} = [{CO2}]."],
    ["Expression de {Kc} pour {Ca3(PO4)2(s)} ⇌ 3 {Ca^2+(aq)} + 2 {PO4^3-(aq)} ?", "{Kc} = [{Ca^2+}]³ · [{PO4^3-}]²."],
    ["De quoi dépend la valeur de {Kc} ?", "Uniquement de la température (pour une réaction donnée)."],
    ["{Kc} dépend-elle des concentrations initiales ?", "Non."],
    ["{Kc} a-t-elle une unité ?", "Non : par commodité, on ne lui en attribue pas."],
    ["Que devient {Kc} si on écrit l’équation à l’envers ?", "Elle devient <<1 // {Kc}>>."],
    ["Un catalyseur change-t-il {Kc} ?", "Non : l’équilibre est seulement atteint plus vite."],
    ["{Kc} grande : que peut-on dire ?", "Beaucoup de produits à l’équilibre ; degré d’avancement élevé ; la réaction tend à être complète."],
    ["Une grande {Kc} signifie-t-elle une réaction rapide ?", "Non : {Kc} ne dit rien de la vitesse."],
    ["R ⇌ P : pourcentage de produit si {Kc} = 0,1 ; 1 ; 10 ?", "Environ 9 % ; 50 % ; 91 %."],
  ],
  3: [
    ["À partir de quelle valeur de {Kc} une réaction est-elle considérée comme complète ?", "{Kc} > 10³."],
    ["{Kc} = 10³ exactement : complète ou incomplète ?", "Incomplète ({Kc} ≤ 10³)."],
    ["{Kc} = 10⁶⁹ : quelle flèche ?", "Simple flèche (→) : réaction complète."],
    ["{Kc} = 50 : quelle flèche ?", "Double flèche (⇌) : réaction incomplète."],
    ["La limite 10³ est-elle une loi de la nature ?", "Non, c’est une valeur arbitraire, choisie par convention."],
    ["Une {Kc} de 10⁻⁵² est-elle négative ?", "Non : elle est positive, mais extrêmement petite."],
  ],
  4: [
    ["Quelles sont les 4 lignes du tableau d’avancement ?", "{n_i}, {n_r}, {n_éq} et [X]."],
    ["Quelle ligne du tableau suit les coefficients ?", "La ligne {n_r} (ce qui réagit et ce qui apparaît)."],
    ["Quel signe pour un réactif dans la ligne {n_r} ? pour un produit ?", "− pour un réactif (il disparaît) ; + pour un produit (il apparaît)."],
    ["Comment calcule-t-on {n_éq} ?", "{n_éq} = {n_i} + {n_r}."],
    ["Que faire avant de remplacer dans {Kc} ?", "Diviser chaque {n_éq} par le volume V (en litres)."],
    ["Les étapes pour calculer {Kc} ?", "Équation → tableau → concentrations → expression de {Kc} → calcul."],
    ["Quand utilise-t-on x ?", "Quand on ne connaît aucune quantité à l’équilibre (on donne {Kc} et les quantités initiales)."],
    ["Coefficient 2 et inconnue x : que met-on dans la ligne {n_r} ?", "−2x (réactif) ou +2x (produit)."],
    ["Quelle racine garder ?", "Celle qui est positive **et** plus petite que la quantité initiale."],
    ["Formule du discriminant et des racines ?", "Δ = b² − 4ac ; x = <<−b ± √Δ // 2a>>."],
    ["Quand peut-on prendre la racine carrée des deux membres ?", "Quand le quotient est un carré parfait, par exemple <<x² // (1,00 − x)²>>."],
    ["Comment vérifier ses concentrations à l’équilibre ?", "On les remet dans l’expression de {Kc} : on doit retrouver la valeur donnée."],
    ["Lien entre masse et quantité de matière ?", "n = <<m // M>> et m = n · M."],
    ["Ballon de 500 mL contenant 250 mL de solution : quel volume utiliser ?", "Celui de la solution : 0,250 L."],
  ],
  5: [
    ["Définition de la pression partielle ?", "Pression qu’exercerait un gaz du mélange s’il occupait seul tout le volume, à la même température."],
    ["Lien entre pression totale et pressions partielles ?", "{p_tot} = somme des pressions partielles."],
    ["Quand peut-on utiliser {Kp} ?", "Quand la réaction ne met en jeu que des gaz."],
    ["Expression de {Kp} pour 2 {NO2(g)} ⇌ {N2O4(g)} ?", "{Kp} = <<{p_N2O4} // ({p_NO2})²>>."],
    ["1 atm = combien de bars ?", "1,013 bar."],
    ["La valeur de {Kp} dépend-elle de l’unité de pression ?", "Oui : 7,11 en atm, 7,02 en bar dans l’exemple du cours."],
  ],
  6: [
    ["Équilibre de dissolution du {CO2} dans la mer et son {Kc} ?", "{CO2(g)} ⇌ {CO2(aq)} ; {Kc} = <<[{CO2(aq)}] // [{CO2(g)}]>>."],
    ["Pourquoi l’océan absorbe-t-il plus de {CO2} quand il y en a plus dans l’air ?", "Pour que le rapport des deux concentrations reste égal à {Kc}."],
    ["Pourquoi les mers froides absorbent-elles mieux le {CO2} ?", "Parce que {Kc} dépend de la température : elle est plus grande dans l’eau froide."],
    ["Que forme le {CO2} dissous avec l’eau ?", "De l’acide carbonique {H2CO3} : le pH de l’océan diminue."],
    ["Vrai ou faux : à l’équilibre, le produit des réactifs est égal au produit des produits.", "Faux, sauf si {Kc} = 1."],
    ["Vrai ou faux : dans {Kc}, on additionne les concentrations.", "Faux : on les multiplie."],
  ],
};
const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").slice(0, 44);

// dir : "md" (mot → définition), "dm" (définition → mot), "both"
export function buildDecks(dir = "md") {
  const decks = [];
  Object.entries(THEMES_G).forEach(([th, t]) => {
    const terms = GLOSSAIRE.filter(g => g.theme === th); const cards = [];
    terms.forEach(g => {
      if (dir !== "dm") cards.push({ id: "v_" + g.id, kind: "voc", dir: "md", front: g.terme, back: g.def, ex: g.ex });
      if (dir !== "md") cards.push({ id: "r_" + g.id, kind: "voc", dir: "dm", front: g.terme, back: g.def, ex: g.ex });
    });
    decks.push({ id: "voc_" + th, t: "Vocabulaire · " + t, kind: "voc", cards, nTerms: terms.length });
  });
  const PT = { 1: "Notations et relation", 2: "La loi et {Kc}", 3: "Complète ou incomplète ?", 4: "Méthodes de calcul", 5: "{Kp} (facultatif)", 6: "Océans et pièges" };
  Object.entries(NOTIONS).forEach(([ch, list]) => decks.push({ id: "notions_" + ch, t: "Notions · partie " + ch + " · " + PT[ch], kind: "qa", cards: list.map(([q, a], k) => ({ id: "n_" + ch + "_" + k + "_" + slug(q).slice(0, 24), kind: "qa", front: q, back: a })) }));
  Object.entries(LABELDEFS).forEach(([fig, L]) => decks.push({ id: "fig_" + fig, t: "Schéma · " + L.t, kind: "fig", cards: L.def.items.map(it => ({ id: "f_" + fig + "_" + it.id, kind: "fig", fig, item: it.id, front: "Quel est l’élément signalé sur le schéma ?", back: it.name })) }));
  return decks;
}
export const NOTIONS_ALL = NOTIONS;
