// Formules chimiques écrites entre accolades dans les contenus :
//   {Fe^3+(aq)}  {SCN^-(aq)}  {2HCl(aq)}  {K2Cr2O7(s)}  {Cr2O7^2-(aq)}  {Fe(NO3)3}
// - chiffres en tête : coefficient (taille normale) ;
// - chiffre après une lettre ou une parenthèse fermante : indice ;
// - « ^ » introduit la charge (exposant) ; « (s) », « (l) », « (g) », « (aq) » final : état physique (indice).

const STATE = /\((s|l|g|aq)\)$/;

export function parseChem(src) {
  let s = String(src).trim();
  const parts = [];
  let state = null, charge = null;
  const m = s.match(STATE);
  if (m) { state = m[0]; s = s.slice(0, -m[0].length); }
  const k = s.indexOf("^");
  if (k >= 0) { charge = s.slice(k + 1); s = s.slice(0, k); }
  const coef = s.match(/^\d+/);
  if (coef) { parts.push({ t: "n", v: coef[0] }); s = s.slice(coef[0].length); }
  let buf = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (/\d/.test(c) && i > 0 && /[A-Za-z)\]]/.test(s[i - 1])) {
      if (buf) { parts.push({ t: "n", v: buf }); buf = ""; }
      let d = c; while (i + 1 < s.length && /\d/.test(s[i + 1])) d += s[++i];
      parts.push({ t: "sub", v: d });
    } else buf += c;
  }
  if (buf) parts.push({ t: "n", v: buf });
  if (charge) parts.push({ t: "sup", v: charge.replace(/-/g, "−") });
  if (state) parts.push({ t: "sub", v: state });
  return parts;
}

// Version texte (Unicode) pour les endroits où le HTML est impossible (listes déroulantes).
const SUBD = "₀₁₂₃₄₅₆₇₈₉", SUPD = "⁰¹²³⁴⁵⁶⁷⁸⁹";
export function plainChem(src) {
  return parseChem(src).map(p => p.t === "n" ? p.v : p.t === "sub" ? (/^\d+$/.test(p.v) ? p.v.replace(/\d/g, d => SUBD[d]) : p.v) : p.v.replace(/\d/g, d => SUPD[d]).replace("+", "⁺").replace("−", "⁻")).join("");
}
export const plain = str => String(str || "").replace(/\{([^}]+)\}/g, (_, f) => plainChem(f)).replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[\[(.+?)\]\]/g, (_, t) => { const p = t.split("|"); return p[0]; });

// ---------- lecture à voix haute ----------
const NUM = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt"];
const nb = d => NUM[+d] || d;
// symboles lus lettre par lettre, comme en classe (« H deux O », « S C N moins »)
const SYM = { Fe: "F E", Mg: "M G", Cl: "C L", Cr: "C R", Br: "B R", Na: "N A", Ag: "A G", Cu: "C U", Zn: "Z N", Ca: "C A", Co: "C O", Al: "A L", Pb: "P B", Ni: "N I", Mn: "M N", Ba: "B A", Si: "S I", I: "i", K: "K" };
const spellSym = el => SYM[el] || el.split("").join(" ").toUpperCase();

export function speakChem(src) {
  let s = String(src).trim();
  if (/^Δn/.test(s)) return "delta n g";
  if (/^Σ/.test(s)) return "somme";
  const out = [];
  const m = s.match(STATE); if (m) s = s.slice(0, -m[0].length);
  let charge = null;
  const k = s.indexOf("^"); if (k >= 0) { charge = s.slice(k + 1); s = s.slice(0, k); }
  const coef = s.match(/^\d+/); if (coef) { out.push(nb(coef[0])); s = s.slice(coef[0].length); }
  const re = /([A-Z][a-z]?)|(\d+)|(\()|(\))(\d*)/g; let t;
  while ((t = re.exec(s))) {
    if (t[1]) out.push(spellSym(t[1]));
    else if (t[2]) out.push(nb(t[2]));
    else if (t[3]) out.push(",");
    else if (t[4]) out.push(t[5] ? ", " + nb(t[5]) + " fois," : ",");
  }
  if (charge) { const n = charge.match(/\d+/); out.push((n ? nb(n[0]) + " " : "") + (charge.includes("+") ? "plus" : "moins")); }
  const r = out.join(" ").replace(/ ,/g, ",").replace(/,+/g, ",").replace(/^,\s*|,\s*$/g, "").trim();
  // petite pause après un ion, pour distinguer « trois plus » du signe « plus » qui suit
  return charge ? r + "," : r;
}

// Mots isolés (hors formules) dont la lecture doit être corrigée.
const WORDS = {
  "⇌": "est en équilibre avec", "⇄": "est en équilibre avec", "→": "donne", "←": "donne", "+": "plus", "=": "égale", "×": "fois", "÷": "divisé par",
  "mol": "mole", "mol/L": "mole par litre", "mol·L⁻¹": "mole par litre", "mL": "millilitres", "min": "minutes", "°C": "degrés Celsius", "g": "grammes", "≈": "environ", "≠": "différent de", "<": "inférieur à", ">": "supérieur à", "%": "pour cent",
  "R": "R", "P": "P", "kJ": "kilojoules", "Σ": "somme des", "−": "moins", "≤": "inférieur ou égal à", "≥": "supérieur ou égal à",
};
export function sayWord(w) {
  if (WORDS[w] != null) return WORDS[w];
  if (/[ΔΣ]/.test(w)) return w.replace(/ΔH/g, "delta H").replace(/Δn/g, "delta n").replace(/ΔT/g, "delta T").replace(/Δ/g, "delta ").replace(/Σ/g, "somme des ").replace(/</g, " inférieur à ").replace(/>/g, " supérieur à ");
  const m = w.match(/^([«(]*)(mol\/L|mol|mL|min|°C)([.,;:!?»)]*)$/);
  if (m) return m[1] + WORDS[m[2]] + m[3];
  return null;
}
// Texte brut (avec balises de contenu) → texte à prononcer.
export function speakPlain(str) {
  return String(str || "")
    .replace(/\{([^}]+)\}/g, (_, f) => speakChem(f))
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[\[(.+?)\]\]/g, (_, t) => { const p = t.split("|"); return p[0]; })
    .split(/(\s+)/).map(w => (/^\s+$/.test(w) || !w) ? w : (sayWord(w) ?? w)).join("")
    .replace(/,(\s*[.;:!?)»])/g, "$1");
}
