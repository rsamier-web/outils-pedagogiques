import React, { useState, useMemo } from "react";
import { useApp, T, F, Icon, Box } from "../ui.jsx";
import { Fig, Defs, CT } from "../diagrams/common.jsx";
import { Tube, Bubbles } from "../diagrams/c1.jsx";

// Labo virtuel : distinguer expérimentalement un phénomène réversible d’un phénomène irréversible (processus C).
// Pour chaque système : on mélange, on attend que « plus rien ne se passe », on répartit dans 3 tubes (1 = témoin),
// on ajoute le réactif A au tube 2 et le réactif B au tube 3, puis on remplit le rapport.
const SYSTEMS = {
  mg: { titre: "Magnésium + acide chlorhydrique", eq: "{Mg(s)} + 2 {HCl(aq)} → {MgCl2(aq)} + {H2(g)}", A: "un morceau de magnésium", B: "de l’acide chlorhydrique", nA: "magnésium", nB: "acide chlorhydrique", sA: "Mg", sB: "HCl", aA: "de magnésium", aB: "d’acide chlorhydrique", rA: "du magnésium", rB: "de l’acide chlorhydrique", pA: "de magnésium", pB: "d’acide chlorhydrique",
    signe: "gaz", reste: { A: false, B: true }, base: "rgba(170,205,235,.45)", fort: "rgba(170,205,235,.45)",
    intro: "Un ruban de magnésium a été plongé dans de l’acide chlorhydrique. L’effervescence s’est arrêtée : le magnésium n’est plus visible." },
  craie: { titre: "Craie + acide chlorhydrique", eq: "{CaCO3(s)} + 2 {HCl(aq)} → {CaCl2(aq)} + {H2O(l)} + {CO2(g)}", A: "un morceau de craie", B: "de l’acide chlorhydrique", nA: "craie (carbonate de calcium)", nB: "acide chlorhydrique", sA: "CaCO3", sB: "HCl", aA: "de craie", aB: "d’acide chlorhydrique", rA: "de la craie", rB: "de l’acide chlorhydrique", pA: "de craie", pB: "d’acide chlorhydrique",
    signe: "gaz", reste: { A: false, B: true }, base: "rgba(200,225,240,.4)", fort: "rgba(200,225,240,.4)",
    intro: "Un morceau de craie a été plongé dans de l’acide chlorhydrique. L’effervescence de dioxyde de carbone s’est arrêtée : la craie n’est plus visible." },
  fe: { titre: "Ions fer(III) + ions thiocyanate", eq: "{Fe^3+(aq)} + {SCN^-(aq)} → {FeSCN^2+(aq)}", A: "du nitrate de fer(III) (ions {Fe^3+})", B: "du thiocyanate d’ammonium (ions {SCN^-})", nA: "ions fer(III)", nB: "ions thiocyanate", sA: "Fe^3+", sB: "SCN^-", aA: "d’ions fer(III)", aB: "d’ions thiocyanate", rA: "des ions fer(III)", rB: "des ions thiocyanate", pA: "d’ions fer(III)", pB: "d’ions thiocyanate",
    signe: "couleur", reste: { A: true, B: true }, base: "#d35400", fort: "#a5160f",
    intro: "Une solution jaune de nitrate de fer(III) et une solution incolore de thiocyanate d’ammonium ont été mélangées dans de l’eau. La couleur rouge orangé ne change plus." },
};
const MYST = [
  { reste: { A: true, B: true } }, { reste: { A: false, B: true } }, { reste: { A: true, B: false } },
];
function mystere(k) {
  const m = MYST[k];
  return { titre: "Réaction mystère", eq: "X + Y → Z", A: "une solution d’ions X (incolore)", B: "une solution d’ions Y (incolore)", nA: "ions X", nB: "ions Y", sA: "X", sB: "Y", aA: "d’ions X", aB: "d’ions Y", rA: "des ions X", rB: "des ions Y", pA: "d’ions X", pB: "d’ions Y",
    signe: "couleur", reste: m.reste, base: "#5d8fd6", fort: "#1f4e9c", myst: true,
    intro: "Deux solutions incolores, l’une d’ions X et l’autre d’ions Y, ont été mélangées : il s’est formé des ions Z bleus. La couleur ne change plus. Cette réaction est-elle complète ou incomplète ? (Elle change à chaque nouvelle réaction mystère.)" };
}

const OBS = { gaz: ["une effervescence (des bulles)", "aucun changement"], couleur: ["la couleur devient plus intense que celle du témoin", "aucun changement par rapport au témoin"] };

export default function Labo() {
  const { go } = useApp();
  const [key, setKey] = useState("fe");
  const [mk, setMk] = useState(() => Math.floor(Math.random() * 3));
  const S = key === "myst" ? mystere(mk) : SYSTEMS[key];
  const [step, setStep] = useState(0); // 0 : départ ; 1 : réparti en 3 tubes
  const [t2, setT2] = useState(false), [t3, setT3] = useState(false);
  const [rep, setRep] = useState({});
  const [checked, setChecked] = useState(false);
  const reset = (k = key) => { setKey(k); setStep(0); setT2(false); setT3(false); setRep({}); setChecked(false); };
  const newMyst = () => { setMk(m => (m + 1 + Math.floor(Math.random() * 2)) % 3); reset("myst"); };

  // Réaction dans le tube 2 (ajout de A) : il faut qu’il reste B ; tube 3 (ajout de B) : il faut qu’il reste A.
  const r2 = S.reste.B, r3 = S.reste.A;
  const complete = !(S.reste.A && S.reste.B);
  const limitant = !S.reste.A ? "A" : !S.reste.B ? "B" : null;
  const col = (on, reacts) => S.signe === "couleur" ? (on && reacts ? S.fort : S.base) : S.base;

  const good = {
    o2: r2 ? 0 : 1, o3: r3 ? 0 : 1,
    i2: r2 ? 0 : 1, i3: r3 ? 0 : 1,
    c: complete ? 0 : 1, l: complete ? (limitant === "A" ? 0 : 1) : 2,
  };
  const Q = [
    { k: "o2", t: "Tube 2 (ajout " + S.aA + ") : j’observe…", o: OBS[S.signe] },
    { k: "i2", t: "Donc, avant l’ajout…", o: ["il restait " + S.rB, "il ne restait plus " + S.pB] },
    { k: "o3", t: "Tube 3 (ajout " + S.aB + ") : j’observe…", o: OBS[S.signe] },
    { k: "i3", t: "Donc, avant l’ajout…", o: ["il restait " + S.rA, "il ne restait plus " + S.pA] },
    { k: "c", t: "Conclusion : la réaction est…", o: ["complète (irréversible)", "incomplète (réversible)"] },
    { k: "l", t: "Réactif qui a réagi complètement :", o: [S.nA, S.nB, "aucun"] },
  ];
  const nOk = Q.filter(q => rep[q.k] === good[q.k]).length;
  const canCheck = t2 && t3 && Q.every(q => rep[q.k] != null);

  const msg = step === 0 ? S.intro + " Clique sur « Répartir dans trois tubes »." :
    !t2 && !t3 ? "Le tube 1 est le témoin : on n’y ajoute rien. Ajoute maintenant un réactif dans le tube 2, puis l’autre dans le tube 3." :
      "Compare chaque tube avec le témoin, puis remplis le rapport ci-dessous.";

  return <>
    <div className="card">
      <h1>Labo virtuel · Réversible ou irréversible ?</h1>
      <T>Au laboratoire, une réaction peut sembler terminée : plus de bulles, plus de changement de couleur. Est-ce qu’un réactif a totalement disparu (réaction complète, irréversible) ou reste-t-il de chaque réactif (réaction incomplète, réversible) ? Pour le savoir, on ajoute **séparément un peu de chaque réactif** et on compare avec un **témoin**.</T>
      <div className="seg wrap" role="group" aria-label="Choix de l’expérience">
        {Object.entries(SYSTEMS).map(([k, v]) => <button key={k} className={key === k ? "on" : ""} onClick={() => reset(k)}>{v.titre}</button>)}
        <button className={key === "myst" ? "on" : ""} onClick={newMyst}>Réaction mystère</button>
      </div>
    </div>

    <div className="lesson">
      <div className="text">
        <h2>1. L’expérience</h2>
        <div className="eqline"><F>{S.eq}</F></div>
        <Box kind="methode" label="Mode opératoire">
          <ol className="clean">
            <T as="li">Quand plus rien ne semble se passer, répartir le mélange dans trois tubes à essais numérotés.</T>
            <T as="li">Tube 1 : ne rien ajouter (témoin).</T>
            <T as="li">{"Tube 2 : ajouter " + S.A + "."}</T>
            <T as="li">{"Tube 3 : ajouter " + S.B + "."}</T>
            <T as="li">Comparer chaque tube au témoin, noter les observations puis les interpréter.</T>
          </ol>
        </Box>
        <div className="row">
          {step === 0 ? <button className="btn primary" onClick={() => setStep(1)}>Répartir dans trois tubes</button> : <>
            <button className={"btn" + (t2 ? " on" : "")} disabled={t2} onClick={() => setT2(true)}><F>{"Tube 2 : ajouter " + S.A}</F></button>
            <button className={"btn" + (t3 ? " on" : "")} disabled={t3} onClick={() => setT3(true)}><F>{"Tube 3 : ajouter " + S.B}</F></button>
          </>}
          <button className="btn ghost" onClick={() => key === "myst" ? newMyst() : reset()}><Icon n="reset" />Recommencer</button>
        </div>
      </div>
      <div className="visual">
        <Fig caption={S.signe === "gaz" ? "Une effervescence dans un tube montre que la réaction a redémarré." : "On compare la couleur des tubes 2 et 3 avec celle du tube 1 (témoin)."}>
          <svg viewBox="0 0 480 290" role="img" aria-label="Tubes à essais du labo virtuel">
            <Defs />
            {step === 0 ? <g>
              <path d="M210 40 V95 L150 240 H330 L270 95 V40" fill="rgba(240,243,245,.4)" stroke="var(--muted)" strokeWidth={2} />
              <path d="M170 195 H310 L330 240 H150 Z" fill={S.base} opacity={.85} />
              <text x={240} y={270} textAnchor="middle" fontSize={13} className="axis">le mélange quand plus rien ne se passe</text>
            </g> : [0, 1, 2].map(k => {
              const x = 70 + k * 140; const add = k === 1 ? t2 : k === 2 ? t3 : false; const reacts = k === 1 ? r2 : k === 2 ? r3 : false;
              return <g key={k}>
                <Tube x={x} y={60} w={48} h={180} level={add ? .58 : .45} color={col(add, reacts)} label={"tube " + (k + 1)}>
                  {S.signe === "gaz" && <Bubbles x={x + 2} y={150} w={44} h={80} n={12} on={add && reacts} />}
                </Tube>
                {k === 0 ? <text x={x + 24} y={46} textAnchor="middle" fontSize={12.5} fontWeight={600} className="axis">témoin</text> : add ? <CT f={"+" + (k === 1 ? S.sA : S.sB)} x={x + 24} y={46} fs={13} fontWeight={600} /> : null}
              </g>;
            })}
          </svg>
          <div className="feedback info"><T as="span">{msg}</T></div>
        </Fig>
      </div>
    </div>

    {step === 1 && t2 && t3 && <div className="card">
      <h2>2. Mon rapport : observations, interprétation, conclusion</h2>
      <div className="stack" style={{ gap: ".55rem" }}>
        {Q.map(q => {
          const hide = q.k === "l" && rep.c === 1;
          return <div key={q.k + key + mk} className={"mq" + (checked ? (rep[q.k] === good[q.k] ? " good" : " bad") : "")} style={hide ? { opacity: .6 } : undefined}>
            <T as="div">{q.t}</T>
            <div className="row" style={{ gap: ".3rem" }}>{q.o.map((o, j) => <button key={j} className={"btn small" + (rep[q.k] === j ? " on" : "")} aria-pressed={rep[q.k] === j} onClick={() => { setRep(r => ({ ...r, [q.k]: j })); setChecked(false); }}><F>{o}</F></button>)}</div>
            {checked && rep[q.k] !== good[q.k] && <span className="small" style={{ color: "var(--pos-strong)" }}>Réponse attendue : <F>{q.o[good[q.k]]}</F></span>}
          </div>;
        })}
      </div>
      <div className="row"><button className="btn primary" disabled={!canCheck} onClick={() => setChecked(true)}>Vérifier mon rapport</button>
        {checked && <span className={"tag " + (nOk === Q.length ? "ok" : "ko")}>{nOk} / {Q.length}</span>}
        {key === "myst" && checked && <button className="btn" onClick={newMyst}>Nouvelle réaction mystère</button>}</div>
      {checked && <div className="correction"><h4>Correction</h4>
        <T>{(r2 ? "Tube 2 : le réactif ajouté a encore réagi, donc il restait " + S.rB + ". " : "Tube 2 : rien ne change, donc il ne restait plus " + S.pB + " : ce réactif avait réagi complètement. ") + (r3 ? "Tube 3 : le réactif ajouté a encore réagi, donc il restait " + S.rA + "." : "Tube 3 : rien ne change, donc il ne restait plus " + S.pA + " : ce réactif avait réagi complètement.")}</T>
        <T>{complete ? "Un des réactifs a réagi complètement : la réaction est complète (irréversible). L’autre réactif était en excès. Attention : la reprise de la réaction dans l’un des tubes montre seulement qu’il restait l’autre réactif (en excès) ; ce n’est pas une preuve que la réaction est incomplète !" : "Il restait de chaque réactif : aucun n’a réagi complètement. La réaction est incomplète (réversible) : elle aboutit à un état d’équilibre dynamique et s’écrit avec une double flèche ⇌."}</T>
        {!S.myst && <p className="small muted">{complete ? "Pour aller plus loin : relis la partie 1 du cours." : "Pour aller plus loin : relis la partie 3 du cours (l’état d’équilibre dynamique)."}</p>}
      </div>}
    </div>}

    <div className="card">
      <h2>À retenir</h2>
      <ul className="clean">
        <T as="li">Pour distinguer expérimentalement une réaction réversible d’une réaction irréversible, on ajoute **séparément un peu de chaque réactif** quand la réaction semble terminée, en comparant avec un **témoin**.</T>
        <T as="li">Si l’ajout de **chacun** des réactifs fait encore réagir le système, il restait de chaque réactif : la réaction est **incomplète (réversible)**.</T>
        <T as="li">Si l’ajout d’un des réactifs ne provoque **aucun changement**, l’autre réactif avait totalement disparu : la réaction est **complète (irréversible)**.</T>
      </ul>
      <div className="row"><button className="btn" onClick={() => go("exercices", "f2")}><Icon n="pen" />S’entraîner : famille d’exercices 2</button></div>
    </div>
  </>;
}
