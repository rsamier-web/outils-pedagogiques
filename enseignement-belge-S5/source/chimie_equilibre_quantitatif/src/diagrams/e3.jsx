import React, { useState } from "react";
import { Fig, StepNav, useStep, Defs, CT } from "./common.jsx";
import { T, F } from "../ui.jsx";
import { fmtSig, parseSci } from "../chem.js";
import { BLUE, RED, GREEN, n2 } from "./e1.jsx";

const LAB = { ni: "{n_i} (mol)", nr: "{n_r} (mol)", ne: "{n_éq} (mol)", c: "[X] (mol/L)", ci: "{C_i} (mol/L)", cr: "réagit (mol/L)", pi: "{p_i} (atm)", pr: "variation (atm)", pe: "{p_éq} (atm)" };
const cls = s => /^−/.test(s) ? "moins" : /^\+/.test(s) ? "plus" : "";

// Tableau d’avancement statique : { V: "2,0 L", sp: ["{H2}", …], rows: [["ni", "1,00", …], …] }
export function AdvTable({ t, hl = [], show }) {
  return <div className="tbl-wrap"><table className="adv"><thead><tr><th><F>{t.V || ""}</F></th>{t.sp.map((s, i) => <th key={i}><F>{(i ? (i === t.nR ? "⇌ " : "+ ") : "") + s}</F></th>)}</tr></thead>
    <tbody>{t.rows.map((r, i) => <tr key={i}><td><F>{LAB[r[0]] || r[0]}</F></td>{r.slice(1).map((c, j) => { const k = i + "-" + j; const vis = !show || show(i, j); return <td key={j} className={(hl.includes(k) ? "hl " : "") + (vis ? cls(c) : "hid")}><F>{vis ? c : "?"}</F></td>; })}</tr>)}</tbody></table></div>;
}

// ================= Méthodes pas à pas avec tableau d’avancement =================
// steps : { t, d, c: cases révélées à cette étape, f: formule affichée sous le tableau }
const CASES = {
  hi: {
    en: "À 458 °C, un ballon de 2,0 L contient, avant réaction, 1,00 mol de {H2} et 1,00 mol de {I2}. À l’équilibre, il reste 0,22 mol de chaque réactif. Calculer {Kc}.",
    t: { V: "V = 2,0 L", nR: 2, sp: ["{H2(g)}", "{I2(g)}", "2 {HI(g)}"], rows: [["ni", "1,00", "1,00", "0"], ["nr", "−0,78", "−0,78", "+1,56"], ["ne", "0,22", "0,22", "1,56"], ["c", "<<0,22 // 2,0>> = 0,11", "<<0,22 // 2,0>> = 0,11", "<<1,56 // 2,0>> = 0,78"]] },
    steps: [
      { t: "Je place les données", d: "J’écris l’équation, le volume, puis les quantités connues : {n_i} pour chaque réactif, 0 pour le produit (il n’y en a pas au départ) et {n_éq} pour les réactifs.", c: ["0-0", "0-1", "0-2", "2-0", "2-1"] },
      { t: "Je calcule ce qui a réagi", d: "{H2} : 1,00 − 0,22 = 0,78 mol ont disparu. J’écris −0,78 : le signe − veut dire « disparaît ». Pour {I2}, c’est pareil.", c: ["1-0", "1-1"] },
      { t: "J’utilise les coefficients", d: "Pour 1 mol de {H2} qui réagit, il se forme 2 mol de {HI} : 2 × 0,78 = 1,56 mol. J’écris +1,56 : le signe + veut dire « apparaît ».", c: ["1-2"] },
      { t: "Je complète la ligne de l’équilibre", d: "{n_éq} = {n_i} + {n_r}. Pour {HI} : 0 + 1,56 = 1,56 mol.", c: ["2-2"] },
      { t: "Je divise par le volume", d: "{Kc} se calcule avec des **concentrations**, pas avec des moles : [X] = {n_éq} / V. Je divise donc chaque quantité par 2,0 L.", c: ["3-0", "3-1", "3-2"] },
      { t: "J’écris l’expression de {Kc}, puis je remplace", d: "Les produits en haut, les réactifs en bas ; l’exposant de [{HI}] est 2, son coefficient. {Kc} n’a pas d’unité.", c: [], f: "{Kc} = <<[{HI}]² // [{H2}] · [{I2}]>> = <<0,78² // 0,11 · 0,11>> = 50" },
    ],
  },
  so3: {
    en: "Dans un récipient de 10,0 L à 750 °C, 0,250 mol de {SO2} et 0,200 mol de {O2} réagissent. Il se forme 0,162 mol de {SO3} à l’équilibre. Calculer {Kc}.",
    t: { V: "V = 10,0 L", nR: 2, sp: ["2 {SO2(g)}", "{O2(g)}", "2 {SO3(g)}"], rows: [["ni", "0,250", "0,200", "0"], ["nr", "−0,162", "−0,081", "+0,162"], ["ne", "0,088", "0,119", "0,162"], ["c", "0,0088", "0,0119", "0,0162"]] },
    steps: [
      { t: "Je place les données", d: "Cette fois, on donne la quantité de **produit** à l’équilibre. Comme il n’y en avait pas au départ, {n_r} de {SO3} vaut +0,162 mol.", c: ["0-0", "0-1", "0-2", "2-2", "1-2"] },
      { t: "Je remonte aux réactifs avec les coefficients", d: "{SO2} : même coefficient que {SO3} (2 et 2), donc −0,162 mol. {O2} : coefficient deux fois plus petit, donc 0,162 ÷ 2 = 0,081 mol : −0,081.", c: ["1-0", "1-1"] },
      { t: "Je calcule les quantités à l’équilibre", d: "{SO2} : 0,250 − 0,162 = 0,088 mol. {O2} : 0,200 − 0,081 = 0,119 mol.", c: ["2-0", "2-1"] },
      { t: "Je divise par le volume", d: "V = 10,0 L : la virgule se déplace d’un rang vers la gauche.", c: ["3-0", "3-1", "3-2"] },
      { t: "Je calcule {Kc}", d: "Attention aux exposants : 2 pour {SO3} et pour {SO2}, 1 pour {O2}.", c: [], f: "{Kc} = <<[{SO3}]² // [{SO2}]² · [{O2}]>> = <<0,0162² // 0,0088² · 0,0119>> = 2,85·10²" },
    ],
  },
  ester: {
    en: "À 100 °C, de l’acide et de l’alcool se transforment partiellement en ester et en eau. Au départ : 1,00 mol de chaque réactif, volume total 2,00 L, {Kc} = 4. Calculer les concentrations à l’équilibre.",
    t: { V: "V = 2,00 L ; {Kc} = 4", nR: 2, sp: ["acide", "alcool", "ester", "eau"], rows: [["ni", "1,00", "1,00", "0", "0"], ["nr", "−x", "−x", "+x", "+x"], ["ne", "1,00 − x", "1,00 − x", "x", "x"], ["c", "<<1,00 − x // 2,00>>", "<<1,00 − x // 2,00>>", "<<x // 2,00>>", "<<x // 2,00>>"]] },
    steps: [
      { t: "Je place les données", d: "On connaît les quantités initiales, V et {Kc}. On ne connaît **aucune** quantité à l’équilibre.", c: ["0-0", "0-1", "0-2", "0-3"] },
      { t: "Je nomme x ce qui réagit", d: "J’appelle x la quantité de réactif qui disparaît : −x. Les coefficients valent tous 1, donc il apparaît +x de chaque produit.", c: ["1-0", "1-1", "1-2", "1-3"] },
      { t: "J’écris les quantités puis les concentrations", d: "{n_éq} = {n_i} + {n_r}, puis je divise par V = 2,00 L.", c: ["2-0", "2-1", "2-2", "2-3", "3-0", "3-1", "3-2", "3-3"] },
      { t: "Je remplace dans l’expression de {Kc}", d: "Ici, l’eau est un **produit** comme les autres (ce n’est pas le solvant) : elle apparaît. Les volumes se simplifient.", c: [], f: "4 = <<[ester] · [eau] // [acide] · [alcool]>> = <<x² // (1,00 − x)²>>" },
      { t: "Je résous l’équation du second degré", d: "4 · (1,00 − x)² = x² donne 3x² − 8x + 4 = 0. Δ = 64 − 48 = 16 ; les racines sont x₁ = 2 et x₂ = 0,67.", c: [], f: "x = <<8 ± √16 // 6>> : x₁ = 2 ou x₂ = 0,67" },
      { t: "Je choisis la racine qui a un sens chimique", d: "x doit être **positif et plus petit que la quantité initiale** : il ne peut pas disparaître 2 mol s’il n’y en avait que 1,00. Je rejette x₁ = 2 et je garde x = 0,67 mol.", c: [], f: "0 < x < 1,00, donc x = 0,67 mol" },
      { t: "Je calcule les concentrations et je vérifie", d: "Vérification : 0,335² divisé par 0,165² donne 4,1, très proche de 4 ✓ (l’écart vient des arrondis). Pense toujours à remettre tes valeurs dans {Kc}.", c: [], f: "[acide] = [alcool] = <<1,00 − 0,67 // 2,00>> = 0,17 mol/L ; [ester] = [eau] = <<0,67 // 2,00>> = 0,34 mol/L" },
    ],
  },
  so2cl2: {
    en: "{SO2Cl2(g)} ⇌ {SO2(g)} + {Cl2(g)}. On place 1,00 mol de {SO2Cl2} dans un ballon de 1,00 L. {Kc} = 1,00. Calculer les concentrations à l’équilibre.",
    t: { V: "V = 1,00 L ; {Kc} = 1,00", nR: 1, sp: ["{SO2Cl2}", "{SO2}", "{Cl2}"], rows: [["ni", "1,00", "0", "0"], ["nr", "−x", "+x", "+x"], ["ne", "1,00 − x", "x", "x"], ["c", "1,00 − x", "x", "x"]] },
    steps: [
      { t: "Je construis le tableau avec x", d: "Un seul réactif ; il se forme x mol de chaque produit. Comme V = 1,00 L, les concentrations ont les mêmes valeurs que les quantités.", c: ["0-0", "0-1", "0-2", "1-0", "1-1", "1-2", "2-0", "2-1", "2-2", "3-0", "3-1", "3-2"] },
      { t: "Je remplace dans {Kc}", d: "Cette fois, le quotient **n’est pas un carré parfait** : impossible de prendre la racine carrée des deux membres.", c: [], f: "1,00 = <<x · x // 1,00 − x>>" },
      { t: "Je mets l’équation sous la forme ax² + bx + c = 0", d: "x² = 1,00 · (1,00 − x), donc x² + x − 1,00 = 0 : a = 1, b = 1, c = −1,00.", c: [], f: "Δ = b² − 4ac = 1 + 4 = 5" },
      { t: "Je calcule les deux racines et je choisis", d: "La racine négative est impossible (une quantité qui réagit ne peut pas être négative ici). Je garde x = 0,618.", c: [], f: "x = <<−1 ± √5 // 2>> : x₁ = −1,618 ✗ ; x₂ = 0,618 ✓" },
      { t: "Je conclus et je vérifie", d: "Vérification : 0,618² / 0,382 = 1,00 ✓.", c: [], f: "[{SO2Cl2}] = 0,382 mol/L ; [{SO2}] = [{Cl2}] = 0,618 mol/L" },
    ],
  },
  nio: {
    en: "{NiO(s)} + {CO(g)} ⇌ {Ni(s)} + {CO2(g)}, {Kc} = 400. On met 8,00 mol de CO en présence d’un large excès de NiO dans un réacteur de 8,00 L. Calculer [{CO2}] à l’équilibre et la masse de nickel obtenue.",
    t: { V: "V = 8,00 L ; {Kc} = 400", nR: 2, sp: ["{NiO(s)}", "{CO(g)}", "{Ni(s)}", "{CO2(g)}"], rows: [["ni", "excès", "8,00", "0", "0"], ["nr", "−x", "−x", "+x", "+x"], ["ne", "excès", "8,00 − x", "x", "x"], ["c", "—", "<<8,00 − x // 8,00>>", "—", "<<x // 8,00>>"]] },
    steps: [
      { t: "Je repère les solides", d: "NiO et Ni sont des solides : ils ont une ligne dans le bilan, mais **pas** dans l’expression de {Kc}.", c: ["0-0", "0-1", "0-2", "0-3"], f: "{Kc} = <<[{CO2}] // [{CO}]>>" },
      { t: "Je complète le bilan avec x", d: "Tous les coefficients valent 1 : −x, −x, +x, +x.", c: ["1-0", "1-1", "1-2", "1-3", "2-0", "2-1", "2-2", "2-3", "3-0", "3-1", "3-2", "3-3"] },
      { t: "Je remplace : équation du premier degré", d: "Pas de carré ici. 400 · (8,00 − x) = x, donc 3200 = 401x et x = 7,98 mol.", c: [], f: "400 = <<x // 8,00 − x>> donc x = <<3200 // 401>> = 7,98 mol" },
      { t: "Je réponds aux questions", d: "[{CO2}] = 7,98 / 8,00 = 0,998 mol/L. Il s’est formé autant de nickel que de {CO2} : 7,98 mol, soit m = n · M = 7,98 · 58,7 = 468 g.", c: [], f: "[{CO2}] = 0,998 mol/L ; m(Ni) ≈ 4,7·10² g" },
    ],
  },
};
export function Methode({ cas = "hi" }) {
  const C = CASES[cas]; const [i, setI] = useStep(C.steps.length);
  const vis = new Set(C.steps.slice(0, i + 1).flatMap(s => s.c)); let f = null; for (let k = i; k >= 0 && !f; k--) f = C.steps[k].f;
  return <Fig caption="Avance étape par étape. Avant de cliquer sur « Suivant », essaie de prévoir ce qui va apparaître.">
    <div className="feedback info"><T as="span">{C.en}</T></div>
    <AdvTable t={C.t} hl={C.steps[i].c} show={(a, b) => vis.has(a + "-" + b)} />
    {f && <div className={"formule" + (C.steps[i].f ? " hl" : "")}><F>{f}</F></div>}
    <StepNav i={i} set={setI} steps={C.steps} />
  </Fig>;
}

// ================= Second degré : discriminant, racines, choix =================
const PRE = [["Ester ({Kc} = 4)", 3, -8, 4, 1], ["{SO2Cl2} ({Kc} = 1)", 1, 1, -1, 1], ["{H2} + {Cl2} (C2)", 2496, -6250, 3750, 1]];
export function SecondDegre() {
  const [s, setS] = useState({ a: "3", b: "−8", c: "4", n: "1" }); const a = parseSci(s.a), b = parseSci(s.b), c = parseSci(s.c), n = parseSci(s.n);
  const valid = [a, b, c, n].every(isFinite) && a !== 0; const D = valid ? b * b - 4 * a * c : NaN;
  const r = D >= 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((x, y) => x - y) : [];
  const good = x => x > 0 && x < n; const lo = Math.min(-.3 * n, ...r) - .2 * n, hi = Math.max(1.3 * n, ...r) + .2 * n;
  const X = x => 30 + (x - lo) / (hi - lo) * 460; const ys = Array.from({ length: 81 }, (_, i) => { const x = lo + i / 80 * (hi - lo); return [x, a * x * x + b * x + c]; }); const mx = Math.max(...ys.map(y => Math.abs(y[1]))) || 1; const Y = y => 90 - y / mx * 74;
  const inp = (k, l) => <label key={k} className="row small" style={{ gap: ".25rem" }}>{l} <input type="text" value={s[k]} onChange={e => setS(x => ({ ...x, [k]: e.target.value }))} style={{ width: "4.6rem" }} aria-label={l} /></label>;
  return <Fig caption="La zone verte montre les valeurs de x possibles en chimie : entre 0 et la quantité initiale du réactif limitant." controls={<div className="row">{PRE.map(([t, A, B, C0, N], i) => <button key={i} className="btn small" onClick={() => setS({ a: String(A), b: String(B).replace("-", "−"), c: String(C0).replace("-", "−"), n: String(N) })}><span><F>{t}</F></span></button>)}</div>}>
    <div className="row"><b><F>{"a x² + b x + c = 0"}</F></b>{inp("a", "a =")}{inp("b", "b =")}{inp("c", "c =")}{inp("n", "quantité initiale =")}</div>
    {valid ? <><svg viewBox="0 0 520 180" role="img" aria-label="Parabole et ses racines">
      <Defs /><rect x={X(0)} y={12} width={Math.max(0, X(n) - X(0))} height={156} fill="#27ae60" opacity={.15} /><text x={(X(0) + X(n)) / 2} y={172} textAnchor="middle" fontSize={11.5} fontWeight={700} style={{ fill: "var(--pos-strong)" }}>x possible</text>
      <line x1={20} x2={505} y1={90} y2={90} stroke="var(--text)" strokeWidth={1.4} markerEnd="url(#ahk)" /><path d={ys.map((p, i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join("")} fill="none" stroke={BLUE} strokeWidth={2.4} />
      {r.map((x, i) => <g key={i}><circle cx={X(x)} cy={90} r={6} fill={good(x) ? "#27ae60" : RED} /><text x={X(x)} y={76} textAnchor="middle" fontSize={13} fontWeight={700} className="halo">{fmtSig(x)}</text></g>)}
    </svg>
      <div className="formule"><F>{"Δ = b² − 4ac = " + fmtSig(D, 4).replace(/,0+$/, "") + (D >= 0 ? " ; x = <<−b ± √Δ // 2a>>" : " < 0 : pas de solution réelle")}</F></div>
      {r.length > 0 && <ul className="clean">{r.map((x, i) => <li key={i}><F>{"x = " + fmtSig(x) + " : "}</F><b style={{ color: good(x) ? "var(--pos-strong)" : "var(--neg-strong)" }}>{good(x) ? "à garder (positif et plus petit que la quantité initiale)" : x <= 0 ? "à rejeter (négatif : impossible ici)" : "à rejeter (plus grand que la quantité initiale)"}</b></li>)}</ul>}</>
      : <div className="feedback ko">Écris des nombres pour a, b, c et la quantité initiale (a ne peut pas être nul).</div>}
  </Fig>;
}

// ================= Choisir la bonne méthode =================
export function Choix() {
  const [a, setA] = useState(null); const [b, setB] = useState(null);
  return <Fig caption="Deux questions suffisent pour choisir ta méthode.">
    <div className="stack" style={{ gap: ".5rem" }}><b>1. Que te demande-t-on ?</b><div className="row">{[["k", "la valeur de la constante"], ["c", "les concentrations à l’équilibre"]].map(([v, l]) => <button key={v} className={"btn" + (a === v ? " on" : "")} onClick={() => { setA(v); setB(null); }}>{l}</button>)}</div>
      {a === "k" && <div className="box methode"><T>Cherche dans l’énoncé **une** quantité à l’équilibre (ou la quantité de produit formée). Complète le tableau avec des nombres, divise par V, puis remplace dans l’expression de {"{Kc}"}.</T></div>}
      {a === "c" && <><b>2. Une fois la constante écrite avec x, le quotient est…</b><div className="row">{[["1", "sans carré (ex. {CO2} / {CO})"], ["2", "un carré parfait (ex. x² / (1 − x)²)"], ["3", "ni l’un ni l’autre (ex. x² / (1 − x))"]].map(([v, l]) => <button key={v} className={"btn" + (b === v ? " on" : "")} onClick={() => setB(v)}><span><F>{l}</F></span></button>)}</div></>}
      {a === "c" && b && <div className="box methode"><T>{{ 1: "Équation du premier degré : fais le produit en croix et isole x. Exemple : 400 = <<x // 8,00 − x>>.", 2: "Prends la **racine carrée des deux membres** : <<x // 1,00 − x>> = √4 = 2, puis isole x. C’est plus rapide que le discriminant.", 3: "Produit en croix, tout dans un membre, puis **discriminant** Δ = b² − 4ac. Garde la racine positive et plus petite que la quantité initiale." }[b]}</T></div>}
    </div>
  </Fig>;
}

// ---------- figure à légender : le tableau ----------
const cell = (x, y, w, t, o = {}) => <g key={x + "-" + y}><rect x={x} y={y} width={w} height={38} fill={o.h ? "var(--alt)" : "var(--view)"} stroke="var(--border)" strokeWidth={1.3} />{t && <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize={14.5} fontWeight={o.h ? 700 : 400} style={o.c ? { fill: o.c } : undefined}>{t}</text>}</g>;
export const TABLEAU_DEF = {
  vb: [640, 300], fs: 13.5, alt: "Tableau d’avancement de la réaction H2 + I2 ⇌ 2 HI",
  draw: () => <g>{["V = 2,0 L", "H₂  +", "I₂  ⇌", "2 HI"].map((t, j) => cell(200 + j * 72, 44, 72, t, { h: 1 }))}{[["1,00", "1,00", "0"], ["−0,78", "−0,78", "+1,56"], ["0,22", "0,22", "1,56"], ["0,11", "0,11", "0,78"]].map((r, i) => [cell(200, 82 + i * 38, 72, ""), ...r.map((t, j) => cell(272 + j * 72, 82 + i * 38, 72, t, { c: i === 1 ? (j === 2 ? GREEN : RED) : null }))])}</g>,
  items: [
    { id: "v", name: "volume du mélange", p: [214, 54], l: [186, 22], a: "end" },
    { id: "ni", name: "n initial", p: [236, 101], l: [186, 101], a: "end" },
    { id: "nr", name: "n qui réagit ou apparaît", p: [236, 139], l: [186, 139], a: "end" },
    { id: "ne", name: "n à l’équilibre", p: [236, 177], l: [186, 177], a: "end" },
    { id: "c", name: "concentration [X] = n/V", p: [236, 215], l: [186, 215], a: "end" },
    { id: "moins", name: "disparition (−)", p: [277, 151], l: [277, 266], a: "middle" },
    { id: "plus", name: "apparition (+)", p: [474, 139], l: [502, 139], a: "start" },
  ],
};
