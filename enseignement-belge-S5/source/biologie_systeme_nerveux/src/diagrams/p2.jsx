import React, { useState, useMemo } from "react";
import { Fig, LabelFig, Img, Defs } from "./common.jsx";
import { T, shuffle } from "../ui.jsx";
import { SERVIER } from "../art.js";

// ================= Stimulus → récepteur =================
export const RECEPTEURS = [
  { s: "Lumière", r: "photorécepteurs (cônes et bâtonnets)", o: "rétine de l’œil", c: "photorécepteur", v: "vue · nerf optique (II)" },
  { s: "Son (vibration de l’air)", r: "cellules ciliées de la cochlée", o: "oreille interne", c: "mécanorécepteur", v: "audition · nerf vestibulo-cochléaire (VIII)" },
  { s: "Mouvement ou inclinaison de la tête", r: "cellules ciliées surmontées d’otolithes (vestibule) et des canaux semi-circulaires", o: "oreille interne", c: "mécanorécepteur", v: "équilibre · nerf vestibulo-cochléaire (VIII)" },
  { s: "Molécules odorantes", r: "cellules réceptrices ciliées", o: "muqueuse olfactive du nez", c: "chimiorécepteur", v: "odorat · nerf olfactif (I)" },
  { s: "Molécules d’un aliment (saveur)", r: "cellules sensorielles des bourgeons du goût", o: "papilles gustatives de la langue", c: "chimiorécepteur", v: "goût · nerfs VII et IX" },
  { s: "Caresse, contact d’un vêtement", r: "corpuscules de Meissner", o: "derme, juste sous l’épiderme", c: "mécanorécepteur (tact léger)", v: "voie somato-sensorielle" },
  { s: "Coup, forte pression", r: "corpuscules de Pacini", o: "derme profond, sous la peau", c: "mécanorécepteur (pression forte)", v: "voie somato-sensorielle" },
  { s: "Chaud ou froid", r: "thermorécepteurs (terminaisons nerveuses libres)", o: "peau", c: "thermorécepteur", v: "voie somato-sensorielle" },
  { s: "Brûlure, piqûre, coupure", r: "nocicepteurs (terminaisons nerveuses libres)", o: "peau, muscles, organes", c: "nocicepteur (douleur)", v: "voie somato-sensorielle" },
  { s: "Étirement d’un muscle", r: "fuseaux neuromusculaires", o: "muscles squelettiques", c: "propriocepteur (mécanorécepteur)", v: "voie somato-sensorielle (proprioception)" },
  { s: "Estomac ou vessie qui se remplit", r: "récepteurs sensibles à l’étirement de la paroi", o: "viscères", c: "mécanorécepteur viscéral", v: "voie viscéro-sensorielle" },
  { s: "Sang trop concentré (manque d’eau)", r: "osmorécepteurs", o: "hypothalamus, dans l’encéphale", c: "chimiorécepteur interne", v: "milieu intérieur (homéostasie)" },
  { s: "Pression du sang dans les artères", r: "barorécepteurs", o: "paroi de grosses artères (aorte, carotides)", c: "mécanorécepteur viscéral", v: "voie viscéro-sensorielle" },
];
export function Recepteurs() {
  const [mode, setMode] = useState("explore");
  const [k, setK] = useState(0);
  const [q, setQ] = useState(null);
  const newQ = () => { const i = Math.floor(Math.random() * RECEPTEURS.length); const others = shuffle(RECEPTEURS.filter((_, j) => j !== i)).slice(0, 3); setQ({ i, opts: shuffle([RECEPTEURS[i], ...others]), ans: null }); };
  const R = RECEPTEURS[k];
  return <Fig controls={<div className="seg" role="group" aria-label="Mode">
    <button className={mode === "explore" ? "on" : ""} onClick={() => setMode("explore")}>Explorer</button>
    <button className={mode === "quiz" ? "on" : ""} onClick={() => { setMode("quiz"); newQ(); }}>Devine le récepteur</button>
  </div>} caption="Chaque récepteur est spécifique : il est sensible à un seul type de stimulus. Tous transforment ce stimulus en message nerveux.">
    {mode === "explore" ? <>
      <div className="stimgrid">{RECEPTEURS.map((x, i) => <button key={i} className={"btn small" + (k === i ? " on" : "")} onClick={() => setK(i)}>{x.s}</button>)}</div>
      <div className="infobox">
        <span><b>Stimulus :</b> {R.s}</span>
        <span><b>Récepteur :</b> {R.r}</span>
        <span><b>Où ?</b> {R.o}</span>
        <span><b>Type :</b> {R.c}</span>
        <span><b>Message transmis par :</b> {R.v}</span>
      </div>
    </> : q && <>
      <div className="prompt">Stimulus : <span className="acc">{RECEPTEURS[q.i].s}</span>. Quel récepteur le détecte ?</div>
      <div className="opts">{q.opts.map((o, n) => { const good = o === RECEPTEURS[q.i]; return <button key={n} className={"opt" + (q.ans != null ? (good ? " good" : q.ans === n ? " bad" : "") : "")} disabled={q.ans != null} onClick={() => setQ(x => ({ ...x, ans: n }))}><span className="k">{"ABCD"[n]}</span><span>{o.r}</span></button>; })}</div>
      {q.ans != null && <div className={"feedback " + (q.opts[q.ans] === RECEPTEURS[q.i] ? "ok" : "ko")}>{RECEPTEURS[q.i].r} : {RECEPTEURS[q.i].o} ({RECEPTEURS[q.i].c}). <button className="btn small" onClick={newQ}>Autre stimulus</button></div>}
    </>}
  </Fig>;
}

// ================= Les récepteurs de la peau (illustration Servier) =================
const kS = 380 / 600, oxS = 210, oyS = 7;
const PS = (x, y) => [oxS + x * kS, oyS + y * kS];
export const PEAU = {
  vb: [740, 380], alt: "Coupe de la peau et ses récepteurs sensoriels", fs: 14,
  draw: () => <Img k="peau" x={oxS} y={oyS} w={380} />,
  items: [
    { id: "epiderme", name: "épiderme", p: PS(300, 100), l: [200, 28], a: "end" },
    { id: "libres", name: "terminaisons libres", p: PS(292, 128), l: [200, 66], a: "end" },
    { id: "meissner", name: "corpuscule de Meissner", p: PS(255, 222), l: [200, 106], a: "end" },
    { id: "pacini", name: "corpuscule de Pacini", p: PS(130, 280), l: [200, 168], a: "end" },
    { id: "fibre", name: "fibre nerveuse sensitive", p: PS(243, 330), l: [200, 228], a: "end" },
    { id: "vaisseau", name: "vaisseau sanguin", p: PS(215, 410), l: [200, 290], a: "end" },
    { id: "hypoderme", name: "hypoderme (graisse)", p: PS(160, 500), l: [200, 345], a: "end" },
    { id: "poil", name: "poil", p: PS(560, 60), l: [600, 30], a: "start" },
    { id: "glande", name: "glande sudoripare", p: PS(462, 300), l: [600, 200], a: "start" },
    { id: "derme", name: "derme", p: PS(390, 330), l: [600, 250], a: "start" },
  ],
};
export const Peau = props => <LabelFig def={PEAU} credit={SERVIER} caption="Doc. 1 p. 62 : Meissner = tact léger ; Pacini = pression forte ; terminaisons libres = douleur, chaud et froid. Ces récepteurs sont inégalement répartis (135 récepteurs du toucher par cm² sur la pulpe des doigts, 5 à 7 sur la face extérieure de la cuisse)." {...props} />;

const STIM_PEAU = [
  ["caresse", "Une caresse, un vêtement", "meissner", "Les corpuscules de Meissner, juste sous l’épiderme, répondent à une pression légère : ils permettent de sentir une caresse ou le contact des vêtements."],
  ["coup", "Un coup, une forte pression", "pacini", "Les corpuscules de Pacini, plus profonds et formés de couches emboîtées comme un oignon, répondent à une pression intense : ils nous avertissent d’un coup."],
  ["brulure", "Une brûlure, une piqûre", "libres", "Les nocicepteurs (terminaisons nerveuses libres) détectent ce qui abîme les tissus : c’est la douleur, un signal d’alarme."],
  ["chaud", "Le chaud ou le froid", "libres", "Les thermorécepteurs (d’autres terminaisons libres) détectent la température : les uns sont sensibles au chaud, les autres au froid."],
];
export function PeauStim() {
  const [s, setS] = useState("caresse");
  const st = STIM_PEAU.find(x => x[0] === s);
  return <div className="stack" style={{ gap: ".4rem" }}>
    <div className="seg wrap" role="group" aria-label="Stimulus">{STIM_PEAU.map(x => <button key={x[0]} className={s === x[0] ? "on" : ""} onClick={() => setS(x[0])}>{x[1]}</button>)}</div>
    <LabelFig key={s} def={PEAU} highlight={st[2]} credit={SERVIER} />
    <T as="div" className="infobox">{st[3]}</T>
  </div>;
}

// ================= Densité des récepteurs et test du compas =================
const ZONES = [["pulpe", "pulpe des doigts", 3], ["paume", "paume de la main", 10], ["avbras", "avant-bras", 35], ["cuisse", "cuisse", 45], ["dos", "dos", 50]];
export function Densite() {
  const [z, setZ] = useState("pulpe");
  const [e, setE] = useState(8);
  const seuil = ZONES.find(x => x[0] === z)[2];
  const sc = 600 / 70; // unités par mm
  const centers = []; for (let x = 300 - 35 * sc; x <= 300 + 35 * sc + 1; x += seuil * sc) centers.push(x);
  const p1 = 300 - e / 2 * sc, p2 = 300 + e / 2 * sc;
  const field = x => centers.findIndex(c => Math.abs(c - x) <= seuil * sc / 2 + .01);
  const deux = field(p1) !== field(p2);
  const dots135 = useMemo(() => Array.from({ length: 135 }, (_, i) => [6 + ((i * 0.618034) % 1) * 108, 6 + ((i + .5) / 135) * 108]), []);
  const dots6 = [[30, 40], [95, 25], [60, 75], [20, 110], [105, 95], [70, 120]];
  return <Fig caption="Plus les récepteurs sont nombreux, plus chacun « surveille » une petite zone de peau. Deux pointes posées dans la zone d’un même récepteur ne donnent qu’une seule sensation. Seuils : valeurs moyennes approximatives chez l’adulte.">
    <svg viewBox="0 0 640 180" role="img" aria-label="Densité des récepteurs du toucher">
      <g transform="translate(100 6)"><rect width={120} height={120} fill="#fdebd0" stroke="#ca6f1e" />{dots135.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill="#2e86c1" />)}</g>
      <text x={160} y={148} textAnchor="middle" fontSize={14} fontWeight={700}>Pulpe des doigts</text><text x={160} y={168} textAnchor="middle" fontSize={13}>135 récepteurs du toucher par cm²</text>
      <g transform="translate(420 6)"><rect width={120} height={120} fill="#fdebd0" stroke="#ca6f1e" />{dots6.map(([x, y], i) => <circle key={i} cx={x * .88} cy={y * .88} r={3.2} fill="#2e86c1" />)}</g>
      <text x={480} y={148} textAnchor="middle" fontSize={14} fontWeight={700}>Face extérieure de la cuisse</text><text x={480} y={168} textAnchor="middle" fontSize={13}>5 à 7 par cm²</text>
    </svg>
    <div className="seg wrap" role="group" aria-label="Zone du corps">{ZONES.map(x => <button key={x[0]} className={z === x[0] ? "on" : ""} onClick={() => setZ(x[0])}>{x[1]}</button>)}</div>
    <label className="row daypick"><b>Écart des pointes du compas : {e} mm</b><input type="range" min={1} max={60} value={e} onChange={ev => setE(+ev.target.value)} aria-label="Écart des pointes en millimètres" /></label>
    <svg viewBox="0 0 600 120" role="img" aria-label="Test du compas">
      <rect x={0} y={60} width={600} height={50} fill="#fdebd0" stroke="#ca6f1e" />
      {centers.map((c, i) => <g key={i}><ellipse cx={c} cy={78} rx={seuil * sc / 2} ry={14} fill="rgba(46,134,193,.10)" stroke="#2e86c1" strokeDasharray="3 3" /><circle cx={c} cy={78} r={3} fill="#2e86c1" /></g>)}
      {[p1, p2].map((x, i) => <path key={i} d={`M${x} 60 L${x - 5} 10 L${x + 5} 10 Z`} fill="#7f8c8d" stroke="#424949" />)}
      <path d={`M${p1} 10 L${p2} 10`} stroke="#424949" strokeWidth={3} />
      <text x={300} y={104} textAnchor="middle" fontSize={11} className="axis">zones de peau surveillées par chaque récepteur (cercles pointillés)</text>
    </svg>
    <div className={"feedback " + (deux ? "ok" : "ko")}>{deux ? "Deux récepteurs différents sont touchés : tu sens deux pointes." : "Les deux pointes touchent la zone d’un seul récepteur : tu ne sens qu’une seule pointe."} (Seuil moyen pour la zone « {ZONES.find(x => x[0] === z)[1]} » : environ {seuil} mm.)</div>
  </Fig>;
}

// ================= Le fuseau neuromusculaire =================
export function Fuseau() {
  const [s, setS] = useState(20);
  const f = 1 + s / 250;
  const n = 1 + Math.round(s / 14);
  const path = "M330 120 C330 70 360 40 420 30 L620 14";
  return <Fig caption="Doc. 2 p. 63 : le fuseau neuromusculaire est un récepteur de l’étirement (propriocepteur). Déplace le curseur : plus le muscle est étiré, plus le fuseau envoie de messages nerveux vers la moelle épinière.">
    <label className="row daypick"><b>Étirement du muscle : {s} %</b><input type="range" min={0} max={100} value={s} onChange={e => setS(+e.target.value)} aria-label="Étirement du muscle" /></label>
    <svg viewBox="0 0 640 260" role="img" aria-label="Fuseau neuromusculaire dans un muscle">
      <Defs />
      <g transform={`translate(${330 - 330 * f} 0) scale(${f} 1)`}>
        <rect x={40} y={100} width={580} height={110} rx={50} fill="#f5b7b1" stroke="#c0392b" strokeWidth={2} />
        {[115, 135, 175, 195].map(y => <line key={y} x1={70} y1={y} x2={590} y2={y} stroke="#e6b0aa" strokeWidth={8} strokeLinecap="round" />)}
        <path d="M230 155 Q330 126 430 155 Q330 184 230 155 Z" fill="#fdebd0" stroke="#a04000" strokeWidth={2} />
        {[146, 155, 164].map(y => <line key={y} x1={262} y1={y} x2={398} y2={y} stroke="#e59866" strokeWidth={4} strokeLinecap="round" />)}
      </g>
      <path d={`M${330 - 34 * f} 150 q8 -14 16 0 q8 14 16 0 q8 -14 16 0 q8 14 16 0`} fill="none" stroke="#2e86c1" strokeWidth={3} />
      <path d={path} fill="none" stroke="#2e86c1" strokeWidth={3} />
      <g key={n}>{Array.from({ length: n }, (_, i) => <circle key={i} r={5} fill="#f1c40f" stroke="#7d6608"><animateMotion dur="1.6s" repeatCount="indefinite" path={path} begin={(i * 1.6 / n).toFixed(2) + "s"} /></circle>)}</g>
      <text x={620} y={36} textAnchor="end" fontSize={13}>vers la moelle épinière</text>
      <text x={20} y={240} fontSize={13}>fibres musculaires « banales »</text>
      <line x1={110} y1={226} x2={120} y2={196} className="leader" />
      <text x={390} y={240} fontSize={13}>fuseau : fibres modifiées</text>
      <line x1={470} y1={226} x2={380} y2={162} className="leader" />
      <text x={130} y={62} fontSize={13}>fibre nerveuse sensitive (dendrite) enroulée</text>
      <line x1={250} y1={68} x2={315} y2={140} className="leader" />
    </svg>
    <div className="meter"><span>Messages envoyés :</span><span className="bigval">{n}</span><span className="small muted">{s < 25 ? "peu de messages : muscle peu étiré" : s < 70 ? "plus de messages" : "beaucoup de messages : muscle très étiré"}</span></div>
  </Fig>;
}

// ================= La plaque motrice (jonction neuromusculaire) =================
const stri = (y, x0, x1) => Array.from({ length: Math.floor((x1 - x0) / 12) }, (_, i) => <line key={i} x1={x0 + 6 + i * 12} y1={y + 4} x2={x0 + 6 + i * 12} y2={y + 52} stroke="#d98880" strokeWidth={2} />);
export const PLAQUE = {
  vb: [660, 300], alt: "Neurone moteur et plaques motrices sur des fibres musculaires", fs: 14,
  draw: () => <g>
    <rect x={150} y={150} width={480} height={56} rx={26} fill="#f5b7b1" stroke="#c0392b" />{stri(150, 160, 620)}
    <rect x={150} y={222} width={480} height={56} rx={26} fill="#f5b7b1" stroke="#c0392b" />{stri(222, 160, 620)}
    <ellipse cx={470} cy={192} rx={14} ry={6} fill="#a93226" /><ellipse cx={540} cy={262} rx={14} ry={6} fill="#a93226" />
    <path d="M30 30 L250 110" stroke="#c0392b" strokeWidth={5} />
    {[[52, 38], [100, 55], [148, 73], [196, 90]].map(([x, y], i) => <rect key={i} x={x} y={y - 9} width={42} height={18} rx={9} transform={`rotate(20 ${x} ${y})`} fill="#fcf3cf" stroke="#b7950b" />)}
    <path d="M250 110 Q280 128 300 150 M250 110 Q330 120 370 150 M262 116 Q300 190 330 222" stroke="#c0392b" strokeWidth={3} fill="none" />
    {[[300, 154], [370, 154], [330, 226]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={16} ry={7} fill="#922b21" /><circle cx={x - 8} cy={y} r={3} fill="#f1948a" /><circle cx={x + 6} cy={y - 1} r={3} fill="#f1948a" /></g>)}
  </g>,
  items: [
    { id: "axone", name: "axone du neurone moteur", p: [60, 40], l: [20, 200], a: "start" },
    { id: "myeline", name: "gaine de myéline", p: [170, 82], l: [170, 30], a: "start" },
    { id: "ramif", name: "ramification terminale de l’axone", p: [282, 128], l: [330, 66], a: "start" },
    { id: "plaque", name: "plaque motrice", p: [370, 154], l: [430, 100], a: "start" },
    { id: "fibre", name: "fibre musculaire squelettique", p: [600, 180], l: [440, 136], a: "start" },
    { id: "noyau", name: "noyau de la fibre musculaire", p: [540, 262], l: [430, 296], a: "start" },
  ],
};
export const Plaque = props => <LabelFig def={PLAQUE} caption="Doc. 3 p. 63 : l’axone du neurone moteur se ramifie à son extrémité ; chaque ramification forme une plaque motrice sur une fibre musculaire. Un seul neurone moteur commande ainsi plusieurs fibres." {...props} />;
