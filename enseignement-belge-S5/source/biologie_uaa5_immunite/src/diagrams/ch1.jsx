import React, { useState } from "react";
import { Fig, Img, useStep, StepNav, LabelFig, Body, Bact, Arrow, Defs } from "./common.jsx";
import { T } from "../ui.jsx";
import { SERVIER } from "../art.js";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = n => String(n).split("").map(d => SUP[+d]).join("");
const fmtInt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// ================= Les grandes pandémies =================
const PAND = [
  { n: "Peste de Justinien", p: "VIe–VIIIe s.", a: "b", ag: "bactérie Yersinia pestis", tr: "piqûre de puce (rats)", lo: 25e6, hi: 100e6, d: "25 à 100 millions de morts, en une vingtaine de vagues sur 200 ans." },
  { n: "Peste noire", p: "1347–1353", a: "b", ag: "bactérie Yersinia pestis", tr: "piqûre de puce", lo: 25e6, hi: 34e6, d: "25 à 34 millions de morts en Europe ; propagée par les guerres et le commerce." },
  { n: "Fièvre jaune", p: "XVIIe–XIXe s.", a: "v", ag: "virus", tr: "piqûre de moustique", lo: 30e3, hi: 60e3, d: "Encore 30 000 à 60 000 morts par an en Afrique et en Amérique du Sud, malgré un vaccin efficace." },
  { n: "Choléra", p: "dès 1826", a: "b", ag: "bactérie (vibrion cholérique)", tr: "eau et aliments souillés (voie orale)", lo: 1e6, hi: 1.2e6, d: "Un peu plus d’un million de morts ; encore environ 3 millions de cas et 100 000 décès par an." },
  { n: "Grippe espagnole", p: "1918–1919", a: "v", ag: "virus de la grippe A (H1N1)", tr: "voie respiratoire", lo: 25e6, hi: 100e6, d: "25 à 100 millions de morts : la pandémie la plus dévastatrice de l’histoire. Aucun antibiotique n’existait pour soigner les surinfections bactériennes." },
  { n: "Grippe asiatique", p: "1956–1958", a: "v", ag: "virus de la grippe A (H2N2)", tr: "voie respiratoire", lo: 2e6, hi: 2e6, d: "Environ 2 millions de morts ; partie du Japon, elle a fait le tour du monde en 6 mois." },
  { n: "Grippe de Hong Kong", p: "1968–1970", a: "v", ag: "virus de la grippe A (H3N2)", tr: "voie respiratoire (et voyages en avion)", lo: 1e6, hi: 1e6, d: "Environ 1 million de morts ; l’avion accélère la propagation mondiale." },
  { n: "Sida", p: "depuis 1981", a: "v", ag: "virus VIH", tr: "sexuelle, sanguine, de la mère à l’enfant", lo: 25e6, hi: 25e6, d: "Environ 25 millions de morts entre 1981 et 2006 ; la maladie détruit le système immunitaire." },
  { n: "Covid-19", p: "depuis fin 2019", a: "v", ag: "virus SARS-CoV-2", tr: "voie respiratoire", lo: 7e6, hi: 22e6, d: "Plus de 7 millions de décès déclarés à l’OMS ; en 2026, l’OMS estime à environ 22 millions les décès en excès liés à la pandémie (le cours, écrit en 2021, indiquait 4,5 millions)." },
];
export function Pandemies() {
  const [sel, setSel] = useState(4);
  const W = 700, L = 170, R = 680, x = v => L + (Math.log10(v) - 4) / 4 * (R - L);
  const rowH = 30, top = 34;
  const p = PAND[sel];
  return <Fig caption="Nombre de morts (échelle logarithmique : chaque graduation est 10 fois plus grande que la précédente). Clique sur une ligne pour lire sa fiche." controls={<span className="row small"><span className="key"><i style={{ background: "var(--virus)" }} />virus</span><span className="key"><i style={{ background: "var(--bact)" }} />bactérie</span></span>}>
    <svg viewBox={`0 0 ${W} ${top + PAND.length * rowH + 20}`} role="img" aria-label="Nombre de morts des grandes pandémies">
      {[1e4, 1e5, 1e6, 1e7, 1e8].map(v => <g key={v}><line x1={x(v)} x2={x(v)} y1={top - 8} y2={top + PAND.length * rowH} className="grid" /><text x={x(v)} y={top - 14} textAnchor="middle" fontSize={12} className="axis">{v >= 1e6 ? fmtInt(v / 1e6) + " M" : fmtInt(v)}</text></g>)}
      {PAND.map((d, i) => {
        const y = top + i * rowH + rowH / 2; const on = i === sel;
        return <g key={i} className="hot" onClick={() => setSel(i)} role="button" aria-label={d.n}>
          <rect x={0} y={y - rowH / 2} width={W} height={rowH} className={"rowhit" + (on ? " on" : "")} />
          <text x={8} y={y + 5} fontSize={13.5} fontWeight={on ? 700 : 400}>{d.n}</text>
          <line x1={x(d.lo)} x2={Math.max(x(d.hi), x(d.lo) + 1)} y1={y} y2={y} stroke={d.a === "v" ? "var(--virus)" : "var(--bact)"} strokeWidth={10} strokeLinecap="round" />
          {d.n === "Fièvre jaune" && <text x={x(d.hi) + 10} y={y + 4} fontSize={11.5} className="axis">par an, aujourd’hui</text>}
        </g>;
      })}
    </svg>
    <div className="infobox"><div><b>{p.n}</b> · {p.p} · <span style={{ color: p.a === "v" ? "var(--virus-t)" : "var(--bact-t)" }}>{p.ag}</span> · transmission : {p.tr}</div><T as="div">{p.d}</T></div>
  </Fig>;
}

// ================= Le microbiote =================
export function Microbiote() {
  const Z = [
    { n: "Bouche", v: "10⁹ à 10¹⁰", p: [150, 84], l: [262, 70] },
    { n: "Peau", v: "10⁴ à 10⁶", p: [64, 270], l: [12, 214] },
    { n: "Estomac", v: "10 à 10³", p: [168, 210], l: [262, 180] },
    { n: "Intestin grêle", v: "10³ à 10⁸", p: [142, 262], l: [12, 330] },
    { n: "Gros intestin", v: "10¹¹ à 10¹²", p: [176, 286], l: [262, 300] },
  ];
  return <Fig caption="Nombre de micro-organismes vivants par gramme selon l’endroit du corps (d’après le document du cours, source : leblob.fr).">
    <svg viewBox="0 0 600 420" role="img" aria-label="Le microbiote humain">
      <Defs />
      <g transform="translate(0 -6) scale(0.72)"><Body /></g>
      <g transform="translate(0 -6) scale(0.72)">
        <path d="M150 88 L150 128 Q152 170 160 196 Q178 196 186 214 Q180 232 160 236 L150 236" fill="none" stroke="#c0789b" strokeWidth={6} strokeLinecap="round" />
        <path d="M118 300 L118 250 Q150 240 182 250 L182 300 Q160 310 150 300" fill="none" stroke="#9b59b6" strokeWidth={9} strokeLinecap="round" opacity={.8} />
        <path d="M132 262 q8 -10 16 0 q8 10 16 0 q8 -10 16 0 M132 280 q8 -10 16 0 q8 10 16 0 q8 -10 16 0" fill="none" stroke="#e08fb5" strokeWidth={5} strokeLinecap="round" />
      </g>
      {Z.map(z => { const px = z.p[0] * .72, py = z.p[1] * .72 - 6; const lx = z.l[0] < 100 ? z.l[0] : z.l[0]; return <g key={z.n}>
        <line x1={px} y1={py} x2={z.l[0] < 100 ? 90 : z.l[0] - 4} y2={z.l[1] * 1} className="leader" /><circle cx={px} cy={py} r={4} className="ldot" />
        <text x={z.l[0] < 100 ? 12 : lx} y={z.l[1] - 4} fontSize={14} fontWeight={700}>{z.n}</text>
        <text x={z.l[0] < 100 ? 12 : lx} y={z.l[1] + 14} fontSize={14}>{z.v} / g</text></g>; })}
      <g transform="translate(360 60)">
        <text x={0} y={0} fontSize={14} fontWeight={700}>Dans un corps humain</text>
        <rect x={0} y={16} width={39 * 5.6} height={26} rx={4} fill="var(--bact)" /><text x={6} y={34} fontSize={13} fill="#fff" className="nostroke">39 000 milliards</text>
        <text x={0} y={60} fontSize={13}>de bactéries (microbiote)</text>
        <rect x={0} y={76} width={30 * 5.6} height={26} rx={4} fill="var(--c-cell)" /><text x={6} y={94} fontSize={13} fill="#fff" className="nostroke">30 000 milliards</text>
        <text x={0} y={120} fontSize={13}>de cellules humaines</text>
        <foreignObject x={0} y={140} width={230} height={170}><div className="fo small">Nous portons 1,5 à 2 kg de micro-organismes. La plupart sont <b>non pathogènes</b> : ils vivent avec nous sans nous nuire, et certains nous protègent.</div></foreignObject>
      </g>
    </svg>
  </Fig>;
}

// ================= Les tailles =================
export function Tailles() {
  const L = 150, R = 680, x = m => L + (Math.log10(m) + 9) / 6 * (R - L); // 1 nm → 1 mm
  const B = [
    { n: "Virus", a: 10e-9, b: 100e-9, c: "var(--virus)" },
    { n: "Bactérie", a: 1e-6, b: 10e-6, c: "var(--bact)" },
    { n: "Globule rouge", a: 7e-6, b: 7.5e-6, c: "#c0392b" },
    { n: "Cellule animale, levure", a: 10e-6, b: 100e-6, c: "var(--c-cell)" },
    { n: "Cellule végétale", a: 10e-6, b: 200e-6, c: "#27ae60" },
    { n: "Protozoaires", a: 1e-6, b: 600e-6, c: "#16a085" },
  ];
  const ticks = [[1e-9, "1 nm"], [1e-8, "10 nm"], [1e-7, "100 nm"], [1e-6, "1 µm"], [1e-5, "10 µm"], [1e-4, "100 µm"], [1e-3, "1 mm"]];
  return <Fig caption="Échelle logarithmique : de 1 nanomètre (nm) à 1 millimètre (mm). 1 mm = 1 000 µm ; 1 µm = 1 000 nm. Un virus est environ 100 fois plus petit qu’une bactérie.">
    <svg viewBox="0 0 700 300" role="img" aria-label="Comparaison des tailles des microbes et des cellules">
      {ticks.map(([v, t]) => <g key={t}><line x1={x(v)} x2={x(v)} y1={22} y2={235} className="grid" /><text x={x(v)} y={252} textAnchor="middle" fontSize={12.5} className="axis">{t}</text></g>)}
      {B.map((b, i) => { const y = 40 + i * 32; return <g key={b.n}><text x={8} y={y + 5} fontSize={13.5}>{b.n}</text><line x1={x(b.a)} x2={Math.max(x(b.b), x(b.a) + 2)} y1={y} y2={y} stroke={b.c} strokeWidth={11} strokeLinecap="round" /></g>; })}
      <rect x={x(2e-7)} y={262} width={x(1e-3) - x(2e-7)} height={10} rx={3} fill="var(--accent)" opacity={.35} /><text x={x(2e-7) + 4} y={290} fontSize={12}>microscope optique (au-delà de 0,2 µm)</text>
      <rect x={x(1e-9)} y={262} width={x(2e-7) - x(1e-9)} height={10} rx={3} fill="var(--virus)" opacity={.3} /><text x={x(1e-9)} y={290} fontSize={12}>microscope électronique</text>
      <line x1={x(1e-4)} x2={x(1e-4)} y1={18} y2={236} stroke="var(--neg)" strokeDasharray="4 3" /><text x={x(1e-4) - 4} y={16} textAnchor="end" fontSize={12} fill="var(--neg-strong)">limite de l’œil nu (0,1 mm) →</text>
    </svg>
  </Fig>;
}

// ================= Eucaryotes et procaryotes =================
export function Cellules() {
  const nucleus = (cx, cy, r) => <g><circle cx={cx} cy={cy} r={r} fill="#b39ddb" stroke="#673ab7" strokeWidth={1.5} /><circle cx={cx + r * .25} cy={cy - r * .2} r={r * .3} fill="#7e57c2" /></g>;
  const mito = (x, y, r) => <g transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={11} ry={5} fill="#f8a5a5" stroke="#c0392b" /><path d="M-7 0 q3 -4 5 0 q3 4 5 0" fill="none" stroke="#c0392b" strokeWidth={.8} /></g>;
  const lab = (x, y, t, s) => <g><text x={x} y={y} textAnchor="middle" fontSize={14} fontWeight={700}>{t}</text><text x={x} y={y + 17} textAnchor="middle" fontSize={12} className="axis">{s}</text></g>;
  return <Fig caption="Quatre cellules eucaryotes (avec un noyau) et une bactérie, procaryote (sans noyau). Les tailles ne sont pas à l’échelle : la bactérie est en réalité environ 10 fois plus petite.">
    <svg viewBox="0 0 800 270" role="img" aria-label="Cellule animale, végétale, levure, protozoaire et bactérie">
      {/* animale */}
      <path d="M30 120 Q28 60 90 50 Q150 44 156 104 Q162 170 96 182 Q34 186 30 120 Z" fill="#fde2d0" stroke="#d98b5f" strokeWidth={2} />
      {nucleus(92, 112, 24)}{mito(56, 90, 30)}{mito(128, 150, -20)}{mito(60, 150, 10)}
      {lab(93, 218, "Cellule animale", "noyau, pas de paroi")}
      {/* végétale */}
      <rect x={178} y={44} width={136} height={142} rx={6} fill="#cdeccf" stroke="#2e7d32" strokeWidth={5} />
      <rect x={196} y={62} width={100} height={78} rx={18} fill="#e3f2fd" stroke="#64b5f6" strokeWidth={1.5} />
      {nucleus(282, 160, 14)}{[[200, 158], [236, 170], [216, 172], [300, 62]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={9} ry={5} fill="#43a047" />)}
      {lab(246, 218, "Cellule végétale", "paroi, vacuole, chloroplastes")}
      {/* levure */}
      <ellipse cx={398} cy={118} rx={50} ry={62} fill="#fff3c4" stroke="#b7950b" strokeWidth={4} />
      <ellipse cx={452} cy={66} rx={17} ry={20} fill="#fff3c4" stroke="#b7950b" strokeWidth={3} />
      <circle cx={398} cy={98} r={20} fill="#e3f2fd" stroke="#64b5f6" />{nucleus(396, 146, 14)}
      {lab(400, 218, "Levure (mycète)", "paroi, vacuole")}
      {/* protozoaire */}
      <path d="M492 120 Q500 64 552 56 Q606 52 612 112 Q616 178 556 186 Q496 188 492 120 Z" fill="#d6f5ef" stroke="#16a085" strokeWidth={2} />
      {Array.from({ length: 34 }, (_, i) => { const a = i / 34 * 2 * Math.PI; const cx = 552 + 63 * Math.cos(a), cy = 121 + 67 * Math.sin(a); return <line key={i} x1={cx} y1={cy} x2={552 + 72 * Math.cos(a)} y2={121 + 76 * Math.sin(a)} stroke="#16a085" strokeWidth={1.2} />; })}
      {nucleus(552, 118, 18)}<circle cx={520} cy={150} r={9} fill="#e3f2fd" stroke="#64b5f6" /><circle cx={586} cy={88} r={7} fill="#e3f2fd" stroke="#64b5f6" />
      {lab(552, 218, "Protozoaire", "≈ cellule animale")}
      {/* bactérie */}
      <rect x={690} y={98} width={96} height={42} rx={21} fill="#fdebd0" stroke="var(--bact)" strokeWidth={3} />
      <path d="M710 118 q6 -10 12 0 q6 10 12 0 q6 -10 12 0 q6 10 12 0" fill="none" stroke="#673ab7" strokeWidth={2.5} />
      {lab(738, 218, "Bactérie", "pas de noyau :")}<text x={738} y={250} textAnchor="middle" fontSize={12} className="axis">ADN libre</text>
      <line x1={660} x2={660} y1={30} y2={240} stroke="var(--border)" strokeDasharray="5 4" />
      <text x={320} y={22} textAnchor="middle" fontSize={13} fill="var(--accent-strong)" fontWeight={700}>EUCARYOTES (noyau)</text>
      <text x={738} y={22} textAnchor="middle" fontSize={13} fill="var(--bact-t)" fontWeight={700}>PROCARYOTE</text>
    </svg>
  </Fig>;
}

// ================= Structure d'une bactérie (à légender) =================
export const BACTERIE = {
  vb: [660, 380], alt: "Schéma d’une bactérie",
  draw: () => <g>
    {Array.from({ length: 16 }, (_, i) => { const t = i / 16; const x = 150 + t * 330; return <g key={i}><line x1={x} y1={128} x2={x - 6} y2={110} stroke="#a1887f" strokeWidth={2} /><line x1={x + 10} y1={262} x2={x + 4} y2={280} stroke="#a1887f" strokeWidth={2} /></g>; })}
    <rect x={110} y={125} width={420} height={140} rx={70} fill="#fbeaa6" stroke="#d4ac0d" strokeWidth={2} />
    <rect x={122} y={136} width={396} height={118} rx={59} fill="#f9d79b" stroke="#ca6f1e" strokeWidth={5} />
    <rect x={132} y={145} width={376} height={100} rx={50} fill="#fef5e7" stroke="#e67e22" strokeWidth={2.5} />
    <path d="M530 195 Q560 160 585 195 T640 195" fill="none" stroke="#8d6e63" strokeWidth={4} strokeLinecap="round" />
    <path d="M250 190 q10 -24 22 -4 q8 20 22 -6 q10 -22 20 4 q10 22 22 -2 q8 -20 18 2 q-8 24 -30 12 q-22 -12 -40 8 q-18 16 -30 -4 q-10 -16 -4 -10" fill="none" stroke="#6c3483" strokeWidth={3} />
    <circle cx={430} cy={222} r={11} fill="none" stroke="#c0392b" strokeWidth={2.5} /><circle cx={190} cy={170} r={8} fill="none" stroke="#c0392b" strokeWidth={2.5} />
    {[[180, 215], [210, 228], [360, 165], [390, 172], [455, 180], [470, 205], [330, 230], [230, 160], [400, 235], [480, 170]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3.2} fill="#2c3e50" />)}
  </g>,
  items: [
    { id: "capsule", name: "capsule", p: [140, 140], l: [70, 70], a: "middle" },
    { id: "paroi", name: "paroi", p: [230, 138], l: [190, 70], a: "middle" },
    { id: "membrane", name: "membrane plasmique", p: [320, 146], l: [330, 70], a: "middle" },
    { id: "pili", name: "pili", p: [452, 113], l: [480, 70], a: "middle" },
    { id: "flagelle", name: "flagelle", p: [600, 207], l: [600, 300], a: "middle" },
    { id: "cytoplasme", name: "cytoplasme", p: [160, 200], l: [70, 320], a: "middle" },
    { id: "adn", name: "chromosome bactérien (ADN)", p: [300, 192], l: [235, 355], a: "middle" },
    { id: "ribosomes", name: "ribosomes", p: [330, 230], l: [395, 318], a: "middle" },
    { id: "plasmide", name: "plasmide", p: [430, 233], l: [500, 355], a: "middle" },
  ],
};
export const Bacterie = props => <LabelFig def={BACTERIE} caption="Modèle d’une bactérie (procaryote) : pas de noyau, l’ADN baigne dans le cytoplasme. Taille réelle : environ 1 à 10 µm." {...props} />;

// ================= Structure d'un bactériophage =================
export const PHAGE = {
  vb: [640, 440], alt: "Schéma d’un virus bactériophage",
  draw: () => <g transform="translate(90 0)">
    <polygon points="230,30 292,66 292,138 230,174 168,138 168,66" fill="#d6eaf8" stroke="#2874a6" strokeWidth={3} />
    <path d="M230 30 L230 102 M168 66 L230 102 L292 66 M168 138 L230 102 L292 138 M230 174 L230 102" fill="none" stroke="#2874a6" strokeWidth={1} opacity={.5} />
    <path d="M205 95 q10 -20 22 -2 q10 18 22 -4 q8 -16 -6 -10 q-14 6 -22 18 q-8 14 10 18 q16 4 18 -10" fill="none" stroke="#c0392b" strokeWidth={3} />
    <rect x={214} y={174} width={32} height={10} fill="#5d6d7e" />
    <rect x={216} y={184} width={28} height={130} fill="#f5cba7" stroke="#a04000" strokeWidth={2} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={216} x2={244} y1={192 + i * 10.5} y2={192 + i * 10.5} stroke="#a04000" strokeWidth={1.4} />)}
    <rect x={198} y={314} width={64} height={12} rx={3} fill="#5d6d7e" />
    {[[-1, 150, 360, 130, 420], [-1, 175, 372, 172, 428], [1, 285, 360, 305, 420], [1, 262, 372, 268, 428]].map(([s, a, b, c, d], i) => <path key={i} d={`M${s < 0 ? 205 : 255} 322 L${a} ${b} L${c} ${d}`} fill="none" stroke="#5d6d7e" strokeWidth={3} strokeLinejoin="round" />)}
  </g>,
  items: [
    { id: "capside", name: "capside (tête)", p: [272, 80], l: [150, 60], a: "end" },
    { id: "an", name: "acide nucléique (ADN ou ARN)", p: [330, 110], l: [400, 50], a: "start" },
    { id: "gaine", name: "gaine (queue)", p: [334, 250], l: [410, 250], a: "start" },
    { id: "plaque", name: "plaque basale", p: [295, 320], l: [160, 300], a: "end" },
    { id: "fibres", name: "fibres caudales", p: [372, 384], l: [420, 410], a: "start" },
  ],
};
export const Phage = props => <LabelFig def={PHAGE} caption="Virus bactériophage (il infecte les bactéries). Un virus n’est pas une cellule : une coque de protéines, la capside, protège son matériel génétique. Taille : 10 à 100 nm." {...props} />;

// ================= Scissiparité =================
function Bacil({ x, y, w = 80, dna = 1, sep = 0, pinch = 0, c = "#fdebd0" }) {
  const h = 34; const r = h / 2;
  if (pinch) return <g>
    <rect x={x - w / 2 - 6} y={y - r} width={w / 2} height={h} rx={r} fill={c} stroke="var(--bact)" strokeWidth={2.5} />
    <rect x={x + 6} y={y - r} width={w / 2} height={h} rx={r} fill={c} stroke="var(--bact)" strokeWidth={2.5} />
    <path d={`M${x - w / 4 - 16} ${y} q5 -8 10 0 q5 8 10 0`} stroke="#6c3483" strokeWidth={2.4} fill="none" /><path d={`M${x + w / 4 - 4} ${y} q5 -8 10 0 q5 8 10 0`} stroke="#6c3483" strokeWidth={2.4} fill="none" />
  </g>;
  return <g>
    <rect x={x - w / 2} y={y - r} width={w} height={h} rx={r} fill={c} stroke="var(--bact)" strokeWidth={2.5} />
    {sep ? <line x1={x} x2={x} y1={y - r + 2} y2={y + r - 2} stroke="var(--bact)" strokeWidth={3} /> : null}
    {dna === 1 ? <path d={`M${x - 14} ${y} q5 -8 10 0 q5 8 10 0 q5 -8 10 0`} stroke="#6c3483" strokeWidth={2.4} fill="none" />
      : <><path d={`M${x - w / 4 - 10} ${y - 4} q5 -8 10 0 q5 8 10 0`} stroke="#6c3483" strokeWidth={2.4} fill="none" /><path d={`M${x + w / 4 - 10} ${y + 4} q5 -8 10 0 q5 8 10 0`} stroke="#6c3483" strokeWidth={2.4} fill="none" /></>}
  </g>;
}
const SCISS = [
  { t: "La bactérie « mère »", d: "Une seule bactérie, avec un seul chromosome (ADN) dans son cytoplasme." },
  { t: "Réplication de l’ADN", d: "Avant de se diviser, la bactérie copie son ADN : chaque future cellule fille aura la même quantité d’ADN." },
  { t: "Formation d’une cloison médiane", d: "Au centre de la cellule mère se forme une cloison : une nouvelle membrane et une nouvelle paroi pour chaque cellule fille." },
  { t: "Étranglement : deux cellules filles", d: "Le corps bactérien s’étrangle au centre : on obtient deux bactéries filles identiques, des clones." },
  { t: "Les générations se suivent", d: "À chaque division, le nombre de bactéries double : 1 → 2 → 4 → 8. Après n divisions, il y a 2ⁿ bactéries." },
];
export function Scissiparite() {
  const [i, setI] = useStep(SCISS.length);
  const [iv, setIv] = useState(20); const [t, setT] = useState(180);
  const n = Math.floor(t / iv); const N = Math.pow(2, n);
  return <Fig credit="">
    <svg viewBox="0 0 600 250" role="img" aria-label="Division d’une bactérie par scissiparité">
      {i < 4 ? <g transform="translate(300 125) scale(1.7) translate(-300 -125)">
        {i === 0 && <Bacil x={300} y={125} w={110} />}
        {i === 1 && <Bacil x={300} y={125} w={150} dna={2} />}
        {i === 2 && <Bacil x={300} y={125} w={150} dna={2} sep />}
        {i === 3 && <Bacil x={300} y={125} w={160} pinch />}
      </g> : <g>
        <Bacil x={300} y={30} w={70} />
        {[200, 400].map(x => <g key={x}><path d={`M300 48 L${x} 82`} stroke="var(--muted)" /><Bacil x={x} y={100} w={70} /></g>)}
        {[150, 250, 350, 450].map(x => <g key={x}><path d={`M${x < 300 ? 200 : 400} 118 L${x} 150`} stroke="var(--muted)" /><Bacil x={x} y={166} w={56} /></g>)}
        {[125, 175, 225, 275, 325, 375, 425, 475].map(x => <g key={x}><path d={`M${Math.round((x - 125) / 100) * 100 + 150} 184 L${x} 212`} stroke="var(--muted)" /><Bacil x={x} y={228} w={44} /></g>)}
        {[["1", 30], ["2", 100], ["4", 166], ["8", 228]].map(([v, y]) => <text key={v} x={560} y={y + 5} textAnchor="end" fontSize={14} fontWeight={700}>{v}</text>)}
      </g>}
    </svg>
    <StepNav i={i} set={setI} steps={SCISS} />
    <div className="calc">
      <b>Calculateur de croissance</b>
      <div className="row small">
        <label className="row">Une division toutes les <select value={iv} onChange={e => setIv(+e.target.value)}><option value={20}>20 min (E. coli)</option><option value={30}>30 min</option><option value={60}>60 min</option></select></label>
        <label className="row" style={{ flex: "1 1 14rem" }}>Durée : <b>{Math.floor(t / 60)} h {String(t % 60).padStart(2, "0")}</b><input type="range" min={0} max={720} step={20} value={t} onChange={e => setT(+e.target.value)} aria-label="Durée" /></label>
      </div>
      <T as="div">{`${n} division${n > 1 ? "s" : ""} → 2${sup(n)} = **${n > 52 ? "plus de 4 millions de milliards de milliards" : fmtInt(N)} bactérie${N > 1 ? "s" : ""}** issues d’une seule (en théorie).`}</T>
      <span className="small muted">Méthode : nombre de divisions = durée ÷ temps entre deux divisions ; nombre de bactéries = 2 exposant (nombre de divisions).</span>
    </div>
  </Fig>;
}

// ================= Cycle viral =================
const VIR = [
  { t: "Attachement", d: "Le virus reconnaît sa cellule hôte grâce à des récepteurs de surface complémentaires (comme une clé et une serrure) et s’y fixe." },
  { t: "Pénétration", d: "Le virus (ou seulement son acide nucléique) entre dans la cellule hôte." },
  { t: "Décapsidation", d: "La capside est détruite : l’ADN ou l’ARN du virus est libéré dans la cellule." },
  { t: "Expression des gènes viraux et réplication", d: "L’ADN de la cellule hôte est détruit. Le virus détourne les structures et les enzymes de la cellule : elle copie (réplique) le matériel génétique viral et fabrique des protéines virales." },
  { t: "Assemblage", d: "Les composants viraux (capsides et acides nucléiques) s’assemblent : de nouveaux virus (virions) se forment." },
  { t: "Libération", d: "100 à 200 nouveaux virus sortent ; la cellule infectée meurt. Les nouveaux virus vont parasiter d’autres cellules." },
];
function Virion({ x, y, s = 1, o = 1, broken }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={0} y1={0} x2={22 * Math.cos(a * Math.PI / 180)} y2={22 * Math.sin(a * Math.PI / 180)} stroke="var(--virus)" strokeWidth={2} />)}
    {broken ? <path d="M-14 -6 L-8 -14 L4 -15 M10 -10 L15 0 L9 12 M-2 15 L-12 10" stroke="var(--virus)" strokeWidth={3} fill="none" />
      : <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="#e8daef" stroke="var(--virus)" strokeWidth={2.5} />}
    {!broken && <path d="M-7 0 q3 -6 7 0 q3 6 7 0" fill="none" stroke="#c0392b" strokeWidth={2} />}
  </g>;
}
export function CycleViral({ antiviraux }) {
  const [i, setI] = useStep(VIR.length);
  const [av, setAv] = useState(!!antiviraux);
  const rna = (x, y, k) => <path key={k} d={`M${x} ${y} q5 -7 10 0 q5 7 10 0 q5 -7 10 0`} fill="none" stroke="#c0392b" strokeWidth={2.4} />;
  return <Fig controls={<label className="chk small"><input type="checkbox" checked={av} onChange={e => setAv(e.target.checked)} /><span>Montrer où agissent les <b>antiviraux</b></span></label>}>
    <svg viewBox="0 0 640 360" role="img" aria-label="Cycle de multiplication d’un virus">
      <Defs />
      <rect x={150} y={80} width={420} height={250} rx={60} fill={i === 5 ? "#f2f3f4" : "#eaf5ea"} stroke={i === 5 ? "#aab7b8" : "#27ae60"} strokeWidth={3} strokeDasharray={i === 5 ? "8 6" : undefined} />
      {i < 5 && <ellipse cx={460} cy={230} rx={62} ry={46} fill={i >= 3 ? "none" : "#d7bde2"} stroke="#8e44ad" strokeWidth={2} strokeDasharray={i >= 3 ? "6 5" : undefined} />}
      {i < 3 && <path d="M425 230 q8 -14 16 0 q8 14 16 0 q8 -14 16 0 q8 14 16 0" fill="none" stroke="#6c3483" strokeWidth={2.5} />}
      {i >= 3 && i < 5 && <text x={460} y={234} textAnchor="middle" fontSize={12} className="axis">ADN de la cellule détruit</text>}
      {[[170, 86], [146, 140], [175, 316], [300, 76], [552, 92]].map(([a, b], k) => <path key={k} d={`M${a} ${b} l-8 -10 m8 10 l8 -10`} stroke="#27ae60" strokeWidth={3} />)}
      <text x={360} y={350} textAnchor="middle" fontSize={13} className="axis">cellule hôte</text>
      {i === 0 && <><Virion x={112} y={128} s={1.5} /><text x={92} y={84} fontSize={13}>virus</text><text x={150} y={176} fontSize={12} fill="#1e7e46">récepteurs</text></>}
      {i === 1 && <Virion x={205} y={150} s={1.4} />}
      {i === 2 && <><Virion x={210} y={150} s={1.4} broken />{rna(240, 172, 0)}</>}
      {i === 3 && <>{[[220, 150], [260, 200], [300, 140], [330, 250], [230, 260], [370, 170]].map(([a, b], k) => rna(a, b, k))}
        {[[400, 120], [420, 140], [380, 140], [300, 290], [320, 296]].map(([a, b], k) => <polygon key={k} points={`${a},${b - 7} ${a + 6},${b - 3} ${a + 6},${b + 3} ${a},${b + 7} ${a - 6},${b + 3} ${a - 6},${b - 3}`} fill="#e8daef" stroke="var(--virus)" />)}</>}
      {i === 4 && [[220, 140], [270, 190], [320, 140], [250, 270], [330, 260], [380, 120], [400, 300]].map(([a, b], k) => <Virion key={k} x={a} y={b} s={.75} />)}
      {i === 5 && <>{[[120, 120], [100, 220], [150, 330], [600, 110], [610, 250], [560, 340], [300, 40], [420, 40], [210, 40]].map(([a, b], k) => <Virion key={k} x={a} y={b} s={.7} />)}
        <text x={360} y={210} textAnchor="middle" fontSize={15} fontWeight={700} fill="#b3303f">100 à 200 nouveaux virus</text><text x={360} y={232} textAnchor="middle" fontSize={13}>la cellule meurt</text></>}
      {av && <g>
        {[[150, 140, "1. bloquer l’entrée (récepteurs)"], [300, 200, "2. bloquer la copie du génome"], [470, 110, "3. bloquer la formation ou la sortie"]].map(([a, b, t], k) => <g key={k}><circle cx={a} cy={b} r={15} fill="#fff" stroke="var(--neg)" strokeWidth={3} /><path d={`M${a - 9} ${b - 9} L${a + 9} ${b + 9}`} stroke="var(--neg)" strokeWidth={3} /><text x={a + 20} y={b + (k === 2 ? -18 : 28)} fontSize={12.5} fill="var(--neg-strong)" fontWeight={700}>{t}</text></g>)}
      </g>}
    </svg>
    <StepNav i={i} set={setI} steps={VIR} />
  </Fig>;
}

// ================= Deux façons de rendre malade =================
export function ModesBacteries() {
  return <Fig caption="À gauche : les bactéries se multiplient et envahissent l’organisme. À droite : elles restent dans la plaie mais leur toxine agit à distance.">
    <svg viewBox="0 0 680 260" role="img" aria-label="Invasion ou production de toxines">
      <Defs />
      <rect x={8} y={8} width={322} height={244} rx={8} fill="var(--alt)" stroke="var(--border)" />
      <text x={20} y={32} fontSize={15} fontWeight={700}>1. Multiplication et invasion</text>
      <rect x={20} y={182} width={298} height={36} rx={18} fill="#fadbd8" stroke="#c0392b" /><text x={30} y={238} fontSize={12} className="axis">vaisseau sanguin : les bactéries s’y disséminent</text>
      {[[50, 70], [70, 80], [60, 95], [90, 90], [110, 105], [130, 95], [150, 120], [170, 135], [200, 150], [190, 165], [230, 195], [260, 200], [290, 196], [120, 200], [80, 198]].map(([a, b], k) => <Bact key={k} x={a} y={b} r={k * 37} s={.85} />)}
      <Arrow d="M60 120 Q140 130 210 170" /><text x={30} y={150} fontSize={12.5}>envahissent les tissus</text>
      <text x={168} y={60} fontSize={12.5}>→ septicémie si</text><text x={168} y={76} fontSize={12.5}>l’infection se généralise</text>
      <text x={20} y={56} fontSize={12} className="axis">ex. : streptocoques</text>
      <rect x={350} y={8} width={322} height={244} rx={8} fill="var(--alt)" stroke="var(--border)" />
      <text x={362} y={32} fontSize={15} fontWeight={700}>2. Production de toxines</text>
      <path d="M370 70 L400 70 L392 120 Z" fill="#7f8c8d" /><text x={362} y={56} fontSize={12} className="axis">plaie (ex. : clou souillé)</text>
      {[[388, 128], [402, 136], [378, 140]].map(([a, b], k) => <Bact key={k} x={a} y={b} r={k * 50} s={.85} />)}
      {[[430, 128], [460, 122], [490, 118], [520, 112], [550, 108]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={4} fill="#8e44ad" />)}
      <Arrow d="M420 140 Q500 150 560 120" c="#8e44ad" id="ahv" />
      <text x={430} y={172} fontSize={12.5} fill="var(--virus-t)">toxine (neurotoxine)</text>
      <path d="M570 90 q20 20 0 40 q-20 20 0 40" fill="none" stroke="#d4ac0d" strokeWidth={4} /><text x={590} y={110} fontSize={12.5}>nerf</text>
      <text x={362} y={210} fontSize={12.5}>→ contractions musculaires</text><text x={362} y={228} fontSize={12.5}>involontaires (spasmes)</text>
      <text x={570} y={238} fontSize={12} className="axis">ex. : tétanos</text>
    </svg>
  </Fig>;
}

// ================= Antibiotiques, antiviraux et résistance =================
const RES = [
  { t: "Une population de bactéries", d: "Parmi des millions de bactéries sensibles, quelques mutantes sont, par hasard, résistantes à l’antibiotique (en foncé)." },
  { t: "On prend l’antibiotique", d: "L’antibiotique tue les bactéries sensibles (ou ralentit leur croissance). Les résistantes survivent." },
  { t: "Les résistantes se multiplient", d: "Les survivantes se divisent : la population devient résistante. Plus on utilise d’antibiotiques sans nécessité (par exemple contre un virus), plus on favorise ces bactéries résistantes." },
];
export function Resistance() {
  const [i, setI] = useStep(RES.length);
  const pos = Array.from({ length: 36 }, (_, k) => [60 + (k % 9) * 62 + (Math.floor(k / 9) % 2) * 20, 50 + Math.floor(k / 9) * 44, (k * 47) % 180]);
  const resist = new Set([4, 22]);
  return <Fig>
    <svg viewBox="0 0 620 230" role="img" aria-label="Sélection de bactéries résistantes">
      {pos.map(([x, y, r], k) => {
        const R = resist.has(k);
        if (i === 0) return <Bact key={k} x={x} y={y} r={r} c={R ? "#78281f" : "#f1948a"} />;
        if (i === 1) return R ? <Bact key={k} x={x} y={y} r={r} c="#78281f" /> : <g key={k} opacity={.35}><Bact x={x} y={y} r={r} c="#d5d8dc" /><path d={`M${x - 6} ${y - 6} l12 12 m0 -12 l-12 12`} stroke="#7b7d7d" strokeWidth={1.5} /></g>;
        return <Bact key={k} x={x} y={y} r={r} c={k % 3 === 0 || R ? "#78281f" : "#943126"} />;
      })}
      {i === 1 && <text x={310} y={222} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--accent-strong)">antibiotique</text>}
    </svg>
    <StepNav i={i} set={setI} steps={RES} />
  </Fig>;
}

export function Traitements() {
  return <Fig caption="On choisit le médicament selon le type de microbe : un antibiotique est inutile contre une infection virale (grippe, rhume…).">
    <div className="cmp2">
      <div className="cmpcol" style={{ borderColor: "var(--bact)" }}>
        <img src={ART_B} alt="" /><b>Infection bactérienne</b>
        <T as="div">**Antibiotique** : tue les bactéries ou ralentit leur croissance.</T>
        <span className="small muted">Exemples : amoxicilline (pénicilline). Inefficace contre les virus.</span>
      </div>
      <div className="cmpcol" style={{ borderColor: "var(--virus)" }}>
        <img src={ART_V} alt="" /><b>Infection virale</b>
        <T as="div">**Antiviral** : empêche l’entrée du virus, la copie de son génome ou la formation et la sortie des nouveaux virus.</T>
        <span className="small muted">Exemples : traitements contre le VIH, contre la grippe dans certains cas.</span>
      </div>
    </div>
  </Fig>;
}
import { ART } from "../art.js";
const ART_B = ART.bacterie, ART_V = ART.grippe;
