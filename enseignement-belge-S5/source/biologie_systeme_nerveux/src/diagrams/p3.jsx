import React, { useState, useMemo } from "react";
import { Fig, LabelFig, Img, Defs, Photo } from "./common.jsx";
import { T, Icon } from "../ui.jsx";

// ================= Le neurone =================
const SOMA = "118,128 138,112 160,116 178,130 190,150 178,170 160,184 138,186 118,172 110,150";
const DENDS = ["M120 130 L90 100 L60 88 M90 100 L82 68", "M138 113 L130 70 L112 40 M130 70 L152 44", "M115 170 L85 200 L55 206 M85 200 L80 236", "M140 186 L135 230 L114 262 M135 230 L160 256", "M111 150 L70 150 L40 134 M70 150 L44 170"];
const MYEL = [236, 302, 368, 434, 500];
export const NEURONE = {
  vb: [700, 300], alt: "Schéma d’un neurone", fs: 14,
  draw: () => <g>
    {DENDS.map((d, i) => <path key={i} d={d} fill="none" stroke="#d4ac0d" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />)}
    <path d="M186 141 L224 147 L224 153 L186 159 Z" fill="#f9e79f" stroke="#b7950b" />
    <polygon points={SOMA} fill="#f9e79f" stroke="#b7950b" strokeWidth={2} strokeLinejoin="round" />
    {[[130, 135], [168, 137], [132, 166], [170, 165], [150, 126], [152, 177]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={4.5} ry={2.6} fill="#6c3483" />)}
    <circle cx={150} cy={150} r={15} fill="#d2b4de" stroke="#7d3c98" strokeWidth={1.5} /><circle cx={153} cy={147} r={4} fill="#6c3483" />
    <line x1={222} y1={150} x2={592} y2={150} stroke="#b7950b" strokeWidth={4} />
    {MYEL.map(x => <rect key={x} x={x} y={139} width={58} height={22} rx={11} fill="#fdfefe" stroke="#7f8c8d" strokeWidth={1.5} />)}
    <path d="M590 150 Q615 130 640 112 M590 150 L652 150 M590 150 Q615 170 640 188 M612 136 Q622 118 618 96" fill="none" stroke="#b7950b" strokeWidth={3} />
    {[[642, 110], [654, 150], [642, 190], [618, 92]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#f5b041" stroke="#9c640c" />)}
  </g>,
  items: [
    { id: "dendrites", name: "dendrites", p: [90, 100], l: [40, 30], a: "start" },
    { id: "noyau", name: "noyau", p: [150, 150], l: [175, 30], a: "middle" },
    { id: "cone", name: "cône d’implantation", p: [210, 150], l: [285, 30], a: "middle" },
    { id: "myeline", name: "gaine de myéline", p: [400, 141], l: [420, 30], a: "middle" },
    { id: "arbo", name: "arborisation terminale", p: [612, 132], l: [585, 30], a: "middle" },
    { id: "corps", name: "corps cellulaire", p: [180, 168], l: [24, 285], a: "start" },
    { id: "nissl", name: "corps de Nissl", p: [132, 166], l: [228, 285], a: "middle" },
    { id: "axone", name: "axone", p: [229, 150], l: [340, 285], a: "middle" },
    { id: "noeud", name: "nœud de Ranvier", p: [430, 150], l: [450, 285], a: "middle" },
    { id: "bouton", name: "bouton synaptique", p: [654, 150], l: [610, 285], a: "middle" },
  ],
};
const TRAJET = "M60 88 L90 100 L120 130 L150 150 L222 150 L590 150 L652 150";
export function Neurone(props) {
  const [run, setRun] = useState(0);
  if (props.highlight || props.numbers) return <LabelFig def={NEURONE} {...props} />;
  const extra = run > 0 && <g key={run}><circle r={9} fill="#e74c3c" opacity={.85}><animateMotion dur="3.2s" fill="freeze" path={TRAJET} /></circle></g>;
  return <div className="stack" style={{ gap: ".4rem" }}>
    <div className="row"><button className="btn small primary" onClick={() => setRun(r => r + 1)}><Icon n="play" />Envoyer un message nerveux</button><span className="small muted">Observe le sens : dendrites → corps cellulaire → axone → boutons synaptiques.</span></div>
    <LabelFig def={NEURONE} extra={extra} caption="Doc. 1 p. 64 : le neurone, une cellule très longue avec de nombreux prolongements. Le message nerveux est centripète dans les dendrites (vers le corps cellulaire) et centrifuge dans l’axone (en s’éloignant du corps cellulaire)." {...props} />
  </div>;
}

// ================= Des neurones de formes variées =================
function tree(x, y, ang, len, d, out) {
  if (d === 0) return;
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  out.push(`M${x.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`);
  tree(x2, y2, ang - .42, len * .74, d - 1, out); tree(x2, y2, ang + .42, len * .74, d - 1, out);
}
function MiniMulti() {
  return <svg viewBox="0 0 300 130" aria-hidden="true"><g transform="translate(-5 -12) scale(.52)">
    {DENDS.map((d, i) => <path key={i} d={d} fill="none" stroke="#d4ac0d" strokeWidth={5} />)}<polygon points={SOMA} fill="#f9e79f" stroke="#b7950b" strokeWidth={2} />
    <circle cx={150} cy={150} r={14} fill="#d2b4de" /><line x1={190} y1={150} x2={560} y2={150} stroke="#b7950b" strokeWidth={5} />
    {[236, 302, 368, 434, 500].map(x => <rect key={x} x={x} y={140} width={58} height={20} rx={10} fill="#fdfefe" stroke="#7f8c8d" />)}
  </g></svg>;
}
function MiniPurkinje() {
  const out = []; [-2.1, -1.57, -1.04].forEach(a => tree(150, 120, a, 34, 5, out));
  return <svg viewBox="0 0 300 200" aria-hidden="true"><path d={out.join(" ")} stroke="#d35400" strokeWidth={2.2} fill="none" strokeLinecap="round" /><ellipse cx={150} cy={130} rx={18} ry={14} fill="#e59866" stroke="#a04000" /><line x1={150} y1={144} x2={150} y2={198} stroke="#a04000" strokeWidth={3} /></svg>;
}
function MiniBipolaire() {
  return <svg viewBox="0 0 300 100" aria-hidden="true"><path d="M20 30 L60 50 L95 50 M20 70 L60 50" stroke="#d4ac0d" strokeWidth={4} fill="none" /><ellipse cx={120} cy={50} rx={24} ry={16} fill="#f9e79f" stroke="#b7950b" strokeWidth={2} /><circle cx={120} cy={50} r={7} fill="#d2b4de" /><path d="M144 50 L260 50 M260 50 L285 35 M260 50 L285 65" stroke="#b7950b" strokeWidth={4} fill="none" /></svg>;
}
const FORMES = [
  { id: "multi", n: "Neurone moteur (multipolaire)", where: "moelle épinière (commande les muscles)", d: "Beaucoup de dendrites courtes et ramifiées, un seul long axone entouré de myéline qui peut mesurer plus d’un mètre (de la moelle jusqu’aux orteils).", v: <MiniMulti /> },
  { id: "pyr", n: "Neurone pyramidal", where: "cortex cérébral", d: "Corps cellulaire en forme de pyramide, une longue dendrite principale vers le haut et des dendrites à la base. Il permet de communiquer avec des milliers d’autres neurones.", v: <svg viewBox="0 0 300 210" aria-hidden="true"><Img k="pyramidal" cx={150} cy={105} w={120} /></svg>, credit: "Dessin : Fabian Mikulasch (CC0, Bioicons)" },
  { id: "purk", n: "Cellule de Purkinje", where: "cervelet", d: "Un « arbre » de dendrites extrêmement ramifiées, étalées dans un seul plan, comme un éventail. Elle reçoit jusqu’à des centaines de milliers de contacts.", v: <MiniPurkinje />, photo: "purkinje" },
  { id: "t", n: "Neurone en T (sensoriel)", where: "ganglion rachidien, près de la moelle", d: "Le corps cellulaire est placé sur le côté du prolongement, d’où la forme en T. Le prolongement amène le message de la peau ou du muscle jusqu’à la moelle épinière.", v: <svg viewBox="0 0 300 110" aria-hidden="true"><Img k="neuroneT" cx={150} cy={55} w={290} /></svg>, credit: "Dessin : Marnie Maddock (CC BY 4.0, Bioicons)" },
  { id: "bip", n: "Neurone bipolaire", where: "rétine de l’œil, muqueuse olfactive", d: "Une seule dendrite d’un côté du corps cellulaire et un axone de l’autre côté.", v: <MiniBipolaire /> },
];
export function Formes() {
  const [k, setK] = useState("multi");
  const F = FORMES.find(f => f.id === k);
  return <Fig caption="Doc. 2 p. 64 : la morphologie des neurones est variable, mais tous ont le même plan : un corps cellulaire, des dendrites et un axone unique.">
    <div className="seg wrap" role="group" aria-label="Type de neurone">{FORMES.map(f => <button key={f.id} className={k === f.id ? "on" : ""} onClick={() => setK(f.id)}>{f.n.split(" (")[0]}</button>)}</div>
    <div style={{ maxWidth: "26rem", alignSelf: "center", width: "100%" }}>{F.v}</div>
    <div className="infobox"><b>{F.n}</b><span><b>Où ?</b> {F.where}</span><T as="span">{F.d}</T>{F.credit && <span className="small muted">{F.credit}</span>}</div>
    {F.photo && <Photo k={F.photo} w={480} />}
  </Fig>;
}

// ================= Le nerf =================
const FASC = [[160, 125, 58], [282, 135, 55], [155, 255, 55], [275, 262, 58]];
function fibres(cx, cy, r) {
  const out = []; const step = 13;
  for (let y = cy - r; y <= cy + r; y += step * .87) for (let x = cx - r; x <= cx + r; x += step) {
    const xx = x + ((Math.round((y - cy) / (step * .87)) % 2) ? step / 2 : 0);
    if (Math.hypot(xx - cx, y - cy) < r - 8 && !(Math.abs(xx - 275) < 12 && Math.abs(y - 262) < 12)) out.push([xx, y]);
  }
  return out;
}
export const NERF = {
  vb: [660, 380], alt: "Coupe transversale d’un nerf", fs: 14,
  draw: () => <g>
    <circle cx={220} cy={195} r={168} fill="#f6ddcc" stroke="#a04000" strokeWidth={4} />
    {[[215, 58, 10, "#c0392b"], [345, 205, 8, "#2e86c1"], [92, 190, 9, "#c0392b"], [210, 340, 8, "#2e86c1"], [222, 195, 7, "#c0392b"]].map(([x, y, r, c], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} stroke="#7b241c" />)}
    {FASC.map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#fef9e7" stroke="#7b241c" strokeWidth={3} />
      {fibres(x, y, r).map(([a, b], j) => <g key={j}><circle cx={a} cy={b} r={5.4} fill="#fdfefe" stroke="#7f8c8d" strokeWidth={1.2} /><circle cx={a} cy={b} r={2} fill="#b7950b" /></g>)}</g>)}
    <circle cx={275} cy={262} r={10} fill="#fdfefe" stroke="#2c3e50" strokeWidth={2} /><circle cx={275} cy={262} r={3.8} fill="#b7950b" />
  </g>,
  items: [
    { id: "vaisseau", name: "vaisseau sanguin", p: [215, 58], l: [420, 22], a: "start" },
    { id: "perinevre", name: "périnèvre (entoure un fascicule)", p: [321, 96], l: [420, 62], a: "start" },
    { id: "fascicule", name: "fascicule (faisceau de fibres)", p: [296, 120], l: [420, 108], a: "start" },
    { id: "endonevre", name: "endonèvre (entoure chaque fibre)", p: [262, 150], l: [420, 152], a: "start" },
    { id: "fibre", name: "fibre nerveuse (axone + gaine)", p: [266, 262], l: [420, 200], a: "start" },
    { id: "gaine", name: "gaine de myéline", p: [284, 260], l: [420, 242], a: "start" },
    { id: "axone", name: "axone", p: [275, 263], l: [420, 284], a: "start" },
    { id: "epinevre", name: "épinèvre (enveloppe du nerf)", p: [372, 250], l: [420, 334], a: "start" },
  ],
};
const CABLE = [["épinèvre (enveloppe du nerf)", "gaine extérieure en plastique du câble"], ["fascicules entourés de périnèvre", "groupes de fils"], ["fibres nerveuses", "fils de cuivre qui conduisent le courant"], ["gaine de myéline et endonèvre", "isolant autour de chaque fil"], ["message nerveux", "courant électrique"]];
export function Nerf(props) {
  const [m, setM] = useState("nerf");
  if (props.highlight || props.numbers) return <LabelFig def={NERF} {...props} />;
  return <div className="stack" style={{ gap: ".4rem" }}>
    <div className="seg" role="group" aria-label="Affichage"><button className={m === "nerf" ? "on" : ""} onClick={() => setM("nerf")}>Coupe d’un nerf</button><button className={m === "cable" ? "on" : ""} onClick={() => setM("cable")}>Comparer à un câble électrique</button></div>
    {m === "nerf" ? <LabelFig def={NERF} caption="Doc. 3 et 4 p. 65 : un nerf est un ensemble de fibres nerveuses (des axones, souvent entourés de myéline) regroupées en fascicules, eux-mêmes regroupés dans l’épinèvre avec des vaisseaux sanguins. Un nerf ne contient jamais de corps cellulaires." {...props} />
      : <Fig caption="Comme un câble électrique, un nerf regroupe et protège de nombreux conducteurs isolés les uns des autres ; chacun transmet son propre message.">
        <svg viewBox="0 0 600 200" role="img" aria-label="Coupe d’un câble électrique">
          <circle cx={110} cy={100} r={88} fill="#95a5a6" stroke="#2c3e50" strokeWidth={3} />
          {[[80, 70, "#e74c3c"], [140, 70, "#3498db"], [80, 130, "#27ae60"], [140, 130, "#f1c40f"]].map(([x, y, c], i) => <g key={i}><circle cx={x} cy={y} r={26} fill={c} stroke="#2c3e50" /><circle cx={x} cy={y} r={11} fill="#d35400" stroke="#6e2c00" /></g>)}
          <text x={230} y={40} fontSize={14}>gaine extérieure ↔ épinèvre</text>
          <text x={230} y={80} fontSize={14}>isolant coloré ↔ gaine de myéline</text>
          <text x={230} y={120} fontSize={14}>fil de cuivre ↔ axone (fibre nerveuse)</text>
          <text x={230} y={160} fontSize={14}>courant électrique ↔ message nerveux</text>
        </svg>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Dans le nerf</th><th>Dans le câble électrique</th></tr></thead><tbody>{CABLE.map(([a, b], i) => <tr key={i}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></div>
      </Fig>}
  </div>;
}

// ================= La synapse =================
export const SYNAPSE = {
  vb: [600, 240], alt: "Schéma d’une synapse", fs: 14,
  draw: () => <g>
    <path d="M0 120 L150 120" stroke="#b7950b" strokeWidth={8} />
    <path d="M150 120 Q160 60 230 62 Q290 64 292 120 Q290 176 230 178 Q160 180 150 120 Z" fill="#f9e79f" stroke="#b7950b" strokeWidth={2.5} />
    {[[215, 90], [240, 100], [260, 85], [230, 125], [255, 140], [270, 115], [210, 150], [245, 160]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#fdfefe" stroke="#2e86c1" strokeWidth={2} />)}
    <path d="M316 40 Q306 120 316 200 L600 200 L600 40 Z" fill="#d6eaf8" stroke="#2e86c1" strokeWidth={2.5} />
    {[[300, 104], [298, 126], [301, 146]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.5} fill="#2e86c1" />)}
  </g>,
  items: [
    { id: "axone", name: "axone (neurone émetteur)", p: [60, 120], l: [10, 30], a: "start" },
    { id: "bouton", name: "bouton synaptique", p: [180, 92], l: [200, 225], a: "middle" },
    { id: "vesicules", name: "vésicules (neurotransmetteurs)", p: [255, 140], l: [430, 225], a: "middle" },
    { id: "fente", name: "fente synaptique", p: [304, 120], l: [330, 22], a: "start" },
    { id: "cible", name: "cellule cible (neurone, muscle…)", p: [480, 120], l: [480, 80], a: "middle" },
  ],
};
export const Synapse = props => <LabelFig def={SYNAPSE} caption="La synapse est la zone de jonction entre le bouton synaptique d’un axone et sa cellule cible (autre neurone, cellule musculaire ou glandulaire). Son fonctionnement sera étudié au chapitre 4." {...props} />;
