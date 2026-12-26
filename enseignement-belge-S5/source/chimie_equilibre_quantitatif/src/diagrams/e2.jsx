import React, { useState, useMemo } from "react";
import { Fig, Defs, CT } from "./common.jsx";
import { T, F, Icon, shuffle } from "../ui.jsx";
import { fmtSig } from "../chem.js";
import { RX, eqTxt, exprTxt, inK } from "../content/reactions.js";
import { BLUE, RED, GREEN, GREY, ORANGE, n2, eqABC } from "./e1.jsx";

// ================= Constructeur d’expression de Kc (ou Kp) =================
// Chaque espèce est placée au numérateur, au dénominateur ou « n’apparaît pas » ; on choisit l’exposant.
export function Builder({ rx, p = false, onDone }) {
  const r = RX[rx];
  const sp = useMemo(() => shuffle([...r.R.map(s => ({ s, side: "d" })), ...r.P.map(s => ({ s, side: "n" }))].map((o, i) => ({ ...o, id: i, good: inK(o.s) ? o.side : "x" }))), [rx]);
  const [pos, setPos] = useState({}); const [ex, setEx] = useState({}); const [chk, setChk] = useState(false);
  const all = sp.every(o => pos[o.id]);
  const okPos = o => pos[o.id] === o.good; const okEx = o => o.good === "x" || (ex[o.id] || 1) === o.s[0];
  const ok = sp.every(o => okPos(o) && okEx(o));
  const put = (id, z) => { setPos(x => ({ ...x, [id]: z })); setChk(false); };
  const name = o => p ? "{p_" + o.s[1] + "}" : "[{" + o.s[1] + "}]";
  const opts = [...new Set([1, 2, 3, 4, ...sp.map(o => o.s[0])])].sort((a, b) => a - b);
  const Zone = ({ z, lab }) => { const l = sp.filter(o => pos[o.id] === z); const st = chk ? (l.every(o => okPos(o) && okEx(o)) && sp.filter(o => o.good === z).every(o => pos[o.id] === z) ? " good" : " bad") : ""; return <div className={"zone" + st} aria-label={lab}>{l.length === 0 ? <span className="small muted">{z === "d" && chk && ok ? "(rien : on peut laisser vide)" : lab}</span> : l.map((o, i) => <React.Fragment key={o.id}>{i > 0 && z !== "x" && <span>·</span>}<span className="chip"><F>{name(o)}</F>{z !== "x" && <select value={ex[o.id] || 1} onChange={e => { setEx(x => ({ ...x, [o.id]: +e.target.value })); setChk(false); }} aria-label="Exposant">{opts.map(n => <option key={n}>{n}</option>)}</select>}<button className="x" onClick={() => put(o.id, undefined)} aria-label="Retirer">×</button></span></React.Fragment>)}</div>; };
  const verify = () => { setChk(true); onDone && onDone(ok); };
  return <div className="stack" style={{ gap: ".6rem" }}>
    <div className="eqline"><F>{eqTxt(r)}</F></div>
    {sp.some(o => !pos[o.id]) && <div className="stack" style={{ gap: ".35rem" }}><span className="small"><b>Place chaque espèce :</b></span>{sp.filter(o => !pos[o.id]).map(o => <div key={o.id} className="row" style={{ gap: ".35rem" }}><span style={{ minWidth: "6rem" }}><F>{"{" + o.s[1] + "(" + o.s[2] + ")}"}</F></span><button className="btn small" onClick={() => put(o.id, "n")}>en haut</button><button className="btn small" onClick={() => put(o.id, "d")}>en bas</button><button className="btn small" onClick={() => put(o.id, "x")}>n’apparaît pas</button></div>)}</div>}
    <div className="builder"><span className="kc"><F>{p ? "{Kp} =" : "{Kc} ="}</F></span><Zone z="n" lab="numérateur" /><div className="bar" /><Zone z="d" lab="dénominateur" /></div>
    <div className="row small"><span>N’apparaît pas :</span><div style={{ flex: 1 }}><Zone z="x" lab="aucune espèce" /></div></div>
    <div className="row"><button className="btn primary" disabled={!all} onClick={verify}>Vérifier</button><button className="btn" onClick={() => { setPos({}); setEx({}); setChk(false); }}><Icon n="reset" />Effacer</button>{!all && <span className="small muted">Place toutes les espèces, puis règle les exposants.</span>}</div>
    {chk && <div className={"feedback " + (ok ? "ok" : "ko")} role="status">{ok ? <T as="span">{"Exact ! " + (p ? "{Kp}" : "{Kc}") + " = " + exprTxt(r, p)}</T> : <ul className="clean">
      {sp.some(o => o.good === "x" && pos[o.id] !== "x") && <T as="li">Un **solide** (s), ou l’eau quand elle est le **solvant**, n’apparaît pas dans l’expression.</T>}
      {sp.some(o => o.good !== "x" && pos[o.id] === "x") && <T as="li">Tu as retiré une espèce dissoute ou gazeuse : elle doit apparaître.</T>}
      {sp.some(o => o.good !== "x" && pos[o.id] !== "x" && !okPos(o)) && <T as="li">Les **produits** vont au numérateur (en haut), les **réactifs** au dénominateur (en bas).</T>}
      {sp.some(o => okPos(o) && !okEx(o)) && <T as="li">Vérifie les **exposants** : ce sont les coefficients de l’équation.</T>}</ul>}</div>}
  </div>;
}
export function Constructeur({ list = ["fescn", "no2", "nh3", "agcl", "so3", "caco3", "stibine", "pbi2"], p = false }) {
  const [i, setI] = useState(0); const [done, setDone] = useState({});
  return <Fig caption="Construis l’expression comme un chimiste : place chaque espèce, puis choisis les exposants.">
    <div className="row between"><b className="small"><F>{(i + 1) + " / " + list.length + " · " + RX[list[i]].nom}</F>{done[i] ? " ✓" : ""}</b><span className="row"><button className="btn small" disabled={i === 0} onClick={() => setI(i - 1)}><Icon n="left" />Précédente</button><button className="btn small" disabled={i === list.length - 1} onClick={() => setI(i + 1)}>Suivante<Icon n="right" /></button></span></div>
    <Builder key={list[i]} rx={list[i]} p={p} onDone={ok => ok && setDone(d => ({ ...d, [i]: 1 }))} />
  </Fig>;
}

// ================= Concentration d’un solide : constante =================
export function Solide() {
  const [m, setM] = useState(20); const rho = 5.56, M = 143.3; const V = m / rho; const n = m / M; const w = 40 + m * 1.6;
  return <Fig caption="Quand on ajoute du solide, sa quantité et son volume augmentent dans la même proportion : le quotient ne change pas. Les ions dissous non plus : la solution est saturée." controls={<label className="ctl" style={{ flex: 1 }}><span>Masse de chlorure d’argent solide : <b>{m} g</b></span><input type="range" min={5} max={60} step={5} value={m} onChange={e => setM(+e.target.value)} aria-label="Masse de solide" /></label>}>
    <svg viewBox="0 0 460 230" role="img" aria-label="Bécher avec un dépôt de chlorure d’argent">
      <rect x={122} y={60} width={216} height={156} fill={BLUE} opacity={.13} />
      <path d={`M${230 - w} 216 Q230 ${216 - m * 1.5} ${230 + w} 216 Z`} fill="#d5d8dc" stroke="#909497" strokeWidth={1.5} />
      {[[150, 90], [195, 118], [262, 84], [312, 110]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} fill="#aeb6bf" stroke="#566573" /><CT f="Ag^+" x={x} y={y + 4} fs={10} style={{ fill: "#1b2631" }} /></g>)}
      {[[172, 78], [225, 100], [288, 124], [152, 128]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={11} fill="#a9dfbf" stroke="#1e8449" /><CT f="Cl^-" x={x} y={y + 4} fs={10} style={{ fill: "#145a32" }} /></g>)}
      <path d="M118 22 l4 8 V218 H338 V30 l4 -8" fill="none" stroke="var(--text)" strokeWidth={2.4} strokeLinejoin="round" />
      <CT f="AgCl(s)" x={352} y={210} fs={14} anchor="start" />
    </svg>
    <div className="tbl-wrap"><table className="adv"><tbody><tr><td>n = m / M</td><td>{fmtSig(n)} mol</td></tr><tr><td>Volume du solide</td><td>{fmtSig(V)} mL</td></tr><tr><td><F>{"[{AgCl}] = n / V"}</F></td><td className="hl">{fmtSig(n / (V / 1000))} mol/L (constante)</td></tr></tbody></table></div>
  </Fig>;
}

// ================= Kc ne dépend pas des concentrations initiales =================
export function Initiales() {
  const [a, setA] = useState(6), [b, setB] = useState(2), [c, setC] = useState(0); const K = 310;
  const y = eqABC(K, (a + c) * 1e-3, (b + c) * 1e-3) * 1e3; const A = a + c - y, B = b + c - y; const q = y * 1e-3 / (A * B * 1e-6);
  const mx = 16; const bar = (f, v, col) => <div key={f}><span><F>{"[{" + f + "}]"}</F></span><span className="trk"><span style={{ width: 100 * v / mx + "%", background: col }} /></span><b>{n2(v)}</b></div>;
  const sl = (l, v, set, min) => <label className="ctl" key={l} style={{ flex: "1 1 9rem" }}><span><F>{"{C_" + l + "}"}</F> : <b>{n2(v, 1)}</b></span><input type="range" min={min} max={12} step={.5} value={v} onChange={e => set(+e.target.value)} aria-label={"Concentration initiale " + l} /></label>;
  return <Fig caption="Concentrations en 10⁻³ mol/L, à 25 °C. Change les concentrations initiales : les concentrations à l’équilibre changent, mais Kc garde la même valeur.">
    <div className="eqline"><F>{eqTxt(RX.fescn)}</F></div>
    <div className="row" style={{ alignItems: "stretch" }}>{sl("Fe^3+", a, setA, .5)}{sl("SCN^-", b, setB, .5)}{sl("FeSCN^2+", c, setC, 0)}</div>
    <div className="hist">{bar("Fe^3+", A, "#b7950b")}{bar("SCN^-", B, GREY)}{bar("FeSCN^2+", y, RED)}</div>
    <div className="formule hl"><F>{"{Kc} = <<" + n2(y) + "·10⁻³ // " + n2(A) + "·10⁻³ · " + n2(B) + "·10⁻³>> = "}</F><b>{Math.round(q / 10) * 10}</b></div>
    <div className="feedback info"><T as="span">{y > c + .005 ? "Ici, du {FeSCN^2+} s’est formé avant que l’équilibre soit atteint." : y < c - .005 ? "Ici, du {FeSCN^2+} s’est dissocié : on peut aussi atteindre l’équilibre en partant du produit !" : "Ici, le système est déjà à l’équilibre."}</T></div>
  </Fig>;
}

// ================= Kc et la température : synthèse de l’ammoniac =================
const TK = [[25, 4e8, "4·10⁸"], [200, 60, "60"], [300, 3, "3"], [400, .3, "0,3"]];
export function Temperature() {
  const [i, setI] = useState(0); const pos = k => (Math.log10(k) + 1) / 10 * 100;
  return <Fig caption="Synthèse de l’ammoniac : N₂ + 3 H₂ ⇌ 2 NH₃. Les barres sont dessinées sur une échelle de puissances de dix." controls={<div className="seg" role="group" aria-label="Température">{TK.map((t, k) => <button key={k} className={i === k ? "on" : ""} onClick={() => setI(k)}>{t[0]} °C</button>)}</div>}>
    <div className="hist">{TK.map((t, k) => <div key={k} style={{ opacity: k === i ? 1 : .45 }}><span>{t[0]} °C</span><span className="trk"><span style={{ width: Math.max(3, pos(t[1])) + "%", background: k === i ? ORANGE : GREY }} /></span><b>{t[2]}</b></div>)}</div>
    <div className="formule hl"><F>{"À " + TK[i][0] + " °C : {Kc} = <<[{NH3}]² // [{N2}] · [{H2}]³>> = " + TK[i][2]}</F></div>
    <div className="feedback info"><T as="span">{["À 25 °C, {Kc} est immense : à l’équilibre, il y aurait presque uniquement de l’ammoniac. Mais la réaction est alors extrêmement lente !", "À 200 °C, {Kc} a déjà été divisée par plus de six millions.", "À 300 °C, il reste beaucoup de réactifs à l’équilibre.", "À 400 °C, {Kc} est plus petite que 1 : la réaction est nettement incomplète. L’expression de {Kc}, elle, n’a pas changé."][i]}</T></div>
  </Fig>;
}

// ================= Kc et pourcentage de produit : R ⇌ P =================
export function DegreAvancement() {
  const [e, setE] = useState(0); const K = 10 ** e; const pc = 100 * K / (1 + K); const N = Math.round(pc);
  const order = useMemo(() => { const o = [...Array(100).keys()]; let s = 7; for (let i = 99; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; }, []);
  const on = new Set(order.slice(0, N));
  return <Fig caption="100 molécules à l’équilibre pour la réaction R ⇌ P : en blanc le réactif R, en bleu le produit P." controls={<><label className="ctl" style={{ flex: "1 1 12rem" }}><span><F>{"{Kc} = <<[P] // [R]>> = "}</F><b>{e >= 3.95 || e <= -1.95 ? fmtSig(K, 2) : fmtSig(K, 2)}</b></span><input type="range" min={-4} max={5} step={.1} value={e} onChange={x => setE(+x.target.value)} aria-label="Valeur de Kc" /></label>
    <span className="row">{[[-1, "0,1"], [0, "1"], [1, "10"], [3, "10³"]].map(([v, l]) => <button key={v} className={"btn small" + (Math.abs(e - v) < .01 ? " on" : "")} onClick={() => setE(v)}>{l}</button>)}</span></>}>
    <div className="row" style={{ alignItems: "center", gap: "1rem" }}>
      <div className="sq" style={{ gridTemplateColumns: "repeat(10, 1fr)", width: "min(13rem, 100%)" }} role="img" aria-label={N + " molécules de produit sur 100"}>{Array.from({ length: 100 }, (_, i) => <i key={i} className={on.has(i) ? "b" : ""} />)}</div>
      <div className="stack" style={{ flex: "1 1 10rem", gap: ".35rem" }}><span>Produit formé :</span><span className="bigval">{pc > 99.99 ? "plus de 99,99" : pc < .01 ? "moins de 0,01" : n2(pc, pc > 99 || pc < 1 ? 2 : 1)} %</span>
        <span className={"tag " + (K > 1000.5 ? "ok" : "acc")} style={{ alignSelf: "flex-start", whiteSpace: "normal" }}>{K > 1000.5 ? "Kc > 10³ : considérée comme complète" : "Kc ≤ 10³ : considérée comme incomplète"}</span></div>
    </div>
    <div className="feedback info"><T as="span">{K > 1000.5 ? "Le degré d’avancement est très élevé : il ne reste presque plus de réactif. On écrit une simple flèche (→)." : K > 1.05 ? "Les produits sont majoritaires, mais il reste du réactif : la réaction est incomplète (⇌)." : K > .95 ? "Autant de réactif que de produit. C’est un cas particulier : à l’équilibre, les concentrations ne sont pas forcément égales !" : "Les réactifs sont majoritaires : le degré d’avancement est peu élevé."}</T></div>
  </Fig>;
}

// ================= Table des constantes et seuil 10³ =================
export const TABLEK = [
  ["{C3H8(g)} + 5 {O2(g)} ⇌ 3 {CO2(g)} + 4 {H2O(g)}", "10⁴⁰⁰", 400], ["{C(s)} + {O2(g)} ⇌ {CO2(g)}", "10⁶⁹", 69], ["{Zn(s)} + {Cu^2+(aq)} ⇌ {Zn^2+(aq)} + {Cu(s)}", "10³⁹", 39],
  ["{NaOH(aq)} + {HCl(aq)} ⇌ {NaCl(aq)} + {H2O(l)}", "3,1·10¹⁷", 17.5], ["{H2(g)} + {I2(g)} ⇌ 2 {HI(g)}", "50", 1.7], ["{PbSO4(s)} + 2 {KI(aq)} ⇌ {PbI2(s)} + {K2SO4(aq)}", "5,5", .74],
  ["{PCl5(g)} ⇌ {PCl3(g)} + {Cl2(g)}", "3,8·10⁻²", -1.42], ["{AgCl(s)} ⇌ {Ag^+(aq)} + {Cl^-(aq)}", "10⁻¹⁰", -10], ["{HgS(s)} ⇌ {Hg^2+(aq)} + {S^2-(aq)}", "10⁻⁵²", -52],
];
const px = e => 228 + Math.sign(e) * Math.log(1 + Math.abs(e)) * 52;
export function EchelleK({ quiz = false }) {
  const [i, setI] = useState(4); const E = TABLEK[i]; const comp = E[2] > 3;
  return <Fig caption="La table des constantes d’équilibre du cours. L’axe est comprimé pour que les valeurs extrêmes tiennent dans le schéma. Clique sur une réaction.">
    <svg viewBox="0 0 560 120" role="img" aria-label="Axe des valeurs de Kc avec la limite 10 exposant 3">
      <Defs /><rect x={10} y={30} width={px(3) - 10} height={56} fill={ORANGE} opacity={.14} /><rect x={px(3)} y={30} width={550 - px(3)} height={56} fill="#27ae60" opacity={.16} />
      <text x={(10 + px(3)) / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700}>réactions incomplètes ⇌</text><text x={(px(3) + 550) / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700}>réactions complètes →</text>
      <line x1={10} x2={548} y1={58} y2={58} stroke="var(--text)" strokeWidth={1.6} markerEnd="url(#ahk)" /><line x1={px(3)} x2={px(3)} y1={28} y2={92} stroke={RED} strokeWidth={2.4} strokeDasharray="5 3" /><text x={px(3)} y={108} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: RED }}>10³</text>
      {TABLEK.map((r, k) => { const dy = 0; return <g key={k} onClick={() => setI(k)} style={{ cursor: "pointer" }}><circle cx={px(r[2])} cy={58 + dy} r={i === k ? 12 : 10} fill={i === k ? "var(--accent)" : "var(--view)"} stroke="var(--accent)" strokeWidth={2} /><text x={px(r[2])} y={62 + dy} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: i === k ? "#fff" : "var(--text)" }}>{k + 1}</text></g>; })}
      <text x={12} y={108} fontSize={12} className="axis">Kc très petite</text><text x={546} y={108} textAnchor="end" fontSize={12} className="axis">Kc très grande</text>
    </svg>
    <div>{TABLEK.map((r, k) => <button key={k} className={"krow" + (i === k ? " on" : "")} onClick={() => setI(k)}><b>{k + 1}</b><span><F>{r[0]}</F></span><span className="v">{r[1]}</span></button>)}</div>
    <div className={"feedback " + (comp ? "ok" : "info")}><T as="span">{comp ? "{Kc} = " + E[1] + " > 10³ : la réaction est considérée comme complète. On l’écrit avec une simple flèche : " + E[0].replace("⇌", "→") + "." : "{Kc} = " + E[1] + " ≤ 10³ : la réaction est considérée comme incomplète. On garde la double flèche ⇌."}</T></div>
  </Fig>;
}

// ---------- figure à légender : l’expression ----------
export const EXPR_DEF = {
  vb: [640, 300], fs: 14, alt: "Expression de la constante d’équilibre",
  draw: () => <g><text x={176} y={162} fontSize={34} textAnchor="end" fontWeight={600}>K<tspan dy={9} fontSize={21}>c</tspan><tspan dy={-9}> =</tspan></text>
    <line x1={196} x2={400} y1={150} y2={150} stroke="var(--text)" strokeWidth={2.5} />
    <text x={298} y={134} fontSize={32} textAnchor="middle" fontWeight={600} style={{ fill: BLUE }}>[M]<tspan dy={-13} fontSize={20}>m</tspan><tspan dy={13}>·[N]</tspan><tspan dy={-13} fontSize={20}>n</tspan></text>
    <text x={298} y={192} fontSize={32} textAnchor="middle" fontWeight={600} style={{ fill: ORANGE }}>[A]<tspan dy={-13} fontSize={20}>a</tspan><tspan dy={13}>·[B]</tspan><tspan dy={-13} fontSize={20}>b</tspan></text>
    <text x={298} y={282} fontSize={18} textAnchor="middle">a A + b B ⇌ m M + n N</text></g>,
  items: [
    { id: "k", name: "constante d’équilibre", p: [128, 134], l: [112, 72], a: "middle", r: 18 },
    { id: "num", name: "numérateur : les produits", p: [226, 108], l: [236, 40], a: "middle" },
    { id: "exp", name: "exposant = coefficient", p: [374, 106], l: [436, 70], a: "start" },
    { id: "conc", name: "concentration à l’équilibre", p: [334, 130], l: [436, 126], a: "start" },
    { id: "den", name: "dénominateur : les réactifs", p: [330, 192], l: [436, 206], a: "start" },
  ],
};
