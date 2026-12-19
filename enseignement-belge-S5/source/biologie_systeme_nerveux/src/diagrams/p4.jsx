import React, { useState } from "react";
import { Fig, StepNav, useStep, LabelFig, Defs } from "./common.jsx";
import { T, Icon } from "../ui.jsx";

// ================= La fibre myélinisée (SNP) =================
const SEGS = [40, 262, 484];
const layers = x => [-15, -11, -7, 7, 11, 15].map((dy, i) => <line key={i} x1={x + 14} y1={110 + dy} x2={x + 196} y2={110 + dy} stroke="#bdc3c7" strokeWidth={1.2} />);
export const MYELINE = {
  vb: [700, 330], alt: "Fibre nerveuse myélinisée du système nerveux périphérique", fs: 14,
  draw: () => <g>
    <line x1={10} y1={110} x2={698} y2={110} stroke="#b7950b" strokeWidth={7} />
    {SEGS.map(x => <g key={x}>
      <path d={`M${x + 65} 89 Q${x + 105} 66 ${x + 145} 89 Z`} fill="#fadbd8" stroke="#c0392b" strokeWidth={1.2} />
      <rect x={x} y={88} width={210} height={44} rx={22} fill="#fdfefe" stroke="#7f8c8d" strokeWidth={1.6} />{layers(x)}
      <ellipse cx={x + 105} cy={81} rx={17} ry={6} fill="#c39bd3" stroke="#7d3c98" />
    </g>)}
    <g transform="translate(570 245)">
      <circle r={50} fill="#fadbd8" stroke="#c0392b" />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} r={22 + i * 3.2} fill="none" stroke="#7f8c8d" strokeWidth={1.4} />)}
      <circle r={20} fill="#f9e79f" stroke="#b7950b" /><ellipse cx={0} cy={-44} rx={14} ry={5} fill="#c39bd3" stroke="#7d3c98" />
    </g>
    <path d="M590 135 L570 192" fill="none" stroke="var(--muted)" strokeDasharray="4 4" />
    <text x={480} y={318} fontSize={12} className="axis">coupe transversale</text>
  </g>,
  items: [
    { id: "schwann", name: "cellule de Schwann", p: [90, 92], l: [14, 30], a: "start" },
    { id: "noyau", name: "noyau de la cellule de Schwann", p: [367, 81], l: [367, 30], a: "middle" },
    { id: "cytoplasme", name: "cytoplasme (dernier tour)", p: [620, 88], l: [610, 30], a: "middle" },
    { id: "axone", name: "axone", p: [20, 110], l: [40, 185], a: "middle" },
    { id: "gaine", name: "gaine de myéline", p: [150, 123], l: [160, 185], a: "middle" },
    { id: "noeud", name: "nœud de Ranvier", p: [256, 110], l: [300, 185], a: "middle" },
    { id: "couches", name: "couches de membrane", p: [600, 245], l: [470, 245], a: "end" },
  ],
};
export const Myeline = props => <LabelFig def={MYELINE} caption="Doc. 1 et 3 p. 66 : dans le SNP, chaque cellule de Schwann forme un segment de gaine de myéline autour de l’axone. Entre deux cellules, l’axone est à nu : c’est un nœud de Ranvier." {...props} />;

// ================= L'enroulement d'une cellule de Schwann =================
const STEPS_E = [
  { t: "La cellule de Schwann se place contre l’axone", d: "Une cellule de Schwann (cellule gliale du SNP) entre en contact avec un segment d’axone." },
  { t: "Elle commence à s’enrouler", d: "Une partie de la cellule s’allonge et commence à faire le tour de l’axone, comme un ruban qu’on enroule autour d’un crayon." },
  { t: "Elle fait de nombreux tours", d: "Elle s’enroule jusqu’à 100 fois. Les couches de sa membrane plasmique s’empilent et se serrent les unes contre les autres." },
  { t: "La gaine de myéline est formée", d: "Le cytoplasme et le noyau sont repoussés à l’extérieur, dans le dernier tour. Les membranes serrées forment la gaine de myéline : au microscope électronique, elle apparaît comme une série de couches concentriques sombres (riches en lipides)." },
];
function spiral(n, r0 = 30, gap = 3.4) {
  const pts = []; const tot = n * 2 * Math.PI;
  for (let a = 0; a <= tot; a += .12) { const r = r0 + gap * a / (2 * Math.PI); pts.push([Math.cos(a - 1.2) * r, Math.sin(a - 1.2) * r]); }
  return "M" + pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join(" L");
}
export function Enroulement() {
  const [i, setI] = useStep(STEPS_E.length);
  const n = [0, 1.1, 4, 10][i];
  const rOut = 30 + 3.4 * n + 6;
  return <Fig caption="Doc. 4 p. 67 : la formation de la gaine de myéline par une cellule de Schwann (coupe transversale de l’axone).">
    <svg viewBox="0 0 600 270" role="img" aria-label="Enroulement de la cellule de Schwann">
      <g transform="translate(300 135)">
        {i === 0 && <g><ellipse cx={86} cy={0} rx={56} ry={34} fill="#fadbd8" stroke="#c0392b" strokeWidth={2} /><ellipse cx={100} cy={0} rx={18} ry={9} fill="#c39bd3" stroke="#7d3c98" /></g>}
        {i > 0 && <g>
          <path d={spiral(n)} fill="none" stroke="#fadbd8" strokeWidth={i === 3 ? 3.2 : 9} strokeLinecap="round" />
          <path d={spiral(n)} fill="none" stroke="#7f8c8d" strokeWidth={1.2} />
          {i < 3 ? <g transform={`rotate(${n * 360 - 70}) translate(${rOut + 18} 0)`}><ellipse rx={30} ry={20} fill="#fadbd8" stroke="#c0392b" strokeWidth={2} /><ellipse rx={13} ry={7} fill="#c39bd3" stroke="#7d3c98" /></g>
            : <g><path d={`M${-rOut} 0 A${rOut} ${rOut} 0 0 1 ${rOut} 0`} fill="none" stroke="#fadbd8" strokeWidth={12} /><path d={`M${-rOut - 6} 0 A${rOut + 6} ${rOut + 6} 0 0 1 ${rOut + 6} 0`} fill="none" stroke="#c0392b" strokeWidth={1.4} /><ellipse cx={0} cy={-rOut} rx={18} ry={6} fill="#c39bd3" stroke="#7d3c98" /></g>}
        </g>}
        <circle r={27} fill="#f9e79f" stroke="#b7950b" strokeWidth={2} />
        <text y={5} textAnchor="middle" fontSize={13} fontWeight={700}>axone</text>
      </g>
      {i === 3 && <><text x={470} y={110} fontSize={13}>gaine de myéline</text><line x1={466} y1={106} x2={300 + rOut - 4} y2={132} className="leader" /><text x={470} y={40} fontSize={13}>noyau et cytoplasme</text><line x1={466} y1={36} x2={318} y2={135 - rOut} className="leader" /></>}
      {i === 0 && <><text x={470} y={70} fontSize={13}>cellule de Schwann</text><line x1={466} y1={66} x2={420} y2={115} className="leader" /></>}
    </svg>
    <StepNav i={i} set={setI} steps={STEPS_E} />
  </Fig>;
}

// ================= Cellules de Schwann, oligodendrocytes, fibres amyélinisées =================
const MODES_SO = {
  schwann: ["SNP : cellules de Schwann", "Dans le système nerveux périphérique, chaque cellule de Schwann s’enroule autour d’un seul axone et forme un seul segment de gaine. Jusqu’à 500 cellules de Schwann, placées bout à bout, forment la gaine des axones les plus longs. Les nœuds de Ranvier sont les jonctions entre deux cellules."],
  oligo: ["SNC : oligodendrocytes", "Dans le système nerveux central (encéphale et moelle épinière), la gaine de myéline est formée par l’enroulement de prolongements aplatis d’oligodendrocytes. Un même oligodendrocyte peut participer à la gaine de jusqu’à 40 axones différents."],
  amyel: ["Fibres amyélinisées (SNP)", "Dans le SNP, certains axones fins ne sont pas myélinisés. Ils sont enchâssés dans des gouttières d’une cellule de Schwann (jusqu’à 15 axones pour une même cellule), qui assure leur protection et leur nutrition."],
};
export function SchwannOligo() {
  const [m, setM] = useState("schwann");
  return <Fig controls={<div className="seg wrap" role="group" aria-label="Type">{Object.entries(MODES_SO).map(([k, v]) => <button key={k} className={m === k ? "on" : ""} onClick={() => setM(k)}>{v[0]}</button>)}</div>}
    caption="Doc. 4, 5 et 6 p. 67 : la protection de l’axone n’est pas identique dans tout le système nerveux.">
    <svg viewBox="0 0 640 260" role="img" aria-label={MODES_SO[m][0]}>
      {m === "schwann" && <g>
        <line x1={10} y1={130} x2={630} y2={130} stroke="#b7950b" strokeWidth={7} />
        {[20, 175, 330, 485].map((x, i) => <g key={x}><rect x={x} y={110} width={140} height={40} rx={20} fill="#fdfefe" stroke="#7f8c8d" strokeWidth={1.6} /><path d={`M${x + 45} 111 Q${x + 70} 88 ${x + 95} 111 Z`} fill="#fadbd8" stroke="#c0392b" /><ellipse cx={x + 70} cy={103} rx={14} ry={5} fill="#c39bd3" /><text x={x + 70} y={180} textAnchor="middle" fontSize={12}>Schwann n° {i + 1}</text></g>)}
        {[165, 320, 475].map(x => <path key={x} d={`M${x} 160 L${x} 210`} stroke="var(--muted)" strokeDasharray="3 3" />)}
        <text x={320} y={232} textAnchor="middle" fontSize={13}>nœuds de Ranvier entre deux cellules</text>
        <text x={320} y={40} textAnchor="middle" fontSize={14} fontWeight={700}>1 cellule de Schwann = 1 segment de gaine d’un seul axone</text>
      </g>}
      {m === "oligo" && <g>
        {[[60, 30, 60, 240], [160, 20, 130, 250], [500, 20, 520, 250], [600, 30, 590, 240], [250, 245, 400, 245]].map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b7950b" strokeWidth={6} />)}
        {[[60, 120, 90], [146, 130, 96], [510, 130, 86], [595, 130, 94], [325, 245, 0]].map(([x, y, r], i) => <g key={i}>
          <path d={`M320 125 Q${(320 + x) / 2} ${(125 + y) / 2 - 20} ${x} ${y}`} fill="none" stroke="#a9cce3" strokeWidth={4} />
          <rect x={x - 11} y={y - 40} width={22} height={80} rx={11} transform={`rotate(${r} ${x} ${y})`} fill="#fdfefe" stroke="#2e86c1" strokeWidth={1.8} />
        </g>)}
        <circle cx={320} cy={125} r={30} fill="#d6eaf8" stroke="#2e86c1" strokeWidth={2} /><circle cx={320} cy={125} r={11} fill="#8e44ad" />
        <text x={320} y={60} textAnchor="middle" fontSize={13} fontWeight={700}>oligodendrocyte</text>
        <text x={320} y={200} textAnchor="middle" fontSize={12}>ses prolongements forment des segments de gaine sur plusieurs axones</text>
      </g>}
      {m === "amyel" && <g>
        <ellipse cx={320} cy={130} rx={170} ry={95} fill="#fadbd8" stroke="#c0392b" strokeWidth={2} />
        <circle cx={320} cy={130} r={30} fill="#c39bd3" stroke="#7d3c98" />
        {Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 2 * Math.PI; const x = 320 + Math.cos(a) * 150, y = 130 + Math.sin(a) * 78; return <g key={i}><circle cx={x} cy={y} r={14} fill="#f9e79f" stroke="#b7950b" strokeWidth={1.6} /><path d={`M${x} ${y} L${320 + Math.cos(a) * 178} ${130 + Math.sin(a) * 102}`} stroke="#c0392b" strokeWidth={1} /></g>; })}
        <text x={320} y={135} textAnchor="middle" fontSize={11} fill="#fff">noyau</text>
        <text x={320} y={250} textAnchor="middle" fontSize={13}>axones amyélinisés logés dans des gouttières de la cellule de Schwann</text>
      </g>}
    </svg>
    <T as="div" className="infobox">{MODES_SO[m][1]}</T>
  </Fig>;
}

// ================= La moelle épinière : substance grise et substance blanche =================
const GRISE = "M292 150 L262 92 Q255 80 246 86 Q240 92 248 104 L268 150 L232 178 Q214 192 216 214 Q222 236 244 234 Q266 228 280 196 L292 182 L308 182 L320 196 Q334 228 356 234 Q378 236 384 214 Q386 192 368 178 L332 150 L352 104 Q360 92 354 86 Q345 80 338 92 L308 150 Z";
export const MOELLE = {
  vb: [680, 340], alt: "Coupe transversale de la moelle épinière", fs: 14,
  draw: () => <g>
    <path d="M248 90 Q200 60 150 70 M150 70 Q110 80 80 150 L10 165" fill="none" stroke="#d4ac0d" strokeWidth={5} />
    <path d="M222 222 Q170 250 120 220 Q96 190 80 152" fill="none" stroke="#d4ac0d" strokeWidth={5} />
    <path d="M352 90 Q400 60 450 70 Q490 80 520 150 L590 165 M378 222 Q430 250 480 220 Q504 190 520 152" fill="none" stroke="#d4ac0d" strokeWidth={5} opacity={.6} />
    <ellipse cx={150} cy={70} rx={20} ry={13} fill="#f7dc6f" stroke="#b7950b" strokeWidth={2} />
    <ellipse cx={450} cy={70} rx={20} ry={13} fill="#f7dc6f" stroke="#b7950b" strokeWidth={2} opacity={.6} />
    <ellipse cx={300} cy={165} rx={150} ry={112} fill="#fdfefe" stroke="#95a5a6" strokeWidth={2} />
    <path d={GRISE} fill="#c9b8ab" stroke="#8d7b6e" strokeWidth={1.5} />
    <circle cx={300} cy={163} r={5} fill="#aed6f1" stroke="#2e86c1" />
    <text x={300} y={46} textAnchor="middle" fontSize={12} className="axis">côté dos (postérieur)</text>
    <text x={300} y={300} textAnchor="middle" fontSize={12} className="axis">côté ventre (antérieur)</text>
  </g>,
  items: [
    { id: "ganglion", name: "ganglion rachidien", p: [150, 70], l: [70, 22], a: "middle" },
    { id: "rdors", name: "racine dorsale (sensitive)", p: [205, 70], l: [330, 18], a: "start" },
    { id: "rvent", name: "racine ventrale (motrice)", p: [160, 236], l: [10, 300], a: "start" },
    { id: "nerf", name: "nerf rachidien (mixte)", p: [30, 161], l: [10, 115], a: "start" },
    { id: "grise", name: "substance grise", p: [356, 210], l: [470, 110], a: "start" },
    { id: "canal", name: "canal de l’épendyme", p: [300, 163], l: [470, 170], a: "start" },
    { id: "blanche", name: "substance blanche", p: [420, 215], l: [470, 240], a: "start" },
  ],
};
export const Moelle = props => <LabelFig def={MOELLE} caption="La substance grise contient surtout des corps cellulaires de neurones (sans myéline). La substance blanche contient surtout des axones myélinisés : la myéline, riche en lipides, est blanchâtre. Le ganglion rachidien contient les corps cellulaires des neurones sensoriels." {...props} />;

// ================= La sclérose en plaques =================
export function Sep() {
  const [s, setS] = useState(0);
  const segs = [40, 140, 240, 340, 440, 540];
  const nd = Math.round(s / 100 * 6);
  const dmg = new Set([1, 3, 5, 2, 4, 0].slice(0, nd));
  const block = nd >= 5;
  const dur = (1.4 + nd * .7).toFixed(1);
  return <Fig caption="La sclérose en plaques (SEP) est une maladie auto-immune : des cellules du système immunitaire attaquent la gaine de myéline dans le SNC. Le message nerveux est ralenti, voire bloqué. Elle touche près de 13 000 personnes en Belgique (Ligue nationale belge de la SEP, 2025).">
    <label className="row daypick"><b>Destruction de la myéline : {s} %</b><input type="range" min={0} max={100} step={5} value={s} onChange={e => setS(+e.target.value)} aria-label="Destruction de la myéline" /></label>
    <svg viewBox="0 0 660 130" role="img" aria-label="Axone myélinisé plus ou moins abîmé">
      <line x1={10} y1={65} x2={650} y2={65} stroke="#b7950b" strokeWidth={6} />
      {segs.map((x, i) => dmg.has(i) ? <g key={x}><rect x={x} y={47} width={90} height={36} rx={18} fill="none" stroke="#e74c3c" strokeWidth={2} strokeDasharray="5 6" /><circle cx={x + 45} cy={65} r={22} fill="rgba(231,76,60,.18)" /></g>
        : <rect key={x} x={x} y={47} width={90} height={36} rx={18} fill="#fdfefe" stroke="#7f8c8d" strokeWidth={1.6} />)}
      <g key={s}><circle r={9} fill="#2e86c1"><animateMotion dur={dur + "s"} repeatCount="indefinite" path={block ? "M10 65 L330 65" : "M10 65 L650 65"} /></circle></g>
      {block && <text x={340} y={30} fontSize={14} fill="var(--neg-strong)" fontWeight={700}>message bloqué</text>}
      <text x={10} y={118} fontSize={12} className="axis">message nerveux →</text>
    </svg>
    <div className={"feedback " + (nd === 0 ? "ok" : block ? "ko" : "info")}>{nd === 0 ? "Gaine intacte : le message est transmis rapidement." : block ? "La gaine est très abîmée : le message n’arrive plus. Selon les zones atteintes : troubles de la vue, faiblesse ou paralysie, troubles de l’équilibre, fourmillements." : "Des « plaques » sans myéline apparaissent : le message est ralenti. Fatigue, troubles de la vue ou fourmillements peuvent apparaître."}</div>
  </Fig>;
}

// ================= Les rôles des cellules gliales =================
const ROLES = [
  [1, "Former la gaine de myéline", "Les oligodendrocytes (dans le SNC) et les cellules de Schwann (dans le SNP) forment la gaine de myéline autour des axones.", [505, 62]],
  [2, "Soutenir et protéger les neurones", "Les cellules gliales maintiennent les neurones en place et les protègent mécaniquement contre les chocs.", [262, 182]],
  [3, "Contrôler les échanges entre le sang et les neurones", "Les astrocytes s’intercalent entre les capillaires sanguins et les neurones : ils contrôlent le passage du glucose, du dioxygène, des ions… et stabilisent le milieu autour des neurones (milieu interstitiel).", [330, 140]],
  [4, "Arrêter certaines substances toxiques", "Autour des capillaires du cerveau, ils arrêtent certaines substances toxiques. Attention : l’alcool, les drogues et de nombreux médicaments passent quand même !", [190, 300]],
  [5, "Réguler les messages au niveau des synapses", "Les cellules gliales entourent les synapses et participent à la régulation des messages nerveux qui y passent.", [452, 218]],
];
export function Glie() {
  const [r, setR] = useState(3);
  const R = ROLES.find(x => x[0] === r);
  return <Fig caption="Doc. 2 p. 68 : les cellules gliales, plus petites et beaucoup plus nombreuses que les neurones, ne transmettent pas de message nerveux mais, contrairement aux neurones, elles peuvent se diviser. Clique sur un numéro.">
    <svg viewBox="0 0 640 340" role="img" aria-label="Rôles des cellules gliales">
      <rect x={20} y={290} width={600} height={34} rx={17} fill="#f5b7b1" stroke="#c0392b" />
      {[60, 130, 210, 300, 390, 480, 560].map(x => <ellipse key={x} cx={x} cy={307} rx={13} ry={8} fill="#c0392b" />)}
      <text x={600} y={284} textAnchor="end" fontSize={12}>capillaire sanguin</text>
      <path d="M160 90 L120 50 M150 70 L170 30 M130 110 L80 120" stroke="#d4ac0d" strokeWidth={4} fill="none" />
      <polygon points="140,70 175,62 200,85 195,115 165,128 135,112" fill="#f9e79f" stroke="#b7950b" strokeWidth={2} />
      <circle cx={168} cy={95} r={11} fill="#c39bd3" />
      <line x1={198} y1={92} x2={630} y2={92} stroke="#b7950b" strokeWidth={5} />
      <rect x={440} y={80} width={130} height={24} rx={12} fill="#fdfefe" stroke="#2e86c1" strokeWidth={2} />
      <circle cx={560} cy={36} r={16} fill="#d6eaf8" stroke="#2e86c1" /><path d="M550 48 Q520 70 510 80" stroke="#a9cce3" strokeWidth={4} fill="none" />
      <text x={536} y={22} textAnchor="end" fontSize={12}>oligodendrocyte</text><text x={60} y={30} fontSize={12}>neurone</text>
      <path d="M560 160 L470 210" stroke="#b7950b" strokeWidth={4} /><circle cx={466} cy={213} r={8} fill="#f5b041" stroke="#9c640c" /><path d="M172 128 L210 200 L448 218" stroke="#d4ac0d" strokeWidth={3} fill="none" />
      <text x={632} y={176} textAnchor="end" fontSize={12}>axone d’un autre neurone</text>
      <g>
        <path d="M330 220 L250 186 M330 220 L330 140 M330 220 L452 222 M330 220 L250 288 M330 220 L400 288 M330 220 L196 122" stroke="#82e0aa" strokeWidth={6} strokeLinecap="round" />
        <circle cx={330} cy={220} r={20} fill="#abebc6" stroke="#1e8449" strokeWidth={2} /><circle cx={330} cy={220} r={7} fill="#1e8449" />
        <text x={352} y={252} fontSize={12}>astrocyte (cellule gliale)</text>
      </g>
      {ROLES.map(([n, , , [x, y]]) => <g key={n} className="clickable" onClick={() => setR(n)} role="button" aria-label={"Rôle " + n}>
        <circle cx={x} cy={y} r={14} fill={r === n ? "var(--accent-strong)" : "var(--view)"} stroke="var(--accent-strong)" strokeWidth={2.5} />
        <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={r === n ? "#fff" : "var(--accent-strong)"} style={{ stroke: "none" }}>{n}</text>
      </g>)}
    </svg>
    <div className="infobox"><b>{R[0]}. {R[1]}</b><T as="span">{R[2]}</T></div>
  </Fig>;
}

// ================= La plasticité neuronale =================
const AGES = [["foetus", "Fœtus, nouveau-né", 3], ["enfant", "Enfant", 2], ["ado", "Adolescent", 1.5], ["adulte", "Adulte", 1], ["age", "Personne âgée", .6]];
const PATTERN = [[0, 1], [1, 1], [1, 3], [2, 3], [3, 0], [4, 2], [2, 4]];
const INIT = { "0-0": 1, "2-2": 1, "4-4": 1, "3-1": 1 };
export function Plasticite() {
  const [age, setAge] = useState("ado");
  const [w, setW] = useState(INIT);
  const [sessions, setSessions] = useState(0);
  const gain = AGES.find(a => a[0] === age)[2];
  const train = () => { setSessions(s => s + 1); setW(o => { const n = { ...o }; PATTERN.forEach(([a, b]) => { const k = a + "-" + b; n[k] = Math.min(6, (n[k] || 0) + gain); }); return n; }); };
  const rest = () => setW(o => { const n = {}; Object.entries(o).forEach(([k, v]) => { const x = v - 1; if (x > .2) n[k] = x; }); return n; });
  const L = i => [120, 40 + i * 52], R = i => [520, 40 + i * 52];
  const nSyn = Object.keys(w).length; const force = Object.values(w).reduce((a, b) => a + b, 0);
  return <Fig caption="Doc. 3 p. 69 : apprendre et mémoriser, c’est créer et renforcer des connexions (synapses) entre neurones. Sans pratique, les connexions inutilisées s’affaiblissent. La plasticité est maximale chez le fœtus et le nouveau-né et diminue avec l’âge, mais elle reste présente chez l’adulte. (Modèle très simplifié.)">
    <div className="seg wrap" role="group" aria-label="Âge">{AGES.map(a => <button key={a[0]} className={age === a[0] ? "on" : ""} onClick={() => setAge(a[0])}>{a[1]}</button>)}</div>
    <div className="row">
      <button className="btn primary small" onClick={train}><Icon n="play" />S’entraîner (répéter une tâche)</button>
      <button className="btn small" onClick={rest}>Une semaine sans pratique</button>
      <button className="btn small ghost" onClick={() => { setW(INIT); setSessions(0); }}>Recommencer</button>
    </div>
    <svg viewBox="0 0 640 290" role="img" aria-label="Réseau de neurones">
      {Object.entries(w).map(([k, v]) => { const [a, b] = k.split("-").map(Number); const [x1, y1] = L(a), [x2, y2] = R(b); return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e67e22" strokeWidth={1 + v * 1.4} opacity={.35 + v / 10} strokeLinecap="round" />; })}
      {[0, 1, 2, 3, 4].map(i => <g key={i}><circle cx={L(i)[0]} cy={L(i)[1]} r={16} fill="#f9e79f" stroke="#b7950b" strokeWidth={2} /><circle cx={R(i)[0]} cy={R(i)[1]} r={16} fill="#f9e79f" stroke="#b7950b" strokeWidth={2} /></g>)}
      <text x={120} y={285} textAnchor="middle" fontSize={12} className="axis">neurones</text><text x={520} y={285} textAnchor="middle" fontSize={12} className="axis">neurones</text>
    </svg>
    <div className="row"><span className="tag">{sessions} entraînement{sessions > 1 ? "s" : ""}</span><span className="tag acc">{nSyn} connexions</span><span className="tag">force totale : {Math.round(force)}</span></div>
  </Fig>;
}
