import React, { useState, useEffect, useRef } from "react";
import { Fig, StepNav, useStep, Defs, CT } from "./common.jsx";
import { T, F, Icon } from "../ui.jsx";
import { Species, sideW } from "./d3.jsx";
import { byId, sumGas, dng, fmtN, verdict } from "../content/reactions.js";

const BLUE = "#2e86c1", RED = "#c0392b", GREEN = "#27ae60", ORANGE = "#e67e22", VIOLET = "#8e44ad";

// Équation centrée (formules avec états)
function EqLine({ r, y = 40, w = 640, arrow = "→", maxFs = 16 }) {
  let fs = maxFs; while (fs > 9 && sideW(r.R, fs) + sideW(r.P, fs) + 70 > w - 20) fs -= .5;
  const wl = sideW(r.R, fs), wr = sideW(r.P, fs); const x0 = (w - (wl + wr + 70)) / 2; const ay = y - fs * .32;
  return <g>
    <Species list={r.R} x={x0} y={y} fs={fs} />
    {arrow === "⇌" ? <g><path d={`M${x0 + wl + 15} ${ay - 4} H${x0 + wl + 53} l-6 -5`} fill="none" stroke="var(--text)" strokeWidth={1.6} /><path d={`M${x0 + wl + 55} ${ay + 4} H${x0 + wl + 17} l6 5`} fill="none" stroke="var(--text)" strokeWidth={1.6} /></g>
      : arrow === "?" ? <text x={x0 + wl + 35} y={y} textAnchor="middle" fontSize={fs * 1.1} fontWeight={700}>…</text>
        : <line x1={x0 + wl + 15} y1={ay} x2={x0 + wl + 55} y2={ay} stroke="var(--text)" strokeWidth={1.8} markerEnd="url(#ahk)" />}
    <Species list={r.P} x={x0 + wl + 70} y={y} fs={fs} />
  </g>;
}

// ================= Les quatre cas possibles (manuel p. 145) =================
const CASES = {
  "<0|>0": { k: "complete", t: "Les deux facteurs favorisent la réaction directe : la réaction est **complète** (irréversible).", ex: "{Mg(s)} + 2 {HCl(aq)} → {MgCl2(aq)} + {H2(g)}" },
  "<0|<0": { k: "incomplete", t: "L’énergie favorise la réaction directe, le désordre favorise la réaction inverse : la réaction est **incomplète** (réversible) et aboutit à un **état d’équilibre dynamique**.", ex: "{N2(g)} + 3 {H2(g)} ⇌ 2 {NH3(g)}" },
  ">0|>0": { k: "incomplete", t: "L’énergie favorise la réaction inverse, le désordre favorise la réaction directe : la réaction est **incomplète** (réversible) et aboutit à un **état d’équilibre dynamique**.", ex: "{Ba(OH)2·8H2O(s)} + 2 {NH4SCN(s)} ⇌ 2 {NH3(g)} + {Ba(SCN)2(aq)} + 10 {H2O(l)}" },
  ">0|<0": { k: "nonlieu", t: "Les deux facteurs défavorisent la réaction directe : **la réaction directe n’a pas lieu spontanément**.", ex: "2 {H2O(l)} + {O2(g)} → 2 {H2O2(l)} : n’a pas lieu" },
};
export function QuatreCas() {
  const [dh, setDh] = useState(null), [dn, setDn] = useState(null);
  const key = dh && dn ? dh + "|" + dn : null; const C = key && CASES[key];
  const rowY = { complete: 70, incomplete: 160, nonlieu: 250 };
  const nodeY = { dh: { ">0": 120, "<0": 200 }, dn: { ">0": 120, "<0": 200 } };
  // chemins du manuel : ΔH<0 & Δn>0 → complète ; un favorable → incomplète ; ΔH>0 & Δn<0 → n’a pas lieu
  const paths = [["<0", ">0"], ["<0", "<0"], [">0", ">0"], [">0", "<0"]];
  const target = (a, b) => CASES[a + "|" + b].k;
  return <Fig controls={<>
    <div className="seg" role="group" aria-label="Facteur énergétique"><span className="small" style={{ padding: ".3rem .5rem" }}>ΔH</span>{["<0", ">0"].map(v => <button key={v} className={dh === v ? "on" : ""} onClick={() => setDh(v)}>{v === "<0" ? "< 0 (exo)" : "> 0 (endo)"}</button>)}</div>
    <div className="seg" role="group" aria-label="Facteur de désordre"><span className="small" style={{ padding: ".3rem .5rem" }}>Δn(g)</span>{[">0", "<0"].map(v => <button key={v} className={dn === v ? "on" : ""} onClick={() => setDn(v)}>{v === ">0" ? "> 0 (désordre ↑)" : "< 0 (désordre ↓)"}</button>)}</div>
  </>} caption="Les quatre cas possibles : choisis le signe de ΔH puis celui de Δn(g), et suis le chemin.">
    <svg viewBox="0 0 640 300" role="img" aria-label="Tableau des quatre cas">
      <text x={70} y={30} textAnchor="middle" fontSize={13} fontWeight={700}>Facteur énergétique</text>
      <text x={230} y={30} textAnchor="middle" fontSize={13} fontWeight={700}>Facteur de désordre</text>
      <text x={500} y={30} textAnchor="middle" fontSize={13} fontWeight={700}>Type de réaction</text>
      {paths.map(([a, b], k) => { const on = dh === a && dn === b; const y1 = nodeY.dh[a], y2 = nodeY.dn[b], y3 = rowY[target(a, b)];
        return <g key={k} opacity={key && !on ? .18 : 1}>
          <path d={`M110 ${y1} L190 ${y2}`} stroke={a === "<0" ? RED : BLUE} strokeWidth={on ? 4 : 2} fill="none" />
          <path d={`M270 ${y2} L370 ${y3}`} stroke={on ? "var(--text)" : "var(--muted)"} strokeWidth={on ? 4 : 2} fill="none" markerEnd="url(#ahk)" />
        </g>; })}
      {["<0", ">0"].map(v => <g key={v} opacity={dh && dh !== v ? .35 : 1}><ellipse cx={70} cy={nodeY.dh[v]} rx={42} ry={20} fill="var(--view)" stroke={v === "<0" ? RED : BLUE} strokeWidth={2} /><text x={70} y={nodeY.dh[v] + 5} textAnchor="middle" fontSize={15} fontWeight={700}>ΔH {v[0]} 0</text></g>)}
      {[">0", "<0"].map(v => <g key={v} opacity={dn && dn !== v ? .35 : 1}><ellipse cx={230} cy={nodeY.dn[v]} rx={42} ry={20} fill="var(--view)" stroke={VIOLET} strokeWidth={2} /><CT f={"Δn(g)"} x={218} y={nodeY.dn[v] + 5} fs={15} fontWeight={700} /><text x={246} y={nodeY.dn[v] + 5} fontSize={15} fontWeight={700}>{v[0]} 0</text></g>)}
      {[["complete", "COMPLÈTE (irréversible)", GREEN, "→"], ["incomplete", "INCOMPLÈTE (réversible)", ORANGE, "⇌ équilibre"], ["nonlieu", "N’A PAS LIEU spontanément", RED, "réaction directe"]].map(([k, lab, col, sym]) => {
        const on = C && C.k === k; return <g key={k} opacity={C && !on ? .35 : 1}>
          <rect x={380} y={rowY[k] - 26} width={250} height={52} rx={6} fill={on ? "var(--accent-bg)" : "var(--view)"} stroke={col} strokeWidth={on ? 3 : 1.6} />
          <text x={505} y={rowY[k] - 3} textAnchor="middle" fontSize={14} fontWeight={700} fill={col} style={{ fill: col }}>{lab}</text>
          <text x={505} y={rowY[k] + 16} textAnchor="middle" fontSize={12.5} className="axis">{sym}</text>
        </g>; })}
    </svg>
    {C ? <div className={"feedback " + (C.k === "complete" ? "ok" : C.k === "nonlieu" ? "ko" : "info")}><T as="span">{C.t + " Exemple : " + C.ex}</T></div> : <div className="feedback info">Choisis un signe pour ΔH et un signe pour Δn(g).</div>}
  </Fig>;
}

// ================= L’eau en système isolé : compromis entre stabilité et désordre =================
const rnd = k => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };
export function EauEq() {
  const [mode, setMode] = useState("both");
  const [t, setT] = useState(0);
  useEffect(() => { let raf, last = performance.now(); const f = now => { setT(x => x + Math.min(50, now - last) / 1000); last = now; raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, []);
  const level = mode === "stab" ? .5 : mode === "des" ? 0 : .36;
  const nGas = mode === "stab" ? 0 : mode === "des" ? 22 : 9;
  const top = 92, bottom = 262; const ly = bottom - level * (bottom - top);
  const gas = Array.from({ length: nGas }, (_, k) => { const vx = 30 + rnd(k) * 40, vy = 25 + rnd(k + 7) * 40; const W = 120, H = Math.max(40, ly - top - 20); const px = (rnd(k + 2) * 300 + t * vx) % (2 * W), py = (rnd(k + 4) * 300 + t * vy) % (2 * H); return [260 + (px < W ? px : 2 * W - px), top + 12 + (py < H ? py : 2 * H - py)]; });
  const cross = mode === "both" ? [0, 1, 2].map(k => { const ph = (t * .5 + k / 3) % 1; const up = k % 2 === 0; return [290 + k * 35, up ? ly + 10 - ph * 50 : ly - 40 + ph * 50, up]; }) : [];
  const M = {
    stab: "Si seule la tendance à la **stabilité** (énergie) agissait : toute la vapeur se condenserait, car {H2O(g)} → {H2O(l)} est exothermique (ΔH < 0).",
    des: "Si seule la tendance au **désordre** agissait : toute l’eau s’évaporerait, car {H2O(l)} → {H2O(g)} augmente le nombre de moles de gaz ({Δn(g)} = +1).",
    both: "Les deux tendances agissent en même temps : un **compromis** s’établit. Dans le flacon fermé, de l’eau s’évapore et de la vapeur se condense sans arrêt, à la même vitesse : c’est un **état d’équilibre dynamique** {H2O(l)} ⇌ {H2O(g)}.",
  };
  return <Fig controls={<div className="seg wrap" role="group" aria-label="Tendance">{[["stab", "Seulement la stabilité"], ["des", "Seulement le désordre"], ["both", "Les deux : compromis"]].map(([k, lab]) => <button key={k} className={mode === k ? "on" : ""} onClick={() => setMode(k)}>{lab}</button>)}</div>}
    caption="Un flacon bouché (système isolé) contenant de l’eau. Compare ce qui se passerait si une seule tendance agissait.">
    <svg viewBox="0 0 640 290" role="img" aria-label="Eau liquide et vapeur dans un flacon fermé">
      <Defs />
      <path d="M300 50 V92 L230 262 H450 L380 92 V50" fill="rgba(240,243,245,.35)" stroke="var(--muted)" strokeWidth={2.2} />
      <rect x={292} y={34} width={96} height={22} rx={3} fill="#4d545b" />
      <clipPath id="eauclip"><path d="M300 50 V92 L230 262 H450 L380 92 V50 Z" /></clipPath>
      <g clipPath="url(#eauclip)"><rect x={220} y={ly} width={240} height={300} fill="rgba(93,173,226,.55)" style={{ transition: "y .8s" }} /></g>
      {gas.map(([x, y], k) => <g key={k}><circle cx={x} cy={y} r={6} fill="#aed6f1" stroke="#1f4e79" /></g>)}
      {cross.map(([x, y, up], k) => <g key={"c" + k}><circle cx={x} cy={y} r={6} fill={up ? "#f5b041" : "#58d68d"} stroke="#1f4e79" /></g>)}
      {level > 0 && <CT f="H2O(l)" x={500} y={Math.min(250, ly + 30)} fs={14} />}
      {nGas > 0 && <CT f="H2O(g)" x={520} y={120} fs={14} />}
      <g transform="translate(60 80)">
        <rect x={0} y={0} width={130} height={56} rx={6} fill="var(--view)" stroke={RED} strokeWidth={mode !== "des" ? 2.5 : 1} opacity={mode === "des" ? .35 : 1} />
        <text x={65} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={RED} style={{ fill: RED }}>stabilité</text>
        <text x={65} y={42} textAnchor="middle" fontSize={11.5}>gaz → liquide (ΔH {"<"} 0)</text>
        <rect x={0} y={90} width={130} height={56} rx={6} fill="var(--view)" stroke={VIOLET} strokeWidth={mode !== "stab" ? 2.5 : 1} opacity={mode === "stab" ? .35 : 1} />
        <text x={65} y={112} textAnchor="middle" fontSize={13} fontWeight={700} fill={VIOLET} style={{ fill: VIOLET }}>désordre</text>
        <text x={65} y={132} textAnchor="middle" fontSize={11.5}>liquide → gaz (Δn = +1)</text>
      </g>
      {mode === "both" && <g><text x={580} y={190} textAnchor="middle" fontSize={22}>⇌</text><text x={580} y={212} textAnchor="middle" fontSize={11} className="axis">équilibre</text></g>}
    </svg>
    <div className={"feedback " + (mode === "both" ? "ok" : "info")}><T as="span">{M[mode]}</T></div>
  </Fig>;
}

// ================= Compétition entre les deux facteurs (méthode pas à pas) =================
const BAL = { mg: "Mg + HCl", nh3: "Synthèse de NH₃", baoh2: "Exp. 5", h2o2: "H₂O + O₂", cac2: "CaC₂ + H₂O", kmno4: "KMnO₄ + HCl", na2co3: "CaCO₃ + NaCl", vap: "Eau l → g" };
export function Balance({ cas: cas0 = "mg", choix = true }) {
  const [cas, setCas] = useState(cas0);
  const r = byId(cas); const V = verdict(r);
  const STEPS = [
    { t: "L’équation et ΔH", d: "J’écris l’équation (sans flèche définitive) et je note le signe de ΔH donné." },
    { t: "Le facteur énergétique", d: "ΔH < 0 (exothermique) : il pousse vers la réaction **directe** (→). ΔH > 0 (endothermique) : il pousse vers la réaction **inverse** (←)." },
    { t: "Le facteur de désordre", d: "Je calcule {Δn(g)}. Positif : il pousse vers la réaction **directe**. Négatif : vers la réaction **inverse**." },
    { t: "Je conclus", d: "Deux flèches vers la droite : complète (→). Flèches opposées : incomplète, équilibre (⇌). Deux flèches vers la gauche : la réaction directe n’a pas lieu." },
  ];
  const [i, setI] = useStep(STEPS.length);
  const eDir = V.exo ? 1 : -1, dDir = V.d > 0 ? 1 : V.d < 0 ? -1 : 0;
  const Arrow = ({ y, dir, col, lab, sub }) => <g>
    <rect x={150} y={y - 22} width={340} height={44} rx={6} fill="var(--alt)" stroke="var(--border-soft)" />
    <line x1={320} y1={y - 22} x2={320} y2={y + 22} stroke="var(--border)" strokeDasharray="3 3" />
    {dir !== 0 ? <path d={dir > 0 ? `M330 ${y} H460 l-14 -10 M460 ${y} l-14 10` : `M310 ${y} H180 l14 -10 M180 ${y} l14 10`} stroke={col} strokeWidth={6} fill="none" strokeLinecap="round" /> : <text x={320} y={y + 5} textAnchor="middle" fontSize={13} fontWeight={700} className="axis">aucune poussée</text>}
    <text x={140} y={y - 2} textAnchor="end" fontSize={13} fontWeight={700} fill={col} style={{ fill: col }}>{lab}</text>
    <text x={140} y={y + 15} textAnchor="end" fontSize={11.5} className="axis">{sub}</text>
    <text x={500} y={y + 5} fontSize={12} className="axis">{dir > 0 ? "→ directe" : dir < 0 ? "← inverse" : ""}</text>
  </g>;
  const res = V.type === "complete" ? ["COMPLÈTE : →", GREEN] : V.type === "incomplete" ? ["INCOMPLÈTE : ⇌ (équilibre dynamique)", ORANGE] : V.type === "nonlieu" ? ["N’A PAS LIEU spontanément", RED] : ["cas limite : on ne peut pas conclure", "var(--muted)"];
  return <Fig controls={choix ? <div className="seg wrap" role="group" aria-label="Réaction">{Object.entries(BAL).map(([k, lab]) => <button key={k} className={cas === k ? "on" : ""} onClick={() => { setCas(k); setI(0); }}>{lab}</button>)}</div> : null}
    caption={r.nom + " : la compétition entre le facteur énergétique et le facteur de désordre."}>
    <svg viewBox="0 0 640 300" role="img" aria-label="Compétition entre les deux facteurs">
      <Defs />
      <EqLine r={r} y={40} arrow={i >= 3 ? (V.arrow || "?") : "?"} />
      <text x={320} y={72} textAnchor="middle" fontSize={14} fontWeight={700} fill={V.exo ? RED : BLUE} style={{ fill: V.exo ? RED : BLUE }}>ΔH {r.dH[0]} 0 ({V.exo ? "exothermique" : "endothermique"})</text>
      {i >= 1 && <Arrow y={120} dir={eDir} col={V.exo ? RED : BLUE} lab="énergie" sub={"ΔH " + r.dH[0] + " 0"} />}
      {i >= 2 && <Arrow y={180} dir={dDir} col={VIOLET} lab="désordre" sub={"Δn(g) = " + fmtN(sumGas(r.P)) + " − " + fmtN(sumGas(r.R)) + " = " + fmtN(V.d)} />}
      {i >= 3 && <g><rect x={150} y={225} width={340} height={46} rx={6} fill="var(--view)" stroke={res[1]} strokeWidth={2.5} /><text x={320} y={254} textAnchor="middle" fontSize={15} fontWeight={700} fill={res[1]} style={{ fill: res[1] }}>{res[0]}</text></g>}
    </svg>
    <StepNav i={i} set={setI} steps={STEPS} />
  </Fig>;
}

// ================= Arbre de décision : spontanée ? puis quel type ? =================
export function Arbre() {
  const [a, setA] = useState(null), [b, setB] = useState(null);
  const box = (x, y, w, h, txt, col, on, k) => <g key={k} opacity={on ? 1 : .3}><rect x={x} y={y} width={w} height={h} rx={6} fill="var(--view)" stroke={col} strokeWidth={on ? 2.5 : 1.2} />{txt.split("\n").map((l, j, arr) => <text key={j} x={x + w / 2} y={y + h / 2 + 5 + (j - (arr.length - 1) / 2) * 17} textAnchor="middle" fontSize={13} fontWeight={700} fill={col} style={{ fill: col }}>{l}</text>)}</g>;
  const done = a === "exo" ? (b != null) : a === "endo" ? (b != null) : false;
  return <Fig controls={<>
    <div className="seg" role="group" aria-label="La réaction est"><button className={a === "exo" ? "on" : ""} onClick={() => { setA("exo"); setB(null); }}>exothermique</button><button className={a === "endo" ? "on" : ""} onClick={() => { setA("endo"); setB(null); }}>endothermique</button></div>
    {a && <div className="seg" role="group" aria-label="Le désordre"><button className={b === "up" ? "on" : ""} onClick={() => setB("up")}>Δn(g) &gt; 0</button><button className={b === "down" ? "on" : ""} onClick={() => setB("down")}>Δn(g) &lt; 0</button></div>}
  </>} caption="L’arbre de décision : d’abord la spontanéité, puis le caractère complet ou incomplet.">
    <svg viewBox="0 0 640 260" role="img" aria-label="Arbre de décision">
      <Defs />
      {box(250, 10, 140, 38, "ΔH ?", "var(--text)", true, "r")}
      <path d="M290 48 L150 88" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" /><path d="M350 48 L490 88" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" />
      {box(60, 90, 180, 40, "ΔH < 0 : SPONTANÉE", RED, a !== "endo", "e")}
      {box(400, 90, 180, 40, "ΔH > 0 : Δn(g) ?", BLUE, a !== "exo", "n")}
      <path d="M150 130 L90 175" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" opacity={a === "exo" ? 1 : .3} /><path d="M150 130 L230 175" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" opacity={a === "exo" ? 1 : .3} />
      <path d="M490 130 L410 175" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" opacity={a === "endo" ? 1 : .3} /><path d="M490 130 L570 175" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" opacity={a === "endo" ? 1 : .3} />
      {box(10, 178, 150, 64, "Δn(g) > 0\ncomplète →", GREEN, a === "exo" && b !== "down", "c1")}
      {box(170, 178, 150, 64, "Δn(g) < 0\nincomplète ⇌", ORANGE, a === "exo" && b !== "up", "c2")}
      {box(330, 178, 150, 64, "Δn(g) > 0 : spontanée\nincomplète ⇌", ORANGE, a === "endo" && b !== "down", "c3")}
      {box(490, 178, 140, 64, "Δn(g) < 0\nnon spontanée", RED, a === "endo" && b !== "up", "c4")}
    </svg>
    <div className={"feedback " + (done ? "ok" : "info")}><T as="span">{!a ? "Une réaction est spontanée si elle est exothermique, ou si elle est endothermique avec une augmentation du nombre de moles de gaz. Choisis un cas." : !done ? "Choisis maintenant le signe de Δn(g)." : a === "exo" ? (b === "up" ? "Exothermique et désordre ↑ : spontanée et complète." : "Exothermique mais désordre ↓ : spontanée, mais incomplète (équilibre).") : (b === "up" ? "Endothermique mais désordre ↑ : spontanée et incomplète (équilibre)." : "Endothermique et désordre ↓ : la réaction n’a pas lieu spontanément.")}</T></div>
  </Fig>;
}
