import React, { useState, useMemo } from "react";
import { Fig, Defs, CT } from "./common.jsx";
import { T, F } from "../ui.jsx";
import { fmtSig } from "../chem.js";

export const BLUE = "#2e6fb8", RED = "#c0392b", GREEN = "#1e8449", ORANGE = "#d35400", VIOLET = "#8e44ad", GREY = "#7f8c8d";
const X0 = 66, X1 = 470, Y0 = 256, Y1 = 28;
// suite quasi uniforme : répartit bien des points dans un rectangle
export const nuage = (n, d = 0) => Array.from({ length: n }, (_, i) => [(.5 + (i + 1 + d) * .7548777) % 1, (.5 + (i + 1 + d) * .5698403) % 1]);
export const n2 = (x, d = 2) => x.toFixed(d).replace(".", ",");
// Concentration à l’équilibre de C pour A + B ⇌ C (équation du second degré)
export const eqABC = (K, a, b, c = 0) => { const B = a + b + 1 / K, D = B * B - 4 * (a * b - c / K); return (B - Math.sqrt(D)) / 2; };
// t varie de 0 à 1 ; courbe exponentielle vers le palier
const cv = (c0, ce, tau = .16) => t => ce + (c0 - ce) * Math.exp(-t / tau);

export const GC = {
  fescn: { y: "concentration (10⁻³ mol/L)", yMax: 3, ticks: [0, .5, 1, 1.5, 2, 2.5, 3], d: 2, u: "·10⁻³ mol/L", curves: [["Fe^3+", 3, 2.56, "#b7950b"], ["SCN^-", 1, .56, GREY], ["FeSCN^2+", 0, .44, RED]] },
  nh3: { y: "concentration (mol/L)", yMax: 12, ticks: [0, 2, 4, 6, 8, 10, 12], d: 2, u: " mol/L", curves: [["H2", 11, 2, BLUE], ["N2", 7, 4, GREEN], ["NH3", 0, 6, RED]] },
  hi: { y: "concentration (mol/L)", yMax: .8, ticks: [0, .2, .4, .6, .8], d: 2, u: " mol/L", curves: [["H2", .5, .11, BLUE], ["HI", 0, .78, RED]] },
  nocl: { y: "concentration (mol/L)", yMax: .6, ticks: [0, .1, .2, .3, .4, .5, .6], d: 2, u: " mol/L", curves: [["NO", .5, .1, BLUE], ["Cl2", .3, .1, GREEN], ["NOCl", 0, .4, RED]] },
  pcl5: { y: "concentration (mol/L)", yMax: .5, ticks: [0, .1, .2, .3, .4, .5], d: 2, u: " mol/L", curves: [["PCl5", .4, .3, BLUE], ["PCl3", 0, .1, RED]] },
};
const pathOf = (f, yMax) => { let d = ""; for (let i = 0; i <= 120; i++) { const t = i / 120; d += (i ? "L" : "M") + (X0 + t * (X1 - X0)).toFixed(1) + " " + (Y0 - f(t) / yMax * (Y0 - Y1)).toFixed(1); } return d; };

// Graphique des concentrations : curseur, points C_X (départ) et paliers [X]
export function GraphC({ cas = "nh3", data, read = true, marks = false, caption, names = true }) {
  const G = data || GC[cas]; const [t, setT] = useState(1);
  const sy = v => Y0 - v / G.yMax * (Y0 - Y1); const sx = X0 + t * (X1 - X0);
  const cs = G.curves.map(([f, a, b, c]) => ({ f, a, b, c, fn: cv(a, b) }));
  // écarte les étiquettes trop proches à droite
  const lab = cs.map(c => ({ c, y: sy(c.b) })).sort((p, q) => p.y - q.y); for (let i = 1; i < lab.length; i++) if (lab[i].y - lab[i - 1].y < 17) lab[i].y = lab[i - 1].y + 17;
  return <Fig caption={caption} controls={read ? <label className="row small" style={{ flex: 1 }}>Curseur du temps <input type="range" min={0} max={1} step={.01} value={t} onChange={e => setT(+e.target.value)} aria-label="Instant choisi" style={{ flex: 1 }} /></label> : null}>
    <svg viewBox="0 0 560 296" role="img" aria-label="Graphique des concentrations en fonction du temps">
      <Defs />
      <rect x={X0 + .62 * (X1 - X0)} y={Y1} width={.38 * (X1 - X0)} height={Y0 - Y1} fill="#f9e79f" opacity={.4} />
      <text x={X0 + .81 * (X1 - X0)} y={Y1 - 8} textAnchor="middle" fontSize={12.5} fontWeight={700}>état d’équilibre</text>
      {G.ticks.map(v => <g key={v}><line x1={X0} x2={X1} y1={sy(v)} y2={sy(v)} className="grid" /><text x={X0 - 8} y={sy(v) + 4} textAnchor="end" fontSize={12} className="axis">{String(v).replace(".", ",")}</text></g>)}
      <line x1={X0} y1={Y0} x2={X1 + 16} y2={Y0} stroke="var(--text)" strokeWidth={1.6} markerEnd="url(#ahk)" /><line x1={X0} y1={Y0} x2={X0} y2={Y1 - 16} stroke="var(--text)" strokeWidth={1.6} markerEnd="url(#ahk)" />
      <text x={(X0 + X1) / 2} y={286} textAnchor="middle" fontSize={13}>temps</text>
      <text transform={`translate(16 ${(Y0 + Y1) / 2}) rotate(-90)`} textAnchor="middle" fontSize={13}>{G.y}</text>
      {cs.map(c => <path key={c.f} d={pathOf(c.fn, G.yMax)} fill="none" stroke={c.c} strokeWidth={2.8} />)}
      {names && lab.map(({ c, y }) => <CT key={c.f} f={marks ? c.f : c.f} x={X1 + 8} y={y + 5} fs={14} anchor="start" style={{ fill: c.c }} fontWeight={700} />)}
      {marks && cs.map(c => <circle key={c.f} cx={X0} cy={sy(c.a)} r={5.5} fill={c.c} stroke="var(--view)" strokeWidth={2} />)}
      {read && <g><line x1={sx} x2={sx} y1={Y1} y2={Y0} stroke="var(--muted)" strokeDasharray="4 3" />{cs.map(c => <circle key={c.f} cx={sx} cy={sy(c.fn(t))} r={5} fill={c.c} stroke="var(--view)" strokeWidth={2} />)}</g>}
    </svg>
    {read && <div className="row small" style={{ gap: ".9rem" }}>{cs.map(c => <span key={c.f} className="key"><i style={{ background: c.c }} /><F>{"{" + c.f + "}"}</F> : <b><F>{n2(c.fn(t), G.d) + G.u}</F></b></span>)}</div>}
  </Fig>;
}

// ================= C_X et [X] : les quatre expériences =================
export const TAB1 = [[3, 1, 2.56, .56, .44], [6, 2, 4.80, .80, 1.20], [9, 3, 6.95, .95, 2.05], [12, 4, 9.03, 1.03, 2.97]];
export function Notation() {
  const [e, setE] = useState(0); const [w, setW] = useState("eq"); const r = TAB1[e];
  const yMax = [3, 6, 9, 12][e]; const st = yMax / 3;
  const data = { y: "concentration (10⁻³ mol/L)", yMax, ticks: [0, st, 2 * st, 3 * st], d: 2, u: "", curves: [["Fe^3+", r[0], r[2], "#b7950b"], ["SCN^-", r[1], r[3], GREY], ["FeSCN^2+", 0, r[4], RED]] };
  const row = (f, a, b, c) => <tr key={f}><td><F>{"{" + f + "}"}</F></td><td className={w === "av" ? "hl" : ""}><F>{"{C_" + f + "} = " + n2(a)}</F></td><td className={w === "eq" ? "hl" : ""}><F>{"[{" + f + "}] = " + n2(b)}</F></td></tr>;
  return <div className="stack">
    <div className="row"><div className="seg" role="group" aria-label="Expérience">{[1, 2, 3, 4].map((n, i) => <button key={n} className={e === i ? "on" : ""} onClick={() => setE(i)}>Exp. {n}</button>)}</div>
      <div className="seg" role="group" aria-label="Moment"><button className={w === "av" ? "on" : ""} onClick={() => setW("av")}>Avant réaction</button><button className={w === "eq" ? "on" : ""} onClick={() => setW("eq")}>À l’équilibre</button></div></div>
    <GraphC key={e} data={data} read={false} marks caption="Les points sur l’axe vertical sont les concentrations initiales C(X). Les paliers à droite sont les concentrations à l’équilibre [X]." />
    <div className="tbl-wrap"><table className="adv"><thead><tr><th>Espèce X</th><th>Avant réaction (10⁻³ mol/L)</th><th>À l’équilibre (10⁻³ mol/L)</th></tr></thead><tbody>{row("Fe^3+", r[0], r[2])}{row("SCN^-", r[1], r[3])}{row("FeSCN^2+", 0, r[4])}</tbody></table></div>
  </div>;
}

// ================= concentration = n / V =================
export function Concentration() {
  const [n, setN] = useState(1); const [V, setV] = useState(2); const c = n / V;
  const pts = useMemo(() => nuage(60), []);
  const h = 34 + V * 34; const N = Math.round(n * 20);
  return <Fig caption="Chaque point représente 0,05 mol de soluté. À quantité égale, plus le volume est petit, plus les particules sont serrées : la concentration augmente." controls={<>
    <label className="ctl" style={{ flex: "1 1 10rem" }}><span>Quantité de matière n : <b>{n2(n)} mol</b></span><input type="range" min={.1} max={3} step={.1} value={n} onChange={e => setN(+e.target.value)} aria-label="Quantité de matière" /></label>
    <label className="ctl" style={{ flex: "1 1 10rem" }}><span>Volume V : <b>{n2(V)} L</b></span><input type="range" min={.5} max={5} step={.25} value={V} onChange={e => setV(+e.target.value)} aria-label="Volume" /></label></>}>
    <svg viewBox="0 0 420 236" role="img" aria-label="Bécher contenant une solution">
      <rect x={122} y={222 - h} width={176} height={h} fill={BLUE} opacity={Math.min(.5, .08 + c * .12)} />
      {pts.slice(0, N).map(([a, b], i) => <circle key={i} cx={130 + a * 160} cy={215 - b * (h - 14)} r={4} fill={BLUE} />)}
      <path d="M118 10 l4 8 V222 H298 V18 l4 -8" fill="none" stroke="var(--text)" strokeWidth={2.4} strokeLinejoin="round" />
      <text x={312} y={226 - h} fontSize={14}>V = {n2(V)} L</text>
    </svg>
    <div className="formule"><F>{"[X] = <<{n_éq} // V>> = <<" + n2(n) + " mol // " + n2(V) + " L>> = "}</F><b>{fmtSig(c)} mol/L</b></div>
  </Fig>;
}

// ================= puissances de dix =================
export function Puissances() {
  const [e, setE] = useState(-3); const v = e >= 0 ? "1" + "0".repeat(e) : "0," + "0".repeat(-e - 1) + "1";
  const ex = { "-10": "constante d’équilibre de la dissolution du chlorure d’argent {AgCl}", "-3": "ordre de grandeur des concentrations du tableau I", "3": "la limite entre réaction incomplète et réaction complète", "8": "ordre de grandeur de {Kc} pour la synthèse de l’ammoniac à 25 °C" }[e];
  return <Fig caption="Un exposant positif donne un grand nombre ; un exposant négatif donne un petit nombre (positif !), proche de zéro." controls={<label className="ctl" style={{ flex: 1 }}><span>Exposant : <b>{e}</b></span><input type="range" min={-10} max={10} value={e} onChange={x => setE(+x.target.value)} aria-label="Exposant" /></label>}>
    <div className="formule hl" style={{ fontSize: "1.3rem", overflowWrap: "anywhere" }}><F>{"10" + String(e).replace("-", "⁻").replace(/\d/g, d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d])}</F> = <b>{e >= 0 ? v.replace(/\B(?=(\d{3})+$)/g, " ") : v}</b></div>
    <div className="feedback info"><T as="span">{(e < 0 ? "La virgule est déplacée de " + -e + " rang" + (e < -1 ? "s" : "") + " vers la gauche." : e === 0 ? "Tout nombre exposant zéro vaut 1." : "Le 1 est suivi de " + e + " zéro" + (e > 1 ? "s" : "") + ".") + (ex ? " Exemple : " + ex + "." : "")}</T></div>
    <T className="small">Pour multiplier, on additionne les exposants : 10² · 10³ = 10⁵. Pour diviser, on les soustrait : 10⁻³ divisé par 10⁻⁶ donne 10³. Sur la calculatrice, utilise la touche EXP, EE ou ×10ˣ.</T>
  </Fig>;
}

// ================= Rechercher la relation (activité de découverte) =================
export const TAB2 = [[.200, .100, .050], [.600, .200, .200], [1.200, .300, .450], [2.000, .400, .800]];
const SYS = {
  1: { eq: "{Fe^3+(aq)} + {SCN^-(aq)} ⇌ {FeSCN^2+(aq)}", head: ["Exp.", "[{Fe^3+}]", "[{SCN^-}]", "[{FeSCN^2+}]"], unit: "10⁻³ mol/L", rows: TAB1.map(r => r.slice(2)), k: 1e-3,
    f: [
      ["somme", "[{Fe^3+}] + [{SCN^-}] + [{FeSCN^2+}]", r => r[0] + r[1] + r[2]],
      ["prod", "[{Fe^3+}] · [{SCN^-}] · [{FeSCN^2+}]", r => r[0] * r[1] * r[2]],
      ["q0", "<<[{FeSCN^2+}] // [{Fe^3+}] + [{SCN^-}]>>", r => r[2] / (r[0] + r[1])],
      ["q1", "<<[{FeSCN^2+}] // [{Fe^3+}]>>", r => r[2] / r[0]],
      ["ok", "<<[{FeSCN^2+}] // [{Fe^3+}] · [{SCN^-}]>>", r => r[2] / (r[0] * r[1])],
    ], fin: "Le quotient <<[{FeSCN^2+}] // [{Fe^3+}] · [{SCN^-}]>> donne à chaque fois environ 3,1·10² : il est constant, aux incertitudes de mesure près !" },
  2: { eq: "2 {NO2(g)} ⇌ {N2O4(g)}", head: ["Exp.", "[{NO2}]", "[{N2O4}]"], unit: "mol/L", rows: TAB2.map(r => r.slice(1)), k: 1,
    f: [
      ["somme", "[{NO2}] + [{N2O4}]", r => r[0] + r[1]],
      ["prod", "[{NO2}] · [{N2O4}]", r => r[0] * r[1]],
      ["q1", "<<[{N2O4}] // [{NO2}]>>", r => r[1] / r[0]],
      ["q2", "<<[{N2O4}] // 2 · [{NO2}]>>", r => r[1] / (2 * r[0])],
      ["ok", "<<[{N2O4}] // [{NO2}]²>>", r => r[1] / (r[0] * r[0])],
    ], fin: "Seul <<[{N2O4}] // [{NO2}]²>> est constant (5,0). L’exposant 2 est justement le coefficient de {NO2} dans l’équation 2 {NO2} ⇌ {N2O4}." },
};
export function Relation({ sys = 1 }) {
  const S = SYS[sys]; const [f, setF] = useState(null); const [tried, setTried] = useState({});
  const cur = S.f.find(x => x[0] === f);
  // on calcule avec les concentrations en mol/L
  const vals = cur ? S.rows.map(r => cur[2](r.map(x => x * S.k))) : null;
  const mx = vals ? Math.max(...vals) : 1, mn = vals ? Math.min(...vals) : 1; const ok = f === "ok";
  return <Fig caption="Essaie chaque formule. Tu cherches celle qui donne (à peu près) le même nombre pour les quatre expériences.">
    <div className="eqline"><F>{S.eq}</F></div>
    <div className="row" role="group" aria-label="Formules à essayer">{S.f.map(([id, t]) => <button key={id} className={"btn" + (f === id ? " on" : "")} aria-pressed={f === id} onClick={() => { setF(id); setTried(x => ({ ...x, [id]: 1 })); }}><span><F>{t}</F></span>{tried[id] && f !== id ? <span className="small muted">essayé</span> : null}</button>)}</div>
    <div className="tbl-wrap"><table className="adv"><thead><tr>{S.head.map((h, i) => <th key={i}><F>{h}</F>{i > 0 && <div className="small muted" style={{ fontWeight: 400 }}>{S.unit}</div>}</th>)}<th>Résultat</th></tr></thead>
      <tbody>{S.rows.map((r, i) => <tr key={i}><td>{i + 1}</td>{r.map((x, j) => <td key={j}>{n2(x, sys === 1 ? 2 : 3)}</td>)}<td className={vals ? "hl" : "hid"}>{vals ? <F>{fmtSig(vals[i], 2)}</F> : "?"}</td></tr>)}</tbody></table></div>
    {vals && <div className="hist">{vals.map((v, i) => <div key={i}><span>Exp. {i + 1}</span><span className="trk"><span style={{ width: 100 * v / mx + "%", background: ok ? "#27ae60" : GREY }} /></span><b><F>{fmtSig(v, 2)}</F></b></div>)}</div>}
    {vals && <div className={"feedback " + (ok ? "ok" : "ko")} role="status"><T as="span">{ok ? "Trouvé ! " + S.fin : "Pas constant : le résultat varie d’un facteur " + n2(mx / mn, 1) + " entre les expériences. Essaie une autre formule."}</T></div>}
  </Fig>;
}

// ---------- figure à légender : le graphique ----------
export const GRAPHE_DEF = {
  vb: [600, 330], fs: 14, alt: "Graphique des concentrations au cours du temps pour la réaction Fe3+ + SCN- ⇌ FeSCN2+",
  draw: () => { const f = (a, b) => { let d = ""; for (let i = 0; i <= 80; i++) { const t = i / 80; d += (i ? "L" : "M") + (90 + t * 330).toFixed(1) + " " + (280 - (b + (a - b) * Math.exp(-t / .15)) * 72).toFixed(1); } return d; };
    return <g><Defs /><rect x={290} y={40} width={130} height={240} fill="#f9e79f" opacity={.45} /><line x1={90} y1={280} x2={438} y2={280} stroke="var(--text)" strokeWidth={1.8} markerEnd="url(#ahk)" /><line x1={90} y1={280} x2={90} y2={28} stroke="var(--text)" strokeWidth={1.8} markerEnd="url(#ahk)" />
      <path d={f(3, 2.4)} fill="none" stroke="#b7950b" strokeWidth={3} /><path d={f(0, .6)} fill="none" stroke={RED} strokeWidth={3} /><circle cx={90} cy={64} r={5} fill="#b7950b" /><text x={264} y={310} textAnchor="middle" fontSize={13}>temps</text><text transform="translate(60 170) rotate(-90)" textAnchor="middle" fontSize={13}>concentration</text></g>; },
  items: [
    { id: "ci", name: "concentration initiale C(Fe³⁺)", p: [90, 64], l: [130, 22], a: "start" },
    { id: "ceq", name: "[Fe³⁺] à l’équilibre", p: [400, 107], l: [440, 107], a: "start" },
    { id: "prod", name: "[FeSCN²⁺] à l’équilibre", p: [400, 237], l: [440, 237], a: "start" },
    { id: "eq", name: "état d’équilibre", p: [355, 170], l: [440, 170], a: "start" },
  ],
};
