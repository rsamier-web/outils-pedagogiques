// Banque de réactions du chapitre (manuel p. 141-148) : [coefficient, formule, état].
// dH : signe de ΔH donné par le manuel. only: "spont" = on ne demande que la spontanéité
// (le modèle simplifié du cours ne convient pas pour prévoir le caractère complet de ces réactions).
export const REACTIONS = [
  { id: "mg", nom: "Magnésium et acide chlorhydrique", R: [[1, "Mg", "s"], [2, "HCl", "aq"]], P: [[1, "MgCl2", "aq"], [1, "H2", "g"]], dH: "<0" },
  { id: "zn", nom: "Zinc et acide chlorhydrique", R: [[1, "Zn", "s"], [2, "HCl", "aq"]], P: [[1, "ZnCl2", "aq"], [1, "H2", "g"]], dH: "<0" },
  { id: "ca", nom: "Calcium et eau", R: [[1, "Ca", "s"], [2, "H2O", "l"]], P: [[1, "Ca(OH)2", "aq"], [1, "H2", "g"]], dH: "<0" },
  { id: "nh3", nom: "Synthèse de l’ammoniac", R: [[1, "N2", "g"], [3, "H2", "g"]], P: [[2, "NH3", "g"]], dH: "<0" },
  { id: "baoh2", nom: "Hydroxyde de baryum et thiocyanate d’ammonium", R: [[1, "Ba(OH)2·8H2O", "s"], [2, "NH4SCN", "s"]], P: [[2, "NH3", "g"], [1, "Ba(SCN)2", "aq"], [10, "H2O", "l"]], dH: ">0" },
  { id: "h2o2", nom: "Eau liquide et dioxygène", R: [[2, "H2O", "l"], [1, "O2", "g"]], P: [[2, "H2O2", "l"]], dH: ">0" },
  { id: "bicarb", nom: "Hydrogénocarbonate de sodium et acide acétique", R: [[1, "NaHCO3", "s"], [1, "CH3COOH", "aq"]], P: [[1, "CH3COONa", "aq"], [1, "H2O", "l"], [1, "CO2", "g"]], dH: ">0", only: "spont" },
  { id: "cl2o7", nom: "Dichlore et dioxygène", R: [[2, "Cl2", "g"], [7, "O2", "g"]], P: [[2, "Cl2O7", "g"]], dH: ">0" },
  { id: "vap", nom: "Vaporisation de l’eau (récipient fermé)", R: [[1, "H2O", "l"]], P: [[1, "H2O", "g"]], dH: ">0" },
  { id: "rouille", nom: "Formation de la rouille", R: [[4, "Fe", "s"], [3, "O2", "g"]], P: [[2, "Fe2O3", "s"]], dH: "<0", only: "spont" },
  { id: "cuco3", nom: "Formation du carbonate de cuivre(II) vert", R: [[2, "Cu", "s"], [2, "CO2", "g"], [1, "O2", "g"]], P: [[2, "CuCO3", "s"]], dH: "<0", only: "spont" },
  { id: "nan3", nom: "Synthèse directe de l’azoture de sodium", R: [[3, "N2", "g"], [2, "Na", "s"]], P: [[2, "NaN3", "s"]], dH: ">0" },
  { id: "na2co3", nom: "Synthèse directe du carbonate de sodium", R: [[1, "CaCO3", "s"], [2, "NaCl", "aq"]], P: [[1, "Na2CO3", "s"], [1, "CaCl2", "aq"]], dH: ">0" },
  { id: "na2o", nom: "Oxydation du sodium à l’air", R: [[2, "Na", "s"], [0.5, "O2", "g"]], P: [[1, "Na2O", "s"]], dH: "<0", only: "spont" },
  { id: "na2s", nom: "Sulfure de sodium et acide chlorhydrique", R: [[1, "Na2S", "s"], [2, "HCl", "aq"]], P: [[2, "NaCl", "aq"], [1, "H2S", "g"]], dH: "<0" },
  { id: "n2o4", nom: "Décomposition du tétraoxyde de diazote", R: [[1, "N2O4", "g"]], P: [[2, "NO2", "g"]], dH: ">0" },
  { id: "nh3cacl2", nom: "Ammoniac, eau et chlorure de calcium", R: [[2, "NH3", "g"], [2, "H2O", "l"], [1, "CaCl2", "aq"]], P: [[2, "NH4Cl", "aq"], [1, "Ca(OH)2", "s"]], dH: ">0" },
  { id: "dichro", nom: "Décomposition du dichromate d’ammonium", R: [[1, "(NH4)2Cr2O7", "s"]], P: [[1, "N2", "g"], [1, "Cr2O3", "s"], [4, "H2O", "l"]], dH: "<0" },
  { id: "fecl2", nom: "Dihydrogène et chlorure de fer(II)", R: [[1, "FeCl2", "aq"], [1, "H2", "g"]], P: [[1, "Fe", "s"], [2, "HCl", "aq"]], dH: ">0" },
  { id: "no2", nom: "Monoxyde d’azote en dioxyde d’azote", R: [[2, "NO", "g"], [1, "O2", "g"]], P: [[2, "NO2", "g"]], dH: "<0" },
  { id: "nh4cl", nom: "Chlorure d’ammonium et hydroxyde de calcium", R: [[2, "NH4Cl", "s"], [1, "Ca(OH)2", "s"]], P: [[2, "NH3", "g"], [2, "H2O", "l"], [1, "CaCl2", "aq"]], dH: ">0" },
  { id: "koh", nom: "Dihydrogène et hydroxyde de potassium", R: [[2, "KOH", "s"], [1, "H2", "g"]], P: [[2, "K", "s"], [2, "H2O", "l"]], dH: ">0" },
  { id: "kmno4", nom: "Acide chlorhydrique et permanganate de potassium", R: [[2, "KMnO4", "s"], [16, "HCl", "aq"]], P: [[2, "MnCl2", "aq"], [2, "KCl", "aq"], [5, "Cl2", "g"], [8, "H2O", "l"]], dH: ">0" },
  { id: "cac2", nom: "Eau et carbure de calcium", R: [[1, "CaC2", "s"], [2, "H2O", "l"]], P: [[1, "Ca(OH)2", "aq"], [1, "C2H2", "g"]], dH: "<0" },
];

export const sumGas = list => list.filter(x => x[2] === "g").reduce((a, x) => a + x[0], 0);
export const dng = r => sumGas(r.P) - sumGas(r.R);
export const fmtN = x => (Math.round(x * 100) / 100).toString().replace(".", ",").replace("-", "−");
export const coefTxt = c => c === 1 ? "" : c === 0.5 ? "½ " : c + " ";
// Écriture d’un côté de l’équation dans le format du contenu : "{Mg(s)} + 2 {HCl(aq)}"
export const sideTxt = list => list.map(([c, f, s]) => coefTxt(c) + "{" + f + "(" + s + ")}").join(" + ");
export const eqTxt = (r, arrow = "→") => sideTxt(r.R) + " " + arrow + " " + sideTxt(r.P);
// Spontanéité et type selon le modèle du cours
export function verdict(r) {
  const d = dng(r); const exo = r.dH === "<0";
  const spont = exo || d > 0;
  const type = exo && d > 0 ? "complete" : !exo && d <= 0 ? "nonlieu" : (exo && d === 0) ? "indet" : "incomplete";
  return { d, exo, spont, type, arrow: type === "complete" ? "→" : type === "incomplete" ? "⇌" : null };
}
export const TYPE_TXT = { complete: "complète (irréversible) : →", incomplete: "incomplète (réversible), elle aboutit à un état d’équilibre dynamique : ⇌", nonlieu: "la réaction directe n’a pas lieu spontanément", indet: "cas limite (Δn(g) = 0) : la méthode simplifiée ne permet pas de conclure" };
export const byId = id => REACTIONS.find(r => r.id === id);
