import { GLOSSAIRE, THEMES_G } from "./glossaire.js";
import { LABELDEFS } from "../diagrams/index.jsx";

// Notions et concepts : questions-réponses (rappel actif), par partie du cours.
const NOTIONS = {
  1: [
    ["Que représentent les coefficients stœchiométriques d’une équation ?", "Les proportions dans lesquelles les entités réagissent et se forment. Ex. : 2 {SO2} + {O2} → 2 {SO3} : 2 mol de {SO2} réagissent avec 1 mol de {O2} et forment 2 mol de {SO3}."],
    ["Qu’est-ce que le réactif limitant ?", "Le réactif entièrement consommé le premier ; l’autre réactif est en excès."],
    ["Définition d’une réaction complète ?", "Une réaction au cours de laquelle au moins un des réactifs réagit complètement."],
    ["Définition d’une réaction incomplète ?", "Une réaction au cours de laquelle aucun des réactifs ne réagit complètement."],
    ["Autre nom d’une réaction complète ? d’une réaction incomplète ?", "Complète = irréversible ; incomplète = réversible."],
    ["Expérience 1 : pourquoi la réaction {Mg} + {HCl} est-elle complète ?", "Le magnésium disparaît complètement : un des réactifs a réagi complètement."],
    ["Expérience 1 : que prouve l’ajout d’un 2e morceau de magnésium ?", "La réaction redémarre : il restait de l’acide chlorhydrique (en excès)."],
    ["Quel gaz se dégage avec {Mg} + {HCl} ? Comment le reconnaître ?", "Du dihydrogène {H2} : une allumette enflammée provoque un petit « pop »."],
    ["Couleurs de {Fe^3+}, {SCN^-} et {FeSCN^2+} en solution ?", "{Fe^3+} : jaune ; {SCN^-} : incolore ; {FeSCN^2+} : rouge."],
    ["À quoi sert le tube témoin de coloration ?", "De référence : on compare la couleur des autres tubes à la sienne pour voir si elle s’intensifie."],
    ["Expérience 2 : ajout de {Fe^3+} → plus rouge. Conclusion ?", "Il restait des ions {SCN^-} libres dans la solution."],
    ["Expérience 2 : ajout de {SCN^-} → plus rouge. Conclusion ?", "Il restait des ions {Fe^3+} libres dans la solution."],
    ["Pourquoi la réaction {Fe^3+} + {SCN^-} est-elle incomplète ?", "Il reste des ions {Fe^3+} ET des ions {SCN^-} : aucun réactif n’a réagi complètement."],
    ["Comment distinguer expérimentalement une réaction complète d’une incomplète ?", "Quand la réaction semble finie, ajouter séparément un peu de chaque réactif (en comparant à un témoin) : si chaque ajout fait encore réagir le système, il restait de chaque réactif → incomplète."],
    ["Une réaction est complète. Faut-il que TOUS les réactifs aient disparu ?", "Non : il suffit qu’UN réactif ait complètement réagi ; l’autre peut rester en excès."],
  ],
  2: [
    ["Graphique n = f(t) d’un réactif : la courbe rencontre l’abscisse. Conclusion ?", "La quantité de ce réactif devient nulle : il a réagi complètement. La réaction est complète."],
    ["Graphique n = f(t) d’un réactif : la courbe se stabilise au-dessus de 0. Conclusion ?", "Il reste du réactif quand plus rien n’évolue : la réaction est incomplète."],
    ["Comment reconnaître la courbe d’un réactif ? d’un produit ?", "Réactif : la courbe descend (il est consommé). Produit : la courbe monte (il se forme)."],
    ["Qu’est-ce qu’un palier sur une courbe ?", "Une partie horizontale : la quantité ne varie plus."],
    ["Comment calcule-t-on la quantité d’un réactif qui a réagi ?", "Quantité initiale − quantité à l’instant t (ou restante)."],
    ["Comment calcule-t-on la quantité de produit formé ?", "Quantité de réactif qui a réagi × (coefficient du produit ÷ coefficient du réactif)."],
    ["{H2} + {I2} → 2 {HI} : 1 mol de chaque au départ, il reste 0,2 mol. Combien de {HI} ?", "0,8 mol de {H2} a réagi → 2 × 0,8 = 1,6 mol de {HI}."],
    ["{N2O4} → 2 {NO2} : 1,5 mol de {N2O4} a réagi. Combien de {NO2} ?", "Deux fois plus : 3,0 mol de {NO2}."],
    ["Les 5 étapes pour compléter un tableau d’évolution ?", "1) lire les coefficients ; 2) calculer ce qui a réagi pour un réactif ; 3) en déduire les autres grâce aux coefficients ; 4) vérifier avec une autre ligne ; 5) conclure."],
    ["Dans un tableau d’évolution, les quantités ne varient plus et il reste de chaque réactif. Conclusion ?", "La réaction est terminée et incomplète."],
    ["Comment attribuer chaque courbe à une espèce précise ?", "Comparer les variations de quantité avec les coefficients de l’équation (ex. : la courbe qui varie deux fois plus correspond à l’espèce de coefficient double)."],
    ["À la fin d’une réaction incomplète, y a-t-il autant de réactifs que de produits ?", "Pas forcément : ex. 0,2 mol de {H2} pour 1,6 mol de {HI}."],
  ],
  3: [
    ["Niveau macroscopique ?", "Ce qu’on observe à notre échelle : couleur, masse, volume, température, gaz, précipité…"],
    ["Niveau microscopique ?", "L’échelle des ions, des atomes et des molécules ; on la décrit avec un modèle."],
    ["Solution saturée ?", "Solution qui contient la quantité maximale de soluté dissous, à une température donnée."],
    ["Solution saturée avec excès ?", "Solution saturée au fond de laquelle reste du soluté solide non dissous."],
    ["Quelle masse de {K2Cr2O7} sature 100 mL d’eau à 20 °C ?", "12,1 g (0,041 mol)."],
    ["Pourquoi la solution de dichromate de potassium est-elle orange ?", "À cause des ions dichromate {Cr2O7^2-}."],
    ["Le cristal de {K2Cr2O7} dans la solution saturée : qu’observe-t-on de semaine en semaine ?", "Il change de forme, mais sa masse et l’intensité de la couleur orange restent constantes."],
    ["Quand un système a-t-il atteint son état d’équilibre ?", "Lorsque ses propriétés macroscopiques restent constantes."],
    ["« Propriétés macroscopiques constantes » : condition suffisante pour un équilibre ?", "Non : nécessaire mais pas suffisante. Le système doit aussi être isolé (et deux réactions inverses doivent se produire à vitesse égale)."],
    ["Qu’est-ce qu’un système isolé ?", "Un système dont la masse totale et la température ne varient pas (rien n’entre ni ne sort)."],
    ["Pourquoi un système doit-il être isolé pour rester à l’équilibre ?", "Si le volume de solvant ou la température varie, les propriétés macroscopiques varient aussi : le système quitte son état d’équilibre."],
    ["Les deux réactions inverses dans la solution saturée avec excès de {K2Cr2O7} ?", "La dissolution ({K2Cr2O7(s)} → 2 {K^+(aq)} + {Cr2O7^2-(aq)}) et la cristallisation (2 {K^+(aq)} + {Cr2O7^2-(aq)} → {K2Cr2O7(s)})."],
    ["Pourquoi la masse du cristal reste-t-elle constante alors que sa forme change ?", "Autant d’ions quittent le cristal qu’il en arrive (même vitesse) ; ils ne se redéposent pas au même endroit."],
    ["Qu’est-ce que le modèle dynamique ?", "Modèle selon lequel les propriétés macroscopiques d’un système isolé ne changent pas, alors que des transformations inverses se produisent constamment, à vitesse égale, au niveau microscopique."],
    ["Les 3 conditions d’un système à l’état d’équilibre dynamique ?", "1) système isolé ; 2) propriétés macroscopiques constantes ; 3) deux réactions inverses en permanence, à vitesse égale."],
    ["Définition d’un système chimique à l’état d’équilibre dynamique ?", "Système dans lequel deux réactions inverses se déroulent à vitesse égale et où les concentrations des réactifs et des produits demeurent constantes."],
    ["Pourquoi dit-on que la réaction liée à un équilibre dynamique est réversible ?", "Parce que deux réactions inverses s’y produisent : les réactifs donnent les produits et les produits redonnent les réactifs."],
    ["Équilibre dynamique ou statique : la différence ?", "Statique : tout est immobile (balance, livre posé). Dynamique : rien ne change à notre échelle, mais tout bouge au niveau microscopique."],
  ],
  4: [
    ["Que signifie la double flèche ⇌ ?", "Deux réactions inverses simultanées, qui s’effectuent à la même vitesse (équilibre dynamique)."],
    ["Réaction directe ?", "La réaction de gauche à droite : R → P."],
    ["Réaction inverse ?", "La réaction de droite à gauche : P → R."],
    ["Équation de l’équilibre du dichromate de potassium saturé avec excès ?", "{K2Cr2O7(s)} ⇌ 2 {K^+(aq)} + {Cr2O7^2-(aq)}"],
    ["Équation de l’équilibre entre les ions fer(III) et thiocyanate ?", "{Fe^3+(aq)} + {SCN^-(aq)} ⇌ {FeSCN^2+(aq)}"],
    ["Quand utilise-t-on → ? et ⇌ ?", "→ pour une réaction complète ; ⇌ pour une réaction incomplète qui aboutit à un état d’équilibre dynamique."],
    ["Évolution des concentrations pour {Fe^3+} + {SCN^-} ⇌ {FeSCN^2+} ?", "Les réactifs diminuent puis se stabilisent ; le produit augmente puis se stabilise : c’est l’état d’équilibre dynamique."],
    ["Au début de la réaction, quelle réaction est la plus rapide ?", "La réaction directe (beaucoup de réactifs, peu de produit). Puis elle ralentit tandis que la réaction inverse accélère, jusqu’à des vitesses égales."],
    ["Analogie du canot : que représentent l’eau qui entre, l’eau rejetée et le niveau d’eau ?", "Eau qui entre = réaction directe ; eau rejetée = réaction inverse ; niveau constant = concentrations constantes."],
    ["Simulation des berlins : que se passe-t-il à l’équilibre ?", "Les volumes restent constants (17 mL et 83 mL, pas égaux) alors que l’eau continue de passer dans les deux sens, en quantités égales."],
    ["À l’équilibre, les concentrations des réactifs et des produits sont-elles égales ?", "Non : elles sont constantes, mais pas forcément égales."],
  ],
  5: [
    ["Vrai ou faux : à l’équilibre, les réactions sont arrêtées.", "Faux : les réactions directe et inverse continuent, à la même vitesse."],
    ["Vrai ou faux : à l’équilibre, il y a 50 % de réactifs et 50 % de produits.", "Faux : les quantités sont constantes, pas égales."],
    ["Vrai ou faux : la réaction inverse commence quand la réaction directe est terminée.", "Faux : dès que du produit se forme, la réaction inverse commence."],
    ["Pourquoi une bouteille d’eau gazeuse fermée (à température constante) est-elle un équilibre ? Équation ?", "Système isolé, propriétés constantes, et le {CO2} passe sans cesse du gaz à la solution et inversement : {CO2(g)} ⇌ {CO2(aq)}."],
    ["Pourquoi un verre d’eau pétillante sur la table n’est-il pas à l’équilibre ?", "Il n’est pas isolé : le {CO2} s’échappe, la masse du système diminue."],
    ["Équation de l’équilibre d’une solution saturée avec excès de sel de cuisine ?", "{NaCl(s)} ⇌ {Na^+(aq)} + {Cl^-(aq)}"],
    ["On chauffe l’ampoule {N2O4} ⇌ 2 {NO2} : elle devient plus brune. Pourquoi ?", "La température a changé : le système évolue vers un nouvel état d’équilibre, plus riche en {NO2} (brun)."],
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
  const PT = { 1: "Réactions complètes et incomplètes", 2: "Graphiques et tableaux", 3: "L’état d’équilibre dynamique", 4: "L’équation d’un équilibre", 5: "Pièges et vie courante" };
  Object.entries(NOTIONS).forEach(([ch, list]) => decks.push({ id: "notions_" + ch, t: "Notions · partie " + ch + " · " + PT[ch], kind: "qa", cards: list.map(([q, a]) => ({ id: "n_" + slug(q), kind: "qa", front: q, back: a })) }));
  Object.entries(LABELDEFS).forEach(([fig, L]) => decks.push({ id: "fig_" + fig, t: "Schéma · " + L.t, kind: "fig", cards: L.def.items.map(it => ({ id: "f_" + fig + "_" + it.id, kind: "fig", fig, item: it.id, front: "Quel est l’élément signalé sur le schéma ?", back: it.name })) }));
  return decks;
}
export const NOTIONS_ALL = NOTIONS;
