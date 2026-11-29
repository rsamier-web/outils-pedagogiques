import React, { useState } from "react";
import { Fig, Img, Bact, Arrow, Defs } from "./common.jsx";
import { T } from "../ui.jsx";
import { SERVIER } from "../art.js";

// ================= Expériences de greffe =================
const G = {
  pale: ["#f6ead8", "greffon pâle"], rose: ["#f5b7b1", "greffon d’aspect rosé (vascularisation naissante)"], vasc: ["#e8877c", "greffon rose bien vascularisé"],
  ok: ["#d9b99b", "greffon confondu avec les tissus environnants"], brun: ["#a0522d", "greffon brunâtre"], gonfle: ["#c0392b", "gonflement, rougeur, petits saignements"], sec: ["#4e342e", "greffon desséché, qui se détache"],
};
const stateOf = (type, d) => {
  if (type === "auto" || type === "iso") return d <= 3 ? "pale" : d === 4 ? "rose" : d <= 9 ? "vasc" : "ok";
  if (type === "allo") return d <= 2 ? "pale" : d <= 5 ? "rose" : d <= 7 ? "brun" : d <= 11 ? "gonfle" : "sec";
  return d <= 2 ? "pale" : d <= 4 ? "rose" : d === 5 ? "brun" : d <= 9 ? "gonfle" : "sec";
};
const GREFFES = [
  { id: "auto", n: "Autogreffe", s: "donneur et receveur : le même individu", d: ["souris", "souris"], same: true },
  { id: "iso", n: "Isogreffe", s: "donneur et receveur : de vrais jumeaux", d: ["souris", "souris"] },
  { id: "allo", n: "Allogreffe", s: "donneur et receveur : même espèce, individus différents", d: ["souris", "sourisN"] },
  { id: "xeno", n: "Xénogreffe", s: "donneur et receveur : espèces différentes", d: ["souris", "rat"] },
];
export function Greffes() {
  const [day, setDay] = useState(1);
  return <Fig credit={SERVIER + " · données : Bio4, Van In (document du cours)"} caption="Déplace le curseur pour suivre l’état du greffon de peau jour après jour. Le tamia du cours est remplacé ici par un rat : ce qui compte, c’est qu’il s’agit d’une autre espèce.">
    <label className="row daypick"><b>Jour {day}</b><input type="range" min={1} max={12} value={day} onChange={e => setDay(+e.target.value)} aria-label="Jour après la greffe" /></label>
    <div className="greffes">{GREFFES.map(g => {
      const st = stateOf(g.id, day); const [c, txt] = G[st]; const bad = st === "sec" || st === "gonfle" || st === "brun";
      return <div key={g.id} className="grow">
        <div><b>{g.n}</b><div className="small muted">{g.s}</div></div>
        <svg viewBox="0 0 260 90" aria-hidden="true">
          <Defs />
          {g.same ? <><Img k="souris" cx={130} cy={50} w={84} /><path d="M170 30 Q200 6 160 4 Q118 4 112 26" fill="none" stroke="var(--muted)" strokeWidth={2} markerEnd="url(#ah)" /></>
            : <><Img k={g.d[0]} cx={50} cy={50} w={74} /><Arrow d="M95 46 L150 46" /><Img k={g.d[1]} cx={200} cy={50} w={g.d[1] === "rat" ? 110 : 74} /></>}
          <ellipse cx={g.same ? 128 : (g.d[1] === "rat" ? 196 : 204)} cy={g.same ? 34 : 32} rx={10} ry={7} fill={c} stroke={st === "gonfle" ? "#922b21" : "#7b7d7d"} strokeWidth={st === "gonfle" ? 3 : 1} transform={st === "sec" ? `rotate(-25 ${g.same ? 128 : 200} 30) translate(0 -6)` : undefined} />
        </svg>
        <div className={"gstate" + (bad ? " bad" : st === "ok" ? " good" : "")}>{txt}{day >= 10 && <b>{bad ? " → rejet" : st === "ok" ? " → greffe réussie" : ""}</b>}</div>
      </div>;
    })}</div>
  </Fig>;
}

// ================= Soi et non-soi : les marqueurs du CMH =================
const COLS = ["#2e86c1", "#e67e22", "#27ae60", "#8e44ad", "#c0392b", "#16a085", "#d4ac0d", "#5d6d7e"];
const WHO = [
  { id: "moi", n: "une autre de mes cellules", m: [0, 1, 2, 3], r: "Même « carte d’identité » : c’est le SOI. Elle est tolérée." },
  { id: "jum", n: "une cellule de mon vrai jumeau", m: [0, 1, 2, 3], r: "Vrais jumeaux = mêmes gènes = mêmes marqueurs : reconnue comme SOI (isogreffe réussie)." },
  { id: "frere", n: "une cellule de mon frère", m: [0, 5, 2, 6], r: "Une partie des marqueurs diffère : NON-SOI. Une greffe risque d’être rejetée (on cherche le donneur le plus compatible)." },
  { id: "autre", n: "une cellule d’une autre personne", m: [4, 5, 6, 7], r: "Combinaison différente : NON-SOI → rejet (allogreffe)." },
  { id: "espece", n: "une cellule d’un autre animal", m: null, r: "Marqueurs très différents : NON-SOI → rejet rapide (xénogreffe)." },
];
function MarkedCell({ x, y, m, label, sp }) {
  const pos = [[-42, -34, -40], [42, -34, 40], [-46, 20, -110], [46, 20, 110]];
  return <g>
    <path d={`M${x - 48} ${y} Q${x - 46} ${y - 44} ${x} ${y - 46} Q${x + 50} ${y - 44} ${x + 48} ${y} Q${x + 46} ${y + 44} ${x} ${y + 46} Q${x - 48} ${y + 44} ${x - 48} ${y} Z`} fill={sp ? "#f9e79f" : "#fde2d0"} stroke={sp ? "#b7950b" : "#d98b5f"} strokeWidth={2} />
    <circle cx={x} cy={y} r={15} fill="#c39bd3" stroke="#7d3c98" />
    {pos.map(([dx, dy, r], k) => <g key={k} transform={`translate(${x + dx} ${y + dy}) rotate(${r})`}>
      {sp ? <path d="M0 0 L0 -12 M-5 -18 L0 -12 L5 -18 M-5 -18 L-5 -22 M5 -18 L5 -22" stroke="#7d6608" strokeWidth={3} fill="none" />
        : <path d="M0 0 L0 -10 L-7 -18 M0 -10 L7 -18" stroke={COLS[m[k]]} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
    </g>)}
    <text x={x} y={y + 70} textAnchor="middle" fontSize={13}>{label}</text>
  </g>;
}
export function SoiNonSoi() {
  const [w, setW] = useState("autre");
  const o = WHO.find(z => z.id === w); const self = w === "moi" || w === "jum";
  return <Fig caption="Les marqueurs du CMH (appelé HLA chez l’humain) sont des glycoprotéines de la membrane. Leur combinaison est propre à chaque individu : c’est sa « carte d’identité biologique ». Les couleurs symbolisent les différentes versions de ces molécules.">
    <div className="seg wrap">{WHO.map(z => <button key={z.id} className={w === z.id ? "on" : ""} onClick={() => setW(z.id)}>{z.n}</button>)}</div>
    <svg viewBox="0 0 640 220" role="img" aria-label="Comparaison des marqueurs du soi">
      <MarkedCell x={130} y={100} m={[0, 1, 2, 3]} label="une de mes cellules" />
      <MarkedCell x={510} y={100} m={o.m || [0, 0, 0, 0]} sp={!o.m} label={o.n} />
      <Img k="macrophage" cx={320} cy={92} w={70} />
      <text x={320} y={160} textAnchor="middle" fontSize={13}>leucocyte qui « contrôle »</text>
      <text x={320} y={200} textAnchor="middle" fontSize={17} fontWeight={700} fill={self ? "var(--pos-strong)" : "var(--neg-strong)"}>{self ? "✓ SOI : toléré" : "✗ NON-SOI : rejeté"}</text>
    </svg>
    <T as="div" className="infobox">{o.r}</T>
  </Fig>;
}

// ================= Les antigènes =================
export function Antigenes() {
  const tri = (x, y, r) => <polygon key={x + "" + y} points="0,-7 6,4 -6,4" transform={`translate(${x} ${y}) rotate(${r})`} fill="#e74c3c" stroke="#922b21" />;
  return <Fig caption="Un antigène est une molécule reconnue comme étrangère (non-soi) et capable de déclencher une réaction immunitaire.">
    <svg viewBox="0 0 680 250" role="img" aria-label="Antigènes fixés et antigènes libres">
      <rect x={6} y={6} width={460} height={238} rx={8} fill="var(--alt)" stroke="var(--border)" /><text x={18} y={30} fontSize={14} fontWeight={700}>Fixés à la surface de cellules</text>
      <rect x={476} y={6} width={198} height={238} rx={8} fill="var(--alt)" stroke="var(--border)" /><text x={488} y={30} fontSize={14} fontWeight={700}>Libres dans les liquides</text>
      <rect x={30} y={90} width={110} height={52} rx={26} fill="#fdebd0" stroke="var(--bact)" strokeWidth={3} />
      {[[45, 88, 0], [75, 84, 0], [105, 84, 0], [130, 88, 0], [45, 145, 180], [80, 148, 180], [115, 148, 180], [142, 116, 90], [28, 116, -90]].map(([a, b, r]) => tri(a, b, r))}
      <text x={85} y={190} textAnchor="middle" fontSize={13}>bactérie</text>
      <circle cx={240} cy={116} r={50} fill="#fde2d0" stroke="#d98b5f" strokeWidth={2} /><circle cx={240} cy={116} r={16} fill="#c39bd3" />
      {[[200, 100], [260, 150], [280, 100], [226, 152]].map(([a, b], k) => <polygon key={k} points={`${a},${b - 6} ${a + 5},${b - 3} ${a + 5},${b + 3} ${a},${b + 6} ${a - 5},${b + 3} ${a - 5},${b - 3}`} fill="#e8daef" stroke="var(--virus)" />)}
      {[[190, 116, -90], [290, 116, 90], [240, 66, 0], [240, 166, 180]].map(([a, b, r]) => tri(a, b, r))}
      <text x={240} y={190} textAnchor="middle" fontSize={13}>cellule infectée</text><text x={240} y={206} textAnchor="middle" fontSize={13}>par un virus</text>
      <path d="M350 80 Q380 60 410 82 Q440 100 424 130 Q430 160 396 160 Q366 170 352 146 Q330 118 350 80 Z" fill="#d7bde2" stroke="#6c3483" strokeWidth={2} /><circle cx={388} cy={118} r={18} fill="#a569bd" />
      {[[352, 80, -40], [420, 86, 40], [410, 158, 150], [342, 138, -120]].map(([a, b, r]) => tri(a, b, r))}
      <text x={390} y={190} textAnchor="middle" fontSize={13}>cellule cancéreuse</text>
      {[[520, 80], [600, 100], [560, 130], [630, 150], [530, 170], [600, 190], [650, 80]].map(([a, b], k) => <g key={k} transform={`translate(${a} ${b}) rotate(${k * 40})`}><circle r={7} fill="#8e44ad" /><circle cx={9} r={4} fill="#8e44ad" /></g>)}
      <text x={575} y={222} textAnchor="middle" fontSize={13}>toxines</text>
      <g transform="translate(20 222)"><polygon points="0,-7 6,4 -6,4" fill="#e74c3c" stroke="#922b21" /><text x={12} y={4} fontSize={12} className="axis">antigène</text></g>
    </svg>
  </Fig>;
}

// ================= Deux types de réponses immunitaires =================
export function DeuxReponses() {
  const X = d => 60 + d * 28, Y = v => 200 - v * 150;
  const inn = Array.from({ length: 81 }, (_, k) => { const d = k / 4; return [d, d < .3 ? d / .3 * .8 : .8 * Math.exp(-(d - .3) / 4) + .05]; });
  const ada = Array.from({ length: 81 }, (_, k) => { const d = k / 4; return [d, d < 4 ? 0 : Math.min(1, Math.pow((d - 4) / 7, 2)) * Math.exp(-Math.max(0, d - 12) / 5)]; });
  const path = pts => pts.map(([d, v], k) => (k ? "L" : "M") + X(d).toFixed(1) + " " + Y(v).toFixed(1)).join(" ");
  return <Fig caption="Allure générale (sans valeurs précises) : la réponse innée agit tout de suite ; la réponse adaptative demande au moins une dizaine de jours pour être pleinement efficace.">
    <svg viewBox="0 0 680 250" role="img" aria-label="Évolution des deux réponses immunitaires dans le temps">
      <line x1={60} y1={200} x2={630} y2={200} stroke="var(--muted)" /><line x1={60} y1={30} x2={60} y2={200} stroke="var(--muted)" />
      {[0, 5, 10, 15, 20].map(d => <g key={d}><line x1={X(d)} x2={X(d)} y1={200} y2={205} stroke="var(--muted)" /><text x={X(d)} y={220} textAnchor="middle" fontSize={12} className="axis">{d}</text></g>)}
      <text x={630} y={240} textAnchor="end" fontSize={12} className="axis">jours après l’infection</text>
      <text x={20} y={120} fontSize={12} className="axis" transform="rotate(-90 20 120)" textAnchor="middle">intensité</text>
      <path d={path(inn)} fill="none" stroke="#e67e22" strokeWidth={3} />
      <path d={path(ada)} fill="none" stroke="var(--accent-strong)" strokeWidth={3} />
      <text x={X(1)} y={Y(.85)} fontSize={13.5} fontWeight={700} fill="var(--bact-t)">réponse innée (immédiate)</text>
      <text x={X(10.5)} y={Y(1.04)} fontSize={13.5} fontWeight={700} fill="var(--accent-strong)">réponse adaptative (≥ 10 jours)</text>
    </svg>
  </Fig>;
}
export { Bact };
