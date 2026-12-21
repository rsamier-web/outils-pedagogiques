import React, { useState, useMemo } from "react";
import { Fig, StepNav, useStep, Defs, CT, EqSvg } from "./common.jsx";
import { T, F } from "../ui.jsx";
import { plain, plainChem } from "../chem.js";

const BLUE = "#2e5aa8", RED = "#c0392b", GREEN = "#1e8449", ORANGE = "#d35400";
const E = Math.exp;
const fmt = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(".", ",");
// t varie de 0 à 1 (unités de temps arbitraires)
const zeroAt = (t0, p = 3, n0 = 1) => t => t < t0 ? n0 * Math.pow(1 - t / t0, p) : 0;

export const GRAPHS = {
  fes: { eq: "{Fe(s)} + {S(s)} -> {FeS(s)}", y: "n réactif (mol)", yMax: 1, ticks: [0, .2, .4, .6, .8, 1], type: "complète",
    curves: [{ id: "r", nom: "Fe (ou S)", f: zeroAt(.45, 3), c: BLUE }] },
  hi: { eq: "{H2(g)} + {I2(g)} -> {2HI(g)}", y: "n réactif (mol)", yMax: 1, ticks: [0, .2, .4, .6, .8, 1], type: "incomplète",
    curves: [{ id: "r", nom: "H₂ (ou I₂)", f: t => .2 + .8 * E(-t / .16), c: BLUE }] },
  hi2: { eq: "{H2(g)} + {I2(g)} -> {2HI(g)}", y: "n (mol)", yMax: 1.8, ticks: [0, .2, .4, .6, .8, 1, 1.2, 1.4, 1.6, 1.8], type: "incomplète",
    curves: [{ id: "r", nom: "H₂ (ou I₂)", f: t => .2 + .8 * E(-t / .16), c: BLUE }, { id: "p", nom: "HI", f: t => 1.6 * (1 - E(-t / .16)), c: RED }] },
  fescn: { eq: "{Fe^3+(aq)} + {SCN^-(aq)} <=> {FeSCN^2+(aq)}", y: "Concentration", yMax: 1, ticks: [], noval: true, type: "incomplète", zone: .55,
    curves: [{ id: "r", nom: "Fe³⁺ ou SCN⁻", f: t => .3 + .62 * E(-t / .16), c: RED }, { id: "p", nom: "FeSCN²⁺", f: t => .62 * (1 - E(-t / .16)), c: BLUE }] },
  ex4a: { y: "n (mol)", yMax: 5, ticks: [0, 1, 2, 3, 4, 5], type: "incomplète",
    curves: [{ id: "r", nom: "réactif", f: t => 1.3 + 3.7 * E(-t / .24), c: BLUE }, { id: "p", nom: "produit", f: t => 2.4 * (1 - E(-t / .24)), c: RED }] },
  ex4b: { y: "n (mol)", yMax: .7, ticks: [0, .1, .2, .3, .4, .5, .6, .7], type: "complète",
    curves: [{ id: "r", nom: "réactif", f: zeroAt(.75, 2, .7), c: BLUE }, { id: "p", nom: "produit", f: t => .7 - zeroAt(.75, 2, .7)(t), c: RED }] },
  ex5: { eq: "{H2(g)} + {Br2(g)} -> {2HBr(g)}", y: "n réactif (mol)", yMax: .8, ticks: [0, .1, .2, .3, .4, .5, .6, .7, .8], type: "complète",
    curves: [{ id: "r", nom: "H₂ (ou Br₂)", f: zeroAt(.4, 4, .8), c: BLUE }] },
  ex6: { eq: "{N2O4(g)} -> {2NO2(g)}", y: "n (mol)", yMax: 3, ticks: [0, .5, 1, 1.5, 2, 2.5, 3], type: "incomplète",
    curves: [{ id: "a", nom: "N₂O₄", f: t => .5 + 1.5 * E(-t / .2), c: BLUE }, { id: "b", nom: "NO₂", f: t => 3 * (1 - E(-t / .2)), c: RED }] },
  ex7: { eq: "{Cl2(g)} -> {2Cl(g)}", y: "n (mol)", yMax: 2, ticks: [0, .4, .8, 1.2, 1.6, 2], type: "incomplète",
    curves: [{ id: "a", nom: "Cl₂", f: t => 1.6 + .4 * E(-t / .18), c: BLUE }, { id: "b", nom: "Cl", f: t => .8 * (1 - E(-t / .18)), c: RED }] },
  ex8: { eq: "{2H2O2(aq)} -> {2H2O(l)} + {O2(g)}", y: "n (mol)", yMax: .7, ticks: [0, .1, .2, .3, .4, .5, .6, .7], type: "complète",
    curves: [{ id: "a", nom: "H₂O₂", f: zeroAt(.8, 2, .7), c: BLUE }, { id: "b", nom: "H₂O", f: t => .7 - zeroAt(.8, 2, .7)(t), c: RED }],
    extra: [{ id: "o2", nom: "O₂ (à tracer)", f: t => (.7 - zeroAt(.8, 2, .7)(t)) / 2, c: GREEN, dash: "6 4" }] },
  ex9: { y: "n (mol)", yMax: 5, ticks: [0, 1, 2, 3, 4, 5], type: "incomplète",
    curves: [{ id: "a", nom: "réactif souligné", f: t => 1 + 4 * E(-t / .22), c: BLUE }, { id: "b", nom: "produit souligné", f: t => 2 * (1 - E(-t / .22)), c: RED }] },
  // graphiques supplémentaires pour les exercices et évaluations
  g1: { eq: "{2NO(g)} + {O2(g)} -> {2NO2(g)}", y: "n (mol)", yMax: 1.2, ticks: [0, .2, .4, .6, .8, 1, 1.2], type: "incomplète",
    curves: [{ id: "a", nom: "NO", f: t => .4 + .8 * E(-t / .2), c: BLUE }, { id: "b", nom: "O₂", f: t => .2 + .4 * E(-t / .2), c: GREEN }, { id: "c", nom: "NO₂", f: t => .8 * (1 - E(-t / .2)), c: RED }] },
  g2: { eq: "{CaCO3(s)} -> {CaO(s)} + {CO2(g)}", y: "n (mol)", yMax: .5, ticks: [0, .1, .2, .3, .4, .5], type: "complète",
    curves: [{ id: "a", nom: "CaCO₃", f: zeroAt(.6, 2, .5), c: BLUE }, { id: "b", nom: "CO₂", f: t => .5 - zeroAt(.6, 2, .5)(t), c: RED }] },
  g3: { eq: "{N2(g)} + {3H2(g)} -> {2NH3(g)}", y: "n (mol)", yMax: 3, ticks: [0, .5, 1, 1.5, 2, 2.5, 3], type: "incomplète",
    curves: [{ id: "a", nom: "H₂", f: t => 1.8 + 1.2 * E(-t / .2), c: BLUE }, { id: "b", nom: "N₂", f: t => .6 + .4 * E(-t / .2), c: GREEN }, { id: "c", nom: "NH₃", f: t => .8 * (1 - E(-t / .2)), c: RED }] },
};

const X0 = 64, X1 = 500, Y0 = 262, Y1 = 26;
function path(f, yMax) {
  let d = ""; for (let i = 0; i <= 160; i++) { const t = i / 160; const y = Y0 - (f(t) / yMax) * (Y0 - Y1); d += (i ? "L" : "M") + (X0 + t * (X1 - X0)).toFixed(1) + " " + y.toFixed(1); }
  return d;
}

// Graphique n(t) ou c(t) : curseur de lecture, légende facultative.
export function Graph({ cas, read = true, legend = true, labels, highlight, showExtra = false, caption, title }) {
  const G = GRAPHS[cas];
  const [t, setT] = useState(read ? .98 : null);
  const curves = [...G.curves, ...(showExtra && G.extra ? G.extra : [])];
  const sy = v => Y0 - (v / G.yMax) * (Y0 - Y1);
  // légende : en haut, au milieu ou en bas à droite, là où elle recouvre le moins les courbes
  const legH = curves.length * 20;
  const cands = [Y1 + 8, (Y0 + Y1) / 2 - legH / 2, Y0 - 14 - legH];
  const overlap = y0 => curves.reduce((n, c) => { let k = 0; for (let t = .62; t <= 1; t += .02) { const y = sy(c.f(t)); if (y > y0 - 24 && y < y0 + legH + 2) k++; } return n + k; }, 0) + (G.zone != null && y0 < Y1 + 45 ? 50 : 0);
  const legY = cands.reduce((best, y) => overlap(y) < overlap(best) ? y : best, cands[0]);
  const legIn = legend && overlap(legY) === 0; // sinon, légende sous le graphique
  return <Fig caption={caption} controls={read ? <label className="row small" style={{ flex: 1 }}>Curseur du temps <input type="range" min={0} max={1} step={.01} value={t} onChange={e => setT(+e.target.value)} aria-label="Instant choisi" style={{ flex: 1 }} /></label> : null}>
    {title && <b className="small">{title}</b>}
    <svg viewBox="0 0 540 300" role="img" aria-label={"Graphique : évolution au cours du temps" + (G.eq ? "" : "")}>
      <Defs />
      {G.zone != null && <g><rect x={X0 + G.zone * (X1 - X0)} y={Y1} width={(1 - G.zone) * (X1 - X0)} height={Y0 - Y1} fill="#f9e79f" opacity={.55} /><text x={X0 + (1 + G.zone) / 2 * (X1 - X0)} y={Y1 + 22} textAnchor="middle" fontSize={13} fontWeight={700} className="nostroke">état d’équilibre</text><text x={X0 + (1 + G.zone) / 2 * (X1 - X0)} y={Y1 + 38} textAnchor="middle" fontSize={13} fontWeight={700} className="nostroke">dynamique</text></g>}
      {G.ticks.map(v => <g key={v}><line x1={X0} x2={X1} y1={sy(v)} y2={sy(v)} className="grid" /><text x={X0 - 8} y={sy(v) + 4} textAnchor="end" fontSize={12} className="axis">{String(v).replace(".", ",")}</text></g>)}
      <line x1={X0} y1={Y0} x2={X1 + 18} y2={Y0} stroke="var(--text)" strokeWidth={1.6} markerEnd="url(#ahk)" />
      <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 16} stroke="var(--text)" strokeWidth={1.6} markerEnd="url(#ahk)" />
      <text x={(X0 + X1) / 2} y={292} textAnchor="middle" fontSize={13}>temps</text>
      <text transform={`translate(18 ${(Y0 + Y1) / 2}) rotate(-90)`} textAnchor="middle" fontSize={13}>{G.y}</text>
      {curves.map(c => <path key={c.id} d={path(c.f, G.yMax)} fill="none" stroke={c.c} strokeWidth={highlight === c.id ? 4.5 : 2.6} strokeDasharray={c.dash} />)}
      {legIn && curves.map((c, k) => <g key={c.id} transform={`translate(${X1 - 150} ${legY + k * 20})`}><line x1={0} x2={22} y1={0} y2={0} stroke={c.c} strokeWidth={3} strokeDasharray={c.dash} /><text x={28} y={4} fontSize={12.5} className="halo">{labels ? labels[k] : c.nom}</text></g>)}
      {read && t != null && <g>
        <line x1={X0 + t * (X1 - X0)} x2={X0 + t * (X1 - X0)} y1={Y1} y2={Y0} stroke="var(--muted)" strokeDasharray="4 3" />
        {curves.map(c => { const v = c.f(t); return <g key={c.id}><circle cx={X0 + t * (X1 - X0)} cy={sy(v)} r={5} fill={c.c} stroke="var(--view)" strokeWidth={2} />{v < .005 * G.yMax && <text x={X0 + t * (X1 - X0)} y={Y0 - 10} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={c.c} className="halo">sur l’abscisse : n = 0</text>}</g>; })}
      </g>}
    </svg>
    {legend && !legIn && !(read && t != null && !G.noval) && <div className="row small" style={{ gap: ".9rem" }}>{curves.map((c, k) => <span key={c.id} className="key"><i style={{ background: c.c }} /><F>{labels ? labels[k] : c.nom}</F></span>)}</div>}
    {read && t != null && !G.noval && <div className="row small" style={{ gap: ".9rem" }}>{curves.map(c => <span key={c.id} className="key"><i style={{ background: c.c }} /><F>{c.nom}</F> : <b>{fmt(c.f(t))} mol</b></span>)}</div>}
  </Fig>;
}

// ================= Lire un graphique : réactif ou produit ? complète ou incomplète ? =================
const LG = [
  { cas: "hi2", q: "Réaction entre {H2} et {I2}" },
  { cas: "ex4b", q: "Une réaction quelconque" },
  { cas: "ex6", q: "Décomposition du {N2O4}" },
  { cas: "g2", q: "Décomposition du calcaire {CaCO3}" },
  { cas: "g1", q: "Synthèse du {NO2}" },
];
export function LireGraphe() {
  const [k, setK] = useState(0);
  const [rep, setRep] = useState({});
  const [comp, setComp] = useState(null);
  const L = LG[k], G = GRAPHS[L.cas];
  const isR = c => c.f(.99) < c.f(0);
  const done = G.curves.every(c => rep[c.id] != null) && comp != null;
  const nOk = G.curves.filter(c => rep[c.id] === (isR(c) ? "r" : "p")).length + (comp === G.type ? 1 : 0);
  const go = d => { setK((k + d + LG.length) % LG.length); setRep({}); setComp(null); };
  const colName = c => c.c === BLUE ? "bleue" : c.c === RED ? "rouge" : "verte";
  return <div className="stack">
    <div className="row between"><b><F>{"Graphique " + (k + 1) + " / " + LG.length + " · " + L.q}</F></b><span className="row"><button className="btn small" onClick={() => go(-1)}>Précédent</button><button className="btn small" onClick={() => go(1)}>Suivant</button></span></div>
    <Graph key={k} cas={L.cas} read={false} legend={false} caption="Les courbes ne sont pas nommées : à toi de les identifier." />
    {G.curves.map(c => <div key={c.id} className="row small"><span className="key"><i style={{ background: c.c }} />La courbe {colName(c)} représente</span>
      {[["r", "un réactif"], ["p", "un produit"]].map(([v, l]) => <button key={v} className={"btn small" + (rep[c.id] === v ? " on" : "")} onClick={() => setRep(r => ({ ...r, [c.id]: v }))}>{l}</button>)}
      {done && <span className={"tag " + (rep[c.id] === (isR(c) ? "r" : "p") ? "ok" : "ko")}>{isR(c) ? "réactif : la courbe descend" : "produit : la courbe monte"}</span>}</div>)}
    <div className="row small"><span>La réaction est</span>{["complète", "incomplète"].map(v => <button key={v} className={"btn small" + (comp === v ? " on" : "")} onClick={() => setComp(v)}>{v}</button>)}</div>
    {done && <div className={"feedback " + (nOk === G.curves.length + 1 ? "ok" : "ko")}><b>{nOk} / {G.curves.length + 1}. </b><T as="span">{G.type === "complète" ? "La courbe d’un réactif rencontre l’abscisse : sa quantité devient nulle, il a réagi complètement. La réaction est complète." : "Aucune courbe de réactif ne rencontre l’abscisse : quand plus rien n’évolue, il reste de chaque réactif. La réaction est incomplète."}</T></div>}
  </div>;
}

// ================= Compléter un tableau d'évolution (méthode pas à pas) =================
const TAB_STEPS = [
  { t: "Je lis l’équation et ses coefficients", d: "2 {SO2} + 1 {O2} → 2 {SO3} : quand 2 mol de {SO2} réagissent, 1 mol de {O2} réagit et 2 mol de {SO3} se forment. Les quantités qui réagissent sont dans le rapport 2 : 1 : 2.", hl: ["eq"] },
  { t: "Je calcule ce qui a réagi", d: "Entre 0 et 5 min, la quantité de {SO2} passe de 0,47 mol à 0,33 mol : il a réagi 0,47 − 0,33 = 0,14 mol de {SO2}.", hl: ["1-1", "0-1"] },
  { t: "J’utilise le rapport des coefficients pour le dioxygène", d: "Il réagit deux fois moins de {O2} que de {SO2} : 0,14 ÷ 2 = 0,07 mol. Il reste 0,26 − 0,07 = 0,19 mol de {O2}.", hl: ["1-2"] },
  { t: "J’utilise le rapport des coefficients pour le produit", d: "Il se forme autant de {SO3} que de {SO2} qui a réagi (coefficients 2 et 2) : 0,14 mol de {SO3}.", hl: ["1-3"] },
  { t: "Je vérifie avec une autre ligne", d: "À 10 min : 0,47 − 0,29 = 0,18 mol de {SO2} ont réagi ; donc 0,09 mol de {O2} (0,26 − 0,09 = 0,17 ✓) et 0,18 mol de {SO3} ✓.", hl: ["2-1", "2-2", "2-3"] },
  { t: "Je conclus", d: "De 10 à 20 min, plus rien ne change : la réaction est terminée. Il reste 0,29 mol de {SO2} et 0,17 mol de {O2} : aucun réactif n’a réagi complètement. La réaction est incomplète.", hl: ["3-1", "3-2"] },
];
export function TableauMethode() {
  const [i, setI] = useStep(TAB_STEPS.length);
  const rows = [["0", "0,47", "0,26", "0"], ["5", "0,33", i >= 2 ? "0,19" : "…", i >= 3 ? "0,14" : "…"], ["10", "0,29", "0,17", "0,18"], ["20", "0,29", "0,17", "0,18"]];
  const hl = TAB_STEPS[i].hl;
  return <Fig caption="Activité 2 du manuel : le tableau donne l’évolution des quantités de matière (en mol) au cours du temps.">
    <div className={"eqline" + (hl.includes("eq") ? " hl" : "")}><F>{"2 {SO2(g)} + {O2(g)} → 2 {SO3(g)}"}</F></div>
    <div className="tbl-wrap"><table className="tbl tabnum"><thead><tr><th>temps (min)</th><th><F>{"{SO2} (mol)"}</F></th><th><F>{"{O2} (mol)"}</F></th><th><F>{"{SO3} (mol)"}</F></th></tr></thead>
      <tbody>{rows.map((r, a) => <tr key={a}>{r.map((c, b) => <td key={b} className={hl.includes(a + "-" + b) ? "hlcell" : ""}>{c}</td>)}</tr>)}</tbody></table></div>
    <StepNav i={i} set={setI} steps={TAB_STEPS} />
  </Fig>;
}

// ================= Calculateur : rapport des coefficients stœchiométriques =================
const EQS = [
  { eq: "2 {SO2} + {O2} → 2 {SO3}", sp: [["SO2", 2], ["O2", 1], ["SO3", 2]], np: 2 },
  { eq: "{H2} + {I2} → 2 {HI}", sp: [["H2", 1], ["I2", 1], ["HI", 2]], np: 2 },
  { eq: "2 {N2O} → 2 {N2} + {O2}", sp: [["N2O", 2], ["N2", 2], ["O2", 1]], np: 1 },
  { eq: "{N2O4} → 2 {NO2}", sp: [["N2O4", 1], ["NO2", 2]], np: 1 },
  { eq: "2 {N2} + {O2} → 2 {N2O}", sp: [["N2", 2], ["O2", 1], ["N2O", 2]], np: 2 },
  { eq: "{N2} + 3 {H2} → 2 {NH3}", sp: [["N2", 1], ["H2", 3], ["NH3", 2]], np: 2 },
];
export function Stoechio() {
  const [e, setE] = useState(0);
  const [ref, setRef] = useState(0);
  const [n, setN] = useState("0,14");
  const E_ = EQS[e]; const x = parseFloat(String(n).replace(",", ".")) || 0;
  const per = x / E_.sp[ref][1];
  return <Fig caption="Les quantités de matière qui réagissent et qui se forment sont proportionnelles aux coefficients stœchiométriques de l’équation.">
    <div className="row"><label className="row small">Équation <select value={e} onChange={ev => { setE(+ev.target.value); setRef(0); }}>{EQS.map((q, k) => <option key={k} value={k}>{plain(q.eq)}</option>)}</select></label></div>
    <div className="eqline"><F>{E_.eq}</F></div>
    <div className="row small">Si <input type="text" inputMode="decimal" value={n} onChange={ev => setN(ev.target.value)} style={{ width: "5rem" }} aria-label="Quantité" /> mol de
      <select value={ref} onChange={ev => setRef(+ev.target.value)}>{E_.sp.map(([f], k) => <option key={k} value={k}>{plainChem(f)}</option>)}</select> {ref < E_.np ? "réagissent" : "se forment"}, alors :</div>
    <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Espèce</th><th>Coefficient</th><th>Rôle</th><th>Quantité qui réagit ou se forme</th></tr></thead>
      <tbody>{E_.sp.map(([f, c], k) => <tr key={k} className={k === ref ? "hlrow" : ""}><td><F>{"{" + f + "}"}</F></td><td>{c}</td><td>{k < E_.np ? "réactif (réagit)" : "produit (se forme)"}</td><td><b>{fmt(per * c, 3).replace(/0+$/, "").replace(/,$/, "")} mol</b> <span className="small muted">= {String(x).replace(".", ",")} × {c} ÷ {E_.sp[ref][1]}</span></td></tr>)}</tbody></table></div>
  </Fig>;
}

// ================= Graphe légendable (schéma à légender) =================
export const GRAPHE_EQ = {
  vb: [560, 300], alt: "Graphique de l’évolution des concentrations jusqu’à l’équilibre", fs: 13,
  draw: () => { const G = GRAPHS.fescn; return <g>
    <Defs />
    <rect x={X0 + G.zone * (X1 - X0)} y={Y1} width={(1 - G.zone) * (X1 - X0)} height={Y0 - Y1} fill="#f9e79f" opacity={.55} />
    <line x1={X0} y1={Y0} x2={X1 + 18} y2={Y0} stroke="var(--text)" strokeWidth={1.6} markerEnd="url(#ahk)" />
    <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 16} stroke="var(--text)" strokeWidth={1.6} markerEnd="url(#ahk)" />
    {G.curves.map(c => <path key={c.id} d={path(c.f, G.yMax)} fill="none" stroke={c.c} strokeWidth={2.6} />)}
  </g>; },
  items: [
    { id: "react", name: "courbe d’un réactif", p: [120, 120], l: [150, 70], a: "start" },
    { id: "prod", name: "courbe du produit", p: [120, 182], l: [170, 232], a: "start" },
    { id: "zone", name: "état d’équilibre dynamique", p: [420, 150], l: [420, 105], a: "middle" },
    { id: "temps", name: "temps (abscisse)", p: [480, 262], l: [480, 290], a: "middle" },
    { id: "conc", name: "concentration (ordonnée)", p: [64, 60], l: [72, 30], a: "start" },
  ],
};
