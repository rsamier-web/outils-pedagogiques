import React, { useState } from "react";
import { Fig, StepNav, useStep, LabelFig, Defs } from "./common.jsx";
import { T, Icon } from "../ui.jsx";

// ================= Les os : crâne et colonne vertébrale =================
const REG = [
  { id: "crane", n: "Crâne", c: "#bdc3c7", info: "La tête comprend 8 os crâniens, soudés, qui forment une boîte autour de l’encéphale, et 14 os de la face." },
  { id: "cerv", n: "7 vertèbres cervicales", c: "#aed6f1", k: 7, h: 11, info: "Les 7 vertèbres du cou. La moelle épinière les traverse." },
  { id: "thor", n: "12 vertèbres thoraciques (dorsales)", c: "#a9dfbf", k: 12, h: 14, info: "Les 12 vertèbres du dos, auxquelles s’attachent les côtes." },
  { id: "lomb", n: "5 vertèbres lombaires", c: "#f9e79f", k: 5, h: 18, info: "Les 5 grosses vertèbres du bas du dos. La moelle épinière s’arrête au niveau de la 2e vertèbre lombaire ; plus bas, seules des racines nerveuses descendent." },
  { id: "sacrum", n: "Sacrum (5 vertèbres soudées)", c: "#f5cba7", info: "5 vertèbres soudées forment le sacrum, à l’arrière du bassin." },
  { id: "coccyx", n: "Coccyx (4 vertèbres soudées)", c: "#e8daef", info: "Le coccyx est issu de la fusion de 4 petites vertèbres." },
];
export function Os() {
  const [sel, setSel] = useState("lomb");
  const [moelle, setMoelle] = useState(true);
  let y = 118; const blocks = [];
  REG.slice(1, 4).forEach(r => { for (let i = 0; i < r.k; i++) { blocks.push({ r: r.id, y, h: r.h, n: i + 1 }); y += r.h + 2; } });
  const sacY = y + 2, cocY = y + 62;
  const l2 = blocks.find(b => b.r === "lomb" && b.n === 2);
  const S = REG.find(r => r.id === sel);
  const on = id => sel === id;
  return <Fig controls={<label className="chk"><input type="checkbox" checked={moelle} onChange={e => setMoelle(e.target.checked)} /><span>Montrer la moelle épinière</span></label>}
    caption="Doc. 1 p. 70 : le SNC est protégé par les os du crâne et de la colonne vertébrale (33 vertèbres en tout, dont 9 soudées). Clique sur une région.">
    <svg viewBox="0 0 600 600" role="img" aria-label="Crâne et colonne vertébrale">
      <g className="clickable" onClick={() => setSel("crane")}>
        <path d="M200 12 C130 12 110 70 122 100 L150 108 L250 108 L278 100 C290 70 270 12 200 12 Z" fill={REG[0].c} stroke={on("crane") ? "var(--text)" : "#7f8c8d"} strokeWidth={on("crane") ? 3 : 1.5} />
        {moelle && <ellipse cx={200} cy={62} rx={52} ry={34} fill="#f5b7b1" stroke="#c0392b" />}
      </g>
      {blocks.map((b, i) => { const R = REG.find(r => r.id === b.r); const w = b.r === "cerv" ? 46 : b.r === "thor" ? 56 : 68; return <g key={i} className="clickable" onClick={() => setSel(b.r)}>
        <rect x={200 - w / 2} y={b.y} width={w} height={b.h} rx={4} fill={R.c} stroke={on(b.r) ? "var(--text)" : "#7f8c8d"} strokeWidth={on(b.r) ? 2.2 : 1} />
      </g>; })}
      <g className="clickable" onClick={() => setSel("sacrum")}><path d={`M162 ${sacY} L238 ${sacY} L218 ${sacY + 56} L182 ${sacY + 56} Z`} fill={REG[4].c} stroke={on("sacrum") ? "var(--text)" : "#7f8c8d"} strokeWidth={on("sacrum") ? 2.5 : 1} />{[1, 2, 3, 4].map(k => <line key={k} x1={166 + k * 3} y1={sacY + k * 11.2} x2={234 - k * 3} y2={sacY + k * 11.2} stroke="#a04000" strokeWidth={.8} />)}</g>
      <g className="clickable" onClick={() => setSel("coccyx")}><path d={`M184 ${cocY} L216 ${cocY} L204 ${cocY + 22} L196 ${cocY + 22} Z`} fill={REG[5].c} stroke={on("coccyx") ? "var(--text)" : "#7f8c8d"} strokeWidth={on("coccyx") ? 2.5 : 1} /></g>
      {moelle && <g style={{ pointerEvents: "none" }}>
        <rect x={196} y={92} width={8} height={l2.y + l2.h - 92} rx={4} fill="#f39c12" stroke="#b9770e" />
        {[-6, -2, 2, 6].map(d => <line key={d} x1={200 + d / 2} y1={l2.y + l2.h} x2={200 + d * 2} y2={sacY + 40} stroke="#f39c12" strokeWidth={1.4} />)}
        <line x1={160} y1={l2.y + l2.h / 2} x2={124} y2={l2.y + l2.h / 2} className="leader" /><text x={118} y={l2.y + l2.h / 2 - 3} textAnchor="end" fontSize={12.5}>la moelle s’arrête</text><text x={118} y={l2.y + l2.h / 2 + 12} textAnchor="end" fontSize={12.5}>ici (2e lombaire)</text>
      </g>}
      {REG.map((r, i) => { const yy = r.id === "crane" ? 60 : r.id === "sacrum" ? sacY + 28 : r.id === "coccyx" ? cocY + 12 : (blocks.filter(b => b.r === r.id).reduce((a, b) => a + b.y + b.h / 2, 0) / r.k); return <g key={r.id} className="clickable" onClick={() => setSel(r.id)}>
        <line x1={r.id === "crane" ? 282 : 246} y1={yy} x2={330} y2={yy} className="leader" /><text x={336} y={yy + 5} fontSize={14} fontWeight={on(r.id) ? 700 : 400}>{r.n}</text></g>; })}
    </svg>
    <div className="infobox"><b>{S.n}</b><span>{S.info}</span></div>
  </Fig>;
}

// ================= Le liquide céphalo-rachidien =================
const STEPS_L = [
  { t: "Sécrétion", d: "Des cellules gliales spécialisées des plexus choroïdes, dans les ventricules, fabriquent le [[liquide céphalo-rachidien|lcr]] à partir du plasma sanguin." },
  { t: "Les ventricules", d: "Le LCR remplit les cavités internes de l’encéphale : les deux ventricules latéraux, puis le troisième et le quatrième ventricule." },
  { t: "Autour du SNC", d: "Du quatrième ventricule, il descend dans le canal de l’épendyme (au centre de la moelle) et sort dans l’[[espace sous-arachnoïdien]], tout autour de l’encéphale et de la moelle : le cerveau « flotte » dans la boîte crânienne." },
  { t: "Retour dans le sang", d: "Le LCR est réabsorbé dans le sang au niveau des villosités arachnoïdiennes. Il est renouvelé en permanence : le SNC en contient en tout 80 à 150 mL, dont la composition reste presque constante." },
];
export function Lcr() {
  const [i, setI] = useStep(STEPS_L.length);
  const hlV = i === 1, hlS = i === 2, hlP = i === 0, hlR = i === 3;
  return <Fig caption="Doc. 2 et 3 p. 70-71 : le trajet du liquide céphalo-rachidien (coupe de l’encéphale vue de profil, schéma simplifié).">
    <svg viewBox="0 0 600 360" role="img" aria-label="Circulation du liquide céphalo-rachidien">
      <path d="M120 200 C100 90 220 20 330 26 C450 32 520 100 510 190 C506 236 482 262 474 292 C462 330 404 336 368 316 L356 350 L290 350 L284 270 L200 268 C150 262 125 240 120 200 Z" fill="#d6eaf8" stroke="#2e86c1" strokeWidth={2} className={hlS ? "glow" : ""} />
      <path d="M140 196 C126 100 228 44 330 48 C440 52 494 112 488 186 C484 226 456 242 420 244 L340 248 L336 342 L304 342 L300 250 L210 248 C164 244 146 228 140 196 Z" fill="#f2d7d5" stroke="#cd6155" strokeWidth={1.5} />
      <path d="M380 250 C420 252 452 268 452 290 C450 314 404 318 380 300 Z" fill="#e8c4c0" stroke="#cd6155" />
      <path d="M232 150 C240 110 300 96 350 104 C392 112 406 140 396 160 C380 150 360 132 330 132 C292 132 268 148 268 172 C258 176 236 172 232 150 Z" fill={hlV ? "#5dade2" : "#85c1e9"} stroke="#1f618d" strokeWidth={hlV ? 3 : 1.5} />
      <path d="M318 170 L326 220" stroke={hlV ? "#2874a6" : "#5dade2"} strokeWidth={8} strokeLinecap="round" />
      <path d="M330 232 L362 250 L334 262 Z" fill={hlV ? "#5dade2" : "#85c1e9"} stroke="#1f618d" />
      <line x1={320} y1={262} x2={320} y2={346} stroke={hlS || hlV ? "#2874a6" : "#85c1e9"} strokeWidth={3} />
      {[[300, 140], [346, 244]].map(([x, y], k) => <g key={k} className={hlP ? "glow" : ""}>{[0, 1, 2].map(j => <circle key={j} cx={x + j * 6} cy={y + (j % 2) * 4} r={4} fill="#c0392b" />)}</g>)}
      {[260, 330, 400].map(x => <path key={x} d={`M${x} 49 q4 -18 8 0`} fill="#aed6f1" stroke={hlR ? "#c0392b" : "#2e86c1"} strokeWidth={hlR ? 3 : 1.5} />)}
      <path d="M250 30 L420 30" stroke="#2874a6" strokeWidth={6} opacity={hlR ? 1 : .4} />
      {hlV && <path d="M300 125 C330 118 350 135 330 160 L324 210 L340 245" fill="none" stroke="#1b4f72" strokeWidth={3} className="flowing" />}
      {hlS && <path d="M330 262 L320 300 M200 220 C150 200 150 120 220 72 C280 40 380 40 440 80" fill="none" stroke="#1b4f72" strokeWidth={3} className="flowing" />}
      {hlR && <path d="M330 52 L330 30" stroke="#c0392b" strokeWidth={3} className="flowing" />}
      <text x={515} y={112} fontSize={12}>ventricule</text><text x={515} y={126} fontSize={12}>latéral</text><line x1={512} y1={118} x2={396} y2={150} className="leader" /><text x={150} y={300} fontSize={12}>4e ventricule</text><line x1={240} y1={296} x2={334} y2={250} className="leader" />
      <text x={358} y={330} fontSize={12}>canal de l’épendyme</text><text x={440} y={22} fontSize={12}>villosités → sang</text>
      <text x={30} y={120} fontSize={12}>espace sous-</text><text x={30} y={135} fontSize={12}>arachnoïdien</text><line x1={110} y1={128} x2={130} y2={140} className="leader" />
      <text x={150} y={92} fontSize={12}>plexus choroïdes</text><line x1={220} y1={96} x2={298} y2={138} className="leader" />
    </svg>
    <StepNav i={i} set={setI} steps={STEPS_L} />
  </Fig>;
}

// ================= Un choc : avec ou sans LCR =================
export function Choc() {
  const [lcr, setLcr] = useState(true);
  const [k, setK] = useState(0);
  const go = () => setK(x => x + 1);
  return <Fig controls={<><div className="seg" role="group" aria-label="LCR"><button className={lcr ? "on" : ""} onClick={() => setLcr(true)}>Avec LCR</button><button className={!lcr ? "on" : ""} onClick={() => setLcr(false)}>Sans LCR</button></div><button className="btn small primary" onClick={go}><Icon n="play" />Arrêt brutal (choc)</button></>}
    caption="Quand la tête s’arrête brutalement (chute, accident), l’encéphale continue sur sa lancée. Le LCR amortit le choc : l’encéphale « flotte » et ne heurte pas l’os. C’est aussi pour cela qu’un casque et une ceinture de sécurité sont indispensables : le LCR ne suffit pas contre les chocs violents. (Modèle simplifié.)">
    <svg viewBox="0 0 600 240" role="img" aria-label="Effet d’un choc sur l’encéphale">
      <rect x={20} y={20} width={10} height={200} fill="#7f8c8d" /><text x={36} y={232} fontSize={12} className="axis">mur</text>
      <g key={k + "-" + lcr}>
        <g>
          {k > 0 && <animateTransform attributeName="transform" type="translate" values="300 0; 0 0; 0 0" keyTimes="0; .45; 1" dur="1.4s" fill="freeze" />}
          <g transform={k > 0 ? "" : "translate(300 0)"}>
            <circle cx={150} cy={120} r={95} fill="#ecf0f1" stroke="#7f8c8d" strokeWidth={8} />
            {lcr && <circle cx={150} cy={120} r={86} fill="#d6eaf8" />}
            <g>
              {k > 0 && <animateTransform attributeName="transform" type="translate" values={lcr ? "0 0; 0 0; -7 0; 0 0" : "0 0; 0 0; -26 0; 4 0; 0 0"} keyTimes={lcr ? "0; .45; .62; 1" : "0; .45; .56; .7; 1"} dur="1.4s" fill="freeze" />}
              <ellipse cx={154} cy={120} rx={70} ry={64} fill="#f5b7b1" stroke="#c0392b" strokeWidth={2} />
              <path d="M110 100 q20 -20 40 0 t40 0 M104 130 q22 18 44 0 t44 0" fill="none" stroke="#cd6155" strokeWidth={2} />
            </g>
            {!lcr && k > 0 && <circle cx={66} cy={120} r={16} fill="#e74c3c" opacity={0}><animate attributeName="opacity" values="0;0;.9;0" keyTimes="0;.55;.6;1" dur="1.4s" fill="freeze" /></circle>}
          </g>
        </g>
      </g>
      <text x={590} y={30} textAnchor="end" fontSize={13} fontWeight={700} fill={lcr ? "var(--pos-strong)" : "var(--neg-strong)"}>{lcr ? "le LCR amortit" : "l’encéphale heurte l’os"}</text>
    </svg>
  </Fig>;
}

// ================= Les méninges =================
export const MENINGES = {
  vb: [760, 380], alt: "Les méninges entre l’os du crâne et le cortex", fs: 14,
  draw: () => <g>
    <rect x={200} y={20} width={280} height={32} fill="#f5cba7" />
    <rect x={200} y={52} width={280} height={52} fill="#f8f9f9" stroke="#bdc3c7" />{Array.from({ length: 18 }, (_, i) => <circle key={i} cx={212 + (i * 37) % 260} cy={64 + (i * 13) % 30} r={4} fill="#d5dbdb" />)}
    <rect x={200} y={104} width={280} height={20} fill="#d98880" />
    <path d="M246 104 L280 104 L263 120 Z" fill="#5dade2" stroke="#1f618d" />
    <rect x={200} y={124} width={280} height={7} fill="#c39bd3" />
    <path d="M256 124 q7 -16 14 0" fill="#d2b4de" stroke="#7d3c98" />
    <rect x={200} y={131} width={280} height={36} fill="#d6eaf8" />{Array.from({ length: 11 }, (_, i) => <line key={i} x1={210 + i * 25} y1={131} x2={218 + i * 25} y2={167} stroke="#a569bd" strokeWidth={1} />)}
    <circle cx={420} cy={149} r={11} fill="#e74c3c" stroke="#922b21" />
    <rect x={200} y={167} width={280} height={6} fill="#f1948a" />
    <rect x={200} y={173} width={280} height={92} fill="#c9b8ab" />
    <rect x={200} y={265} width={280} height={100} fill="#fdfefe" stroke="#d5d8dc" />
  </g>,
  items: [
    { id: "peau", name: "peau (cuir chevelu)", p: [455, 36], l: [495, 30], a: "start" },
    { id: "os", name: "os du crâne", p: [455, 78], l: [495, 74], a: "start" },
    { id: "dure", name: "dure-mère", p: [455, 114], l: [495, 112], a: "start" },
    { id: "arach", name: "arachnoïde", p: [455, 127], l: [495, 142], a: "start" },
    { id: "espace", name: "espace sous-arachnoïdien (LCR)", p: [380, 140], l: [495, 172], a: "start" },
    { id: "pie", name: "pie-mère", p: [455, 170], l: [495, 202], a: "start" },
    { id: "cortex", name: "cortex (substance grise)", p: [455, 220], l: [495, 240], a: "start" },
    { id: "blanche", name: "substance blanche", p: [455, 320], l: [495, 320], a: "start" },
    { id: "artere", name: "artère", p: [420, 149], l: [185, 200], a: "end" },
    { id: "villosite", name: "villosité arachnoïdienne", p: [263, 118], l: [185, 142], a: "end" },
    { id: "sinus", name: "sinus veineux (sang)", p: [263, 108], l: [185, 100], a: "end" },
  ],
};
export const Meninges = props => <LabelFig def={MENINGES} caption="Doc. 3 p. 71 : de l’extérieur vers l’intérieur, les trois méninges sont la dure-mère, l’arachnoïde et la pie-mère. Le LCR circule dans l’espace sous-arachnoïdien, entre l’arachnoïde et la pie-mère." {...props} />;
