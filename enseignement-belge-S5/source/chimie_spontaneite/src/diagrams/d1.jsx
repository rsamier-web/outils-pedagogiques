import React, { useState } from "react";
import { Fig, StepNav, useStep, Defs, CT, EqSvg } from "./common.jsx";
import { Tube, Bubbles, Berlin, Erlen, Thermo, Match, Smell } from "./glass.jsx";
import { T, F } from "../ui.jsx";

// ================= Les cinq expériences de la mise en situation (manuel p. 141-142) =================
// Les températures sont des exemples de mesures (elles varient selon les quantités et le matériel).
const C = {
  eau: "rgba(170,205,235,.45)", rose: "#e84393", roseClair: "rgba(232,67,147,.45)", cuivre: "#3a8fd6", laiteux: "rgba(225,230,235,.9)",
  vinaigre: "rgba(240,225,170,.5)", pate: "rgba(235,238,240,.95)",
};
export const EXPS = {
  1: {
    titre: "Hydroxyde de sodium et acide sulfurique", court: "{NaOH} + {H2SO4}", eqsvg: "{2NaOH(aq)} + {H2SO4(aq)} -> {Na2SO4(aq)} + {2H2O(l)}",
    eq: "2 {NaOH(aq)} + {H2SO4(aq)} → {Na2SO4(aq)} + 2 {H2O(l)}", Ti: 20, Tf: 27, gaz: null, dH: "<0", vessel: "berlin",
    obs: "La température augmente ; la solution rose devient incolore au virage ; aucun gaz.",
    steps: [
      { t: "Le montage", d: "On verse environ 20 mL d’hydroxyde de sodium {NaOH} 1 mol/L dans un berlin et on y plonge un thermomètre. On relève la température initiale : 20 °C.", st: { level: .3, color: C.eau, T: 20 } },
      { t: "L’indicateur coloré", d: "On ajoute quelques gouttes de [[phénolphtaléine|phenol]] : la solution devient rose, car le milieu est basique.", st: { level: .3, color: C.rose, T: 20, drops: true } },
      { t: "On verse l’acide sulfurique", d: "On verse progressivement de l’[[acide sulfurique|h2so4]] {H2SO4} 1 mol/L, à la même température. La température monte déjà.", st: { level: .45, color: C.roseClair, T: 24, pour: "H2SO4" } },
      { t: "Le virage de l’indicateur", d: "La solution devient incolore : c’est le [[virage]] de l’indicateur, la preuve que la [[neutralisation]] est terminée. On relève la température finale : 27 °C.", st: { level: .55, color: C.eau, T: 27 } },
      { t: "Ce que l’on note", d: "La température a augmenté : la réaction a libéré de l’énergie vers le milieu extérieur, elle est **exothermique** (ΔH < 0). Il ne s’est formé **aucun gaz**.", st: { level: .55, color: C.eau, T: 27, eq: true } },
    ],
  },
  2: {
    titre: "Formation de l’hydroxyde de cuivre(II)", court: "{CuSO4} + {NaOH}", eqsvg: "{CuSO4(aq)} + {2NaOH(aq)} -> {Cu(OH)2(s)} + {Na2SO4(aq)}",
    eq: "{CuSO4(aq)} + 2 {NaOH(aq)} → {Cu(OH)2(s)} + {Na2SO4(aq)}", Ti: 20, Tf: 24, gaz: null, dH: "<0", vessel: "berlin",
    obs: "Un précipité bleu se forme ; la température augmente ; aucun gaz.",
    steps: [
      { t: "Le montage", d: "On verse environ 20 mL de [[sulfate de cuivre(II)|cuso4]] {CuSO4} 1 mol/L (bleu) dans un berlin et on plonge le thermomètre. Température initiale : 20 °C.", st: { level: .3, color: C.cuivre, T: 20 } },
      { t: "On verse l’hydroxyde de sodium", d: "On verse environ 20 mL de {NaOH} 1 mol/L à la même température. Un solide bleu apparaît aussitôt : un [[précipité|precipite]].", st: { level: .5, color: "rgba(90,160,220,.45)", T: 22, pour: "NaOH", precip: .5 } },
      { t: "On observe le système", d: "Le précipité bleu clair d’[[hydroxyde de cuivre(II)|cuoh2]] {Cu(OH)2} se dépose. Température finale : 24 °C.", st: { level: .5, color: "rgba(150,200,235,.35)", T: 24, precip: 1 } },
      { t: "Ce que l’on note", d: "La température a augmenté : la réaction est **exothermique** (ΔH < 0). Il s’est formé un précipité, mais **aucun gaz**.", st: { level: .5, color: "rgba(150,200,235,.35)", T: 24, precip: 1, eq: true } },
    ],
  },
  3: {
    titre: "L’eau sur le calcium", court: "{Ca} + {H2O}", eqsvg: "{Ca(s)} + {2H2O(l)} -> {Ca(OH)2(aq)} + {H2(g)}",
    eq: "{Ca(s)} + 2 {H2O(l)} → {Ca(OH)2(aq)} + {H2(g)}", Ti: 20, Tf: 31, gaz: "H2", dH: "<0", vessel: "tube",
    obs: "Effervescence ; le gaz recueilli fait « pop » avec une allumette (dihydrogène) ; la température augmente.",
    steps: [
      { t: "Le montage", d: "On remplit le tiers d’un tube à essais d’eau du robinet et on y plonge le thermomètre. Température initiale : 20 °C.", st: { level: .35, color: C.eau, T: 20 } },
      { t: "On introduit le calcium", d: "Un petit morceau de [[calcium]] réagit aussitôt : il se forme une [[effervescence]] (un gaz se dégage) et la solution devient laiteuse ([[hydroxyde de calcium|caoh2]], peu soluble).", st: { level: .35, color: C.laiteux, T: 25, bubbles: true, ca: true } },
      { t: "On recueille le gaz", d: "On retourne un second tube à essais sur le premier : le gaz, plus léger que l’air, s’y accumule.", st: { level: .35, color: C.laiteux, T: 28, bubbles: true, ca: true, collect: true } },
      { t: "On identifie le gaz", d: "On approche une allumette enflammée de l’ouverture du tube retourné : un petit « pop » ! C’est la signature du [[dihydrogène|h2]] {H2}.", st: { level: .35, color: C.laiteux, T: 30, bubbles: true, ca: true, pop: true } },
      { t: "Ce que l’on note", d: "Température finale : 31 °C. La réaction est **exothermique** (ΔH < 0) et il se forme **un gaz** : le dihydrogène.", st: { level: .35, color: C.laiteux, T: 31, eq: true } },
    ],
  },
  4: {
    titre: "Hydrogénocarbonate de sodium et vinaigre", court: "{NaHCO3} + vinaigre", eqsvg: "{NaHCO3(s)} + {CH3COOH(aq)} -> {CH3COONa(aq)} + {CO2(g)} + {H2O(l)}",
    eq: "{NaHCO3(s)} + {CH3COOH(aq)} → {CH3COONa(aq)} + {CO2(g)} + {H2O(l)}", Ti: 20, Tf: 16, gaz: "CO2", dH: ">0", vessel: "berlin",
    obs: "Forte effervescence (dioxyde de carbone) ; la température diminue.",
    steps: [
      { t: "Le montage", d: "Dans un berlin de 1 L, on verse 100 mL de [[vinaigre]] (solution diluée d’[[acide acétique|acide_acetique]]) et on plonge le thermomètre. Température initiale : 20 °C.", st: { level: .14, color: C.vinaigre, T: 20, big: true } },
      { t: "On verse l’hydrogénocarbonate de sodium", d: "On ajoute environ 5 g d’[[hydrogénocarbonate de sodium|nahco3]] (le « bicarbonate ») : une très forte effervescence se produit et une mousse monte dans le berlin.", st: { level: .14, color: C.vinaigre, T: 18, bubbles: true, foam: true, big: true, pour: "NaHCO3", powder: true } },
      { t: "La réaction est terminée", d: "L’effervescence cesse. Température finale : 16 °C. Le gaz qui s’est dégagé est du [[dioxyde de carbone|co2]] {CO2} (il éteint une flamme et trouble l’eau de chaux).", st: { level: .14, color: C.vinaigre, T: 16, big: true } },
      { t: "Ce que l’on note", d: "La température a **diminué** : la réaction a absorbé de l’énergie du milieu extérieur, elle est **endothermique** (ΔH > 0). Et pourtant elle a eu lieu toute seule ! Il s’est formé **un gaz**.", st: { level: .14, color: C.vinaigre, T: 16, big: true, eq: true } },
    ],
  },
  5: {
    titre: "Hydroxyde de baryum et thiocyanate d’ammonium", court: "{Ba(OH)2·8H2O} + {NH4SCN}", eqsvg: "{Ba(OH)2·8H2O(s)} + {2NH4SCN(s)} -> {2NH3(g)} + {Ba(SCN)2(aq)} + {10H2O(l)}",
    eq: "{Ba(OH)2·8H2O(s)} + 2 {NH4SCN(s)} → 2 {NH3(g)} + {Ba(SCN)2(aq)} + 10 {H2O(l)}", Ti: 20, Tf: -20, gaz: "NH3", dH: ">0", vessel: "erlen",
    obs: "Deux solides donnent un liquide pâteux ; la température chute fortement (givre) ; odeur piquante d’ammoniac.",
    steps: [
      { t: "Deux solides", d: "Dans un erlenmeyer de 300 mL, on verse environ 5 g d’[[hydroxyde de baryum octahydraté|baoh2]] {Ba(OH)2·8H2O} et 2 g de [[thiocyanate d’ammonium|nh4scn]] {NH4SCN}, deux solides blancs. Température ambiante : 20 °C.", st: { T: 20, crystals: true } },
      { t: "On bouche et on agite", d: "On bouche l’erlenmeyer et on l’agite. Les deux solides réagissent : le mélange devient humide, puis pâteux et presque liquide (de l’eau se forme).", st: { T: 2, crystals: true, slush: true, stopper: true, shake: true } },
      { t: "On mesure la température", d: "On débouche et on relève la température : environ −20 °C ! L’humidité de l’air gèle sur la paroi (du givre se forme).", st: { T: -20, slush: true, frost: true } },
      { t: "On identifie le gaz", d: "On ventile **prudemment** avec la main au-dessus de l’erlenmeyer : une odeur piquante, celle de l’[[ammoniac]] {NH3}.", st: { T: -20, slush: true, frost: true, smell: true } },
      { t: "Ce que l’on note", d: "La température a fortement **diminué** : la réaction est **endothermique** (ΔH > 0), et pourtant elle a lieu dès que les réactifs sont mis en présence. Il s’est formé **un gaz** : l’ammoniac.", st: { T: -20, slush: true, frost: true, eq: true } },
    ],
  },
};

// Scène de laboratoire pour un état donné
export function Bench({ ex, st }) {
  const E = EXPS[ex]; const s = st || {};
  const W = 560, H = 330;
  let vessel;
  if (E.vessel === "tube") {
    const up = s.collect && !s.pop; const ty = up ? 150 : 90;
    vessel = <g>
      {up && <g><Tube x={190} y={18} w={46} h={140} level={0} flip /><text x={250} y={40} fontSize={12} className="axis">tube retourné : le gaz s’y accumule</text></g>}
      {s.pop && <g>
        <Tube x={330} y={30} w={46} h={140} level={0} flip />
        <text x={390} y={60} fontSize={12} className="axis">on soulève le tube retourné</text>
        <text x={390} y={76} fontSize={12} className="axis">(toujours à l’envers)</text>
        <Match x={300} y={228} rot={-62} />
        <text x={400} y={205} fontSize={20} fontWeight={700} fill="#c0392b" className="halo" style={{ fill: "#c0392b" }}>Pop !</text>
      </g>}
      <Tube x={190} y={ty} w={46} h={170} level={s.level} color={s.color}>
        {s.ca && <path d={`M203 ${ty + 150} l10 -9 l12 3 l3 8 l-9 6 z`} fill="#8f979e" stroke="#5d6873" />}
        <Bubbles x={196} y={ty + 85} w={34} h={70} n={12} on={!!s.bubbles} />
      </Tube>
    </g>;
  } else if (E.vessel === "berlin") {
    const big = s.big; const bx = big ? 120 : 140, by = big ? 100 : 130, bw = big ? 210 : 170, bh = big ? 200 : 170;
    vessel = <Berlin x={bx} y={by} w={bw} h={bh} level={s.level} color={s.color}>
      {s.precip && <g opacity={s.precip}>{Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={bx + 14 + ((i * 53) % 100) / 100 * (bw - 28)} cy={by + bh - 8 - ((i * 29) % 7) * 3 - (s.precip < 1 ? ((i * 17) % 40) : 0)} rx={7} ry={3.5} fill="#2e74c4" opacity={.85} />)}</g>}
      {s.foam && <rect x={bx} y={by + bh - s.level * bh - 46} width={bw} height={48} fill="rgba(250,250,245,.9)" />}
      {s.foam && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={bx + 10 + i * (bw - 20) / 13} cy={by + bh - s.level * bh - 46} r={7 + (i % 3) * 2} fill="rgba(250,250,245,.95)" stroke="rgba(160,170,180,.6)" />)}
      <Bubbles x={bx + 10} y={by + bh - s.level * bh - 6} w={bw - 20} h={s.level * bh - 4} n={16} on={!!s.bubbles} />
    </Berlin>;
  } else {
    vessel = <g className={s.shake ? "shake" : ""}>
      <Erlen cx={245} y={110} w={170} h={190} level={s.slush ? .22 : 0} color={C.pate} stopper={s.stopper}>
        {s.crystals && !s.slush && Array.from({ length: 22 }, (_, i) => <rect key={i} x={175 + ((i * 41) % 100) / 100 * 135} y={285 - ((i * 13) % 4) * 6} width={8} height={6} transform={`rotate(${(i * 37) % 60} ${179 + ((i * 41) % 100) / 100 * 135} ${288})`} fill="#fdfefe" stroke="#95a5a6" />)}
        {s.crystals && s.slush && Array.from({ length: 10 }, (_, i) => <rect key={i} x={185 + ((i * 41) % 100) / 100 * 115} y={278 - ((i * 13) % 3) * 5} width={7} height={5} fill="#fdfefe" stroke="#95a5a6" />)}
      </Erlen>
      {s.frost && <g stroke="#9cc9e8" strokeWidth={1.6} opacity={.9}>{Array.from({ length: 12 }, (_, i) => { const yy = 230 + (i % 6) * 12; const left = i < 6; const xx = left ? 168 - (yy - 230) * .45 : 322 + (yy - 230) * .45; return <g key={i}><line x1={xx - 5} y1={yy} x2={xx + 5} y2={yy} /><line x1={xx} y1={yy - 5} x2={xx} y2={yy + 5} /><line x1={xx - 3.5} y1={yy - 3.5} x2={xx + 3.5} y2={yy + 3.5} /></g>; })}<text x={245} y={322} textAnchor="middle" fontSize={12} className="axis" stroke="none">givre sur la paroi</text></g>}
      {s.smell && <g><Smell x={232} y={80} /><text x={290} y={62} fontSize={12.5} fontWeight={600} fill="#8e44ad" style={{ fill: "#8e44ad" }}>odeur piquante</text></g>}
    </g>;
  }
  // thermomètre plongé dans le liquide (à côté du tube pour l’expérience 3)
  const th = E.vessel === "tube" ? { x: 120, y: 100 } : E.vessel === "erlen" ? { x: 245, y: s.stopper ? -400 : 75 } : s.big ? { x: 290, y: 95 } : { x: 280, y: 100 };
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={"Expérience : " + E.titre}>
    <Defs />
    {vessel}
    {s.T != null && th.y > -100 && <Thermo x={th.x} y={th.y} h={E.vessel === "erlen" ? 215 : 200} t={s.T} />}
    {s.T != null && th.y <= -100 && <text x={420} y={200} fontSize={12.5} className="axis">erlenmeyer bouché :</text>}
    {s.T != null && th.y <= -100 && <text x={420} y={217} fontSize={12.5} className="axis">on mesurera ensuite</text>}
    {s.drops && <g><rect x={226} y={36} width={10} height={60} rx={3} fill="rgba(240,240,240,.8)" stroke="var(--muted)" /><ellipse cx={231} cy={30} rx={9} ry={10} fill="#e84393" opacity={.8} /><circle cx={231} cy={110} r={3} fill="#e84393" /><circle cx={231} cy={124} r={2.5} fill="#e84393" /><text x={244} y={60} fontSize={12} className="axis">phénolphtaléine</text></g>}
    {s.pour && <g>
      <g transform="translate(70 30) rotate(35)"><rect x={0} y={0} width={46} height={70} rx={5} fill="rgba(230,240,245,.7)" stroke="var(--muted)" strokeWidth={1.6} /><rect x={14} y={-14} width={18} height={16} fill="rgba(230,240,245,.7)" stroke="var(--muted)" strokeWidth={1.6} /><CT f={s.pour} x={23} y={42} fs={12} fontWeight={700} /></g>
      {s.powder ? <g fill="#f4f6f7" stroke="#bdc3c7">{[0, 1, 2, 3, 4, 5].map(k => <circle key={k} cx={152 + k * 3} cy={92 + k * 12} r={3} />)}</g> : <path d="M150 96 Q160 120 168 150" fill="none" stroke="rgba(120,170,220,.8)" strokeWidth={4} strokeLinecap="round" />}
    </g>}
    {s.eq && <EqSvg s={E.eqsvg} x={W / 2} y={24} fs={E.eqsvg.length > 80 ? 12.5 : 14} />}
  </svg>;
}

export function Experience({ n = 1, choix = false }) {
  const [ex, setEx] = useState(n);
  const E = EXPS[ex];
  const [i, setI] = useStep(E.steps.length);
  const ctl = choix ? <div className="seg wrap" role="group" aria-label="Choix de l’expérience">{[1, 2, 3, 4, 5].map(k => <button key={k} className={ex === k ? "on" : ""} onClick={() => { setEx(k); setI(0); }}>Exp. {k}</button>)}</div> : null;
  return <Fig controls={ctl} caption={"Expérience n° " + ex + " : " + E.titre + ". Les températures sont des exemples de mesures."}>
    <Bench ex={ex} st={E.steps[i].st} />
    <StepNav i={i} set={setI} steps={E.steps} />
  </Fig>;
}

// Tableau récapitulatif interactif : on révèle colonne par colonne (manuel p. 143)
export function Recap() {
  const [show, setShow] = useState(0);
  const cols = ["Signe de ΔH", "Formation d’un gaz", "Spontanée ?"];
  return <Fig caption="Le bilan des cinq expériences. Essaie de deviner chaque colonne avant de l’afficher." controls={<div className="seg" role="group" aria-label="Colonnes affichées">{[0, 1, 2, 3].map(k => <button key={k} className={show === k ? "on" : ""} onClick={() => setShow(k)}>{k === 0 ? "Réactions seules" : "+ " + cols[k - 1]}</button>)}</div>}>
    <div className="tbl-wrap"><table className="tbl">
      <thead><tr><th>Exp.</th><th>Réaction</th><th>{show >= 1 ? "ΔH" : "…"}</th><th>{show >= 2 ? "Gaz ?" : "…"}</th><th>{show >= 3 ? "Spontanée ?" : "…"}</th></tr></thead>
      <tbody>{[1, 2, 3, 4, 5].map(k => { const E = EXPS[k]; return <tr key={k}><td>{k}</td><td><F>{E.court}</F><br /><span className="small muted">{E.Ti} °C → {String(E.Tf).replace("-", "−")} °C</span></td>
        <td style={{ color: E.dH === "<0" ? "#c0392b" : "#2e86c1", fontWeight: 700 }}>{show >= 1 ? (E.dH === "<0" ? "< 0 (exo)" : "> 0 (endo)") : ""}</td>
        <td>{show >= 2 ? (E.gaz ? <F>{"OUI : {" + E.gaz + "}"}</F> : "NON") : ""}</td><td>{show >= 3 ? "OUI" : ""}</td></tr>; })}</tbody></table></div>
    {show >= 3 && <div className="feedback info"><T as="span">Les cinq réactions sont spontanées. Les réactions exothermiques le sont avec ou sans gaz ; les deux réactions endothermiques, elles, produisent un gaz.</T></div>}
  </Fig>;
}

// ---------- schémas à légender ----------
export const MONTAGE_CU = {
  vb: [720, 335], alt: "Montage de l’expérience n° 2", fs: 13.5,
  draw: () => <g transform="translate(60 0)">
    <Berlin x={190} y={150} w={160} h={140} level={.45} color="rgba(90,160,220,.45)">
      {Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={204 + ((i * 53) % 100) / 100 * 132} cy={280 - ((i * 29) % 7) * 3} rx={7} ry={3.5} fill="#2e74c4" opacity={.85} />)}
    </Berlin>
    <Thermo x={260} y={60} h={220} t={24} label={false} />
    <g transform="translate(395 70) rotate(-40)"><rect x={0} y={0} width={40} height={78} rx={5} fill="rgba(230,240,245,.7)" stroke="var(--muted)" strokeWidth={1.6} /><CT f="NaOH" x={20} y={44} fs={11} fontWeight={700} /></g>
    <path d="M372 106 Q340 120 318 165" fill="none" stroke="rgba(120,170,220,.8)" strokeWidth={4} strokeLinecap="round" />
  </g>,
  items: [
    { id: "thermo", name: "thermomètre", p: [320, 110], l: [210, 90], a: "end" },
    { id: "berlin", name: "berlin", p: [252, 200], l: [180, 200], a: "end" },
    { id: "cuso4", name: "solution de sulfate de cuivre(II)", p: [385, 245], l: [470, 262], a: "start" },
    { id: "naoh", name: "hydroxyde de sodium versé", p: [470, 85], l: [520, 32], a: "start" },
    { id: "precip", name: "précipité d’hydroxyde de cuivre(II)", p: [290, 280], l: [270, 322], a: "end" },
  ],
};
export const MONTAGE_CA = {
  vb: [600, 330], alt: "Montage de l’expérience n° 3", fs: 13.5,
  draw: () => <g>
    <Tube x={250} y={20} w={46} h={140} level={0} flip />
    <Tube x={250} y={150} w={46} h={170} level={.35} color="rgba(225,230,235,.9)">
      <path d="M263 300 l10 -9 l12 3 l3 8 l-9 6 z" fill="#8f979e" stroke="#5d6873" />
      {[0, 1, 2, 3, 4].map(k => <circle key={k} cx={262 + k * 5} cy={290 - k * 12} r={3} fill="#fff" stroke="#8f9aa5" />)}
    </Tube>
    <Match x={320} y={20} rot={-160} />
  </g>,
  items: [
    { id: "retourne", name: "tube à essais retourné (gaz recueilli)", p: [273, 100], l: [325, 125], a: "start" },
    { id: "allumette", name: "allumette enflammée", p: [300, 18], l: [400, 40], a: "start" },
    { id: "eau", name: "eau (solution laiteuse)", p: [285, 275], l: [380, 250], a: "start" },
    { id: "calcium", name: "morceau de calcium", p: [275, 300], l: [380, 305], a: "start" },
    { id: "bulles", name: "bulles de dihydrogène", p: [265, 280], l: [160, 260], a: "end" },
  ],
};
