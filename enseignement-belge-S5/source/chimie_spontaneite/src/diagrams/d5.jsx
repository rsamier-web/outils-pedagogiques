import React, { useState } from "react";
import { Fig, StepNav, useStep, Defs, CT } from "./common.jsx";
import { T, F } from "../ui.jsx";

// ================= Le procédé Solvay (manuel p. 149-150) =================
// Chaque terme : [coefficient (1 = rien), formule, état, étiquette de recyclage]
const COL = { co2: "#e67e22", nh3: "#27ae60", h2o: "#2e86c1", nh4cl: "#b7950b", nahco3: "#16a085", cao: "#8e44ad" };
const EQS = [
  { n: 1, mult: 1, L: [[1, "CaCO3", "s"]], R: [[1, "CaO", "s", "cao"], [1, "CO2", "g", "co2"]], t: "Calcination du calcaire (vers 1000 °C)", d: "Dans un four à chaux, le calcaire {CaCO3} est chauffé très fort : il se décompose en chaux vive {CaO} et en dioxyde de carbone (« gaz carbonique »)." },
  { n: 2, mult: 2, L: [[1, "NaCl", "aq"], [1, "CO2", "g", "co2"], [1, "NH3", "g", "nh3"], [1, "H2O", "l", "h2o"]], R: [[1, "NaHCO3", "s", "nahco3"], [1, "NH4Cl", "aq", "nh4cl"]], t: "Carbonatation (vers 0 °C)", d: "Le {CO2} et l’ammoniac barbotent dans une solution de chlorure de sodium (saumure) : l’hydrogénocarbonate de sodium, peu soluble au froid, précipite ; il reste du chlorure d’ammonium en solution." },
  { n: 3, mult: 1, L: [[1, "CaO", "s", "cao"], [2, "NH4Cl", "aq", "nh4cl"]], R: [[2, "NH3", "g", "nh3"], [1, "CaCl2", "aq"], [1, "H2O", "l", "h2o"]], t: "Régénération de l’ammoniac (vers 100 °C)", d: "La chaux vive réagit avec le chlorure d’ammonium : l’ammoniac est récupéré et renvoyé à l’étape 2 ; il reste du chlorure de calcium, un sous-produit." },
  { n: 4, mult: 1, L: [[2, "NaHCO3", "s", "nahco3"]], R: [[1, "Na2CO3", "s"], [1, "CO2", "g", "co2"], [1, "H2O", "l", "h2o"]], t: "Calcination de l’hydrogénocarbonate (vers 300 °C)", d: "L’hydrogénocarbonate de sodium est chauffé : on obtient le carbonate de sodium recherché ; le {CO2} est renvoyé à l’étape 2." },
];
const termTxt = ([c, f, s], m) => { const k = c * m; return (k === 1 ? "" : k) + f + "(" + s + ")"; };
function Line({ e, y, on, bilan, fs = 14 }) {
  const m = bilan ? e.mult : 1;
  const items = []; e.L.forEach((x, k) => { if (k) items.push("+"); items.push(x); }); items.push("->"); e.R.forEach((x, k) => { if (k) items.push("+"); items.push(x); });
  const wOf = it => it === "+" ? fs * 1.1 : it === "->" ? fs * 2.6 : termTxt(it, m).replace(/[()]/g, "").length * fs * .55 + 10;
  const tot = items.reduce((a, it) => a + wOf(it), 0); let cx = 330 - tot / 2;
  return <g opacity={on ? 1 : .32}>
    {items.map((it, k) => { const w = wOf(it); const x0 = cx; cx += w; const mid = x0 + w / 2;
      if (it === "+") return <text key={k} x={mid} y={y} fontSize={fs} textAnchor="middle">+</text>;
      if (it === "->") return <line key={k} x1={x0 + 6} y1={y - fs * .32} x2={x0 + w - 6} y2={y - fs * .32} stroke="var(--text)" strokeWidth={1.6} markerEnd="url(#ahk)" />;
      const col = it[3] ? COL[it[3]] : "var(--text)";
      return <g key={k}><CT f={termTxt(it, m)} x={mid} y={y} fs={fs} fontWeight={it[3] ? 700 : 400} style={{ fill: col }} />
        {bilan && it[3] && <line x1={x0 + 3} x2={x0 + w - 3} y1={y - fs * .3} y2={y - fs * .3} stroke={col} strokeWidth={2} />}</g>; })}
    <text x={640} y={y} textAnchor="end" fontSize={12} className="axis">({e.n}){bilan && e.mult > 1 ? " × " + e.mult : ""}</text>
  </g>;
}
export function Solvay() {
  const STEPS = [...EQS.map(e => ({ t: "Étape " + e.n + " · " + e.t, d: e.d })), { t: "Le bilan", d: "On additionne les quatre équations (l’équation 2 deux fois). Les substances qui apparaissent des deux côtés (en couleur) se simplifient : elles sont recyclées. Il reste {CaCO3(s)} + 2 {NaCl(aq)} → {Na2CO3(s)} + {CaCl2(aq)}." }];
  const [i, setI] = useStep(STEPS.length);
  const bilan = i === 4;
  return <Fig caption="Les quatre réactions du procédé Solvay. Les substances en couleur sont produites par une étape et consommées par une autre : elles sont recyclées.">
    <svg viewBox="0 0 650 290" role="img" aria-label="Équations du procédé Solvay">
      <Defs />
      {EQS.map((e, k) => <Line key={k} e={e} y={40 + k * 46} on={bilan || i === k} bilan={bilan} fs={bilan ? 13 : 14} />)}
      {bilan && <g>
        <line x1={20} x2={630} y1={222} y2={222} stroke="var(--text)" strokeWidth={1.5} />
        <text x={330} y={255} textAnchor="middle" fontSize={16} fontWeight={700}><tspan>bilan : </tspan></text>
        <CT f="2NaCl(aq)" x={250} y={278} fs={16} fontWeight={700} /><text x={300} y={278} fontSize={16} textAnchor="middle">+</text><CT f="CaCO3(s)" x={345} y={278} fs={16} fontWeight={700} />
        <line x1={385} y1={273} x2={425} y2={273} stroke="var(--text)" strokeWidth={1.8} markerEnd="url(#ahk)" />
        <CT f="Na2CO3(s)" x={475} y={278} fs={16} fontWeight={700} /><text x={523} y={278} fontSize={16} textAnchor="middle">+</text><CT f="CaCl2(aq)" x={570} y={278} fs={16} fontWeight={700} />
      </g>}
    </svg>
    <StepNav i={i} set={setI} steps={STEPS} />
  </Fig>;
}

// ---------- schéma à légender : l’installation Solvay (simplifiée d’après le manuel p. 150) ----------
export const SOLVAY_USINE = {
  vb: [800, 380], alt: "Schéma simplifié d’une installation Solvay", fs: 12.5,
  draw: () => <g>
    <Defs />
    {/* four à chaux (1) */}
    <path d="M120 140 H250 V210 L210 260 V320 H160 V260 L120 210 Z" fill="var(--alt)" stroke="var(--muted)" strokeWidth={2} />
    <text x={185} y={190} textAnchor="middle" fontSize={13} fontWeight={700}>(1) 1000 °C</text>
    {/* tour de carbonatation (2) */}
    <rect x={400} y={90} width={110} height={110} rx={6} fill="rgba(170,205,235,.35)" stroke="var(--muted)" strokeWidth={2} />
    <text x={455} y={130} textAnchor="middle" fontSize={13} fontWeight={700}>(2) 0 °C</text>
    {/* four (4) */}
    <rect x={400} y={240} width={110} height={70} rx={6} fill="var(--alt)" stroke="var(--muted)" strokeWidth={2} />
    <text x={455} y={270} textAnchor="middle" fontSize={13} fontWeight={700}>(4) 300 °C</text>
    {/* réacteur (3) */}
    <rect x={640} y={90} width={110} height={110} rx={6} fill="rgba(240,230,200,.4)" stroke="var(--muted)" strokeWidth={2} />
    <text x={695} y={130} textAnchor="middle" fontSize={13} fontWeight={700}>(3) 100 °C</text>
    {/* flux */}
    <path d="M70 175 H118" stroke="var(--muted)" strokeWidth={2.5} markerEnd="url(#ah)" />
    <path d="M250 175 H398" stroke="#e67e22" strokeWidth={2.5} markerEnd="url(#aho)" fill="none" />
    <path d="M455 50 V88" stroke="var(--muted)" strokeWidth={2.5} markerEnd="url(#ah)" />
    <path d="M455 200 V238" stroke="#16a085" strokeWidth={2.5} markerEnd="url(#ah)" />
    <path d="M512 150 H638" stroke="#b7950b" strokeWidth={2.5} markerEnd="url(#ah)" />
    <path d="M638 105 H512" stroke="#27ae60" strokeWidth={2.5} markerEnd="url(#ahg)" />
    <path d="M400 280 H340 V188 H398" stroke="#e67e22" strokeWidth={2.5} fill="none" markerEnd="url(#aho)" strokeDasharray="6 4" />
    <path d="M185 320 V362 H700 V202" stroke="#8e44ad" strokeWidth={2.5} fill="none" markerEnd="url(#ahv)" />
    <path d="M455 310 V340" stroke="var(--text)" strokeWidth={2.5} markerEnd="url(#ahk)" />
    <path d="M750 110 H792" stroke="var(--text)" strokeWidth={2.5} markerEnd="url(#ahk)" />
  </g>,
  items: [
    { id: "four", name: "four à chaux", p: [165, 245], l: [100, 238], a: "end" },
    { id: "caco3", name: "calcaire CaCO₃ (matière première)", p: [88, 175], l: [10, 125], a: "start" },
    { id: "nacl", name: "saumure NaCl (matière première)", p: [455, 60], l: [470, 45], a: "start" },
    { id: "tour", name: "tour de carbonatation", p: [430, 175], l: [380, 78], a: "end" },
    { id: "co2", name: "CO₂ envoyé à la tour", p: [300, 175], l: [322, 160], a: "middle" },
    { id: "nh3", name: "ammoniac recyclé", p: [575, 105], l: [575, 82], a: "middle" },
    { id: "nh4cl", name: "chlorure d’ammonium", p: [575, 150], l: [575, 178], a: "middle" },
    { id: "nahco3", name: "NaHCO₃ précipité", p: [455, 220], l: [470, 225], a: "start" },
    { id: "na2co3", name: "produit : Na₂CO₃", p: [455, 330], l: [470, 342], a: "start" },
    { id: "cao", name: "chaux vive CaO", p: [300, 362], l: [300, 352], a: "middle" },
    { id: "cacl2", name: "sous-produit : CaCl₂", p: [775, 110], l: [790, 75], a: "end" },
  ],
};
