import React, { useState } from "react";
import { Fig, Img, useStep, StepNav, Body, Bact, Arrow, Defs } from "./common.jsx";
import { T, Icon } from "../ui.jsx";
import { ART, SERVIER } from "../art.js";

// ================= Carte du corps cliquable =================
function BodyMap({ zones, active, onPick, filter, caption, legend }) {
  return <Fig caption={caption} controls={legend}>
    <svg viewBox="0 0 700 600" role="img" aria-label="Silhouette avec zones cliquables">
      <g transform="translate(190 6)"><Body />
        <path d="M150 90 L150 128" stroke="#c0789b" strokeWidth={5} /><ellipse cx={128} cy={180} rx={20} ry={36} fill="#aed6f1" opacity={.8} /><ellipse cx={172} cy={180} rx={20} ry={36} fill="#aed6f1" opacity={.8} />
        <path d="M158 182 Q176 176 174 198 Q170 214 156 208 Q144 200 158 182 Z" fill="#e74c3c" opacity={.85} />
        <path d="M150 128 L150 240 M150 240 L128 330 M150 240 L172 330 M110 140 L80 300 M190 140 L220 300" stroke="#e74c3c" strokeWidth={3} opacity={.6} fill="none" />
        <ellipse cx={162} cy={232} rx={20} ry={13} fill="#f5b7b1" stroke="#c0392b" strokeWidth={1} />
        <path d="M126 262 Q150 250 174 262 Q178 282 160 290 Q150 286 140 292 Q122 284 126 262 Z" fill="#f5cba7" stroke="#ca6f1e" strokeWidth={1} />
      </g>
      {zones.map(z => {
        const on = active === z.id; const dim = filter && !z.types.includes(filter);
        const [px, py] = [z.p[0] + 190, z.p[1] + 6]; const [lx, ly] = [z.l[0] < 300 ? z.l[0] + 40 : z.l[0] + 50, z.l[1]];
        return <g key={z.id} className={"hot" + (dim ? " dimmed" : "")} onClick={() => onPick(z.id)} role="button" aria-label={z.name}>
          <line x1={px} y1={py} x2={lx < 300 ? lx + 4 : lx - 4} y2={ly - 4} className="leader" />
          <circle cx={px} cy={py} r={on ? 11 : 8} fill={on ? "var(--accent)" : "var(--view)"} stroke="var(--accent-strong)" strokeWidth={2.5} />
          <text x={lx} y={ly} textAnchor={lx < 300 ? "end" : "start"} fontSize={14} fontWeight={on ? 700 : 500} className={on ? "acc" : ""}>{z.name}</text>
        </g>;
      })}
    </svg>
  </Fig>;
}

const VOIES = [
  { id: "resp", name: "respiratoire", p: [128, 182], l: [140, 170], types: [], how: "On inspire des gouttelettes projetées par la toux, les éternuements ou la parole d’une personne malade.", ex: "grippe, Covid-19, rhume, tuberculose" },
  { id: "fo", name: "féco-orale et alimentaire", p: [150, 84], l: [460, 70], types: [], how: "On avale de l’eau ou des aliments souillés (mains sales, viande mal cuite, crudités mal lavées…).", ex: "choléra, toxoplasmose, gastro-entérites, intoxications alimentaires" },
  { id: "sang", name: "sanguine", p: [165, 195], l: [460, 190], types: [], how: "Le microbe entre directement dans le sang : transfusion, seringue partagée, piqûre d’un insecte (moustique, puce).", ex: "VIH (sida), hépatites B et C, fièvre jaune, paludisme, peste" },
  { id: "peau", name: "par traumatisme de la peau", p: [228, 262], l: [460, 290], types: [], how: "Une blessure (coupure, piqûre de clou, griffure, morsure) ouvre la barrière de la peau.", ex: "tétanos ; mycoses de la peau (contact)" },
  { id: "sex", name: "sexuelle", p: [150, 336], l: [460, 360], types: [], how: "Rapports sexuels non protégés : contact avec les muqueuses et les liquides sexuels.", ex: "VIH (sida), infections sexuellement transmissibles (chlamydia, syphilis…)" },
  { id: "foeto", name: "fœto-maternelle", p: [150, 290], l: [140, 300], types: [], how: "De la mère à l’enfant : pendant la grossesse (placenta), l’accouchement ou l’allaitement.", ex: "toxoplasmose, rubéole, VIH" },
];
export function VoiesEntree() {
  const [a, setA] = useState("resp"); const z = VOIES.find(v => v.id === a);
  return <div className="stack" style={{ gap: ".5rem" }}>
    <BodyMap zones={VOIES} active={a} onPick={setA} caption="Les voies d’entrée des microbes : clique sur une voie de contamination." />
    <div className="infobox"><b>Contamination {z.name}</b><T as="div">{z.how}</T><T as="div">{"**Exemples :** " + z.ex}</T></div>
  </div>;
}

const TY = { m: ["mécanique", "#2e86c1"], c: ["biochimique", "#8e44ad"], b: ["biologique", "#27ae60"] };
const BAR = [
  { id: "yeux", name: "yeux", p: [138, 56], l: [140, 40], types: ["m", "c"], it: { m: "Les larmes lavent l’œil en permanence : les microbes ne peuvent pas s’y fixer.", c: "Les larmes contiennent du lysozyme, une enzyme qui détruit la paroi des bactéries." } },
  { id: "nez", name: "nez", p: [150, 70], l: [140, 90], types: ["m", "c"], it: { m: "Les poils recouverts de mucus filtrent l’air : ils retiennent microbes, poussières et polluants.", c: "Les sécrétions nasales contiennent du lysozyme." } },
  { id: "bouche", name: "bouche (salive)", p: [150, 86], l: [460, 70], types: ["m", "c", "b"], it: { m: "La salive dilue les microbes et les élimine des dents et de la muqueuse.", c: "La salive contient du lysozyme.", b: "La flore de la bouche occupe la place des pathogènes." } },
  { id: "voies", name: "trachée et bronches", p: [150, 140], l: [460, 130], types: ["m", "c"], it: { m: "Le mucus piège les microbes de l’air ; les cils le propulsent vers la gorge. La toux et les éternuements accélèrent ce nettoyage. (La nicotine paralyse ces cellules ciliées !)", c: "Le mucus respiratoire contient des substances antimicrobiennes." } },
  { id: "peau", name: "peau", p: [70, 220], l: [140, 220], types: ["m", "c", "b"], it: { m: "Le plus grand organe (15 % de la masse du corps). L’épiderme, épais de 10 à 30 couches de cellules kératinisées, forme une barrière ; la desquamation et la sueur évacuent les microbes.", c: "La sueur et le sébum rendent la peau acide (pH 3 à 5) : cela empêche beaucoup de microbes de se développer. La sueur contient aussi du lysozyme.", b: "Des bactéries non pathogènes (certains staphylocoques) vivent sur la peau et ne laissent pas de place aux pathogènes." } },
  { id: "estomac", name: "estomac", p: [162, 232], l: [460, 230], types: ["m", "c"], it: { m: "Les vomissements expulsent les pathogènes.", c: "Le suc gastrique (acide chlorhydrique, enzymes, mucus) détruit beaucoup de bactéries et la plupart des toxines bactériennes." } },
  { id: "intestin", name: "intestin", p: [150, 274], l: [460, 275], types: ["m", "b"], it: { m: "La diarrhée expulse les pathogènes.", b: "La flore intestinale (commensale) occupe le milieu ; certaines bactéries produisent des bactériocines qui freinent les germes pathogènes." } },
  { id: "uro", name: "voies urinaires et génitales", p: [150, 326], l: [460, 340], types: ["m", "c", "b"], it: { m: "L’écoulement de l’urine nettoie l’urètre ; les sécrétions vaginales évacuent les microbes.", c: "L’urine et les sécrétions vaginales sont légèrement acides ; le sperme contient des substances antimicrobiennes.", b: "La flore vaginale protège contre les pathogènes." } },
];
export function Barrieres({ filter }) {
  const [a, setA] = useState("peau"); const [f, setF] = useState(filter || null);
  const z = BAR.find(v => v.id === a);
  return <div className="stack" style={{ gap: ".5rem" }}>
    <BodyMap zones={BAR} active={a} onPick={setA} filter={f} caption="Les barrières naturelles : clique sur une partie du corps. Filtre par type de barrière avec les boutons."
      legend={<div className="seg wrap"><button className={!f ? "on" : ""} onClick={() => setF(null)}>Toutes</button>{Object.entries(TY).map(([k, [n, c]]) => <button key={k} className={f === k ? "on" : ""} onClick={() => setF(k)}><i className="dot" style={{ background: c }} />{n}s</button>)}</div>} />
    <div className="infobox"><b>{z.name[0].toUpperCase() + z.name.slice(1)}</b>
      {Object.entries(z.it).map(([k, t]) => <div key={k} className="barl" style={{ borderColor: TY[k][1] }}><span className="small" style={{ color: TY[k][1], fontWeight: 700 }}>Barrière {TY[k][0]}</span><T as="div">{t}</T></div>)}
    </div>
  </div>;
}

// ================= La réaction inflammatoire =================
const INF = [
  { n: 0, t: "Avant la blessure", d: "La peau intacte est la première barrière. Dans le tissu, sous l’épiderme, des cellules sentinelles montent la garde : mastocytes, macrophages et cellules dendritiques." },
  { t: "La barrière est franchie", d: "Le clou blesse la peau : des bactéries pathogènes pénètrent dans les tissus et commencent à s’y multiplier." },
  { t: "Reconnaissance et alerte chimique", d: "Les cellules sentinelles reconnaissent les bactéries comme non-soi et dangereuses (grâce aux molécules de leur surface). Elles libèrent des médiateurs chimiques : des cytokines, dont l’histamine." },
  { t: "Vasodilatation", d: "Les médiateurs dilatent les vaisseaux sanguins proches : plus de sang arrive. Résultat : rougeur et chaleur (la température locale peut monter d’environ 1 °C)." },
  { t: "Diapédèse et œdème", d: "Les capillaires deviennent plus perméables : du plasma et des leucocytes (monocytes, granulocytes) sortent des vaisseaux, c’est la diapédèse. Le liquide accumulé forme un gonflement (œdème) qui comprime les nerfs : douleur." },
  { t: "Phagocytose", d: "Attirés par les médiateurs chimiques, les phagocytes en renfort (granulocytes, macrophages issus des monocytes, cellules dendritiques) ingèrent et détruisent les bactéries." },
  { t: "Le pus", d: "Les globules blancs morts ou affaiblis, les cellules mortes et les microbes forment le pus. Le plus souvent, l’infection est stoppée et le tissu se répare." },
];
const SIGNS = [
  { k: "Rougeur", s: 3, d: "Rougeur : la vasodilatation amène plus de sang." },
  { k: "Chaleur", s: 3, d: "Chaleur : plus de sang chaud arrive dans la zone (environ +1 °C)." },
  { k: "Gonflement", s: 4, d: "Gonflement (œdème) : le plasma sort des capillaires devenus perméables." },
  { k: "Douleur", s: 4, d: "Douleur : l’œdème comprime les terminaisons nerveuses (et certains médiateurs les stimulent)." },
];
export function Inflammation() {
  const [i, setI] = useStep(INF.length);
  const [sg, setSg] = useState(null);
  const bact = i >= 1 ? (i >= 5 ? [[300, 205], [272, 230], [330, 238]] : [[285, 200], [300, 214], [318, 202], [270, 222], [330, 226], [292, 238], [315, 246], [345, 210], [262, 206], [306, 258]].slice(0, i >= 2 ? 10 : 6)) : [];
  const capY = i >= 3 ? 318 : 330, capH = i >= 3 ? 56 : 32;
  const cells = (y0, rows) => Array.from({ length: rows }, (_, r) => Array.from({ length: 13 }, (_, c) => <rect key={r + "-" + c} x={c * 56 - (r % 2) * 28 + 4} y={y0 + r * 30} width={52} height={26} rx={7} fill="#f3d8be" stroke="#c9a27e" />));
  return <Fig credit={SERVIER}>
    <div className="row small">Les 4 signes : {SIGNS.map(s => <button key={s.k} className={"btn small" + (sg === s.k ? " on" : "")} onClick={() => { setSg(s.k); setI(s.s); }}>{s.k}</button>)}</div>
    {sg && <div className="feedback info small">{SIGNS.find(s => s.k === sg).d}</div>}
    <svg viewBox="0 0 700 420" role="img" aria-label="Déroulement de la réaction inflammatoire">
      <Defs />
      <defs><radialGradient id="red" cx="50%" cy="60%" r="55%"><stop offset="0" stopColor="#e74c3c" stopOpacity=".45" /><stop offset="1" stopColor="#e74c3c" stopOpacity="0" /></radialGradient>
        <radialGradient id="blue" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5dade2" stopOpacity=".55" /><stop offset="1" stopColor="#5dade2" stopOpacity="0" /></radialGradient></defs>
      <rect x={0} y={0} width={700} height={60} fill="#eaf2f8" />
      <rect x={0} y={60} width={700} height={92} fill="#f7e9da" />{cells(64, 3)}
      <rect x={0} y={152} width={700} height={268} fill={i >= 4 && i < 6 ? "#e1effa" : "#fbf3ea"} />
      {i >= 3 && i < 6 && <ellipse cx={300} cy={230} rx={250} ry={150} fill="url(#red)" />}
      <text x={8} y={20} fontSize={12.5} className="axis halo">extérieur</text><text x={8} y={146} fontSize={12.5} className="axis halo">épiderme</text><text x={8} y={172} fontSize={12.5} className="axis halo">tissu conjonctif</text>
      <path d="M520 270 q15 -12 30 0 q15 12 30 0 q15 -12 30 0 q15 12 30 0 q15 -12 30 0" fill="none" stroke="#d4ac0d" strokeWidth={i >= 4 && i < 6 ? 6 : 4} /><text x={640} y={296} fontSize={12.5} className="axis">nerf</text>
      {i >= 4 && i < 6 && <path d="M600 230 l-10 18 h10 l-8 18" stroke="#c0392b" strokeWidth={3} fill="none" />}
      <rect x={0} y={capY} width={700} height={capH} fill="#f5b7b1" stroke="#c0392b" strokeWidth={2.5} />
      <text x={692} y={capY + capH + 18} textAnchor="end" fontSize={12.5} fill="#b3303f">capillaire sanguin</text>
      {[40, 110, 180, 250, 330, 410, 480, 560, 640].map((x, k) => <Img key={x} k="gr" cx={x} cy={capY + capH / 2 + (k % 2 ? -4 : 4)} w={i >= 3 ? 30 : 22} />)}
      {[150, 450].map(x => <Img key={x} k="neutro" cx={x} cy={capY + capH / 2} w={i >= 3 ? 28 : 22} />)}
      {i >= 1 && <polygon points={`265,0 335,0 ${i >= 5 ? "300,150" : "300,190"}`} fill="#7f8c8d" stroke="#566573" opacity={i >= 5 ? .35 : 1} />}
      {i >= 1 && <text x={342} y={24} fontSize={12.5} className="axis">clou</text>}
      {bact.map(([x, y], k) => <Bact key={k} x={x} y={y} r={k * 41} />)}
      {i >= 2 && i < 6 && [[440, 215], [170, 248], [560, 196]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={70} fill="url(#blue)" />)}
      {i >= 2 && i < 6 && [[410, 200], [395, 230], [470, 190], [200, 230], [140, 262], [205, 270], [530, 180], [590, 210], [380, 205]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={3.2} fill="#1f618d" />)}
      <image href={ART.baso} x={418} y={196} width={42} height={44} style={{ filter: "hue-rotate(150deg) saturate(.8)" }} />
      <Img k="macrophage" cx={170} cy={248} w={48} /><Img k="dendri" cx={560} cy={196} w={54} />
      {i === 0 && <g><text x={438} y={256} textAnchor="middle" fontSize={12}>mastocyte</text><text x={170} y={290} textAnchor="middle" fontSize={12}>macrophage</text><text x={560} y={240} textAnchor="middle" fontSize={12}>cellule dendritique</text></g>}
      {i === 2 && <text x={420} y={176} fontSize={13} fontWeight={700} fill="#1f618d" className="halo">médiateurs chimiques (histamine…)</text>}
      {i === 3 && <text x={150} y={310} fontSize={13} fontWeight={700} fill="#b3303f" className="halo">vasodilatation : rougeur, chaleur</text>}
      {i === 4 && <g>
        {[220, 380].map(x => <Arrow key={x} d={`M${x} ${capY} L${x} ${capY - 46}`} c="var(--accent-strong)" id="ahb" />)}
        <Img k="neutro" cx={250} cy={capY - 6} w={26} /><Img k="monocyte" cx={350} cy={capY - 8} w={24} /><Img k="neutro" cx={300} cy={286} w={26} />
        <text x={400} y={capY - 26} fontSize={13} fontWeight={700} fill="var(--accent-strong)" className="halo">diapédèse + œdème</text>
        <text x={560} y={330} fontSize={13} fontWeight={700} fill="#b3303f" className="halo">douleur</text>
      </g>}
      {i === 5 && <g>
        {[[250, 214], [330, 216], [300, 262], [220, 250], [380, 250]].map(([x, y], k) => <g key={k}><Img k={k % 2 ? "macrophage" : "neutro"} cx={x} cy={y} w={k % 2 ? 46 : 38} /><Bact x={x + 2} y={y + 2} s={.6} c="#922b21" /></g>)}
        <text x={300} y={308} textAnchor="middle" fontSize={13} fontWeight={700} className="halo">phagocytose</text>
      </g>}
      {i === 6 && <g>
        <ellipse cx={300} cy={190} rx={70} ry={36} fill="#f9e79f" stroke="#b7950b" strokeWidth={2} />
        {[[270, 186], [300, 196], [330, 184]].map(([x, y], k) => <Img key={k} k="neutro" cx={x} cy={y} w={26} opacity={.55} />)}
        <text x={390} y={194} fontSize={13} fontWeight={700} className="halo">pus</text>
      </g>}
    </svg>
    <StepNav i={i} set={k => { setI(k); setSg(null); }} steps={INF} />
  </Fig>;
}

// ================= La phagocytose =================
const PHA = [
  { t: "Adhésion", d: "L’élément étranger se colle à la membrane du phagocyte, qui possède des récepteurs capables de reconnaître la plupart des micro-organismes." },
  { t: "Ingestion", d: "La cellule se déforme et envoie des prolongements de cytoplasme (pseudopodes) qui entourent le microbe." },
  { t: "Formation du phagosome", d: "Le microbe est enfermé dans une vésicule phagocytaire : le phagosome." },
  { t: "Digestion", d: "Un lysosome (petite vésicule riche en enzymes digestives) fusionne avec le phagosome : c’est le phagolysosome. Les enzymes digèrent le microbe." },
  { t: "Rejet des déchets", d: "Les restes de la digestion sont rejetés hors de la cellule : c’est l’exocytose." },
];
export function Phagocytose() {
  const [i, setI] = useStep(PHA.length);
  const body = i === 1 ? "M200 150 Q205 80 290 75 Q330 72 360 92 L395 60 Q420 52 418 78 L400 112 Q440 140 430 200 Q420 260 330 262 Q230 266 205 220 Q195 190 200 150 Z" : "M200 150 Q205 80 300 75 Q400 72 430 150 Q445 250 330 262 Q230 266 205 220 Q195 190 200 150 Z";
  const lyso = [[260, 140], [270, 200], [350, 230], [380, 120]];
  return <Fig>
    <svg viewBox="0 0 640 300" role="img" aria-label="Les étapes de la phagocytose">
      <Defs />
      <path d={body} fill="#e8f6ef" stroke="#27ae60" strokeWidth={3} />
      {i === 1 && <path d="M372 96 Q404 126 380 150" fill="none" stroke="#27ae60" strokeWidth={3} />}
      <path d="M280 180 q-14 -16 4 -26 q18 -6 20 12 q16 -10 24 8 q6 20 -14 22 q-6 16 -24 6 q-16 -6 -10 -22 Z" fill="#a569bd" stroke="#6c3483" />
      {lyso.map(([x, y], k) => (i === 3 && k === 3) ? null : <g key={k}><circle cx={x} cy={y} r={11} fill="#f5b041" stroke="#b9770e" />{[0, 1, 2].map(d => <circle key={d} cx={x - 4 + d * 4} cy={y + (d % 2 ? 3 : -2)} r={1.6} fill="#784212" />)}</g>)}
      {i === 0 && <><Bact x={446} y={150} s={1.6} /><text x={480} y={128} fontSize={13}>bactérie</text><Arrow d="M478 190 L436 162" /><text x={482} y={198} fontSize={12.5} className="axis">récepteurs</text></>}
      {i === 1 && <><Bact x={402} y={98} s={1.5} /><text x={430} y={50} fontSize={13}>pseudopodes</text></>}
      {i === 2 && <><circle cx={380} cy={150} r={22} fill="#fdfefe" stroke="#27ae60" strokeWidth={2} /><Bact x={380} y={150} s={1.4} /><text x={450} y={150} fontSize={13}>phagosome</text><Arrow d="M446 146 L406 150" /></>}
      {i === 3 && <><circle cx={380} cy={150} r={24} fill="#fdebd0" stroke="#b9770e" strokeWidth={2} />{[[372, 144], [386, 156], [376, 160], [390, 140]].map(([x, y], k) => <rect key={k} x={x} y={y} width={7} height={4} rx={2} fill="#c0392b" />)}{[0, 1, 2, 3, 4].map(d => <circle key={d} cx={366 + d * 7} cy={150 + (d % 2 ? 9 : -9)} r={1.8} fill="#784212" />)}
        <text x={450} y={140} fontSize={13}>phagolysosome</text><text x={450} y={158} fontSize={12} className="axis">(enzymes digestives)</text><Arrow d="M446 146 L408 150" /></>}
      {i === 4 && <>{[[452, 168], [462, 182], [470, 160]].map(([x, y], k) => <rect key={k} x={x} y={y} width={7} height={4} rx={2} fill="#c0392b" opacity={.7} />)}<Arrow d="M408 172 L446 172" /><text x={490} y={170} fontSize={13}>exocytose :</text><text x={490} y={188} fontSize={13}>déchets rejetés</text></>}
      <text x={320} y={290} textAnchor="middle" fontSize={12.5} className="axis">phagocyte (granulocyte ou macrophage) : noyau violet, lysosomes orange</text>
    </svg>
    <StepNav i={i} set={setI} steps={PHA} />
  </Fig>;
}

// ================= La fièvre =================
export function Fievre() {
  const [t, setT] = useState(38.5);
  const zone = t < 37.6 ? ["normal", "Température normale (environ 36,5 à 37,5 °C)."] : t < 41 ? ["utile", "Fièvre : une défense utile. Le cœur bat plus vite et le sang circule plus vite (plus de défenseurs sur place) ; la phagocytose est facilitée et la production d’anticorps augmente ; la croissance des microbes est freinée ; la réparation des lésions est accélérée."] : ["danger", "Fièvre élevée (41 °C) ou prolongée : dangereuse, voire mortelle. Certaines enzymes indispensables sont détruites (dénaturées)."];
  const h = (t - 35) / 7 * 180;
  return <Fig caption="Des médiateurs libérés lors de l’infection (les pyrogènes endogènes) alertent l’hypothalamus, le « thermostat » du cerveau, qui règle le corps à une température plus élevée.">
    <svg viewBox="0 0 640 250" role="img" aria-label="La fièvre">
      <Defs />
      <rect x={40} y={20} width={30} height={190} rx={15} fill="var(--alt)" stroke="var(--border)" strokeWidth={2} />
      <rect x={47} y={205 - h} width={16} height={h + 5} rx={8} fill={zone[0] === "danger" ? "#c0392b" : zone[0] === "utile" ? "#e67e22" : "#3498db"} />
      <circle cx={55} cy={222} r={20} fill={zone[0] === "danger" ? "#c0392b" : zone[0] === "utile" ? "#e67e22" : "#3498db"} />
      {[36, 37, 38, 39, 40, 41, 42].map(v => { const y = 205 - (v - 35) / 7 * 180; return <g key={v}><line x1={72} x2={82} y1={y} y2={y} stroke="var(--muted)" /><text x={86} y={y + 4} fontSize={12}>{v} °C</text></g>; })}
      <rect x={170} y={30} width={150} height={44} rx={8} fill="#d6eaf8" stroke="#2e86c1" /><text x={245} y={50} textAnchor="middle" fontSize={13}>cellules sentinelles</text><text x={245} y={66} textAnchor="middle" fontSize={12} className="axis">pyrogènes endogènes</text>
      <Arrow d="M320 52 L380 52" />
      <rect x={385} y={30} width={150} height={44} rx={8} fill="#e8daef" stroke="#8e44ad" /><text x={460} y={50} textAnchor="middle" fontSize={13}>hypothalamus</text><text x={460} y={66} textAnchor="middle" fontSize={12} className="axis">thermorégulation</text>
      <Arrow d="M460 76 L460 112" />
      <rect x={385} y={114} width={150} height={36} rx={8} fill="#fdebd0" stroke="#e67e22" /><text x={460} y={137} textAnchor="middle" fontSize={13}>température ↑</text>
    </svg>
    <label className="row"><span className="small">Température : <b>{t.toFixed(1).replace(".", ",")} °C</b></span><input type="range" min={36} max={42} step={.1} value={t} onChange={e => setT(+e.target.value)} aria-label="Température du corps" style={{ flex: "1 1 12rem" }} /></label>
    <div className={"feedback " + (zone[0] === "danger" ? "ko" : zone[0] === "utile" ? "info" : "ok")}><T as="span">{zone[1]}</T></div>
  </Fig>;
}

// ================= Les médicaments =================
const MED = [
  { n: "Paracétamol", z: "a", d: "Antalgique non opiacé (Dafalgan, Doliprane) : douleurs légères à modérées et fièvre." },
  { n: "Aspirine", z: "ai", d: "Antalgique non opiacé ET anti-inflammatoire : il agit sur la douleur et sur l’inflammation." },
  { n: "Ibuprofène", z: "ai", d: "Antalgique non opiacé ET anti-inflammatoire (Nurofen, Brufen, Spidifen)." },
  { n: "Codéine", z: "o", d: "Antalgique opiacé faible : douleurs modérées à sévères. Risque de dépendance." },
  { n: "Tramadol", z: "o", d: "Antalgique opiacé faible. Risque de dépendance." },
  { n: "Morphine", z: "O", d: "Antalgique opiacé fort : réservé aux douleurs intenses qui résistent aux autres antalgiques. Dépendance rapide." },
  { n: "Fentanyl", z: "O", d: "Antalgique opiacé fort, extrêmement puissant : les surdosages peuvent être mortels." },
  { n: "Antibiotique", z: "x", d: "Ce n’est ni un antalgique ni un anti-inflammatoire : il agit sur la cause, en tuant les bactéries (ou en freinant leur croissance). Inefficace contre les virus." },
  { n: "Antiviral", z: "x", d: "Agit sur la cause d’une infection virale (entrée, copie ou sortie du virus)." },
];
export function Medicaments() {
  const [s, setS] = useState("Ibuprofène"); const m = MED.find(x => x.n === s);
  const pos = { a: [[150, 150]], ai: [[300, 130], [300, 170]], o: [[90, 220], [175, 232]], O: [[105, 262], [180, 270]], x: [[530, 260], [610, 260]] };
  const used = {};
  return <Fig caption="Antalgiques et anti-inflammatoires soulagent les symptômes ; antibiotiques et antiviraux s’attaquent au microbe. Clique sur un médicament.">
    <svg viewBox="0 0 680 300" role="img" aria-label="Diagramme des médicaments">
      <ellipse cx={200} cy={180} rx={180} ry={110} fill="#d6eaf8" fillOpacity={.6} stroke="#2e86c1" strokeWidth={2} />
      <ellipse cx={380} cy={150} rx={150} ry={95} fill="#fdebd0" fillOpacity={.6} stroke="#e67e22" strokeWidth={2} />
      <text x={60} y={92} fontSize={14} fontWeight={700} fill="#1f618d">ANTALGIQUES (douleur)</text>
      <text x={400} y={70} fontSize={14} fontWeight={700} fill="#a04000">ANTI-INFLAMMATOIRES</text>
      <path d="M40 200 Q140 196 240 210 L236 290" fill="none" stroke="#2e86c1" strokeDasharray="5 4" /><text x={44} y={196} fontSize={11.5} className="axis">opiacés</text>
      <text x={460} y={226} fontSize={12} className="axis">agissent sur la cause :</text>
      {MED.map(x => { const k = x.z; used[k] = (used[k] || 0); const [px, py] = pos[k][used[k]++] || [0, 0]; const on = s === x.n;
        return <g key={x.n} className="hot" onClick={() => setS(x.n)} role="button" aria-label={x.n}>
          <rect x={px - 40} y={py - 13} width={80} height={26} rx={13} fill={on ? "var(--accent)" : "var(--view)"} stroke={on ? "var(--accent)" : "var(--border)"} />
          <text x={px} y={py + 5} textAnchor="middle" fontSize={12.5} fill={on ? "#fff" : "var(--text)"} className="nostroke">{x.n}</text></g>; })}
    </svg>
    <div className="infobox"><b>{m.n}</b><T as="div">{m.d}</T></div>
  </Fig>;
}

// ================= Synthèse : les lignes de défense =================
export function Defense() {
  const B = ({ c, t, children }) => <div className="flowbox" style={{ borderColor: c }}><b style={{ color: c }}>{t}</b>{children}</div>;
  return <Fig caption="Les deux premières lignes de défense forment l’immunité innée (chapitre 4). La troisième, adaptative, sera étudiée ensuite.">
    <div className="flow">
      <B c="#7f8c8d" t="Agression"><span className="small">bactéries, virus, champignons, protozoaires, toxines</span></B>
      <span className="farrow">↓</span>
      <B c="#2e86c1" t="1re ligne : les barrières naturelles"><span className="small">mécaniques (peau, muqueuses, mucus, cils, lavage) · biochimiques (lysozyme, acidité, suc gastrique) · biologiques (flore commensale)</span></B>
      <span className="farrow">↓ si elles sont franchies</span>
      <B c="#e67e22" t="2e ligne : la réaction inflammatoire"><span className="small">cellules sentinelles → médiateurs chimiques → vasodilatation → diapédèse → phagocytose (+ fièvre). Rapide, non spécifique.</span></B>
      <span className="farrow">↓ si l’infection persiste</span>
      <B c="var(--accent-strong)" t="3e ligne : la réponse adaptative"><span className="small">lymphocytes B et T, spécifique de l’agresseur, au moins une dizaine de jours.</span></B>
    </div>
  </Fig>;
}
