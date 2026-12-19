import React, { useState } from "react";
import { Fig, StepNav, useStep, LabelFig, Body, Img, Defs } from "./common.jsx";
import { T } from "../ui.jsx";
import { SERVIER } from "../art.js";

// ================= Les trois fonctions : Elsa ouvre sa porte =================
const STEPS_F = [
  { t: "Le stimulus", d: "La clé touche la paume et les doigts d’Elsa : c’est une modification du milieu extérieur, un [[stimulus]]. Les [[récepteurs sensoriels|recepteur]] de la peau de la main la détectent." },
  { t: "Fonction sensorielle", d: "Les récepteurs produisent un message nerveux sensitif. Il remonte par une [[fibre nerveuse]] sensitive du nerf du bras jusqu’à la [[moelle épinière]], puis jusqu’au cerveau." },
  { t: "Fonction intégrative", d: "Le cerveau analyse le message, le compare avec ce qu’il a en mémoire (« c’est la forme de ma clé »), prend une décision et élabore une réponse : saisir la clé." },
  { t: "Fonction motrice", d: "Un message nerveux moteur descend du cerveau dans la moelle épinière, puis par une fibre nerveuse motrice jusqu’aux muscles de la main et du bras. Ils se contractent : Elsa saisit la clé." },
];
function FBox({ x, y, w, h, c, title, lines, on }) {
  return <g opacity={on ? 1 : .38}>
    <rect x={x} y={y} width={w} height={h} rx={6} fill={c + "22"} stroke={c} strokeWidth={on ? 3 : 1.5} />
    <text x={x + w / 2} y={y + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={c}>{title}</text>
    {lines.map((l, i) => <text key={i} x={x + w / 2} y={y + 38 + i * 15} textAnchor="middle" fontSize={11.5}>{l}</text>)}
  </g>;
}
export function Fonctions() {
  const [i, setI] = useStep(STEPS_F.length);
  const sens = "M64 323 L71 262 L82 202 L94 158 Q112 140 146 138 L146 74";
  const mot = "M154 74 L154 146 Q122 150 104 162 L92 206 L82 248";
  return <Fig caption="Doc. 1 et 2 du manuel : une action banale fait intervenir les trois fonctions du système nerveux. Bleu = message sensitif, rouge = message moteur.">
    <svg viewBox="0 0 600 430" role="img" aria-label="Elsa saisit sa clé : trajet des messages nerveux">
      <Defs />
      <g transform="translate(10 8) scale(.69)">
        <Body />
        <ellipse cx={150} cy={50} rx={24} ry={20} fill="#f5b7b1" stroke="#c0392b" strokeWidth={2} className={i === 2 ? "glow" : ""} />
        <rect x={146} y={70} width={8} height={200} rx={4} fill="#f7dc6f" stroke="#b7950b" />
        <ellipse cx={76} cy={232} rx={8} ry={24} transform="rotate(10 76 232)" fill="#e59866" stroke="#a04000" className={i === 3 ? "glow" : ""} />
        <path d={sens} fill="none" stroke="#2e86c1" strokeWidth={i === 1 ? 5 : 2.5} className={i === 1 ? "flowing" : ""} opacity={i === 1 || i === 0 ? 1 : .55} />
        <path d={mot} fill="none" stroke="#c0392b" strokeWidth={i === 3 ? 5 : 2.5} className={i === 3 ? "flowing" : ""} opacity={i === 3 ? 1 : .55} />
        <circle cx={64} cy={326} r={6} fill="#27ae60" stroke="#145a32" className={i === 0 ? "glow" : ""} />
        <g transform="translate(30 338) rotate(-20)"><circle r={8} fill="none" stroke="#7f8c8d" strokeWidth={4} /><path d="M8 0 L34 0 M24 0 L24 8 M30 0 L30 6" stroke="#7f8c8d" strokeWidth={4} fill="none" /></g>
        {i === 2 && <g><path d="M178 34 Q186 14 214 16 L290 16 Q306 16 306 32 Q306 48 290 48 L214 48 Q200 48 192 40 Z" fill="var(--view)" stroke="var(--muted)" /><text x={248} y={37} textAnchor="middle" fontSize={15}>C’est ma clé !</text></g>}
      </g>
      <text x={120} y={425} textAnchor="middle" fontSize={12} className="axis">cerveau · moelle épinière · nerf du bras</text>
      <FBox x={300} y={16} w={280} h={100} c="#27ae60" on={i === 2} title="Fonction intégrative" lines={["analyser le message, comparer à la mémoire,", "stocker une partie de l’information,", "décider et élaborer une réponse"]} />
      <FBox x={240} y={290} w={170} h={100} c="#2e86c1" on={i <= 1} title="Fonction sensorielle" lines={["détecter un stimulus", "interne ou externe", "grâce aux récepteurs"]} />
      <FBox x={425} y={290} w={170} h={100} c="#c0392b" on={i === 3} title="Fonction motrice" lines={["produire une réaction :", "musculaire (contraction)", "ou glandulaire (sécrétion)"]} />
      <path d="M325 285 L325 200 Q325 150 360 125" fill="none" stroke="#2e86c1" strokeWidth={3} markerEnd="url(#ahb)" />
      <path d="M520 122 Q555 160 545 230 L520 284" fill="none" stroke="#c0392b" strokeWidth={3} markerEnd="url(#ahr)" />
    </svg>
    <StepNav i={i} set={setI} steps={STEPS_F} />
  </Fig>;
}

// ================= Schéma-bilan : l'organisation du système nerveux =================
const ORG = {
  snc: { x: 10, y: 8, w: 700, h: 56, c: "#7f8c8d", t: "Système nerveux central (SNC)", s: "encéphale + moelle épinière · intégration", d: "Le SNC comprend l’[[encéphale]] (cerveau, cervelet, tronc cérébral) et la [[moelle épinière]]. C’est le centre d’intégration : il analyse les messages sensitifs et élabore les réponses motrices." },
  snp: { x: 10, y: 78, w: 700, h: 44, c: "#95a5a6", t: "Système nerveux périphérique (SNP)", s: "nerfs crâniens et rachidiens, ganglions, récepteurs", d: "Le SNP est tout ce qui se trouve en dehors du SNC : les [[nerfs]] (12 paires de [[nerfs crâniens]] et 31 paires de [[nerfs rachidiens]]), les [[ganglions]] et les récepteurs. Il relie le SNC au reste du corps." },
  sens: { x: 10, y: 140, w: 330, h: 44, c: "#2e86c1", t: "Voie sensorielle (afférente) ↑", s: "neurones sensoriels · vers le SNC", d: "La voie sensorielle ou [[afférente]] transmet les informations des récepteurs vers le SNC (nerfs sensitifs)." },
  somas: { x: 10, y: 204, w: 160, h: 56, c: "#2e86c1", t: "Somato-sensorielle", s: "soma = corps", d: "La voie [[somato-sensorielle|somatosensoriel]] transmet les sensations perçues par les récepteurs de la peau, des muscles squelettiques et des articulations (toucher, chaleur, douleur, position du corps)." },
  viscs: { x: 180, y: 204, w: 160, h: 56, c: "#2e86c1", t: "Viscéro-sensorielle", s: "organes internes", d: "La voie [[viscéro-sensorielle|viscerosensoriel]] transmet les informations venant des [[viscères]], des muscles lisses et du cœur (estomac plein, vessie pleine, pression du sang…)." },
  rsom: { x: 10, y: 372, w: 160, h: 66, c: "#2e86c1", t: "Récepteurs somatiques", s: ["peau, muscles", "squelettiques, articulations"], d: "Exemples : les [[corpuscules de Meissner|meissner]] (toucher léger) et de [[Pacini]] (pression forte) dans la peau, les [[fuseaux neuromusculaires|fuseau]] dans les muscles squelettiques." },
  rvis: { x: 180, y: 372, w: 160, h: 66, c: "#2e86c1", t: "Récepteurs viscéraux", s: ["viscères, cœur,", "muscles lisses"], d: "Exemples : les récepteurs sensibles à l’étirement de l’estomac ou de la vessie, à la pression du sang dans les artères, à la composition du sang." },
  mot: { x: 380, y: 140, w: 330, h: 44, c: "#c0392b", t: "Voie motrice (efférente) ↓", s: "neurones moteurs · depuis le SNC", d: "La voie motrice ou [[efférente]] transmet les ordres du SNC vers les [[effecteurs]] (nerfs moteurs). Elle se divise en voie somatique et voie autonome." },
  msom: { x: 380, y: 204, w: 150, h: 56, c: "#c0392b", t: "Motrice somatique", s: "volontaire", d: "La voie motrice somatique commande les [[muscles squelettiques]]. Ses réactions peuvent, le plus souvent, être contrôlées consciemment : elle est dite volontaire." },
  maut: { x: 540, y: 204, w: 170, h: 56, c: "#8e44ad", t: "Motrice autonome", s: "involontaire (végétative)", d: "La voie motrice [[autonome|sna]] (ou végétative) commande le cœur, les [[muscles lisses]] et les glandes. Elle fonctionne sans que nous en ayons conscience : elle est involontaire." },
  sym: { x: 540, y: 278, w: 82, h: 52, c: "#27ae60", t: "Sympathique", s: "action, stress", d: "Le système [[sympathique]] prépare l’organisme à l’action (fuite, lutte, effort) : il accélère le cœur, dilate les pupilles et les bronches, ralentit la digestion. Il dépense de l’énergie." },
  para: { x: 628, y: 278, w: 82, h: 52, c: "#8e44ad", t: "Parasymp.", s: "repos, digestion", d: "Le système [[parasympathique]] assure les tâches de routine : il ralentit le cœur, contracte les pupilles, stimule la digestion. Il économise et restaure l’énergie. Sympathique et parasympathique agissent sur les mêmes organes, mais avec des effets opposés (ils sont [[antagonistes]])." },
  esom: { x: 380, y: 372, w: 150, h: 66, c: "#c0392b", t: "Effecteurs somatiques", s: "muscles squelettiques", d: "Exemple : les muscles du bras et de la main d’Elsa." },
  evis: { x: 540, y: 372, w: 170, h: 66, c: "#8e44ad", t: "Effecteurs viscéraux", s: "cœur, muscles lisses, glandes", d: "Exemples : le cœur, les muscles lisses de l’intestin ou des bronches, les glandes salivaires et sudoripares." },
};
export function Organisation() {
  const [sel, setSel] = useState("snc");
  const [train, setTrain] = useState(false);
  const [seen, setSeen] = useState({});
  const click = k => { setSel(k); if (train) setSeen(s => ({ ...s, [k]: true })); };
  const B = ORG[sel];
  const A = (d, c, m) => <path d={d} fill="none" stroke={c} strokeWidth={2.5} markerEnd={`url(#${m})`} />;
  return <Fig controls={<div className="seg" role="group" aria-label="Mode">
    <button className={!train ? "on" : ""} onClick={() => setTrain(false)}>Tout afficher</button>
    <button className={train ? "on" : ""} onClick={() => { setTrain(true); setSeen({}); }}>Je m’entraîne (noms cachés)</button>
  </div>} caption="Schéma-bilan (p. 75) : clique sur chaque case pour lire son rôle. En mode « Je m’entraîne », essaie de retrouver le nom avant de cliquer.">
    <svg viewBox="0 0 720 450" role="img" aria-label="Organisation du système nerveux">
      <Defs />
      {A("M90 370 L90 264", "#2e86c1", "ahb")}{A("M260 370 L260 264", "#2e86c1", "ahb")}
      {A("M90 202 L120 188", "#2e86c1", "ahb")}{A("M260 202 L230 188", "#2e86c1", "ahb")}
      {A("M175 138 L175 68", "#2e86c1", "ahb")}
      {A("M545 68 L545 136", "#c0392b", "ahr")}
      {A("M500 186 L470 202", "#c0392b", "ahr")}{A("M590 186 L615 202", "#8e44ad", "ahv")}
      {A("M455 262 L455 368", "#c0392b", "ahr")}
      {A("M580 262 L580 276", "#8e44ad", "ahv")}{A("M670 262 L670 276", "#8e44ad", "ahv")}
      {A("M580 332 L600 368", "#27ae60", "ahg")}{A("M670 332 L650 368", "#8e44ad", "ahv")}
      {Object.entries(ORG).map(([k, b]) => {
        const hide = train && !seen[k];
        return <g key={k} className="clickable" onClick={() => click(k)} role="button" aria-label={hide ? "Case cachée" : b.t}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={5} fill={b.c + (sel === k ? "33" : "18")} stroke={b.c} strokeWidth={sel === k ? 3 : 1.4} />
          <text x={b.x + b.w / 2} y={b.y + (b.h > 50 ? 22 : 19)} textAnchor="middle" fontSize={b.w < 100 ? 11.5 : 13.5} fontWeight={700} fill={b.c}>{hide ? "?" : b.t}</text>
          {!hide && [].concat(b.s).map((ln, j) => <text key={j} x={b.x + b.w / 2} y={b.y + (b.h > 50 ? 40 : 35) + j * 13} textAnchor="middle" fontSize={b.w < 100 ? 9.5 : 11}>{ln}</text>)}
        </g>;
      })}
    </svg>
    <div className="infobox"><b>{train && !seen[sel] ? "?" : B.t}</b><T as="span">{B.d}</T></div>
  </Fig>;
}

// ================= L'encéphale (illustration Servier) =================
const kE = 300 / 600, oxE = 170, oyE = 8;
const PE = (x, y) => [oxE + x * kE, oyE + y * kE];
export const ENCEPHALE = {
  vb: [690, 330], alt: "Vue de profil de l’encéphale et du début de la moelle épinière", fs: 15,
  draw: () => <g><Img k="encephale" x={oxE} y={oyE} w={300} /><text x={175} y={325} fontSize={12} className="axis">← arrière (nuque)</text><text x={470} y={325} fontSize={12} textAnchor="end" className="axis">avant (front) →</text></g>,
  items: [
    { id: "cortex", name: "cortex cérébral", p: PE(440, 62), l: [492, 36], a: "start" },
    { id: "cerveau", name: "cerveau (hémisphère)", p: PE(330, 190), l: [492, 120], a: "start" },
    { id: "cervelet", name: "cervelet", p: PE(185, 430), l: [150, 222], a: "end" },
    { id: "tronc", name: "tronc cérébral", p: PE(300, 470), l: [492, 245], a: "start" },
    { id: "moelle", name: "moelle épinière", p: PE(268, 575), l: [492, 296], a: "start" },
  ],
};
export const Encephale = props => <LabelFig def={ENCEPHALE} credit={SERVIER} caption="L’encéphale est formé du cerveau (deux hémisphères recouverts du cortex), du cervelet et du tronc cérébral. Il se prolonge par la moelle épinière." {...props} />;

// ================= Le système nerveux dans le corps (SNC / SNP) =================
const mir = d => d; // chemins déjà écrits des deux côtés
function corpsDraw(mode) {
  const cC = mode === "snp" ? .3 : 1, cP = mode === "snc" ? .25 : 1;
  const ys = Array.from({ length: 11 }, (_, k) => 104 + k * 15);
  const nerve = { fill: "none", stroke: "#d4ac0d", strokeWidth: 2.4, strokeLinecap: "round" };
  return <g transform="translate(20 0)">
    <g transform="translate(110 5)"><Body /></g>
    <g opacity={cP}>
      <path d="M252 136 Q225 132 206 142 L188 182 L175 300 L170 334" {...nerve} />
      <path d="M268 136 Q295 132 314 142 L332 182 L345 300 L350 334" {...nerve} />
      <path d="M257 258 L254 300 Q242 322 238 352 L236 440 L233 560" {...nerve} strokeWidth={3.4} />
      <path d="M263 258 L266 300 Q278 322 282 352 L284 440 L287 560" {...nerve} strokeWidth={3.4} />
      {ys.map(y => <g key={y}><path d={`M253 ${y} L232 ${y + 7}`} {...nerve} strokeWidth={1.6} /><path d={`M267 ${y} L288 ${y + 7}`} {...nerve} strokeWidth={1.6} />
        <circle cx={248} cy={y + 2} r={3} fill="#b7950b" /><circle cx={272} cy={y + 2} r={3} fill="#b7950b" /></g>)}
      <path d="M248 68 L234 84 M272 68 L286 84 M254 72 L248 92 M266 72 L272 92" {...nerve} strokeWidth={1.8} />
      {mir(null)}
    </g>
    <g opacity={cC}>
      <ellipse cx={260} cy={52} rx={27} ry={23} fill="#f5b7b1" stroke="#c0392b" strokeWidth={2} />
      <rect x={256} y={74} width={8} height={186} rx={4} fill="#f39c12" stroke="#b9770e" />
    </g>
  </g>;
}
const corpsItems = [
  { id: "encephale", name: "encéphale", p: [280, 46], l: [410, 34], a: "start" },
  { id: "craniens", name: "nerfs crâniens", p: [256, 82], l: [140, 70], a: "end" },
  { id: "moelle", name: "moelle épinière", p: [280, 180], l: [410, 120], a: "start" },
  { id: "ganglion", name: "ganglion rachidien", p: [268, 196], l: [140, 150], a: "end" },
  { id: "rachidiens", name: "nerfs rachidiens", p: [307, 241], l: [410, 220], a: "start" },
  { id: "bras", name: "nerf du bras", p: [200, 250], l: [140, 260], a: "end" },
  { id: "sciatique", name: "nerf sciatique", p: [305, 420], l: [410, 420], a: "start" },
];
export const CORPS = { vb: [560, 600], alt: "Le système nerveux dans le corps humain", fs: 14, draw: () => corpsDraw("all"), items: corpsItems };
export function CorpsSN(props) {
  const [mode, setMode] = useState("all");
  const def = { ...CORPS, draw: () => corpsDraw(mode) };
  if (props.highlight || props.numbers) return <LabelFig def={CORPS} {...props} />;
  return <div className="stack" style={{ gap: ".4rem" }}>
    <div className="seg" role="group" aria-label="Mettre en évidence">
      <button className={mode === "all" ? "on" : ""} onClick={() => setMode("all")}>Tout le système nerveux</button>
      <button className={mode === "snc" ? "on" : ""} onClick={() => setMode("snc")}>SNC</button>
      <button className={mode === "snp" ? "on" : ""} onClick={() => setMode("snp")}>SNP</button>
    </div>
    <LabelFig key={mode} def={def} caption={mode === "snc" ? "Le SNC (en couleur) : l’encéphale, protégé par le crâne, et la moelle épinière, protégée par la colonne vertébrale. La moelle s’arrête au niveau de la 2e vertèbre lombaire." : mode === "snp" ? "Le SNP (en couleur) : les nerfs crâniens (12 paires), les nerfs rachidiens (31 paires) et leurs ganglions. Ils relient le SNC à tout le corps." : "Le système nerveux : un centre (SNC) et un réseau de nerfs qui atteint toutes les parties du corps (SNP)."} />
  </div>;
}

// ================= Les 12 paires de nerfs crâniens =================
export const CRANIENS = [
  ["I", "olfactif", "S", "odorat (muqueuse olfactive du nez)"],
  ["II", "optique", "S", "vision (rétine de l’œil)"],
  ["III", "oculomoteur", "M", "la plupart des muscles de l’œil, la pupille (parasympathique)"],
  ["IV", "trochléaire", "M", "un muscle de l’œil (rotation vers le bas)"],
  ["V", "trijumeau", "X", "sensibilité du visage ; muscles de la mastication"],
  ["VI", "abducens", "M", "un muscle de l’œil (regard vers l’extérieur)"],
  ["VII", "facial", "X", "muscles des expressions du visage ; goût (avant de la langue) ; glandes lacrymales et salivaires"],
  ["VIII", "vestibulo-cochléaire", "S", "audition (cochlée) et équilibre (vestibule)"],
  ["IX", "glosso-pharyngien", "X", "goût (arrière de la langue) ; déglutition ; glande salivaire parotide"],
  ["X", "vague (pneumogastrique)", "X", "cœur, poumons, tube digestif (parasympathique) ; larynx"],
  ["XI", "accessoire", "M", "muscles du cou et des épaules"],
  ["XII", "hypoglosse", "M", "muscles de la langue"],
];
const TYPE = { S: ["sensitif", "#2980b9"], M: ["moteur", "#c0392b"], X: ["mixte", "#8e44ad"] };
export function NerfsCraniens() {
  const [f, setF] = useState("tous");
  const [hide, setHide] = useState(false);
  const [open, setOpen] = useState({});
  const list = CRANIENS.filter(n => f === "tous" || n[2] === f);
  return <Fig controls={<>
    <div className="seg wrap" role="group" aria-label="Filtrer">
      {[["tous", "Les 12"], ["S", "Sensitifs"], ["M", "Moteurs"], ["X", "Mixtes"]].map(([k, l]) => <button key={k} className={f === k ? "on" : ""} onClick={() => setF(k)}>{l}</button>)}
    </div>
    <div className="seg" role="group" aria-label="Mode"><button className={!hide ? "on" : ""} onClick={() => setHide(false)}>Noms visibles</button><button className={hide ? "on" : ""} onClick={() => { setHide(true); setOpen({}); }}>Je m’entraîne</button></div>
  </>} caption="Doc. p. 80 : les 12 paires de nerfs crâniens, numérotées de l’avant vers l’arrière de l’encéphale. Bleu = sensitif, rouge = moteur, violet = mixte (sensitif et moteur). En mode « Je m’entraîne », retrouve le nom puis clique sur la carte.">
    <div className="ncards">{list.map(([n, nom, t, r]) => {
      const vis = !hide || open[n];
      return <button key={n} className={"ncard " + t + (open[n] && hide ? " on" : "")} onClick={() => setOpen(o => ({ ...o, [n]: !o[n] }))} aria-label={"Nerf " + n}>
        <b>{n} · {vis ? "nerf " + nom : "?"}</b><span style={{ color: TYPE[t][1], fontWeight: 600 }}>{TYPE[t][0]}</span><span>{r}</span>
      </button>;
    })}</div>
  </Fig>;
}
