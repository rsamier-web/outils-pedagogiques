import React, { useState, useMemo, useEffect } from "react";
import { ART, RATIO, PHOTOS, photoUrl, photoPage } from "../art.js";
import { T, Icon, shuffle } from "../ui.jsx";

// ---------- cadre d'une figure ----------
export function Fig({ children, caption, controls, credit, className = "" }) {
  return <figure className={"diagram fig " + className}>
    {controls && <div className="fig-ctl noprint">{controls}</div>}
    {children}
    {caption && <figcaption className="figcap">{caption}</figcaption>}
    {credit && <div className="figcredit">{credit}</div>}
  </figure>;
}

// image Servier placée dans un SVG (x, y = coin supérieur gauche ; w = largeur)
export function Img({ k, x, y, w, cx, cy, style, className, opacity }) {
  const h = w / (RATIO[k] || 1);
  const X = cx != null ? cx - w / 2 : x, Y = cy != null ? cy - h / 2 : y;
  return <image href={ART[k]} x={X} y={Y} width={w} height={h} style={style} className={className} opacity={opacity} preserveAspectRatio="xMidYMid meet" />;
}

// ---------- pas à pas ----------
export function useStep(n, init = 0) {
  const [i, setI] = useState(init);
  return [Math.max(0, Math.min(i, n - 1)), setI];
}
export function StepNav({ i, set, steps }) {
  const n = steps.length; const s = steps[i];
  return <div className="stepnav">
    <div className="row between">
      <button className="btn small" onClick={() => set(i - 1)} disabled={i === 0} aria-label="Étape précédente"><Icon n="left" />Précédent</button>
      <div className="dots" role="tablist" aria-label="Étapes">{steps.map((st, k) => <button key={k} role="tab" aria-selected={k === i} className={k === i ? "on" : k < i ? "done" : ""} onClick={() => set(k)} aria-label={"Étape " + (k + 1) + " : " + st.t} />)}</div>
      <button className="btn small primary" onClick={() => set(i + 1)} disabled={i === n - 1} aria-label="Étape suivante">Suivant<Icon n="right" /></button>
    </div>
    <div className="stepbox"><b>{(s.n != null ? s.n : i + 1) + ". " + s.t}</b><T as="span">{s.d}</T></div>
  </div>;
}

// ---------- figure à légender : légendes visibles / masquées / jeu « Où est… ? » ----------
export function LabelFig({ def, mode: mode0 = "show", highlight, numbers, caption, credit, controls = true, extra }) {
  const [mode, setMode] = useState(highlight ? "hl" : mode0);
  const [shown, setShown] = useState({});
  const [quiz, setQuiz] = useState(null);
  const items = def.items;
  useEffect(() => { if (highlight) setMode("hl"); }, [highlight]);
  const startQuiz = () => { setMode("quiz"); setQuiz({ order: shuffle(items.map(it => it.id)), i: 0, ok: 0, fb: null, marks: {} }); };
  const pick = id => {
    if (mode !== "quiz" || !quiz || quiz.fb) return;
    const cur = quiz.order[quiz.i];
    if (id === cur) { setQuiz(q => ({ ...q, ok: q.ok + (q.err ? 0 : 1), fb: { ok: true }, marks: { ...q.marks, [id]: "good" } })); setTimeout(() => setQuiz(q => q && ({ ...q, i: q.i + 1, fb: null, err: false })), 650); }
    else setQuiz(q => ({ ...q, err: true, fb: { ok: false, t: "Non, ici c’est « " + items.find(x => x.id === id).name + " ». Essaie encore." }, marks: { ...q.marks, [id]: "bad" } }));
  };
  useEffect(() => { if (quiz && quiz.fb && !quiz.fb.ok) { const t = setTimeout(() => setQuiz(q => q && ({ ...q, fb: null, marks: Object.fromEntries(Object.entries(q.marks).filter(([, v]) => v === "good")) })), 1400); return () => clearTimeout(t); } }, [quiz && quiz.fb]);
  const cur = quiz && items.find(x => x.id === quiz.order[quiz.i]);
  const [W, H] = def.vb;
  const fs = def.fs || 15;
  const ctl = controls && !highlight && !numbers && <>
    <div className="seg" role="group" aria-label="Affichage des légendes">
      <button className={mode === "show" ? "on" : ""} onClick={() => setMode("show")}>Légendes</button>
      <button className={mode === "hide" ? "on" : ""} onClick={() => { setMode("hide"); setShown({}); }}>Je m’entraîne</button>
      <button className={mode === "quiz" ? "on" : ""} onClick={startQuiz}>Jeu : où est… ?</button>
    </div>
    {mode === "hide" && <span className="small muted">Clique sur un numéro pour vérifier ta réponse.</span>}
  </>;
  return <Fig controls={ctl} caption={caption} credit={credit}>
    {mode === "quiz" && quiz && <div className={"prompt small" + (quiz.fb ? (quiz.fb.ok ? " ok" : " ko") : "")} aria-live="polite">{cur ? <>Clique sur : <span className="acc">{cur.name}</span><span className="small muted" style={{ marginLeft: "auto" }}>{quiz.i + 1}/{items.length}</span></> : <>Terminé : {quiz.ok}/{items.length} du premier coup. <button className="btn small" onClick={startQuiz}>Rejouer</button></>}</div>}
    {quiz && quiz.fb && !quiz.fb.ok && mode === "quiz" && <div className="feedback ko small">{quiz.fb.t}</div>}
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={def.alt}>
      {def.draw()}
      {items.map((it, k) => {
        const [ax, ay] = it.p; const [lx, ly] = it.l || it.p; const anchor = it.a || (lx < ax ? "end" : lx > ax ? "start" : "middle");
        const isHl = highlight === it.id;
        if (mode === "hl") return isHl ? <g key={it.id}><circle cx={ax} cy={ay} r={it.r || 13} className="hlring" />{!it.nol && <circle cx={ax} cy={ay} r={4.5} fill="var(--neg)" />}</g> : (it.nol ? <g key={it.id}><rect x={(it.a === "start" ? lx : it.a === "end" ? lx - 68 : lx - 34)} y={ly - 9} width={68} height={18} rx={4} className="blankbox" /></g> : null);
        if (mode === "quiz") {
          const mk = quiz && quiz.marks[it.id];
          return <g key={it.id} className="hot" onClick={() => pick(it.id)}>
            <circle cx={ax} cy={ay} r={it.r || 13} className={"hotspot" + (mk ? " " + mk : "")} />
            {!it.nol && <circle cx={ax} cy={ay} r={3.5} className="hotdot" />}
            {mk === "good" && <text x={lx} y={ly + 5} textAnchor={anchor} fontSize={fs} className="lbl">{it.name}</text>}
          </g>;
        }
        const num = numbers ? numbers[it.id] : (mode === "hide" ? k + 1 : null);
        const hidden = (mode === "hide" && !shown[it.id]) || (numbers && num != null);
        if (numbers && num == null) return null;
        return <g key={it.id}>
          {!it.nol && <line x1={ax} y1={ay} x2={lx} y2={ly} className="leader" />}
          {!it.nol && <circle cx={ax} cy={ay} r={2.6} className="ldot" />}
          {hidden ? <g className="numtag" onClick={() => !numbers && setShown(s => ({ ...s, [it.id]: true }))} role={numbers ? undefined : "button"} aria-label={numbers ? "Légende " + num : "Afficher la légende " + num}>
            <circle cx={lx} cy={ly} r={11} /><text x={lx} y={ly + 4.5} textAnchor="middle" fontSize={13}>{num}</text></g>
            : <text x={lx + (anchor === "start" ? 3 : anchor === "end" ? -3 : 0)} y={ly + 5} textAnchor={anchor} fontSize={fs} className={"lbl" + (mode === "hide" ? " revealed" : "")}>{(mode === "hide" ? (k + 1) + ". " : "") + it.name}</text>}
        </g>;
      })}
      {extra}
    </svg>
  </Fig>;
}

// ---------- silhouette humaine (vue de face) ----------
export function Body({ fill = "var(--body)", children }) {
  const arm = "M90 136 Q72 142 68 170 L56 292 Q53 316 60 332 Q67 340 70 328 L74 306 L86 214 L96 160 Z";
  const leg = "M100 322 L149 322 L147 420 L141 552 Q142 574 134 584 L104 584 Q100 574 112 562 L113 430 Q101 384 100 322 Z";
  return <g>
    <g fill={fill}>
      <ellipse cx="150" cy="60" rx="32" ry="40" />
      <path d="M137 94 L163 94 L165 126 L135 126 Z" />
      <path d="M100 126 Q150 114 200 126 Q214 131 216 152 L207 248 Q201 296 203 330 L97 330 Q99 296 93 248 L84 152 Q86 131 100 126 Z" />
      <path d={arm} /><path d={arm} transform="translate(300 0) scale(-1 1)" />
      <path d={leg} /><path d={leg} transform="translate(300 0) scale(-1 1)" />
    </g>
    {children}
  </g>;
}

// ---------- photographie libre (chargée depuis Wikimedia Commons) ----------
export function Photo({ k, w = 720, compact }) {
  const p = PHOTOS[k]; const [err, setErr] = useState(false);
  if (!p) return null;
  return <figure className={"photo" + (compact ? " compact" : "")}>
    {!err ? <img src={photoUrl(p.f, w)} alt={p.t} loading="lazy" onError={() => setErr(true)} />
      : <div className="photo-off">Photo non disponible hors connexion : {p.t}</div>}
    <figcaption><span>{p.t}</span><a href={photoPage(p.f)} target="_blank" rel="noopener noreferrer">{p.a} · {p.l} · Wikimedia Commons</a></figcaption>
  </figure>;
}
export function Photos({ keys }) {
  return <div className={"photos n" + keys.length}>{keys.map(k => <Photo key={k} k={k} w={keys.length > 1 ? 480 : 720} compact={keys.length > 1} />)}</div>;
}

// petites formes réutilisables
export const Bact = ({ x, y, r = 0, s = 1, c = "#d64541" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-9} y={-4} width={18} height={8} rx={4} fill={c} stroke="#8e1f1f" strokeWidth={.8} /></g>;
export const Arrow = ({ d, c = "var(--muted)", w = 2, dash, head = true, id = "ah" }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} markerEnd={head ? `url(#${id})` : undefined} />;
export function Defs() {
  return <defs>
    <marker id="ah" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" /></marker>
    <marker id="ahb" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--accent-strong)" /></marker>
    <marker id="ahr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#c0392b" /></marker>
    <marker id="ahg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#27ae60" /></marker>
    <marker id="ahv" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#8e44ad" /></marker>
  </defs>;
}
