import React, { useState, useMemo } from "react";
import { Fig, Defs, CT } from "./common.jsx";
import { T, F, Icon } from "../ui.jsx";
import { fmtSig } from "../chem.js";
import { BLUE, RED, GREEN, GREY, ORANGE, VIOLET, n2, nuage } from "./e1.jsx";

// ================= Pressions partielles =================
function Gauge({ x, y, v, max, lab, col }) {
  const a = -210 + Math.min(1, v / max) * 240; const r = a * Math.PI / 180;
  return <g transform={`translate(${x} ${y})`}><circle r={34} fill="var(--view)" stroke={col} strokeWidth={3} />{Array.from({ length: 7 }, (_, i) => { const t = (-210 + i * 40) * Math.PI / 180; return <line key={i} x1={Math.cos(t) * 28} y1={Math.sin(t) * 28} x2={Math.cos(t) * 32} y2={Math.sin(t) * 32} stroke="var(--muted)" />; })}<line x2={Math.cos(r) * 25} y2={Math.sin(r) * 25} stroke={col} strokeWidth={2.6} /><circle r={3.5} fill={col} /><text y={24} textAnchor="middle" fontSize={11.5} fontWeight={700}>{n2(v)}</text><CT f={lab} x={0} y={52} fs={14} /></g>;
}
export function Pressions() {
  const [a, setA] = useState(8), [b, setB] = useState(4), [w, setW] = useState("m");
  const pts = useMemo(() => nuage(44), []);
  const P = n => n * .05; const sA = w !== "b", sB = w !== "a";
  return <Fig caption="Une molécule dessinée correspond à 0,05 atm. La pression partielle d’un gaz est celle qu’il exercerait s’il occupait seul tout le volume, à la même température." controls={<>
    <label className="ctl" style={{ flex: "1 1 9rem" }}><span>Gaz A (bleu) : <b>{a} molécules</b></span><input type="range" min={0} max={20} value={a} onChange={e => setA(+e.target.value)} aria-label="Gaz A" /></label>
    <label className="ctl" style={{ flex: "1 1 9rem" }}><span>Gaz B (orange) : <b>{b} molécules</b></span><input type="range" min={0} max={20} value={b} onChange={e => setB(+e.target.value)} aria-label="Gaz B" /></label>
    <div className="seg" role="group" aria-label="Contenu du récipient">{[["m", "Mélange"], ["a", "A seul"], ["b", "B seul"]].map(([v, l]) => <button key={v} className={w === v ? "on" : ""} onClick={() => setW(v)}>{l}</button>)}</div></>}>
    <svg viewBox="0 0 560 190" role="img" aria-label="Récipient contenant deux gaz et manomètres">
      <rect x={14} y={14} width={230} height={160} rx={6} fill="var(--alt)" stroke="var(--text)" strokeWidth={2} />
      {sA && pts.slice(0, a).map(([x, y], i) => <circle key={"a" + i} cx={26 + x * 206} cy={26 + y * 136} r={6} fill={BLUE} />)}
      {sB && pts.slice(22, 22 + b).map(([x, y], i) => <circle key={"b" + i} cx={26 + x * 206} cy={26 + y * 136} r={6} fill={ORANGE} stroke="#a04000" />)}
      <Gauge x={300} y={84} v={sA ? P(a) : 0} max={2} lab="p_A" col={BLUE} /><text x={350} y={92} fontSize={22} textAnchor="middle">+</text><Gauge x={400} y={84} v={sB ? P(b) : 0} max={2} lab="p_B" col={ORANGE} /><text x={450} y={92} fontSize={22} textAnchor="middle">=</text><Gauge x={502} y={84} v={(sA ? P(a) : 0) + (sB ? P(b) : 0)} max={2} lab="p_tot" col={RED} />
    </svg>
    <div className="formule hl"><F>{w === "m" ? "{p_tot} = {p_A} + {p_B} = " + n2(P(a)) + " + " + n2(P(b)) + " = " + n2(P(a) + P(b)) + " atm" : w === "a" ? "A occupe seul tout le volume : {p_A} = " + n2(P(a)) + " atm, comme dans le mélange" : "B occupe seul tout le volume : {p_B} = " + n2(P(b)) + " atm, comme dans le mélange"}</F></div>
  </Fig>;
}

// ================= CO₂ atmosphère ⇌ océan =================
const MER = [["Mer froide (0 °C)", 0, .0629], ["Mer tempérée (15 °C)", 15, .0375], ["Mer chaude (25 °C)", 25, .0284]];
export function Ocean() {
  const [p, setP] = useState(425), [m, setM] = useState(0); const [, t, H] = MER[m]; const T0 = 273.15 + t;
  const cg = p * 1e-6 / (.08206 * T0), ca = p * 1e-6 * H, K = ca / cg; const Na = Math.round(p / 25), Nw = Math.round(Na * K);
  const pts = useMemo(() => nuage(70), []);
  return <Fig caption="Modèle simplifié, valeurs arrondies : seul l’équilibre CO₂(g) ⇌ CO₂(aq) est représenté. 280 ppm : avant l’ère industrielle ; environ 425 ppm : moyenne de 2025." controls={<><label className="ctl" style={{ flex: "1 1 11rem" }}><span><F>{"{CO2}"}</F> dans l’air : <b>{p} ppm</b></span><input type="range" min={280} max={1000} step={5} value={p} onChange={e => setP(+e.target.value)} aria-label="CO2 dans l’air" /></label>
    <div className="seg wrap" role="group" aria-label="Température de la mer">{MER.map((x, i) => <button key={i} className={m === i ? "on" : ""} onClick={() => setM(i)}>{x[0]}</button>)}</div></>}>
    <svg viewBox="0 0 520 220" role="img" aria-label="Échange de dioxyde de carbone entre l’atmosphère et l’océan">
      <Defs /><rect width={520} height={104} fill="#d6eaf8" opacity={.35} /><path d="M0 104 q32 -12 65 0 t65 0 t65 0 t65 0 t65 0 t65 0 t65 0 t65 0 V220 H0 Z" fill="#2e86c1" opacity={.42} />
      {pts.slice(0, Na).map(([x, y], i) => <circle key={"a" + i} cx={14 + x * 492} cy={12 + y * 74} r={5} fill="#566573" />)}
      {pts.slice(0, Math.min(70, Nw)).map(([x, y], i) => <circle key={"w" + i} cx={14 + ((x + .37) % 1) * 492} cy={122 + y * 86} r={5} fill="#1b4f72" stroke="#fff" strokeWidth={1} />)}
      <CT f="CO2(g)" x={40} y={92} fs={14} fontWeight={700} className="halo" /><CT f="CO2(aq)" x={44} y={208} fs={14} fontWeight={700} className="halo" />
      <path d="M250 82 V130" stroke={BLUE} strokeWidth={3} markerEnd="url(#ahb)" /><path d="M270 130 V82" stroke={RED} strokeWidth={3} markerEnd="url(#ahr)" />
    </svg>
    <div className="formule hl"><F>{"{Kc} = <<[{CO2(aq)}] // [{CO2(g)}]>> = <<" + fmtSig(ca, 2) + " // " + fmtSig(cg, 2) + ">> ≈ " + n2(K, 1)}</F></div>
    <div className="feedback info"><T as="span">{"À " + t + " °C, le quotient reste égal à " + n2(K, 1) + " quelle que soit la teneur en {CO2} de l’air. Si [{CO2(g)}] augmente, [{CO2(aq)}] augmente donc dans la même proportion. " + (m === 0 ? "Dans l’eau froide, {Kc} est plus grande : le {CO2} s’y dissout mieux." : "Compare avec la mer froide : {Kc} dépend de la température.")}</T></div>
  </Fig>;
}

// ================= Ampoule à décanter : diiode entre l’eau et le solvant organique =================
const Funnel = ({ x, col1, col2, h2 = 60, shake }) => { const id = "f" + x; return <g transform={`translate(${x} 0)`}><clipPath id={id}><path d="M-40 60 Q-46 110 -12 158 L-7 196 H7 L12 158 Q46 110 40 60 Q38 40 10 34 V22 H-10 V34 Q-38 40 -40 60 Z" /></clipPath><g clipPath={`url(#${id})`}><rect x={-60} y={64} width={120} height={132} fill={col1} /><rect x={-60} y={196 - h2} width={120} height={h2} fill={col2} /></g><path d="M-40 60 Q-46 110 -12 158 L-7 196 H7 L12 158 Q46 110 40 60 Q38 40 10 34 V22 H-10 V34 Q-38 40 -40 60 Z" fill="none" stroke="var(--text)" strokeWidth={2} /><rect x={-12} y={10} width={24} height={13} rx={3} fill="var(--muted)" /><rect x={-20} y={190} width={40} height={9} rx={3} fill="#c0392b" /><path d="M-5 199 V222 L5 226 V199" fill="none" stroke="var(--text)" strokeWidth={2} /></g>; };
export function Ampoule({ sansRes = false }) {
  const [V, setV] = useState(25); const K = 85.5, n0 = 1.33e-3 * .025; const naq = n0 / (1 + K * V / 25); const mg = naq * 253.8e3; const h2 = 46 + V * .55;
  return <Fig caption="Avant agitation (à gauche), le diiode colore l’eau en jaune-brun. Après agitation (à droite), l’équilibre est atteint : presque tout le diiode est passé dans le solvant organique, qui devient violet." controls={!sansRes && <label className="ctl" style={{ flex: 1 }}><span>Volume de solvant organique : <b>{V} mL</b> (volume d’eau : 25 mL)</span><input type="range" min={5} max={100} step={5} value={V} onChange={e => setV(+e.target.value)} aria-label="Volume de solvant organique" /></label>}>
    <svg viewBox="0 0 460 234" role="img" aria-label="Deux ampoules à décanter, avant et après agitation"><Defs /><Funnel x={110} col1="#d68910" col2="#dfe6e9" h2={h2} /><Funnel x={330} col1="#f7e8b0" col2="#8e2d84" h2={h2} /><path d="M172 110 H262" stroke="var(--muted)" strokeWidth={2.4} markerEnd="url(#ah)" /><text x={217} y={100} textAnchor="middle" fontSize={12.5}>on agite</text><text x={386} y={92} fontSize={12.5}>eau</text><text x={386} y={150} fontSize={12.5}>solvant</text></svg>
    {!sansRes && <div className="tbl-wrap"><table className="adv"><tbody><tr><td><F>{"[{I2(aq)}]"}</F> à l’équilibre</td><td>{fmtSig(naq / .025)} mol/L</td></tr><tr><td><F>{"[{I2(org)}]"}</F> à l’équilibre</td><td>{fmtSig((n0 - naq) / (V / 1000))} mol/L</td></tr><tr><td>Rapport (<F>{"{Kc}"}</F>)</td><td className="hl">85,5</td></tr><tr><td>Masse de diiode restée dans l’eau</td><td className="hl">{fmtSig(mg)} mg</td></tr></tbody></table></div>}
  </Fig>;
}
export const AMPOULE_DEF = {
  vb: [520, 260], fs: 14, alt: "Ampoule à décanter contenant deux phases",
  draw: () => <g transform="translate(0 12)"><Funnel x={250} col1="#f7e8b0" col2="#8e2d84" h2={76} /></g>,
  items: [{ id: "bou", name: "bouchon", p: [250, 28], l: [318, 28], a: "start" }, { id: "aq", name: "phase aqueuse (eau)", p: [262, 100], l: [330, 100], a: "start" }, { id: "org", name: "phase organique (solvant)", p: [256, 160], l: [330, 160], a: "start" }, { id: "rob", name: "robinet", p: [236, 206], l: [180, 206], a: "end" }],
};

// ================= Carrés blancs et bleus : A ⇌ B (activité B2 du manuel) =================
const B1 = [3, 8, 13, 17, 18, 21, 27, 30, 34, 36, 43, 46], B2 = [9, 13, 27, 41], W3 = [9, 21, 27, 38];
const SQ = { 1: new Set(B1), 2: new Set(B2), 3: new Set([...Array(48).keys()].filter(i => !W3.includes(i))) };
const Grid = ({ on, set }) => <div className="sq" style={{ gridTemplateColumns: "repeat(8, 1fr)", width: "9.5rem", borderLeft: "2px solid var(--text)", borderRight: "2px solid var(--text)", borderBottom: "2px solid var(--text)", padding: "10px 3px 3px" }}>{Array.from({ length: 48 }, (_, i) => <i key={i} className={on.has(i) ? "b" : ""} onClick={set ? () => set(i) : undefined} style={set ? { cursor: "pointer" } : undefined} />)}</div>;
export function Carres({ interactif = false }) {
  const [on, setOn] = useState(new Set()); const nb = on.size, na = 48 - nb; const k = na ? nb / na : Infinity;
  return <Fig caption={interactif ? "Clique sur les carrés pour les faire passer de A (blanc) à B (bleu), jusqu’à obtenir Kc = 3." : "Trois systèmes à l’équilibre dynamique A(g) ⇌ B(g), chacun de volume 1 L. Un carré blanc = 0,1 mol de A ; un carré bleu = 0,1 mol de B (48 carrés par système)."}>
    {interactif ? <div className="row" style={{ alignItems: "flex-start", gap: "1.2rem" }}><Grid on={on} set={i => setOn(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; })} /><div className="stack" style={{ gap: ".35rem" }}><span><F>{"[A] = " + n2(na / 10, 1) + " mol/L"}</F></span><span><F>{"[B] = " + n2(nb / 10, 1) + " mol/L"}</F></span><span className="bigval"><F>{"{Kc} = "}</F>{isFinite(k) ? n2(k) : "—"}</span>{Math.abs(k - 3) < .001 && <span className="tag ok">Kc = 3 : système 4 trouvé !</span>}<button className="btn small" onClick={() => setOn(new Set())}><Icon n="reset" />Effacer</button></div></div>
      : <div className="row" style={{ gap: "1.4rem", justifyContent: "center" }}>{[1, 2, 3].map(s => <div key={s} className="stack" style={{ gap: ".25rem", alignItems: "center" }}><Grid on={SQ[s]} /><b>{s}</b></div>)}</div>}
  </Fig>;
}
