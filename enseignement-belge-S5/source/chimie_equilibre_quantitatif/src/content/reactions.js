// Banque de systèmes chimiques : [coefficient, formule, état, solvant ?]
// Un solide (s) et le solvant (4e valeur = 1) n’apparaissent pas dans l’expression de Kc.
export const RX = {
  n2o4: { nom: "Dissociation du tétraoxyde de diazote", R: [[1, "N2O4", "g"]], P: [[2, "NO2", "g"]] },
  no2: { nom: "Formation du tétraoxyde de diazote", R: [[2, "NO2", "g"]], P: [[1, "N2O4", "g"]] },
  nh3: { nom: "Synthèse de l’ammoniac", R: [[1, "N2", "g"], [3, "H2", "g"]], P: [[2, "NH3", "g"]] },
  caco3: { nom: "Décomposition du calcaire", R: [[1, "CaCO3", "s"]], P: [[1, "CaO", "s"], [1, "CO2", "g"]] },
  capo4: { nom: "Dissolution du phosphate de calcium", R: [[1, "Ca3(PO4)2", "s"]], P: [[3, "Ca^2+", "aq"], [2, "PO4^3-", "aq"]] },
  acet: { nom: "Réaction de l’acide acétique avec l’eau", R: [[1, "CH3COOH", "aq"], [1, "H2O", "l", 1]], P: [[1, "CH3COO^-", "aq"], [1, "H3O^+", "aq"]] },
  iode_cr: { nom: "Oxydation du diiode par les ions dichromate", R: [[3, "I2", "aq"], [5, "Cr2O7^2-", "aq"], [34, "H^+", "aq"]], P: [[10, "Cr^3+", "aq"], [6, "IO3^-", "aq"], [17, "H2O", "l", 1]] },
  fescn: { nom: "Formation de l’ion complexe {FeSCN^2+}", R: [[1, "Fe^3+", "aq"], [1, "SCN^-", "aq"]], P: [[1, "FeSCN^2+", "aq"]] },
  hi: { nom: "Synthèse de l’iodure d’hydrogène", R: [[1, "H2", "g"], [1, "I2", "g"]], P: [[2, "HI", "g"]] },
  so3: { nom: "Synthèse du trioxyde de soufre", R: [[2, "SO2", "g"], [1, "O2", "g"]], P: [[2, "SO3", "g"]] },
  agcl: { nom: "Dissolution du chlorure d’argent", R: [[1, "AgCl", "s"]], P: [[1, "Ag^+", "aq"], [1, "Cl^-", "aq"]] },
  meoh: { nom: "Synthèse du méthanol", R: [[1, "CO", "g"], [2, "H2", "g"]], P: [[1, "CH3OH", "g"]] },
  stibine: { nom: "Obtention de l’antimoine", R: [[1, "Sb2S3", "s"], [3, "H2", "g"]], P: [[2, "Sb", "s"], [3, "H2S", "g"]] },
  nio: { nom: "Obtention du nickel", R: [[1, "NiO", "s"], [1, "CO", "g"]], P: [[1, "Ni", "s"], [1, "CO2", "g"]] },
  pbi2: { nom: "Dissolution de l’iodure de plomb(II)", R: [[1, "PbI2", "s"]], P: [[1, "Pb^2+", "aq"], [2, "I^-", "aq"]] },
  pcl5: { nom: "Dissociation du pentachlorure de phosphore", R: [[1, "PCl5", "g"]], P: [[1, "PCl3", "g"], [1, "Cl2", "g"]] },
  propane: { nom: "Combustion du propane", R: [[1, "C3H8", "g"], [5, "O2", "g"]], P: [[3, "CO2", "g"], [4, "H2O", "g"]] },
  zncu: { nom: "Zinc et ions cuivre(II)", R: [[1, "Zn", "s"], [1, "Cu^2+", "aq"]], P: [[1, "Zn^2+", "aq"], [1, "Cu", "s"]] },
  nocl: { nom: "Synthèse du chlorure de nitrosyle", R: [[2, "NO", "g"], [1, "Cl2", "g"]], P: [[2, "NOCl", "g"]] },
};
export const inK = sp => sp[2] !== "s" && !sp[3];
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
export const sup = n => n === 1 ? "" : String(n).replace(/\d/g, d => SUP[d]);
const side = l => l.map(([c, f, s]) => (c > 1 ? c + " " : "") + "{" + f + "(" + s + ")}").join(" + ");
export const eqTxt = (r, ar = "⇌") => side(r.R) + " " + ar + " " + side(r.P);
const term = (l, p) => l.filter(inK).map(([c, f]) => p ? (c > 1 ? "({p_" + f + "})" + sup(c) : "{p_" + f + "}") : "[{" + f + "}]" + sup(c)).join(" · ");
export function exprTxt(r, p = false) {
  const a = term(r.P, p) || "1", b = term(r.R, p);
  return b ? "<<" + a + " // " + b + ">>" : a;
}
