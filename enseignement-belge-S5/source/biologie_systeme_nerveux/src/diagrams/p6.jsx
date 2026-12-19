import React, { useState, useEffect, useRef } from "react";
import { Fig, StepNav, useStep, Defs } from "./common.jsx";
import { T, Icon } from "../ui.jsx";

// ================= L'homéostasie : la balance =================
const STEPS_H = [
  { t: "Équilibre", d: "Une variable du milieu intérieur (température, glycémie, fréquence cardiaque…) est à sa valeur normale." },
  { t: "Équilibre perturbé", d: "Un phénomène quelconque (chaleur, effort, repas…) fait pencher l’équilibre : la variable s’écarte de sa valeur normale." },
  { t: "Régulation", d: "Un système de régulation détecte l’écart et déclenche une réponse qui agit en sens inverse de la perturbation." },
  { t: "Retour à l’équilibre", d: "La variable revient dans sa « fourchette » normale. L’équilibre n’est jamais figé : il est dynamique, perpétuellement régulé." },
];
export function Homeostasie() {
  const [i, setI] = useStep(STEPS_H.length);
  const ang = [0, -16, -7, 0][i];
  const col = ["#e91e63", "#8e24aa", "#7e57c2", "#e91e63"][i];
  return <Fig caption="Doc. 2 p. 76 : l’homéostasie est le maintien de la stabilité du milieu intérieur, dans des limites acceptables. « C’est la fixité du milieu intérieur qui est la condition de la vie libre et indépendante » (Claude Bernard).">
    <svg viewBox="0 0 600 250" role="img" aria-label="Balance de l’homéostasie">
      <Defs />
      <path d="M300 150 L270 210 L330 210 Z" fill="#e74c3c" stroke="#922b21" strokeWidth={2} />
      <g transform={`rotate(${ang} 300 146)`}><rect x={120} y={140} width={360} height={10} rx={3} fill="#a1887f" stroke="#4e342e" /></g>
      {i === 2 && <><path d="M420 70 Q440 100 400 124" fill="none" stroke="#7e57c2" strokeWidth={3} markerEnd="url(#ahv)" /><rect x={360} y={30} width={180} height={34} rx={17} fill="var(--view)" stroke="#7e57c2" /><text x={450} y={52} textAnchor="middle" fontSize={14} fill="#7e57c2">système de régulation</text></>}
      <rect x={200} y={220} width={200} height={26} rx={13} fill={col} /><text x={300} y={238} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff" style={{ stroke: "none" }}>{STEPS_H[i].t}</text>
    </svg>
    <StepNav i={i} set={setI} steps={STEPS_H} />
    <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Variable du milieu intérieur</th><th>« Fourchette » de fonctionnement (doc. 1 p. 76)</th></tr></thead><tbody>
      <tr><td>Température du corps</td><td>environ 37 °C ; la survie n’est possible qu’entre 35 °C et 41 °C</td></tr>
      <tr><td>Rythme cardiaque au repos</td><td>70 à 80 battements par minute</td></tr>
      <tr><td>Glycémie (glucose dans le sang)</td><td>environ 1 g par litre de sang</td></tr>
    </tbody></table></div>
  </Fig>;
}

// ================= La boucle de régulation (exemple : la température) =================
const LOOP = [
  { id: "stim", x: 20, y: 20, t: "Stimulus", c: "#e67e22" },
  { id: "rec", x: 20, y: 150, t: "Récepteur (capteur)", c: "#2e86c1" },
  { id: "aff", x: 20, y: 280, t: "Voie afférente", c: "#2e86c1" },
  { id: "centre", x: 230, y: 280, t: "Centre de régulation", c: "#27ae60" },
  { id: "eff", x: 440, y: 280, t: "Voie efférente", c: "#c0392b" },
  { id: "effecteur", x: 440, y: 150, t: "Effecteur", c: "#c0392b" },
  { id: "rep", x: 440, y: 20, t: "Réponse", c: "#8e44ad" },
];
const CASES = {
  chaud: { stim: "la température du corps monte (chaleur, effort)", rec: "thermorécepteurs de la peau et de l’encéphale", aff: "nerfs sensitifs vers l’encéphale", centre: "hypothalamus (encéphale) : compare à 37 °C", eff: "nerfs (système nerveux autonome)", effecteur: "glandes sudoripares, vaisseaux sanguins de la peau", rep: "transpiration, vaisseaux de la peau dilatés : le corps perd de la chaleur" },
  froid: { stim: "la température du corps baisse (froid)", rec: "thermorécepteurs de la peau et de l’encéphale", aff: "nerfs sensitifs vers l’encéphale", centre: "hypothalamus (encéphale) : compare à 37 °C", eff: "nerfs moteurs et système nerveux autonome", effecteur: "muscles squelettiques, vaisseaux sanguins de la peau", rep: "frissons (chaleur produite), vaisseaux de la peau resserrés : le corps garde sa chaleur" },
};
export function Boucle() {
  const [cas, setCas] = useState("chaud");
  const [hide, setHide] = useState(false);
  const [seen, setSeen] = useState({});
  const [stress, setStress] = useState(30);
  const C = CASES[cas];
  const temp = cas === "froid" ? 37 : stress <= 60 ? 37 + stress / 60 * .6 : 37.6 + (stress - 60) / 40 * 4.2;
  const danger = temp > 41;
  return <Fig controls={<>
    <div className="seg" role="group" aria-label="Situation"><button className={cas === "chaud" ? "on" : ""} onClick={() => setCas("chaud")}>Il fait chaud / effort</button><button className={cas === "froid" ? "on" : ""} onClick={() => setCas("froid")}>Il fait froid</button></div>
    <div className="seg" role="group" aria-label="Mode"><button className={!hide ? "on" : ""} onClick={() => setHide(false)}>Tout afficher</button><button className={hide ? "on" : ""} onClick={() => { setHide(true); setSeen({}); }}>Je m’entraîne</button></div>
  </>} caption="Doc. 4 p. 77 : le contrôle de l’homéostasie dépend d’une boucle de régulation. La réponse agit en sens inverse de la perturbation : c’est un rétrocontrôle (une rétroaction) négatif.">
    <svg viewBox="0 0 640 380" role="img" aria-label="Boucle de régulation de la température">
      <Defs />
      {[["M100 108 L100 146", "ahb"], ["M100 238 L100 276", "ahb"], ["M184 324 L226 324", "ahg"], ["M394 324 L436 324", "ahr"], ["M520 276 L520 242", "ahr"], ["M520 146 L520 112", "ahv"]].map(([d, m], i) => <path key={i} d={d} stroke="var(--muted)" strokeWidth={2.5} markerEnd={`url(#${m})`} fill="none" />)}
      <path d="M436 50 Q320 20 186 50" fill="none" stroke="#8e44ad" strokeWidth={3} strokeDasharray="7 5" markerEnd="url(#ahv)" />
      <text x={311} y={22} textAnchor="middle" fontSize={12.5} fill="#8e44ad" fontWeight={700}>rétrocontrôle négatif</text>
      {LOOP.map(b => { const h = hide && !seen[b.id]; return <g key={b.id} className="clickable" onClick={() => hide && setSeen(s => ({ ...s, [b.id]: true }))}>
        <rect x={b.x} y={b.y} width={164} height={88} rx={6} fill={b.c + "18"} stroke={b.c} strokeWidth={2} />
        <text x={b.x + 82} y={b.y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={b.c}>{h ? "?" : b.t}</text>
        <foreignObject x={b.x + 4} y={b.y + 24} width={156} height={62}><div className="fo" style={{ textAlign: "center", fontSize: "11.5px" }}>{h ? "Clique pour vérifier" : C[b.id]}</div></foreignObject>
      </g>; })}
      <g transform="translate(250 60)">
        <rect x={0} y={0} width={140} height={190} rx={8} fill="var(--alt)" stroke="var(--border)" />
        <text x={70} y={22} textAnchor="middle" fontSize={12.5} fontWeight={700}>température du corps</text>
        <rect x={60} y={34} width={20} height={120} rx={10} fill="var(--view)" stroke="var(--muted)" />
        <rect x={63} y={34 + 117 - Math.min(117, (temp - 34) / 9 * 117)} width={14} height={Math.min(117, (temp - 34) / 9 * 117)} rx={7} fill={danger ? "#e74c3c" : temp > 38 ? "#f39c12" : "#3498db"} />
        <circle cx={70} cy={160} r={14} fill={danger ? "#e74c3c" : temp > 38 ? "#f39c12" : "#3498db"} />
        <text x={70} y={186} textAnchor="middle" fontSize={15} fontWeight={700}>{temp.toFixed(1).replace(".", ",")} °C</text>
      </g>
    </svg>
    {cas === "chaud" && <label className="row daypick"><b>Chaleur + effort : {stress} %</b><input type="range" min={0} max={100} value={stress} onChange={e => setStress(+e.target.value)} aria-label="Intensité de la chaleur et de l’effort" /></label>}
    <div className={"feedback " + (danger ? "ko" : "ok")}>{cas === "froid" ? "Grâce à la régulation, la température reste proche de 37 °C malgré le froid." : danger ? "Coup de chaleur ! La régulation est dépassée : la température dépasse 41 °C. Nausées, vertiges, confusion, perte du contrôle des muscles, syncope, voire la mort (doc. 3 p. 77)." : stress > 60 ? "La régulation a du mal à suivre : la température monte. Il faut s’arrêter, se mettre à l’ombre et boire." : "La transpiration et la dilatation des vaisseaux de la peau suffisent : la température reste proche de 37 °C."}</div>
  </Fig>;
}

// ================= Sympathique et parasympathique =================
const ORGANES = [
  ["Pupille", "se dilate (laisse entrer plus de lumière)", "se contracte"],
  ["Glandes salivaires", "peu de salive, épaisse", "salive abondante"],
  ["Cœur", "accélère et bat plus fort", "ralentit"],
  ["Bronches", "se dilatent (plus d’air)", "se resserrent"],
  ["Estomac et intestin", "digestion ralentie", "digestion stimulée"],
  ["Foie", "libère du glucose (énergie)", "stocke le glucose"],
  ["Vessie", "se relâche (retient l’urine)", "se contracte (se vide)"],
  ["Glandes sudoripares", "transpiration", "—"],
];
export function Sna() {
  const [m, setM] = useState("sym");
  const sym = m === "sym";
  return <Fig controls={<div className="seg wrap" role="group" aria-label="Situation"><button className={sym ? "on" : ""} onClick={() => setM("sym")}>Peur, stress, effort : sympathique</button><button className={!sym ? "on" : ""} onClick={() => setM("para")}>Repos, digestion : parasympathique</button></div>}
    caption="Doc. 2 p. 81 : les deux systèmes du SN autonome innervent les mêmes organes mais ont des effets opposés (antagonistes). Vert = sympathique, mauve = parasympathique ; trait plein = fibre préganglionnaire, pointillés = fibre postganglionnaire.">
    <svg viewBox="0 0 640 250" role="img" aria-label="Origine des nerfs sympathiques et parasympathiques">
      <rect x={60} y={10} width={40} height={230} rx={8} fill="var(--alt)" stroke="var(--border)" />
      <rect x={62} y={14} width={36} height={34} rx={6} fill="#c39bd3" opacity={sym ? .35 : 1} /><text x={110} y={34} fontSize={12}>crâne (nerfs III, VII, IX, X)</text>
      <rect x={62} y={62} width={36} height={120} rx={4} fill="#82e0aa" opacity={sym ? 1 : .35} /><text x={110} y={110} fontSize={12}>moelle thoracique et lombaire</text>
      <rect x={62} y={196} width={36} height={40} rx={6} fill="#c39bd3" opacity={sym ? .35 : 1} /><text x={110} y={220} fontSize={12}>moelle sacrée</text>
      <g opacity={sym ? 1 : .25}>
        <path d="M98 120 L300 120" stroke="#1e8449" strokeWidth={3} /><circle cx={300} cy={120} r={9} fill="#82e0aa" stroke="#1e8449" />
        <path d="M309 120 L540 120" stroke="#1e8449" strokeWidth={3} strokeDasharray="7 5" />
        <text x={300} y={146} textAnchor="middle" fontSize={11.5}>ganglion près de la moelle</text>
      </g>
      <g opacity={sym ? .25 : 1}>
        <path d="M98 30 L520 30 L520 76" stroke="#7d3c98" strokeWidth={3} fill="none" /><circle cx={520} cy={84} r={9} fill="#d2b4de" stroke="#7d3c98" />
        <path d="M520 93 L540 104" stroke="#7d3c98" strokeWidth={3} strokeDasharray="5 4" />
        <text x={400} y={70} textAnchor="end" fontSize={11.5}>ganglion près de l’organe (ou dedans)</text>
      </g>
      <path d="M560 100 C540 80 590 70 600 95 C620 80 640 110 610 140 L580 170 L555 140 C530 120 540 100 560 100 Z" fill="#e74c3c" stroke="#922b21" /><text x={585} y={195} textAnchor="middle" fontSize={12}>cœur</text>
    </svg>
    <div className="organs">{ORGANES.map(([o, s, p]) => <div key={o} className="organ" style={{ borderLeft: "4px solid " + (sym ? "#27ae60" : "#8e44ad") }}><b>{o}</b><span className="eff">{sym ? s : p}</span></div>)}</div>
    <T as="div" className="infobox">{sym ? "Le **sympathique** prépare l’organisme à la fuite ou à la lutte (peur, colère, effort) : il mobilise l’énergie. Ses nerfs sortent de la partie médiane de la moelle (thoracique et lombaire) ; ses ganglions sont près de la moelle." : "Le **parasympathique** s’occupe des tâches de routine et économise l’énergie (repos, digestion). Ses nerfs sortent du crâne (dont le nerf vague X) et de la région sacrée de la moelle ; ses ganglions sont près des organes ou dans leur paroi."}</T>
  </Fig>;
}

// ================= Le contrôle nerveux de la fréquence cardiaque (simulation) =================
export function CoeurExp() {
  const [st, setSt] = useState({ vagD: true, vagG: true, stimX: false, stimS: false });
  const [, setTick] = useState(0);
  const beats = useRef([]); const t0 = useRef(performance.now()); const next = useRef(0);
  const rate = s => { if (s.stimX) return 10; let r = 140 - (s.vagD ? 25 : 0) - (s.vagG ? 25 : 0); if (s.stimS) r += 55; return r; };
  const sRef = useRef(st); sRef.current = st;
  useEffect(() => {
    let raf; const loop = () => {
      const now = (performance.now() - t0.current) / 1000;
      if (now >= next.current) { beats.current.push(now); next.current = now + 60 / rate(sRef.current); beats.current = beats.current.filter(b => now - b < 14); }
      setTick(x => x + 1); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, []);
  const set = o => { setSt(s => { const n = { ...s, ...o }; const now = (performance.now() - t0.current) / 1000; next.current = Math.min(next.current, now + 60 / rate(n)); return n; }); };
  const now = (performance.now() - t0.current) / 1000;
  const W = 620, pps = 50;
  let d = `M0 100`;
  beats.current.forEach(b => { const x = W - (now - b) * pps; if (x < 0) return; d += ` L${(x - 3).toFixed(1)} 100 L${x.toFixed(1)} 30 L${(x + 4).toFixed(1)} 112 L${(x + 7).toFixed(1)} 100`; });
  d += ` L${W} 100`;
  const r = rate(st);
  const msg = st.stimX ? "La stimulation du nerf X (parasympathique) ralentit fortement le cœur, jusqu’à l’arrêt presque complet (expérience A) : le nerf vague est cardio-modérateur." : st.stimS ? "La stimulation des fibres sympathiques accélère le cœur (expérience B) : elles sont cardio-accélératrices." : !st.vagD && !st.vagG ? "Les deux nerfs X sont coupés : le cœur bat beaucoup plus vite qu’avant. En temps normal, les nerfs X freinent donc le cœur en permanence (expérience C)." : !st.vagD || !st.vagG ? "Un nerf X est coupé : la fréquence augmente. Coupe l’autre pour voir." : "Situation normale : le cœur reçoit en permanence des messages des deux systèmes.";
  return <Fig caption="Simulation inspirée des expériences de l’École vétérinaire de Lyon (exercice 2 p. 83) sur un chien anesthésié. Chaque pic correspond à une contraction du cœur. Les valeurs sont illustratives.">
    <div className="row">
      <button className={"btn small" + (st.stimX ? " on" : "")} onClick={() => set({ stimX: !st.stimX, stimS: false })} disabled={!st.vagD && !st.vagG && !st.stimX}>{st.stimX ? "Arrêter la stimulation du nerf X" : "Stimuler le nerf X"}</button>
      <button className={"btn small" + (st.stimS ? " on" : "")} onClick={() => set({ stimS: !st.stimS, stimX: false })}>{st.stimS ? "Arrêter la stimulation sympathique" : "Stimuler les fibres sympathiques"}</button>
      <button className="btn small" onClick={() => set({ vagD: false, stimX: false })} disabled={!st.vagD}>Couper le nerf X droit</button>
      <button className="btn small" onClick={() => set({ vagG: false, stimX: false })} disabled={!st.vagG}>Couper le nerf X gauche</button>
      <button className="btn small ghost" onClick={() => set({ vagD: true, vagG: true, stimX: false, stimS: false })}>Réinitialiser</button>
    </div>
    <svg viewBox={`0 0 ${W} 130`} role="img" aria-label="Tracé des contractions du cœur">
      {Array.from({ length: 13 }, (_, i) => <line key={i} x1={W - i * pps} y1={10} x2={W - i * pps} y2={120} className="grid" />)}
      <path d={d} fill="none" stroke="#c0392b" strokeWidth={1.8} />
      <text x={6} y={126} fontSize={10} className="axis">1 graduation = 1 seconde</text>
    </svg>
    <div className="meter"><span>Fréquence cardiaque :</span><span className="bigval">{r}</span><span>battements par minute</span></div>
    <div className="infobox">{msg}</div>
  </Fig>;
}

// ================= L'arc réflexe =================
const STEPS_R = [
  { t: "Le récepteur", d: "Une épine pique le doigt : les nocicepteurs de la peau (récepteurs de la douleur) détectent ce stimulus et produisent un message nerveux." },
  { t: "Le neurone sensoriel", d: "Le message suit la fibre du neurone sensoriel (neurone en T) dans un nerf rachidien. Son corps cellulaire est dans le ganglion rachidien. Il entre dans la moelle par la racine dorsale." },
  { t: "Le centre nerveux", d: "Dans la substance grise de la moelle épinière, un interneurone (neurone d’association) transmet le message au neurone moteur. Le cerveau n’intervient pas : c’est pour cela que la réaction est si rapide." },
  { t: "Le neurone moteur", d: "Le message moteur sort de la moelle par la racine ventrale et suit l’axone du neurone moteur jusqu’au muscle." },
  { t: "L’effecteur", d: "Le muscle (le biceps) se contracte : la main se retire avant même que l’on ressente la douleur. Un réflexe est une réaction involontaire, rapide et toujours identique." },
];
export function Reflexe() {
  const [i, setI] = useStep(STEPS_R.length);
  const pS = "M66 96 Q140 60 250 70 Q330 76 380 92 L446 96";
  const pI = "M450 104 Q462 140 444 170";
  const pM = "M438 178 Q420 222 360 236 L250 254 Q180 262 150 262";
  return <Fig caption="L’arc réflexe : récepteur → neurone sensoriel → centre nerveux (moelle épinière) → neurone moteur → effecteur. (Les réflexes seront étudiés en détail au chapitre 5.)">
    <svg viewBox="0 0 640 330" role="img" aria-label="Arc réflexe de retrait de la main">
      <g transform="translate(300 40) scale(.6)">
        <ellipse cx={300} cy={165} rx={150} ry={112} fill="#fdfefe" stroke="#95a5a6" strokeWidth={2} />
        <path d={GRISE_R} fill="#c9b8ab" stroke="#8d7b6e" />
        <circle cx={300} cy={163} r={5} fill="#aed6f1" />
      </g>
      <text x={480} y={26} textAnchor="middle" fontSize={12} className="axis">moelle épinière (coupe)</text>
      <ellipse cx={380} cy={92} rx={14} ry={10} fill="#f7dc6f" stroke="#b7950b" /><text x={330} y={120} fontSize={11.5}>ganglion rachidien</text>
      <path d="M20 80 Q60 60 100 90 Q80 120 30 110 Z" fill="var(--body)" stroke="#a04000" /><circle cx={66} cy={96} r={6} fill="#27ae60" className={i === 0 ? "glow" : ""} />
      <path d="M50 78 L36 50" stroke="#7d6608" strokeWidth={3} /><text x={20} y={42} fontSize={12}>épine</text><text x={20} y={136} fontSize={12}>peau du doigt</text>
      <path d="M40 270 C60 210 140 210 170 255 C180 285 150 295 120 290 Z" fill="#f5b7b1" stroke="#c0392b" strokeWidth={i === 4 ? 4 : 1.5} className={i === 4 ? "glow" : ""} /><text x={40} y={315} fontSize={12}>muscle (biceps)</text>
      <path d={pS} fill="none" stroke="#2e86c1" strokeWidth={i === 1 ? 5 : 3} className={i === 1 ? "flowing" : ""} />
      <circle cx={380} cy={92} r={6} fill="#2e86c1" />
      <path d={pI} fill="none" stroke="#27ae60" strokeWidth={i === 2 ? 5 : 3} className={i === 2 ? "flowing" : ""} />
      <path d={pM} fill="none" stroke="#c0392b" strokeWidth={i === 3 ? 5 : 3} className={i === 3 ? "flowing" : ""} />
      <circle cx={440} cy={176} r={8} fill="#f5b7b1" stroke="#c0392b" />
      <text x={170} y={58} fontSize={12} fill="#2e86c1">neurone sensoriel</text>
      <text x={470} y={136} fontSize={12} fill="#1e8449">interneurone</text>
      <text x={250} y={280} fontSize={12} fill="#c0392b">neurone moteur</text>
    </svg>
    <StepNav i={i} set={setI} steps={STEPS_R} />
  </Fig>;
}
const GRISE_R = "M292 150 L262 92 Q255 80 246 86 Q240 92 248 104 L268 150 L232 178 Q214 192 216 214 Q222 236 244 234 Q266 228 280 196 L292 182 L308 182 L320 196 Q334 228 356 234 Q378 236 384 214 Q386 192 368 178 L332 150 L352 104 Q360 92 354 86 Q345 80 338 92 L308 150 Z";
