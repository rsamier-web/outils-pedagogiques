import React, { useState, useRef } from "react";
import { Fig, StepNav, useStep, LabelFig, Img, Photo } from "./common.jsx";
import { T, Icon } from "../ui.jsx";
import { SERVIER } from "../art.js";

// ================= L'œil (illustration Servier) =================
const kO = 520 / 600, oxO = 205, oyO = 10;
const PO = (x, y) => [oxO + x * kO, oyO + y * kO];
export const OEIL = {
  vb: [920, 470], alt: "Coupe de l’œil", fs: 15,
  draw: () => <Img k="oeil" x={oxO} y={oyO} w={520} />,
  items: [
    { id: "cornee", name: "cornée", p: PO(28, 200), l: [192, 150], a: "end" },
    { id: "aqueuse", name: "humeur aqueuse", p: PO(50, 262), l: [192, 205], a: "end" },
    { id: "pupille", name: "pupille", p: PO(72, 265), l: [192, 260], a: "end" },
    { id: "iris", name: "iris", p: PO(78, 330), l: [192, 315], a: "end" },
    { id: "cristallin", name: "cristallin", p: PO(125, 300), l: [192, 370], a: "end" },
    { id: "corps", name: "corps ciliaire", p: PO(108, 135), l: [192, 60], a: "end" },
    { id: "ligaments", name: "ligaments suspenseurs", p: PO(104, 172), l: [192, 100], a: "end" },
    { id: "sclerotique", name: "sclérotique", p: PO(300, 14), l: [742, 22], a: "start" },
    { id: "choroide", name: "choroïde", p: PO(300, 26), l: [742, 58], a: "start" },
    { id: "retine", name: "rétine", p: PO(300, 37), l: [742, 94], a: "start" },
    { id: "vitree", name: "humeur vitrée", p: PO(300, 260), l: [742, 250], a: "start" },
    { id: "aveugle", name: "tache aveugle (papille)", p: PO(472, 290), l: [742, 330], a: "start" },
    { id: "nerf", name: "nerf optique", p: PO(565, 312), l: [742, 400], a: "start" },
  ],
};
export const Oeil = props => <LabelFig def={OEIL} credit={SERVIER} caption="Doc. 1 p. 78 : coupe de l’œil. La lumière traverse la cornée, la pupille, le cristallin et l’humeur vitrée avant d’atteindre la rétine, où se trouvent les photorécepteurs." {...props} />;

// ================= La rétine : cônes et bâtonnets =================
export function Retine() {
  const [lum, setLum] = useState(80);
  const rods = lum < 55, cones = lum > 35;
  const filt = lum < 35 ? `grayscale(1) brightness(${.25 + lum / 70})` : lum < 55 ? "grayscale(.6) brightness(.85)" : "none";
  return <Fig caption="Doc. 1 p. 78 : la lumière traverse les couches de neurones avant d’atteindre les photorécepteurs. Les bâtonnets permettent de voir en nuances de gris quand il fait sombre ; les cônes permettent de voir les couleurs (rouge, vert, bleu) quand il fait clair.">
    <label className="row daypick"><b>Luminosité : {lum < 35 ? "pénombre" : lum < 55 ? "crépuscule" : "plein jour"}</b><input type="range" min={5} max={100} value={lum} onChange={e => setLum(+e.target.value)} aria-label="Luminosité" /></label>
    <div className="stack">
      <svg viewBox="0 0 520 340" role="img" aria-label="Couches de la rétine">
        <rect x={0} y={0} width={520} height={22} fill="#922b21" /><text x={6} y={16} fontSize={12} fill="#fff" style={{ stroke: "none" }}>choroïde</text>
        <rect x={0} y={22} width={520} height={14} fill="#4e342e" /><text x={6} y={33} fontSize={10} fill="#fff" style={{ stroke: "none" }}>épithélium pigmentaire</text>
        {[20, 150, 280, 410].map(x => <g key={x} className={rods ? "glow" : ""} opacity={rods ? 1 : .4}><Img k="batonnets" x={x} y={38} w={80} /></g>)}
        {[112, 242, 372, 492].map(x => <g key={x} className={cones ? "glow" : ""} opacity={cones ? 1 : .4}><Img k="cone" x={x} y={40} w={22} /></g>)}
        {[60, 190, 320, 450].map(x => <g key={x}><line x1={x} y1={134} x2={x} y2={196} stroke="#b7950b" strokeWidth={2} /><ellipse cx={x} cy={205} rx={8} ry={12} fill="#f9e79f" stroke="#b7950b" /><line x1={x} y1={217} x2={x + 10} y2={250} stroke="#b7950b" strokeWidth={2} /></g>)}
        {[100, 250, 400].map(x => <g key={x}><circle cx={x} cy={262} r={12} fill="#f5cba7" stroke="#a04000" /><path d={`M${x} 274 Q${x + 20} 296 ${x + 60} 300 L520 300`} fill="none" stroke="#a04000" strokeWidth={2} /></g>)}
        <text className="halo" x={6} y={200} fontSize={11.5}>neurones bipolaires</text><text className="halo" x={6} y={256} fontSize={11.5}>neurones ganglionnaires</text>
        <text x={514} y={316} textAnchor="end" fontSize={11.5}>vers le nerf optique</text>
        <text className="halo" x={200} y={96} fontSize={12} fontWeight={700}>bâtonnets</text><text className="halo" x={262} y={170} fontSize={12} fontWeight={700} fill="#1e8449">cônes</text>
        <path d="M30 336 L30 290" stroke="#f1c40f" strokeWidth={4} /><path d="M30 284 L24 296 L36 296 Z" fill="#f1c40f" /><text x={40} y={330} fontSize={12}>lumière (côté interne de l’œil)</text>
      </svg>
      <div className="row" style={{ alignItems: "center" }}>
        <svg viewBox="0 0 160 120" aria-label="Ce que l’on voit" style={{ filter: filt, border: "1px solid var(--border)", borderRadius: 4, width: "9rem", flex: "none" }}>
          <rect width={160} height={70} fill="#5dade2" /><rect y={70} width={160} height={50} fill="#58d68d" /><circle cx={50} cy={78} r={18} fill="#e74c3c" /><circle cx={112} cy={82} r={14} fill="#f4d03f" /><path d="M120 20 l8 12 h-16 z" fill="#8e44ad" />
        </svg>
        <span className="small">{lum < 35 ? "Seuls les bâtonnets fonctionnent : tout est en gris." : lum < 55 ? "Les couleurs pâlissent : les cônes fonctionnent mal." : "Les cônes fonctionnent : on voit les couleurs."}</span>
      </div>
    </div>
  </Fig>;
}

// ================= L'expérience de Mariotte (point aveugle) =================
export function Mariotte() {
  const [eye, setEye] = useState("droit");
  const d = eye === "droit";
  return <Fig controls={<div className="seg" role="group" aria-label="Œil testé"><button className={d ? "on" : ""} onClick={() => setEye("droit")}>Tester l’œil droit</button><button className={!d ? "on" : ""} onClick={() => setEye("gauche")}>Tester l’œil gauche</button></div>}
    caption="Doc. 2 p. 78 : à l’endroit où le nerf optique quitte l’œil (la papille), il n’y a aucun photorécepteur. L’image qui s’y forme n’est pas vue : c’est la tache aveugle. Le cerveau « bouche le trou » avec ce qui entoure.">
    <div className="infobox"><span><b>1.</b> Ferme l’œil {d ? "gauche" : "droit"}. <b>2.</b> Avec l’œil {d ? "droit" : "gauche"}, fixe la croix sans la quitter des yeux. <b>3.</b> Rapproche lentement ton visage de l’écran (ou éloigne-le) : à une certaine distance (souvent 25 à 40 cm), le gros point noir disparaît !</span></div>
    <svg className="mariotte" viewBox="0 0 600 140" role="img" aria-label="Croix et point pour l’expérience de Mariotte">
      <g transform={d ? "" : "translate(600 0) scale(-1 1)"}>
        <path d="M70 70 L110 70 M90 50 L90 90" stroke="#000" strokeWidth={5} />
        <circle cx={420} cy={70} r={22} fill="#000" />
      </g>
    </svg>
    <svg viewBox="0 0 600 170" role="img" aria-label="Explication de la tache aveugle">
      <circle cx={470} cy={85} r={60} fill="#fdfefe" stroke="#7f8c8d" strokeWidth={2} />
      <path d="M526 100 L600 112 L600 130 L522 112 Z" fill="#f5cba7" stroke="#a04000" />
      <ellipse cx={412} cy={85} rx={6} ry={20} fill="#d6eaf8" stroke="#2e86c1" />
      <path d="M60 85 L412 85 L529 85" fill="none" stroke="#2e86c1" strokeWidth={2} strokeDasharray="5 4" />
      <path d="M60 30 L412 80 L524 108" fill="none" stroke="#e74c3c" strokeWidth={2} strokeDasharray="5 4" />
      <circle cx={60} cy={30} r={10} fill="#000" /><path d="M50 85 L70 85 M60 75 L60 95" stroke="#000" strokeWidth={3} />
      <circle cx={529} cy={85} r={4} fill="#2e86c1" /><circle cx={524} cy={108} r={5} fill="#e74c3c" />
      <text x={540} y={70} fontSize={12}>fovéa</text><text x={590} y={162} textAnchor="end" fontSize={12}>papille : départ du nerf optique, sans photorécepteurs</text>
      <text x={60} y={14} fontSize={12}>point</text><text x={80} y={110} fontSize={12}>croix</text>
    </svg>
    <Photo k="fond_oeil" w={480} />
  </Fig>;
}

// ================= Le goût =================
export const GOUT = {
  vb: [640, 330], alt: "Papille et bourgeon du goût", fs: 14,
  draw: () => <g>
    <path d="M0 110 L190 110 Q205 36 320 32 Q435 36 450 110 L640 110 L640 330 L0 330 Z" fill="#f5b7b1" stroke="#c0392b" strokeWidth={2} />
    <ellipse cx={320} cy={98} rx={48} ry={60} fill="#fadbd8" stroke="#a93226" strokeWidth={2} />
    {[-30, -15, 0, 15, 30].map((dx, i) => <ellipse key={i} cx={320 + dx} cy={100} rx={7} ry={46} transform={`rotate(${dx / 3} ${320 + dx} 100)`} fill={i % 2 ? "#fdebd0" : "#f5b041"} stroke="#9c640c" strokeWidth={1} />)}
    <path d="M314 40 L318 32 M320 40 L320 30 M326 40 L322 32" stroke="#9c640c" strokeWidth={1.4} />
    <path d="M320 158 L320 300 M320 170 Q300 160 290 142 M320 175 Q340 165 350 145 M320 190 Q330 160 334 142" fill="none" stroke="#d4ac0d" strokeWidth={3} />
    {[[300, 16, "#27ae60"], [332, 10, "#e67e22"], [346, 24, "#8e44ad"], [312, 4, "#2e86c1"]].map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r={5} fill={c} />)}
    <text x={340} y={318} fontSize={12}>vers l’encéphale (nerfs VII et IX)</text>
  </g>,
  items: [
    { id: "molecules", name: "molécules de l’aliment", p: [332, 10], l: [180, 18], a: "end" },
    { id: "pore", name: "pore gustatif", p: [320, 36], l: [470, 22], a: "start" },
    { id: "papille", name: "papille gustative", p: [240, 72], l: [140, 70], a: "end" },
    { id: "sensorielle", name: "cellule sensorielle", p: [305, 100], l: [175, 150], a: "end" },
    { id: "bourgeon", name: "bourgeon du goût", p: [366, 128], l: [480, 100], a: "start" },
    { id: "soutien", name: "cellule de soutien", p: [335, 112], l: [480, 160], a: "start" },
    { id: "fibre", name: "fibre nerveuse", p: [320, 240], l: [480, 240], a: "start" },
  ],
};
export const Gout = props => <LabelFig def={GOUT} caption="Doc. 3 p. 79 : les papilles de la langue contiennent des bourgeons du goût. Les molécules de l’aliment se lient aux récepteurs membranaires des cellules sensorielles, qui transmettent le message à des neurones sensitifs." {...props} />;

// ================= L'odorat =================
export const ODORAT = {
  vb: [780, 340], alt: "La muqueuse olfactive", fs: 14,
  draw: () => <g>
    <ellipse cx={390} cy={36} rx={130} ry={24} fill="#f9e79f" stroke="#b7950b" strokeWidth={2} />
    <rect x={60} y={74} width={520} height={22} fill="#ecf0f1" stroke="#95a5a6" />{[200, 280, 360, 440].map(x => <rect key={x} x={x - 4} y={74} width={8} height={22} fill="var(--view)" />)}
    {[110, 170, 250, 330, 410, 490, 540].map(x => <rect key={x} x={x - 14} y={100} width={28} height={140} rx={6} fill="#e8daef" stroke="#a569bd" strokeWidth={1} />)}
    {[140, 210, 290, 370, 450, 515].map((x, i) => <g key={x}>
      <path d={`M${x} 100 L${x} 82 Q${x} 60 ${300 + (i % 4) * 55} 58`} fill="none" stroke="#d4ac0d" strokeWidth={2.4} />
      <ellipse cx={x} cy={165} rx={11} ry={16} fill="#f5b041" stroke="#9c640c" /><line x1={x} y1={181} x2={x} y2={240} stroke="#9c640c" strokeWidth={3} />
      <path d={`M${x} 240 l-10 20 M${x} 240 l0 24 M${x} 240 l10 20`} stroke="#9c640c" strokeWidth={1.4} />
    </g>)}
    {[[120, 228], [260, 230], [400, 226], [500, 230]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#d5dbdb" stroke="#7f8c8d" />)}
    <rect x={60} y={252} width={520} height={20} fill="#d6eaf8" opacity={.8} />
    {[[150, 300, "#e67e22"], [230, 292, "#27ae60"], [330, 306, "#8e44ad"], [470, 296, "#e67e22"], [520, 310, "#27ae60"]].map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r={5} fill={c} />)}
    <text x={320} y={334} textAnchor="middle" fontSize={12}>cavité nasale (air inspiré)</text>
  </g>,
  items: [
    { id: "bulbe", name: "bulbe olfactif (encéphale)", p: [470, 36], l: [600, 24], a: "start" },
    { id: "os", name: "os (lame criblée)", p: [100, 85], l: [20, 54], a: "start" },
    { id: "axones", name: "axones : nerf olfactif (I)", p: [210, 70], l: [20, 20], a: "start" },
    { id: "receptrice", name: "cellule réceptrice", p: [515, 165], l: [600, 150], a: "start" },
    { id: "soutien", name: "cellule de soutien", p: [540, 130], l: [600, 104], a: "start" },
    { id: "basale", name: "cellule basale", p: [500, 230], l: [600, 200], a: "start" },
    { id: "cils", name: "cils", p: [525, 258], l: [600, 250], a: "start" },
    { id: "mucus", name: "mucus", p: [250, 262], l: [20, 280], a: "start" },
    { id: "odeurs", name: "molécules odorantes", p: [330, 306], l: [20, 316], a: "start" },
  ],
};
export const Odorat = props => <LabelFig def={ODORAT} caption="Doc. 4 p. 79 : les cellules ciliées de la muqueuse olfactive détectent les molécules odorantes dissoutes dans le mucus et transmettent l’information au nerf olfactif, puis au bulbe olfactif de l’encéphale." {...props} />;

// ================= L'oreille (illustration Servier) =================
const kR = 520 / 600, oxR = 190, oyR = 8;
const PR = (x, y) => [oxR + x * kR, oyR + y * kR];
export const OREILLE = {
  vb: [930, 450], alt: "Coupe de l’oreille", fs: 15,
  draw: () => <g><Img k="oreille" x={oxR} y={oyR} w={520} /><text x={oxR + 80} y={440} fontSize={12} className="axis">oreille externe</text><text x={oxR + 310} y={440} fontSize={12} className="axis">moyenne</text><text x={oxR + 420} y={440} fontSize={12} className="axis">interne</text></g>,
  items: [
    { id: "pavillon", name: "pavillon", p: PR(75, 300), l: [178, 300], a: "end" },
    { id: "conduit", name: "conduit auditif externe", p: PR(250, 268), l: [178, 380], a: "end" },
    { id: "tympan", name: "tympan", p: PR(370, 268), l: [745, 300], a: "start" },
    { id: "marteau", name: "marteau", p: PR(364, 198), l: [178, 60], a: "end" },
    { id: "enclume", name: "enclume", p: PR(392, 214), l: [178, 120], a: "end" },
    { id: "etrier", name: "étrier", p: PR(440, 238), l: [745, 250], a: "start" },
    { id: "canaux", name: "canaux semi-circulaires", p: PR(420, 168), l: [745, 30], a: "start" },
    { id: "nerf", name: "nerf auditif (VIII)", p: PR(535, 192), l: [745, 110], a: "start" },
    { id: "cochlee", name: "cochlée", p: PR(492, 238), l: [745, 180], a: "start" },
    { id: "trompe", name: "trompe d’Eustache", p: PR(425, 330), l: [745, 370], a: "start" },
  ],
};
export const Oreille = props => <LabelFig def={OREILLE} credit={SERVIER} caption="Doc. 5 p. 79 : l’oreille externe capte le son, l’oreille moyenne (tympan et osselets) transmet les vibrations, l’oreille interne contient la cochlée (audition) et le vestibule avec les canaux semi-circulaires (équilibre)." {...props} />;

const STEPS_S = [
  { t: "Le pavillon", d: "Le son est une vibration de l’air. Le pavillon de l’oreille externe le capte et le dirige dans le conduit auditif.", h: "pavillon" },
  { t: "Le tympan vibre", d: "Le conduit auditif concentre le son sur la petite surface du tympan, une membrane qui se met à vibrer.", h: "tympan" },
  { t: "Les osselets", d: "Trois minuscules os de l’oreille moyenne, le marteau, l’enclume et l’étrier, transmettent et amplifient les vibrations jusqu’à l’oreille interne.", h: "enclume" },
  { t: "La cochlée", d: "Dans la cochlée, remplie de liquide, des cellules ciliées sensibles à la pression détectent les vibrations. Chaque région de la cochlée est sensible à certaines fréquences (aigus ou graves).", h: "cochlee" },
  { t: "Le nerf auditif", d: "Les cellules ciliées produisent un message nerveux transmis par le nerf vestibulo-cochléaire (VIII) à l’encéphale, qui l’interprète comme un son plus ou moins aigu et plus ou moins fort.", h: "nerf" },
];
export function TrajetSon() {
  const [i, setI] = useStep(STEPS_S.length);
  return <Fig caption="Le trajet du son, étape par étape.">
    <LabelFig key={i} def={OREILLE} highlight={STEPS_S[i].h} credit={SERVIER} />
    <StepNav i={i} set={setI} steps={STEPS_S} />
  </Fig>;
}

// ================= L'équilibre : les otolithes =================
const POS = [["droite", "Tête droite", 0], ["avant", "Tête penchée en avant", 30], ["arriere", "Tête penchée en arrière", -30]];
export function Equilibre() {
  const [p, setP] = useState("droite");
  const ang = POS.find(x => x[0] === p)[2];
  const shift = Math.sin(ang * Math.PI / 180) * 26;
  return <Fig controls={<div className="seg wrap" role="group" aria-label="Position de la tête">{POS.map(x => <button key={x[0]} className={p === x[0] ? "on" : ""} onClick={() => setP(x[0])}>{x[1]}</button>)}</div>}
    caption="Doc. 5 p. 79 : dans le vestibule (utricule et saccule), de petits cristaux, les otolithes, reposent sur une gelée qui couvre des cellules ciliées. Quand la tête bouge ou s’incline, les otolithes glissent, les cils se courbent et les cellules envoient un message nerveux à l’encéphale.">
    <svg viewBox="0 0 640 260" role="img" aria-label="Otolithes et position de la tête">
      <g transform={`rotate(${ang} 120 140)`}>
        <ellipse cx={120} cy={130} rx={60} ry={72} fill="var(--body)" stroke="#a04000" strokeWidth={2} />
        <path d={`M178 120 L198 138 L178 146`} fill="var(--body)" stroke="#a04000" strokeWidth={2} /><circle cx={150} cy={108} r={5} fill="#2c3e50" />
        <path d="M60 120 Q90 50 160 70" fill="none" stroke="#6e2c00" strokeWidth={10} strokeLinecap="round" />
      </g>
      <text x={120} y={250} textAnchor="middle" fontSize={13}>{POS.find(x => x[0] === p)[1]}</text>
      <g transform="translate(236 30) scale(.85)">
        <rect x={0} y={150} width={340} height={40} fill="#fadbd8" stroke="#c0392b" />
        {[30, 90, 150, 210, 270, 320].map(x => <g key={x}>
          <rect x={x - 12} y={110} width={24} height={50} rx={8} fill="#f5b041" stroke="#9c640c" />
          {[-6, 0, 6].map(dx => <line key={dx} x1={x + dx} y1={110} x2={x + dx + shift * .9} y2={70} stroke="#7d6608" strokeWidth={2} />)}
          <line x1={x} y1={160} x2={x} y2={200} stroke="#d4ac0d" strokeWidth={2.5} />
        </g>)}
        <g transform={`translate(${shift} 0)`}>
          <rect x={0} y={30} width={340} height={46} rx={6} fill="#d6eaf8" opacity={.85} stroke="#2e86c1" />
          {Array.from({ length: 22 }, (_, i) => <rect key={i} x={8 + i * 15} y={18 + (i % 3) * 5} width={11} height={11} transform={`rotate(${i * 23} ${13 + i * 15} ${23 + (i % 3) * 5})`} fill="#ecf0f1" stroke="#7f8c8d" />)}
        </g>
        <text x={350} y={28} fontSize={14}>otolithes</text><text x={350} y={58} fontSize={14}>gelée</text><text x={350} y={136} fontSize={14}>cellules ciliées</text><text x={350} y={205} fontSize={14}>fibres nerveuses</text>
      </g>
    </svg>
    <div className="infobox">{ang === 0 ? "Tête droite : les cils sont droits, le message nerveux correspond à la position de repos." : "Les otolithes, plus lourds que la gelée, glissent vers le bas : les cils se courbent et la fréquence des messages nerveux change. L’encéphale sait ainsi comment la tête est inclinée."} L’utricule renseigne surtout sur les accélérations horizontales, le saccule sur les accélérations verticales ; les canaux semi-circulaires détectent les rotations de la tête.</div>
  </Fig>;
}

// ================= Le son : fréquence et intensité =================
let audioCtx = null;
function bip(freq) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain(); const t = audioCtx.currentTime;
    o.type = "sine"; o.frequency.value = Math.max(60, Math.min(12000, freq));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .05); g.gain.linearRampToValueAtTime(0, t + .9);
    o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + .95);
  } catch (e) { /* audio indisponible */ }
}
export function Son() {
  const [lf, setLf] = useState(Math.log10(440));
  const [db, setDb] = useState(60);
  const f = Math.round(10 ** lf);
  const cycles = 1.5 + (lf - Math.log10(20)) * 4.2;
  const amp = 6 + db / 130 * 58;
  let d = "M0 80"; for (let x = 0; x <= 600; x += 2) d += ` L${x} ${(80 - amp * Math.sin(x / 600 * cycles * 2 * Math.PI)).toFixed(1)}`;
  const zone = f < 250 ? "son grave" : f < 2000 ? "son médium" : "son aigu";
  const dz = db < 50 ? ["calme", "#27ae60"] : db < 80 ? ["bruyant", "#f1c40f"] : db < 100 ? ["dangereux si l’exposition dure", "#e67e22"] : db < 120 ? ["très dangereux, même brièvement", "#e74c3c"] : ["seuil de la douleur", "#922b21"];
  return <Fig caption="Doc. p. 84 : un son est une vibration mécanique qui se propage dans l’air, l’eau ou un solide. Sa fréquence (en hertz, Hz : nombre de vibrations par seconde) fait qu’il est grave ou aigu ; son intensité se mesure en décibels (dB). L’oreille humaine perçoit environ de 20 Hz à 20 000 Hz.">
    <label className="row daypick"><b>Fréquence : {f.toLocaleString("fr-BE")} Hz ({zone})</b><input type="range" min={Math.log10(20)} max={Math.log10(20000)} step={.01} value={lf} onChange={e => setLf(+e.target.value)} aria-label="Fréquence" /></label>
    <label className="row"><b>Intensité : {db} dB</b><input type="range" min={0} max={130} value={db} onChange={e => setDb(+e.target.value)} aria-label="Intensité" style={{ flex: "1 1 12rem" }} /></label>
    <svg viewBox="0 0 600 160" role="img" aria-label="Onde sonore">
      <line x1={0} y1={80} x2={600} y2={80} className="grid" />
      <path d={d} fill="none" stroke={dz[1]} strokeWidth={2.4} />
    </svg>
    <div className="row"><button className="btn small" onClick={() => bip(f)}><Icon n="speaker" />Écouter ce son (volume doux)</button><span className="tag" style={{ borderColor: dz[1] }}>{db} dB : {dz[0]}</span></div>
    <p className="small muted">Vibrations rapides = fréquence élevée = son aigu ; vibrations lentes = fréquence basse = son grave. Le bouton joue toujours le son à faible volume, quelle que soit l’intensité choisie.</p>
  </Fig>;
}

// ================= Décibels et durée d'exposition =================
export const SOURCES = [
  ["Réacteur d’avion, seuil douloureux", 120], ["Marteau-piqueur", 115], ["Presses (usine)", 110], ["Tronçonneuse", 105], ["Tôlerie", 100], ["Tissage", 90], ["Mécanique bruyante", 87], ["Conversation", 60], ["Chuchotement", 30],
];
export const duree = L => 40 * 3600 / 2 ** ((L - 87) / 3); // en secondes, d’après le document (87 dB → 40 h par semaine)
export const fmtDuree = s => s >= 3600 * 200 ? "sans limite (pas de risque)" : s >= 3600 ? (Math.round(s / 360) / 10).toString().replace(".", ",") + " h" : s >= 60 ? Math.round(s / 60) + " min" : Math.max(1, Math.round(s)) + " s";
export function Decibels() {
  const [L, setL] = useState(105);
  const s = duree(L);
  const col = L < 80 ? "#27ae60" : L < 90 ? "#f1c40f" : L < 100 ? "#e67e22" : L < 115 ? "#e74c3c" : "#922b21";
  return <Fig caption="Doc. p. 84, d’après une étude du Dr Meyer-Bisch : durée d’exposition hebdomadaire tolérable selon le niveau sonore. Règle : chaque fois que le niveau augmente de 3 dB, le son est deux fois plus intense et la durée tolérable est divisée par deux (référence : 87 dB pendant 40 heures par semaine).">
    <div className="stack" style={{ gap: ".15rem" }}>{SOURCES.map(([n, l]) => <button key={n} className={"dbrow" + (L === l ? " on" : "")} onClick={() => setL(l)}>
      <b>{l} dB</b><span className="dbbar" style={{ width: (l / 130 * 100) + "%", background: l < 80 ? "#27ae60" : l < 90 ? "#f1c40f" : l < 100 ? "#e67e22" : l < 115 ? "#e74c3c" : "#922b21" }} /><span>{n}</span>
    </button>)}</div>
    <label className="row daypick"><b>Niveau sonore : {L} dB</b><input type="range" min={30} max={125} value={L} onChange={e => setL(+e.target.value)} aria-label="Niveau sonore en décibels" /></label>
    <div className="infobox" style={{ borderLeft: "4px solid " + col }}>
      <span>Durée d’exposition tolérable par semaine : <span className="bigval">{L < 80 ? "pas de risque" : fmtDuree(s)}</span></span>
      {L >= 87 && <span className="small">Calcul : de 87 dB à {L} dB, il y a {L - 87} dB de plus, soit {((L - 87) / 3).toFixed(1).replace(".", ",")} fois « + 3 dB ». La durée de 40 h est divisée {((L - 87) / 3).toFixed(1).replace(".", ",")} fois par 2.</span>}
    </div>
  </Fig>;
}

// ================= Des cellules ciliées détruites par le bruit =================
export function Surdite() {
  const [y, setY] = useState(0);
  const N = 18; const lost = Math.round(y / 10 * 11);
  return <Fig caption="L’exposition prolongée à des sons intenses détruit peu à peu les cellules ciliées de la cochlée, d’abord celles qui perçoivent les sons aigus. Elles ne se régénèrent pas : la surdité est irréversible. (Modèle simplifié.)">
    <label className="row daypick"><b>Années d’exposition à un bruit trop fort : {y}</b><input type="range" min={0} max={10} value={y} onChange={e => setY(+e.target.value)} aria-label="Années d’exposition" /></label>
    <svg viewBox="0 0 640 160" role="img" aria-label="Cellules ciliées de la cochlée">
      <rect x={10} y={100} width={620} height={30} fill="#fadbd8" stroke="#c0392b" />
      {Array.from({ length: N }, (_, i) => { const x = 30 + i * 34; const dead = i < lost; return <g key={i}>
        <rect x={x - 10} y={60} width={20} height={42} rx={7} fill={dead ? "#d5d8dc" : "#f5b041"} stroke={dead ? "#95a5a6" : "#9c640c"} />
        {dead ? <path d={`M${x - 4} 60 L${x - 9} 52 M${x + 3} 60 L${x + 6} 54`} stroke="#95a5a6" strokeWidth={2} /> : [-5, 0, 5].map(dx => <line key={dx} x1={x + dx} y1={60} x2={x + dx} y2={36 - Math.abs(dx)} stroke="#7d6608" strokeWidth={2} />)}
      </g>; })}
      <text x={20} y={150} fontSize={12} className="axis">← sons aigus (base de la cochlée)</text><text x={620} y={150} textAnchor="end" fontSize={12} className="axis">sons graves →</text>
    </svg>
    <div className={"feedback " + (lost === 0 ? "ok" : lost < 6 ? "info" : "ko")}>{lost === 0 ? "Toutes les cellules ciliées sont intactes." : lost < 6 ? `${lost} cellules ciliées sur ${N} sont détruites : les sons aigus sont moins bien perçus, parfois avec des sifflements dans les oreilles (acouphènes).` : `${lost} cellules sur ${N} sont détruites : la perte auditive gêne la compréhension de la parole. Les prothèses auditives sont délicates à régler et pas toujours efficaces.`}</div>
  </Fig>;
}
