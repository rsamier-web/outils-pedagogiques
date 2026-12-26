// Formules chimiques écrites entre accolades dans les contenus :
//   {Fe^3+(aq)}  {SCN^-(aq)}  {2HCl(aq)}  {K2Cr2O7(s)}  {Cr2O7^2-(aq)}  {Fe(NO3)3}
// - chiffres en tête : coefficient (taille normale) ;
// - chiffre après une lettre ou une parenthèse fermante : indice ;
// - « ^ » introduit la charge (exposant) ; « (s) », « (l) », « (g) », « (aq) » final : état physique (indice).

const STATE = /\((s|l|g|aq|org)\)$/;
// Symboles du chapitre : {Kc} {Kp} {K'c} (constantes), {C_Fe^3+} (concentration initiale), {n_i} {n_r} {n_éq}, {p_NO2} {p_tot}
const KSYM = /^K('?)([cp])$/, IDX = /^([A-Za-z])_(.+)$/;

export function parseChem(src) {
  let s = String(src).trim();
  const mk = s.match(KSYM); if (mk) return [{ t: "n", v: "K" + (mk[1] ? "′" : "") }, { t: "sub", v: mk[2] }];
  const mi = s.match(IDX); if (mi) return [{ t: "n", v: mi[1] }, { t: "sub", v: plainChem(mi[2]) }];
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
  const mi = String(src).trim().match(IDX); if (mi) return mi[1] + "(" + plainChem(mi[2]) + ")";
  return parseChem(src).map(p => p.t === "n" ? p.v : p.t === "sub" ? (/^\d+$/.test(p.v) ? p.v.replace(/\d/g, d => SUBD[d]) : p.v) : p.v.replace(/\d/g, d => SUPD[d]).replace("+", "⁺").replace("−", "⁻")).join("");
}
// Fractions : <<numérateur // dénominateur>>
const FRAC = /<<(.+?)\/\/(.+?)>>/g;
const par = x => /[\s·+−]/.test(x.trim()) ? "(" + x.trim() + ")" : x.trim();
export const plain = str => String(str || "").replace(FRAC, (_, a, b) => par(a) + "/" + par(b)).replace(/\{([^}]+)\}/g, (_, f) => plainChem(f)).replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[\[(.+?)\]\]/g, (_, t) => { const p = t.split("|"); return p[0]; });

// ---------- lecture à voix haute ----------
const NUM = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt"];
const nb = d => NUM[+d] || d;
// symboles lus lettre par lettre, comme en classe (« H deux O », « S C N moins »)
const SYM = { Fe: "F E", Mg: "M G", Cl: "C L", Cr: "C R", Br: "B R", Na: "N A", Ag: "A G", Cu: "C U", Zn: "Z N", Ca: "C A", Co: "C O", Al: "A L", Pb: "P B", Ni: "N I", Mn: "M N", Ba: "B A", Si: "S I", Sb: "S B", Hg: "H G", Sr: "S R", Cd: "C D", I: "i", K: "K" };
const spellSym = el => SYM[el] || el.split("").join(" ").toUpperCase();

export function speakChem(src) {
  let s = String(src).trim();
  const mk = s.match(KSYM); if (mk) return "K " + (mk[1] ? "prime " : "") + mk[2].toUpperCase();
  const mi = s.match(IDX);
  if (mi) {
    if (mi[1] === "n") return ({ i: "n initial", r: "n réagi", "éq": "n à l’équilibre" })[mi[2]] || "n de " + speakChem(mi[2]);
    if (mi[1] === "C") return mi[2] === "i" ? "C initial" : "C de " + speakChem(mi[2]);
    if (mi[1] === "p") return mi[2] === "tot" ? "pression totale" : "pression partielle de " + speakChem(mi[2]);
    return mi[1] + " " + speakChem(mi[2]);
  }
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
  "·": "fois", ".": ".", "M": "M", "L": "litre", "atm": "atmosphères", "ppm": "parties par million", "mg": "milligrammes", "kg": "kilogrammes", "g/mol": "grammes par mole", "R": "R", "P": "P", "kJ": "kilojoules", "Σ": "somme des", "−": "moins", "≤": "inférieur ou égal à", "≥": "supérieur ou égal à",
};
const DIG = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const unsup = t => t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, d => DIG.indexOf(d)).replace(/⁻/g, "-");
const LET = { "ᵃ": "a", "ᵇ": "b", "ᵐ": "m", "ⁿ": "n" };
const powWord = t => t === "²" ? "au carré" : t === "³" ? "au cube" : "exposant " + [...t].map(c => LET[c] || unsup(c)).join("").replace("-", "moins ");
export function sayWord(w) {
  if (WORDS[w] != null) return WORDS[w];
  let q;
  // concentrations entre crochets : [ {NO2} ]² , [ester]
  if ((q = w.match(/^([(«]*)\[$/))) return "concentration en ";
  if ((q = w.match(/^\]([⁰¹²³⁴⁵⁶⁷⁸⁹⁻ᵃᵇᵐⁿ]*)([.,;:!?)»]*)$/))) return (q[1] ? " " + powWord(q[1]) : "") + (/[.,;:!?]/.test(q[2]) ? q[2].replace(/[)»]/g, "") : "") || " ";
  if ((q = w.match(/^([(«]*)\[(\p{L}+)\]([⁰¹²³⁴⁵⁶⁷⁸⁹ᵃᵇᵐⁿ]*)([.,;:!?)»]*)$/u))) return "concentration en " + q[2] + (q[3] ? " " + powWord(q[3]) : "") + q[4].replace(/[)»]/g, "");
  // puissances de dix : 3,1·10² ; 10⁻³
  if ((q = w.match(/^([(«]*)(?:([−-]?[\d,\s\u202f]+)·)?10([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)([.,;:!?)»]*)$/))) return (q[2] ? q[2].replace("−", "moins ") + " fois " : "") + "10 exposant " + unsup(q[3]).replace("-", "moins ") + q[4].replace(/[)»]/g, "");
  if ((q = w.match(/^([(«]*[\p{L}\d,)]+)([²³])([.,;:!?)»]*)$/u))) return q[1].replace(/[()]/g, "") + " " + powWord(q[2]) + q[3].replace(/[)»]/g, "");
  if ((q = w.match(/^\)([⁰¹²³⁴⁵⁶⁷⁸⁹ᵃᵇᵐⁿ]+)([.,;:!?)»]*)$/))) return " " + powWord(q[1]) + q[2].replace(/[)»]/g, "");
  if (/^−[\dx]/.test(w)) return "moins " + w.slice(1);
  if (/^\+[\dx]/.test(w)) return "plus " + w.slice(1);
  if (/^√/.test(w)) return "racine carrée de " + (sayWord(w.slice(1)) ?? w.slice(1).replace(/[()]/g, ""));
  if (/[ΔΣ]/.test(w)) return w.replace(/ΔH/g, "delta H").replace(/Δn/g, "delta n").replace(/ΔT/g, "delta T").replace(/Δ/g, "delta ").replace(/Σ/g, "somme des ").replace(/</g, " inférieur à ").replace(/>/g, " supérieur à ");
  const m = w.match(/^([«(]*)(mol\/L|g\/mol|mol|mL|min|°C|atm|ppm|mg|L|g)([.,;:!?»)]*)$/);
  if (m) return m[1] + WORDS[m[2]] + m[3];
  return null;
}
// Texte brut (avec balises de contenu) → texte à prononcer.
export function speakPlain(str) {
  return String(str || "")
    .replace(FRAC, (_, a, b) => a + " , divisé par " + b)
    .replace(/\[\{([^}]+)\}\]([⁰¹²³⁴⁵⁶⁷⁸⁹ᵃᵇᵐⁿ]*)/g, (_, f, p) => "concentration en " + speakChem(f) + (p ? " " + powWord(p) : ""))
    .replace(/\{([^}]+)\}/g, (_, f) => speakChem(f))
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[\[(.+?)\]\]/g, (_, t) => { const p = t.split("|"); return p[0]; })
    .split(/(\s+)/).map(w => (/^\s+$/.test(w) || !w) ? w : (sayWord(w) ?? w)).join("")
    .replace(/,(\s*[.;:!?)»])/g, "$1");
}

// ---------- nombres : lecture des réponses des élèves et écriture à la belge ----------
// Accepte 0,0061 · 6,1.10^-3 · 6,1x10-3 · 6,1·10⁻³ · 6,1e-3 · 10^-3
export function parseSci(v) {
  let s = String(v ?? "").trim().replace(/[\s\u00a0\u202f]/g, "").replace(/[−–]/g, "-").replace(/,/g, ".")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => "^" + unsup(m)).replace(/(mol\/L|mol|M|atm|g|mg|%)$/, "");
  if (!s) return NaN;
  const m = s.match(/^(?:([+-]?\d+(?:\.\d+)?)[*x×·.])?10(?:\^\(?([+-]?\d+)\)?|([+-]\d+))$/i);
  if (m) return (m[1] ? parseFloat(m[1]) : 1) * Math.pow(10, parseInt(m[2] ?? m[3], 10));
  if (/^[+-]?\d*\.?\d+(e[+-]?\d+)?$/i.test(s)) return parseFloat(s);
  return NaN;
}
const SUPS = n => String(n).replace("-", "⁻").replace(/\d/g, d => DIG[+d]);
// 3 chiffres significatifs, notation scientifique pour les très grands et très petits nombres
export function fmtSig(x, sig = 3) {
  if (x === 0) return "0"; if (!isFinite(x)) return "—";
  const a = Math.abs(x);
  if (a >= 1e4 || a < 1e-2) { let e = Math.floor(Math.log10(a)); let m = x / 10 ** e; let ms = m.toFixed(sig - 1); if (Math.abs(parseFloat(ms)) >= 10) { e++; ms = (x / 10 ** e).toFixed(sig - 1); } return ms.replace(".", ",").replace("-", "−") + "·10" + SUPS(e); }
  const d = Math.max(0, sig - 1 - Math.floor(Math.log10(a)));
  return x.toFixed(d).replace(".", ",").replace("-", "−");
}
export const near = (x, a, tol, rt) => tol != null ? Math.abs(x - a) <= tol + 1e-12 : Math.abs(x - a) <= (rt ?? .03) * Math.abs(a) + 1e-12;
