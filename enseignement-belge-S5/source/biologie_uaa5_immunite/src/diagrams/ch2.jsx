import React, { useState } from "react";
import { Fig, Img, useStep, StepNav, LabelFig, Body, Arrow, Defs, Photos } from "./common.jsx";
import { T, Icon } from "../ui.jsx";
import { ART, SERVIER } from "../art.js";

// ================= Échanges sang – liquide interstitiel – lymphe =================
const ECH = [
  { t: "Le sang arrive dans un capillaire", d: "Le sang circule dans un capillaire sanguin, entre une artériole et une veinule. Autour, les cellules baignent dans le liquide interstitiel." },
  { t: "La filtration", d: "Sous l’effet de la pression sanguine, une partie du plasma traverse la paroi du capillaire : eau, nutriments, dioxygène, hormones et globules blancs. C’est la filtration. Les globules rouges, les plaquettes et les grosses protéines restent dans le sang." },
  { t: "Les échanges avec les cellules", d: "Les cellules puisent dans le liquide interstitiel le dioxygène et les nutriments ; elles y rejettent le dioxyde de carbone et leurs déchets." },
  { t: "Le retour au sang", d: "Une grande partie du liquide interstitiel, chargée de CO₂ et de déchets, retourne dans le sang du côté de la veinule." },
  { t: "Le drainage par la lymphe", d: "Le reste du liquide interstitiel entre dans un capillaire lymphatique : on l’appelle alors la lymphe. Elle circule dans un seul sens vers les vaisseaux lymphatiques, puis retourne dans le sang (veines sous-clavières)." },
];
function TissueCell({ x, y }) {
  return <g><path d={`M${x - 34} ${y} Q${x - 30} ${y - 30} ${x} ${y - 30} Q${x + 36} ${y - 28} ${x + 34} ${y} Q${x + 30} ${y + 30} ${x} ${y + 28} Q${x - 36} ${y + 28} ${x - 34} ${y} Z`} fill="#fde2d0" stroke="#d98b5f" strokeWidth={1.6} /><circle cx={x + 4} cy={y} r={10} fill="#c39bd3" stroke="#7d3c98" /></g>;
}
export function Echanges() {
  const [i, setI] = useStep(ECH.length, ECH.length - 1);
  const show = k => i >= k;
  return <Fig credit={SERVIER}>
    <svg viewBox="0 0 700 400" role="img" aria-label="Échanges entre le sang, le liquide interstitiel, les cellules et la lymphe">
      <Defs />
      <rect x={0} y={110} width={700} height={200} fill="#e8f6fd" />
      <text x={690} y={300} textAnchor="end" fontSize={13} fill="var(--accent-strong)" fontStyle="italic">liquide interstitiel</text>
      <rect x={20} y={44} width={660} height={62} rx={31} fill="#fadbd8" stroke="#c0392b" strokeWidth={3} />
      <text x={30} y={34} fontSize={13} fill="#c0392b" fontWeight={700}>capillaire sanguin</text>
      <text x={680} y={34} fontSize={12} textAnchor="end" className="axis">sens du sang : artériole → veinule</text>
      {[80, 150, 230, 310, 390, 470, 550, 620].map((x, k) => <Img key={x} k="gr" cx={x} cy={75 + (k % 2 ? -6 : 6)} w={30} />)}
      <Img k="neutro" cx={350} cy={75} w={30} />
      {[150, 330, 510].map(x => <TissueCell key={x} x={x} y={210} />)}
      <text x={150} y={262} textAnchor="middle" fontSize={12} className="axis">cellule</text>
      {show(1) && <g>
        {[110, 200, 260].map(x => <Arrow key={x} d={`M${x} 108 L${x} 160`} c="var(--accent-strong)" id="ahb" />)}
        <text x={60} y={176} fontSize={12.5} fill="var(--accent-strong)" fontWeight={700} className="halo">filtration : eau, nutriments, O₂,</text>
        <text x={60} y={192} fontSize={12.5} fill="var(--accent-strong)" fontWeight={700} className="halo">hormones, globules blancs</text>
        <Img k="neutro" cx={280} cy={150} w={26} />
      </g>}
      {show(2) && <g>
        <Arrow d="M380 160 L310 190" c="#27ae60" id="ahg" /><Arrow d="M400 166 L360 196" c="#27ae60" id="ahg" />
        <text x={386} y={156} fontSize={12.5} fill="#1e7e46" fontWeight={700} className="halo">O₂, nutriments →</text>
        <Arrow d="M360 230 L430 262" c="#8e44ad" id="ahv" /><text x={392} y={250} fontSize={12.5} fill="var(--virus-t)" fontWeight={700} className="halo">← CO₂, déchets</text>
      </g>}
      {show(3) && <g><Arrow d="M600 180 L600 112" c="#c0392b" id="ahr" /><text x={560} y={196} fontSize={12.5} fill="#b3303f" fontWeight={700} className="halo">retour au sang</text></g>}
      <path d="M120 330 Q100 330 100 350 Q100 370 120 370 L680 370 L680 330 Z" fill={show(4) ? "#d5f5e3" : "#eafaf1"} stroke="#27ae60" strokeWidth={3} />
      <text x={130} y={392} fontSize={13} fill="#1e7e46" fontWeight={700}>capillaire lymphatique (fermé à un bout)</text>
      {show(4) && <g><Arrow d="M250 290 L250 330" c="#27ae60" id="ahg" /><Arrow d="M420 290 L420 330" c="#27ae60" id="ahg" />
        <text x={262} y={314} fontSize={12.5} fill="#1e7e46" fontWeight={700} className="halo">drainage</text>
        <Arrow d="M470 350 L670 350" c="#27ae60" id="ahg" /><text x={480} y={344} fontSize={12.5} fill="#1e7e46" fontWeight={700}>LYMPHE → vaisseaux lymphatiques</text>
        <Img k="lb" cx={200} cy={350} w={22} /><Img k="lt" cx={350} cy={351} w={22} /></g>}
    </svg>
    <StepNav i={i} set={setI} steps={ECH} />
  </Fig>;
}

// ================= Anatomie du système lymphatique =================
const OX = 190, OY = 8, SC = 1.15;
const P = (x, y) => [x * SC + OX, y * SC + OY];
function lymphDraw(prim) {
  const c1 = prim ? "#c0392b" : "#27ae60", c2 = "#27ae60";
  const node = (x, y, k) => <ellipse key={k} cx={x} cy={y} rx={4.2} ry={3} fill={c2} stroke="#145a32" strokeWidth={.8} />;
  return <g transform={`translate(${OX} ${OY}) scale(${SC})`}>
    <Body />
    <path d="M150 130 L150 330 M150 330 Q130 340 125 380 L122 560 M150 330 Q170 340 175 380 L178 560 M150 140 Q120 140 96 160 L80 230 L66 320 M150 140 Q180 140 204 160 L220 230 L234 320 M150 100 L140 120 M150 100 L160 120 M138 106 L124 134 M162 106 L176 134 M150 250 Q130 260 116 300 M150 250 Q170 262 184 300" fill="none" stroke={c2} strokeWidth={2} opacity={.85} />
    {[[132, 104], [168, 104], [128, 116], [172, 116], [98, 156], [104, 166], [202, 156], [196, 166], [120, 318], [126, 330], [180, 318], [174, 330], [74, 250], [226, 250], [150, 290], [140, 300], [160, 300], [126, 440], [174, 440]].map(([a, b], k) => node(a, b, k))}
    <path d="M150 300 L152 150 Q154 136 172 132" fill="none" stroke={c2} strokeWidth={4} />
    <path d="M150 128 Q140 132 128 132" fill="none" stroke={c2} strokeWidth={4} />
    <path d="M118 132 L182 132" stroke="#2e86c1" strokeWidth={3} opacity={.7} />
    <path d="M158 178 Q178 172 176 196 Q172 214 156 208 Q142 200 158 178 Z" fill="#e6b0aa" opacity={.7} />
    <path d="M138 140 Q150 134 162 140 L160 170 Q150 176 140 170 Z" fill={c1} opacity={.85} />
    <ellipse cx={186} cy={232} rx={9} ry={17} fill={c2} transform="rotate(20 186 232)" />
    <path d="M128 260 Q150 250 172 262 Q176 276 160 282 Q150 278 140 284 Q124 278 128 260 Z" fill="#f5cba7" stroke="#ca6f1e" strokeWidth={1} />
    {[[136, 268], [152, 272], [166, 268]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={3.2} fill={c2} />)}
    <path d="M124 290 Q118 300 122 308" fill="none" stroke={c2} strokeWidth={4} strokeLinecap="round" />
    <rect x={120} y={360} width={14} height={120} rx={7} fill="#fdfefe" stroke="#a6acaf" strokeWidth={1.5} />
    <rect x={123} y={368} width={8} height={104} rx={4} fill={c1} opacity={.8} />
    <ellipse cx={150} cy={78} rx={6} ry={3.5} fill={c2} /><ellipse cx={141} cy={92} rx={4} ry={5} fill={c2} /><ellipse cx={159} cy={92} rx={4} ry={5} fill={c2} />
  </g>;
}
const LYITEMS = [
  { id: "vegetations", name: "végétations", p: P(150, 78), l: P(40, 60), a: "end" },
  { id: "amygdales", name: "amygdales", p: P(141, 92), l: P(40, 88), a: "end" },
  { id: "veine", name: "grande veine lymphatique", p: P(130, 132), l: P(40, 118), a: "end" },
  { id: "thymus", name: "thymus", p: P(142, 155), l: P(40, 160), a: "end" },
  { id: "vaisseaux", name: "vaisseaux lymphatiques", p: P(78, 240), l: P(40, 228), a: "end" },
  { id: "appendice", name: "paroi de l’appendice", p: P(122, 304), l: P(40, 300), a: "end" },
  { id: "moelle", name: "moelle rouge (os)", p: P(127, 420), l: P(40, 420), a: "end" },
  { id: "canal", name: "canal thoracique", p: P(152, 220), l: P(272, 150), a: "start" },
  { id: "rate", name: "rate", p: P(190, 232), l: P(272, 222), a: "start" },
  { id: "follicules", name: "follicules lymphoïdes (intestin)", p: P(166, 268), l: P(272, 270), a: "start" },
  { id: "ganglions", name: "ganglions lymphatiques", p: P(180, 318), l: P(272, 330), a: "start" },
];
export const LYMPH = { vb: [760, 700], alt: "Anatomie du système lymphatique", fs: 15, draw: () => lymphDraw(false), items: LYITEMS };
export function Lymph(props) {
  const [prim, setPrim] = useState(false);
  const def = { ...LYMPH, draw: () => lymphDraw(prim) };
  return <div className="stack" style={{ gap: ".4rem" }}>
    {!props.highlight && !props.numbers && <label className="chk small noprint"><input type="checkbox" checked={prim} onChange={e => setPrim(e.target.checked)} /><span>Colorer les organes lymphoïdes <b style={{ color: "#c0392b" }}>primaires</b> (production et maturation des globules blancs) ; les autres sont <b style={{ color: "#1e7e46" }}>secondaires</b> (stockage et activation).</span></label>}
    <LabelFig def={def} caption="Le système lymphatique : un réseau de vaisseaux sans pompe et des organes lymphoïdes. Schéma simplifié d’après le document du cours." {...props} />
  </div>;
}

// ================= Les leucocytes =================
const LEU = [
  { k: "monocyte", n: "Monocyte", f: "le plus gros ; noyau en forme de haricot ; cytoplasme abondant", nb: "300 à 600 / mm³ (les moins nombreux)", r: "Dans les tissus, il devient un **macrophage** (ou une cellule dendritique) : phagocytose." },
  { k: "neutro", n: "Granulocyte neutrophile", f: "cytoplasme granuleux ; noyau en plusieurs lobes (« polynucléaire »)", nb: "granulocytes : 4 500 à 5 500 / mm³ (les plus nombreux)", r: "Phagocytose des microbes. Vit quelques heures seulement." },
  { k: "eosino", n: "Granulocyte éosinophile", f: "grosses granulations orangées ; noyau à 2 lobes", nb: "moins de 500 / mm³", r: "Défense contre les parasites ; allergies." },
  { k: "baso", n: "Granulocyte basophile", f: "granulations foncées ; noyau lobé", nb: "moins de 200 / mm³", r: "Libère des médiateurs chimiques (histamine)." },
  { k: "lb", n: "Lymphocyte B", f: "petit (taille d’un globule rouge) ; noyau rond ; cytoplasme réduit", nb: "600 à 800 / mm³", r: "Réponse **spécifique** (adaptative). Peut vivre plusieurs années." },
  { k: "lt", n: "Lymphocyte T", f: "petit ; noyau rond ; cytoplasme réduit", nb: "1 200 à 1 500 / mm³", r: "Réponse **spécifique** ; mûrit dans le thymus." },
  { k: "macrophage", n: "Macrophage (tissus)", f: "monocyte entré dans un tissu ; grande cellule déformable", nb: "dans les tissus", r: "Cellule sentinelle ; phagocytose ; libère des médiateurs chimiques." },
  { k: "baso", n: "Mastocyte (tissus)", hue: true, f: "cellule des tissus remplie de granulations", nb: "dans les tissus", r: "Cellule sentinelle : libère l’histamine qui déclenche l’inflammation." },
  { k: "dendri", n: "Cellule dendritique (tissus)", f: "longues ramifications (« dendrites »)", nb: "dans les tissus (peau, muqueuses)", r: "Cellule sentinelle ; phagocytose ; alerte les lymphocytes." },
];
export function Leucocytes() {
  const [ph, setPh] = useState(false);
  return <Fig credit={SERVIER} controls={<button className={"btn small" + (ph ? " on" : "")} onClick={() => setPh(p => !p)}><Icon n="eye" />{ph ? "Voir les dessins" : "Voir de vraies photos au microscope"}</button>}>
    {ph ? <Photos keys={["mono", "neutro", "lympho"]} /> :
      <div className="leugrid">{LEU.map((l, i) => <div key={i} className="leu">
        <img src={ART[l.k]} alt="" style={l.hue ? { filter: "hue-rotate(150deg) saturate(.8)" } : undefined} />
        <b>{l.n}</b><span className="small">{l.f}</span><span className="small muted">{l.nb}</span><T as="span" className="small">{l.r}</T>
      </div>)}</div>}
  </Fig>;
}

// ================= Hémogramme =================
const HEMO = {
  sain: { t: "Analyse d’une personne en bonne santé", rows: [
    ["Hématies (globules rouges)", 4372000, 4000000, 5000000, "/mm³"], ["Hémoglobine", 11.9, 11.5, 15, "g/100 mL"], ["Hématocrite", 41.7, 37, 47, "%"],
    ["Leucocytes (globules blancs)", 9700, 3500, 10000, "/mm³"], ["Granulocytes neutrophiles", 3291, 2000, 7500, "/mm³"], ["Granulocytes éosinophiles", 97, 0, 500, "/mm³"], ["Granulocytes basophiles", 35, 0, 200, "/mm³"],
    ["Lymphocytes", 2567, 1000, 4000, "/mm³"], ["Monocytes", 683, 200, 1200, "/mm³"], ["Plaquettes", 209000, 150000, 500000, "/mm³"], ["Vitesse de sédimentation (1 h)", 2, 0, 10, "mm"]] },
  p1: { t: "Patient n° 1 · diagnostic : aucune infection", rows: [["Hématies", 5080000, 4000000, 10000000, "/mm³"], ["Leucocytes", 8600, 4400, 10000, "/mm³"], ["Plaquettes", 311000, 150000, 400000, "/mm³"]] },
  p2: { t: "Patient n° 2 · diagnostic : infection", rows: [["Hématies", 4880000, 4000000, 10000000, "/mm³"], ["Leucocytes", 14600, 4400, 10000, "/mm³"], ["Plaquettes", 291000, 150000, 400000, "/mm³"]] },
};
const fmt = v => (v >= 1000 ? String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(v).replace(".", ","));
export function Hemogramme({ only, start }) {
  const [k, setK] = useState(only || start || "sain");
  const H = HEMO[k];
  return <Fig caption="La bande verte représente les valeurs de référence (VR). Le point montre la valeur mesurée. Valeurs tirées des documents du cours." controls={!only && <div className="seg">{Object.entries(HEMO).map(([id, h]) => <button key={id} className={k === id ? "on" : ""} onClick={() => setK(id)}>{id === "sain" ? "Personne en bonne santé" : id === "p1" ? "Patient 1" : "Patient 2"}</button>)}</div>}>
    <b className="small">{H.t}</b>
    <div className="hemo">{H.rows.map(([n, v, a, b, u]) => {
      const max = Math.max(b, v) * 1.25; const X = z => 100 * z / max;
      const st = v < a ? "bas" : v > b ? "haut" : "ok";
      return <div key={n} className="hrow">
        <span className="hn">{n}</span>
        <span className="hbar" aria-hidden="true"><i className="ref" style={{ left: X(a) + "%", width: (X(b) - X(a)) + "%" }} /><i className={"pt " + st} style={{ left: X(v) + "%" }} /></span>
        <span className="hv">{fmt(v)} <small>{u}</small><br /><small className="muted">VR : {fmt(a)} à {fmt(b)}</small></span>
        <span className={"hs " + st}>{st === "ok" ? "✓ normal" : st === "haut" ? "▲ trop élevé" : "▼ trop bas"}</span>
      </div>;
    })}</div>
  </Fig>;
}

// ================= Hématopoïèse =================
const HX = { csh: [390, 62], my: [250, 170], ly: [650, 170], gr: [60, 300], pl: [170, 300], gn: [280, 300], mo: [390, 300], ma: [500, 300], lb: [620, 300], lt: [730, 300], mac: [330, 420], cd: [460, 420] };
export const HEMATO = {
  vb: [790, 480], alt: "Arbre de l’hématopoïèse", fs: 14,
  draw: () => <g>
    <Defs />
    <rect x={8} y={8} width={774} height={238} rx={10} fill="none" stroke="var(--border)" strokeDasharray="6 5" /><text x={20} y={30} fontSize={12.5} className="axis">dans la moelle osseuse rouge</text>
    {[["csh", "my"], ["csh", "ly"], ["my", "gr"], ["my", "pl"], ["my", "gn"], ["my", "mo"], ["my", "ma"], ["ly", "lb"], ["ly", "lt"], ["mo", "mac"], ["mo", "cd"]].map(([a, b], i) => <Arrow key={i} d={`M${HX[a][0]} ${HX[a][1] + 34} L${HX[b][0]} ${HX[b][1] - 36}`} />)}
    <Img k="csh" cx={390} cy={62} w={58} /><Img k="myelo" cx={250} cy={170} w={52} /><Img k="lympho" cx={650} cy={170} w={50} />
    <Img k="gr" cx={60} cy={300} w={42} /><Img k="plaq" cx={170} cy={300} w={40} /><Img k="neutro" cx={280} cy={300} w={44} /><Img k="monocyte" cx={390} cy={300} w={40} />
    <image href={ART.baso} x={478} y={277} width={44} height={46} style={{ filter: "hue-rotate(150deg) saturate(.8)" }} />
    <Img k="lb" cx={620} cy={300} w={42} /><Img k="lt" cx={730} cy={300} w={42} /><Img k="macrophage" cx={330} cy={420} w={46} /><Img k="dendri" cx={460} cy={420} w={52} />
    <text x={620} y={356} textAnchor="middle" fontSize={11.5} fill="var(--accent-strong)">maturation :</text><text x={620} y={370} textAnchor="middle" fontSize={11.5} fill="var(--accent-strong)">moelle osseuse</text>
    <text x={730} y={356} textAnchor="middle" fontSize={11.5} fill="var(--accent-strong)">maturation :</text><text x={730} y={370} textAnchor="middle" fontSize={11.5} fill="var(--accent-strong)">thymus</text>
    <text x={540} y={424} fontSize={12} className="axis">dans les tissus</text>
  </g>,
  items: [
    { id: "csh", name: "cellule souche hématopoïétique", p: HX.csh, l: [426, 62], a: "start", nol: true, r: 32 },
    { id: "my", name: "cellule souche myéloïde", p: HX.my, l: [218, 170], a: "end", nol: true, r: 30 },
    { id: "ly", name: "cellule souche lymphoïde", p: HX.ly, l: [618, 170], a: "end", nol: true, r: 30 },
    { id: "gr", name: "globules rouges", p: HX.gr, l: [60, 338], nol: true, r: 26 },
    { id: "pl", name: "plaquettes", p: HX.pl, l: [170, 338], nol: true, r: 26 },
    { id: "gn", name: "granulocytes", p: HX.gn, l: [280, 338], nol: true, r: 26 },
    { id: "mo", name: "monocytes", p: HX.mo, l: [390, 338], nol: true, r: 26 },
    { id: "ma", name: "mastocytes", p: HX.ma, l: [500, 338], nol: true, r: 26 },
    { id: "lb", name: "lymphocytes B", p: HX.lb, l: [620, 338], nol: true, r: 26 },
    { id: "lt", name: "lymphocytes T", p: HX.lt, l: [730, 338], nol: true, r: 26 },
    { id: "mac", name: "macrophages", p: HX.mac, l: [330, 462], nol: true, r: 28 },
    { id: "cd", name: "cellules dendritiques", p: HX.cd, l: [460, 462], nol: true, r: 28 },
  ],
};
export const Hematopoiese = props => <LabelFig def={HEMATO} credit={SERVIER} caption="Toutes les cellules du sang naissent dans la moelle osseuse rouge à partir de cellules souches hématopoïétiques (multipotentes). Les lymphocytes T terminent leur maturation dans le thymus." {...props} />;

// ================= Les cellules souches =================
const SOU = [
  { n: "Totipotentes", w: 1, p: "tous les types cellulaires, y compris les annexes embryonnaires (placenta…)", o: "zygote et premières divisions de l’embryon" },
  { n: "Pluripotentes", w: .82, p: "tous les types cellulaires, sauf les annexes embryonnaires", o: "embryon, entre le 4e et le 8e jour" },
  { n: "Multipotentes", w: .64, p: "une seule lignée (famille) de cellules, selon le tissu", o: "embryon et adulte (ex. : cellules souches hématopoïétiques → toutes les cellules du sang)" },
  { n: "Unipotentes", w: .46, p: "un seul type de cellule", o: "ex. : les kératinocytes ne donnent que des cellules de la peau" },
];
export function Souches() {
  return <Fig caption="Une cellule souche n’est pas encore spécialisée. Elle peut se renouveler (auto-renouvellement) et se spécialiser (différenciation). Plus on descend, plus ses possibilités diminuent.">
    <div className="pyr">{SOU.map((s, i) => <div key={s.n} className="pyrrow" style={{ width: (s.w * 100) + "%", opacity: 1 - i * .08 }}><b>{s.n}</b><T as="span" className="small">{"donnent " + s.p + "."}</T><span className="small muted">{s.o}</span></div>)}</div>
    <svg viewBox="0 0 640 110" role="img" aria-label="Auto-renouvellement et différenciation">
      <Defs />
      <text x={10} y={18} fontSize={13} fontWeight={700}>Auto-renouvellement</text>
      <Img k="csh" cx={60} cy={62} w={38} /><Arrow d="M84 62 L130 40" /><Arrow d="M84 62 L130 86" /><Img k="csh" cx={150} cy={36} w={30} /><Img k="csh" cx={150} cy={88} w={30} />
      <text x={190} y={66} fontSize={12} className="axis">2 cellules identiques à la mère</text>
      <text x={360} y={18} fontSize={13} fontWeight={700}>Différenciation</text>
      <Img k="csh" cx={400} cy={62} w={38} /><Arrow d="M424 62 L470 34" /><Arrow d="M424 62 L470 62" /><Arrow d="M424 62 L470 92" />
      <Img k="gr" cx={490} cy={32} w={28} /><Img k="neutro" cx={490} cy={62} w={28} /><Img k="lb" cx={490} cy={94} w={26} />
      <text x={520} y={66} fontSize={12} className="axis">cellules spécialisées</text>
    </svg>
  </Fig>;
}

// ================= Expérience de Till et McCulloch (1961) =================
const TILL = [
  { t: "Lot 1 : irradiation à dose létale", d: "On irradie des souris avec une dose mortelle de rayons. Le tissu qui fabrique les cellules du sang (la moelle osseuse) est détruit : les souris meurent." },
  { t: "Lot 2 : irradiation + injection de moelle", d: "D’autres souris sont irradiées de la même façon, puis reçoivent une injection de moelle osseuse prélevée sur une souris de la même lignée (génétiquement identique)." },
  { t: "Résultat du lot 2", d: "Toutes les lignées de cellules sanguines se reconstituent (globules rouges, globules blancs, plaquettes) : les souris survivent." },
  { t: "Conclusion", d: "La moelle osseuse contient des cellules souches hématopoïétiques capables de produire toutes les cellules du sang, dont les lymphocytes." },
];
export function Till() {
  const [i, setI] = useStep(TILL.length);
  const ray = (x, y) => <g>{[0, 16, 32].map(d => <path key={d} d={`M${x - 20} ${y + d} l40 0`} stroke="#c0392b" strokeWidth={2.5} strokeDasharray="6 3" markerEnd="url(#ahr)" />)}<text x={x - 22} y={y - 6} fontSize={11.5} fill="#b3303f">rayons</text></g>;
  return <Fig credit={SERVIER}>
    <svg viewBox="0 0 660 300" role="img" aria-label="Expérience de Till et McCulloch">
      <Defs />
      <text x={10} y={24} fontSize={14} fontWeight={700}>Lot 1</text>
      {ray(30, 50)}<Img k="souris" cx={130} cy={74} w={92} />
      <Arrow d="M190 74 L250 74" />
      <g transform="rotate(180 310 80)" opacity={.55}><Img k="souris" cx={310} cy={80} w={86} /></g>
      <text x={370} y={70} fontSize={14} fontWeight={700} fill="var(--neg-strong)">mort</text><text x={370} y={88} fontSize={12} className="axis">moelle osseuse détruite</text>
      <line x1={0} x2={660} y1={140} y2={140} stroke="var(--border)" />
      {i >= 1 && <g>
        <text x={10} y={166} fontSize={14} fontWeight={700}>Lot 2</text>
        {ray(30, 194)}<Img k="souris" cx={130} cy={218} w={92} />
        <Arrow d="M190 218 L270 218" />
        <g transform="translate(212 170) rotate(30)"><rect x={0} y={0} width={44} height={10} rx={2} fill="#ecf0f1" stroke="#7f8c8d" /><rect x={2} y={2} width={22} height={6} fill="#e74c3c" /><line x1={44} y1={5} x2={60} y2={5} stroke="#7f8c8d" strokeWidth={1.5} /></g>
        <text x={196} y={262} fontSize={12} className="axis">injection de moelle</text><text x={196} y={278} fontSize={12} className="axis">(souris de même lignée)</text>
        {i >= 2 && <><Img k="souris" cx={330} cy={218} w={92} /><Arrow d="M390 218 L430 218" />
          <text x={440} y={204} fontSize={14} fontWeight={700} fill="var(--pos-strong)">survie</text><text x={440} y={222} fontSize={12}>toutes les lignées</text><text x={440} y={238} fontSize={12}>de cellules sanguines</text><text x={440} y={254} fontSize={12}>sont reconstituées</text>
          <Img k="gr" cx={600} cy={206} w={26} /><Img k="neutro" cx={630} cy={232} w={24} /><Img k="lt" cx={600} cy={248} w={22} /></>}
      </g>}
    </svg>
    <StepNav i={i} set={setI} steps={TILL} />
  </Fig>;
}
