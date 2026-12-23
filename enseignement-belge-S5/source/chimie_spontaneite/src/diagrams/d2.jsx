import React, { useState } from "react";
import { Fig, Defs, CT } from "./common.jsx";
import { T, F } from "../ui.jsx";

const RED = "#c0392b", BLUE = "#2e86c1";

// ================= Diagramme d’enthalpie interactif (manuel p. 143) =================
const PRESETS = {
  libre: { t: "Libre", r: "Réactifs", p: "Produits" },
  exo1: { t: "Exp. 1 (exo)", r: "{2NaOH} + {H2SO4}", p: "{Na2SO4} + {2H2O}", hp: -55 },
  zn: { t: "{Zn} + {HCl}", r: "{Zn} + {2HCl}", p: "{ZnCl2} + {H2}", hp: -70 },
  endo4: { t: "Exp. 4 (endo)", r: "{NaHCO3} + {CH3COOH}", p: "{CH3COONa} + {CO2} + {H2O}", hp: 30 },
  endo5: { t: "Exp. 5 (endo)", r: "{Ba(OH)2·8H2O} + {2NH4SCN}", p: "{2NH3} + {Ba(SCN)2} + {10H2O}", hp: 60 },
};
function Side({ s, x, y, fs = 13 }) {
  const parts = s.split(/\s+\+\s+/);
  const w = q => q.replace(/[{}^()·]/g, "").length * fs * .6 + 4;
  const widths = parts.map(w); const tot = widths.reduce((a, b) => a + b, 0) + (parts.length - 1) * fs * 1.3;
  let cx = x - tot / 2;
  const out = [];
  parts.forEach((q, k) => {
    if (k) { out.push(<text key={"p" + k} x={cx + fs * .65} y={y} fontSize={fs} textAnchor="middle">+</text>); cx += fs * 1.3; }
    if (/^\{.*\}$/.test(q)) out.push(<CT key={k} f={q.slice(1, -1)} x={cx + widths[k] / 2} y={y} fs={fs} fontWeight={600} />);
    else out.push(<text key={k} x={cx + widths[k] / 2} y={y} fontSize={fs} textAnchor="middle" fontWeight={600}>{q}</text>);
    cx += widths[k];
  });
  return <g>{out}</g>;
}
export function Enthalpie({ cas = "libre" }) {
  const [pre, setPre] = useState(cas);
  const P = PRESETS[pre];
  const [hp, setHp] = useState(PRESETS[cas].hp ?? -60);
  const val = P.hp != null ? P.hp : hp;
  const yR = 150, yP = 150 - val * 1.3;
  const exo = val < 0, nul = val === 0;
  const col = exo ? RED : BLUE;
  return <Fig controls={<>
    <div className="seg wrap" role="group" aria-label="Exemple">{Object.entries(PRESETS).map(([k, v]) => <button key={k} className={pre === k ? "on" : ""} onClick={() => setPre(k)}><F>{v.t}</F></button>)}</div>
    {pre === "libre" && <label className="row small">Enthalpie des produits <input type="range" min={-90} max={90} step={5} value={hp} onChange={e => setHp(+e.target.value)} aria-label="Enthalpie des produits" /></label>}
  </>} caption="Diagramme d’enthalpie : plus un système est bas sur l’axe de l’enthalpie, plus il est stable. ΔH = H(produits) − H(réactifs).">
    <svg viewBox="0 0 600 300" role="img" aria-label="Diagramme d’enthalpie">
      <Defs />
      <defs><marker id="mh" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={col} /></marker></defs>
      {/* flèche de stabilité */}
      <path d="M50 40 V250" stroke="var(--muted)" strokeWidth={14} opacity={.18} />
      <path d="M50 236 l-16 -22 h32 z" fill="var(--muted)" opacity={.35} />
      <text x={50} y={278} textAnchor="middle" fontSize={12} fontWeight={700} className="axis">STABILITÉ</text>
      {/* axe */}
      <line x1={130} y1={275} x2={130} y2={22} stroke="var(--text)" strokeWidth={1.8} markerEnd="url(#ahk)" />
      <text x={138} y={24} fontSize={13} fontWeight={700}>ENTHALPIE (H)</text>
      {/* niveaux */}
      <line x1={150} x2={330} y1={yR} y2={yR} stroke="var(--text)" strokeWidth={3} />
      <Side s={P.r} x={240} y={yR - 10} fs={pre === "endo5" ? 11.5 : 13} />
      <text x={122} y={yR + 5} textAnchor="end" fontSize={13} fontWeight={700}>H<tspan fontSize={9} dy={3}>R</tspan></text>
      <line x1={330} x2={540} y1={yP} y2={yP} stroke={col} strokeWidth={3} style={{ transition: "all .5s" }} />
      <Side s={P.p} x={435} y={yP + (exo ? 22 : -10)} fs={pre === "endo5" ? 11.5 : 13} />
      <text x={122} y={yP + 5} textAnchor="end" fontSize={13} fontWeight={700} fill={col} style={{ fill: col, transition: "all .5s" }}>H<tspan fontSize={9} dy={3}>P</tspan></text>
      <line x1={130} x2={150} y1={yP} y2={yP} stroke={col} strokeDasharray="3 3" />
      {!nul && <line x1={330} y1={yR} x2={330} y2={yP + (exo ? -2 : 2)} stroke={col} strokeWidth={2.5} markerEnd="url(#mh)" style={{ transition: "all .5s" }} />}
      <text x={318} y={(yR + yP) / 2 + 5} textAnchor="end" fontSize={15} fontWeight={700} fill={col} className="halo" style={{ fill: col }}>{nul ? "ΔH = 0" : exo ? "ΔH < 0" : "ΔH > 0"}</text>
    </svg>
    <div className={"feedback " + (exo ? "ok" : nul ? "info" : "ko")}><T as="span">{nul ? "Les produits ont la même enthalpie que les réactifs : le facteur énergétique ne favorise aucun sens." : exo ? "Exothermique (ΔH < 0) : les produits ont une enthalpie plus faible, ils contiennent moins d’énergie et sont **plus stables** que les réactifs. Le facteur énergétique **favorise** la réaction." : "Endothermique (ΔH > 0) : les produits ont une enthalpie plus grande, ils sont **moins stables** que les réactifs. Le facteur énergétique **défavorise** la réaction : pour qu’elle soit spontanée, il faut un autre facteur."}</T></div>
  </Fig>;
}

// ---------- schéma à légender : diagramme d’enthalpie d’une réaction exothermique ----------
export const DIAG_ENTH = {
  vb: [640, 300], alt: "Diagramme d’enthalpie d’une réaction exothermique", fs: 13.5,
  draw: () => <g>
    <Defs />
    <path d="M40 50 V240" stroke="var(--muted)" strokeWidth={14} opacity={.18} /><path d="M40 228 l-16 -22 h32 z" fill="var(--muted)" opacity={.35} />
    <line x1={240} y1={275} x2={240} y2={30} stroke="var(--text)" strokeWidth={1.8} markerEnd="url(#ahk)" />
    <line x1={260} x2={420} y1={100} y2={100} stroke="var(--text)" strokeWidth={3} />
    <line x1={420} x2={590} y1={220} y2={220} stroke={RED} strokeWidth={3} />
    <line x1={420} y1={100} x2={420} y2={216} stroke={RED} strokeWidth={2.5} markerEnd="url(#ahr)" />
    <line x1={240} x2={260} y1={220} y2={220} stroke={RED} strokeDasharray="3 3" />
  </g>,
  items: [
    { id: "axe", name: "axe de l’enthalpie", p: [240, 45], l: [300, 35], a: "start" },
    { id: "reactifs", name: "réactifs", p: [340, 100], l: [340, 72], a: "middle" },
    { id: "produits", name: "produits", p: [505, 220], l: [505, 252], a: "middle" },
    { id: "dh", name: "ΔH < 0", p: [420, 160], l: [470, 150], a: "start" },
    { id: "hr", name: "enthalpie des réactifs", p: [240, 100], l: [225, 115], a: "end" },
    { id: "hp", name: "enthalpie des produits", p: [240, 220], l: [225, 205], a: "end" },
    { id: "stab", name: "stabilité croissante", p: [40, 200], l: [70, 285], a: "start" },
  ],
};
