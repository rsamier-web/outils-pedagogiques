import React, { useState, useEffect, useRef, useMemo, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { tts, sortedVoices, isFr, wordAt } from "./tts.js";
import {
  DATA, BY_ID, grade, whenLabel, isMastered, markSeen, applyQuiz, levelStats,
  pickDiscovery, dueQueue, discoveryQuiz, levelQuiz, todayKey, inLevel, dirsOf,
} from "./learn.js";

/* =====================================================================
   Sauvegarde locale (un seul profil par appareil) + export / import
   ===================================================================== */
const LS = "expressions-imagees-v1";
const DEF = {
  level: 1, discoverN: 4, quizN: 10, quizType: "mix", cardDir: "both", maxCards: 20,
  scale: 1, theme: "auto",
  voiceURI: "", rate: 0.9, pitch: 1, volume: 1, highlight: true, tapMode: "word", autoRead: false, autoNext: false,
};
function loadStore() {
  try {
    const s = JSON.parse(localStorage.getItem(LS) || "null");
    if (s && s.cards) return { cards: s.cards, settings: { ...DEF, ...(s.settings || {}) }, log: s.log || {} };
  } catch (e) {}
  return { cards: {}, settings: { ...DEF }, log: {} };
}
const saveStore = (st) => { try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) {} };
const addLog = (log, k, n = 1) => {
  const t = todayKey();
  const day = { q: 0, ok: 0, r: 0, d: 0, ...(log[t] || {}) };
  day[k] += n;
  return { ...log, [t]: day };
};

/* Installation (Chrome, Edge, Android) */
let installEvt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; window.dispatchEvent(new Event("can-install")); });

/* =====================================================================
   Petits composants
   ===================================================================== */
const splitSent = (t) => String(t).match(/[^.!?…]+(?:[.!?…]+[»"]?)?\s*|[.!?…]+\s*/g) || [String(t)];
/* Texte lisible par la synthèse vocale, découpé en phrases (une phrase = un surlignage). */
function T({ text, say }) {
  const parts = splitSent(text);
  return parts.map((s, i) => (
    <span key={i} data-sent="" data-say={say && i === 0 ? say + " " + s : undefined}>{s}</span>
  ));
}
const REG = { "fam.": ["familier", "Expression familière, plutôt à l'oral"], "sout.": ["soutenu", "Expression soutenue, plutôt à l'écrit"], vieilli: ["vieilli", "Expression ancienne, surtout dans les livres"] };
function Reg({ r }) {
  if (!r || !REG[r]) return null;
  return <span className="badge" title={REG[r][1]}>{REG[r][0]}</span>;
}
const I = {
  back: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>,
  play: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" className="fill" /></svg>,
  pause: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z" className="fill" /></svg>,
  stop: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z" className="fill" /></svg>,
  gear: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" /><circle cx="15" cy="6" r="2" /><circle cx="9" cy="12" r="2" /><circle cx="17" cy="18" r="2" /></svg>,
  speaker: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" className="fill" /><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11" /></svg>,
  check: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>,
};
function Bar({ value, max }) {
  const p = max ? Math.round((100 * value) / max) : 0;
  return <div className="bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}><div style={{ width: p + "%" }} /></div>;
}
const useTTS = () => useSyncExternalStore(tts.subscribe, tts.getState);
const useVoices = () => useSyncExternalStore(tts.subscribe, tts.getVoices);
const LEVELS = [
  [1, "Niveau 1", "Les expressions les plus fréquentes. On les entend tous les jours."],
  [2, "Niveau 2", "Des expressions fréquentes. Les adultes les utilisent souvent."],
  [3, "Niveau 3", "Des expressions moins fréquentes. On les trouve surtout dans les livres."],
  [0, "Tous", "Toutes les expressions, des plus fréquentes aux plus rares."],
];
const levelName = (l) => LEVELS.find((x) => x[0] === l)[1];

/* =====================================================================
   Barre du haut : retour, titre, synthèse vocale, réglages
   ===================================================================== */
function Header({ title, onBack, onSettings, mainRef, onPageEnd }) {
  const st = useTTS();
  return (
    <header className="top">
      {onBack ? <button className="btn icon" onClick={onBack} aria-label="Retour à l'accueil" title="Accueil">{I.back}</button> : <span className="logo" aria-hidden="true">«»</span>}
      <h1>{title}</h1>
      {tts.available && (
        <div className="tts" role="group" aria-label="Synthèse vocale">
          {st === "playing" ? (
            <button className="btn icon" onClick={() => tts.pause()} title="Pause">{I.pause}<span className="lbl">Pause</span></button>
          ) : st === "paused" ? (
            <button className="btn icon" onClick={() => tts.resume()} title="Reprendre">{I.play}<span className="lbl">Reprendre</span></button>
          ) : (
            <button className="btn icon" onClick={() => tts.readPage(mainRef.current, onPageEnd)} title="Lire la page">{I.play}<span className="lbl">Lire la page</span></button>
          )}
          <button className="btn icon" onClick={() => tts.stop()} disabled={st === "idle"} title="Arrêter">{I.stop}<span className="lbl">Arrêter</span></button>
        </div>
      )}
      {onSettings && <button className="btn icon" onClick={onSettings} aria-label="Réglages" title="Réglages">{I.gear}</button>}
    </header>
  );
}

/* =====================================================================
   Accueil
   ===================================================================== */
function Home({ store, setS, go }) {
  const S = store.settings;
  const st = levelStats(store.cards, S.level, S.cardDir);
  const left = st.total - st.seen;
  const desc = LEVELS.find((x) => x[0] === S.level)[2];
  return (
    <>
      <section className="card">
        <h2 className="h2"><T text="Choisis un niveau." /></h2>
        <div className="seg" role="radiogroup" aria-label="Niveau">
          {LEVELS.map(([v, lab]) => (
            <button key={v} role="radio" aria-checked={S.level === v} className={"seg-b" + (S.level === v ? " on" : "")} onClick={() => setS({ level: v })}>{lab}</button>
          ))}
        </div>
        <p className="muted"><T text={desc} /></p>
        <div className="stats">
          <div><b>{st.seen}<small> / {st.total}</small></b><span>découvertes</span></div>
          <div><b>{st.due}</b><span>à réviser</span></div>
          <div><b>{st.mastered}</b><span>bien retenues</span></div>
        </div>
        <Bar value={st.seen} max={st.total} />
      </section>

      <section className="card action">
        <div>
          <h2 className="h2"><T text="Découvrir" /></h2>
          <p><T text={left ? `Lis ${Math.min(S.discoverN, left)} nouvelles expressions. Ensuite, réponds à un petit quiz.` : "Tu as découvert toutes les expressions de ce niveau. Bravo !"} /></p>
        </div>
        <button className="btn primary big" disabled={!left} onClick={() => go("discover")}>Découvrir</button>
      </section>

      <section className="card action">
        <div>
          <h2 className="h2"><T text="Quiz" /></h2>
          <p><T text={`${S.quizN} questions. Pour chaque question, choisis la bonne réponse parmi 4.`} /></p>
        </div>
        <button className="btn primary big" onClick={() => go("quiz")}>Faire le quiz</button>
      </section>

      <section className="card action">
        <div>
          <h2 className="h2"><T text="Flashcards" /></h2>
          <p><T text={st.due ? `${st.due} ${st.due > 1 ? "expressions sont" : "expression est"} à réviser aujourd'hui. Essaie de retrouver la réponse dans ta tête.` : st.seen ? "Rien à réviser pour le moment. Reviens plus tard." : "Commence par découvrir des expressions."} /></p>
        </div>
        <button className="btn primary big" disabled={!st.seen} onClick={() => go("cards")}>Réviser</button>
      </section>

      <nav className="row center">
        <button className="btn" onClick={() => go("progress")}>Mes progrès</button>
        <button className="btn" onClick={() => go("settings")}>Réglages</button>
      </nav>
    </>
  );
}

/* =====================================================================
   Fiche d'une expression (découverte et dos des cartes)
   ===================================================================== */
function ExprInfo({ it, head = true }) {
  return (
    <>
      {head && <h2 className="expr"><T text={it.e} /> <Reg r={it.r} /></h2>}
      <p className="label"><T text="Ce que ça veut dire :" /></p>
      <p className="def"><T text={it.d} /></p>
      <p className="label"><T text={it.x.length > 1 ? "Exemples :" : "Exemple :"} /></p>
      {it.x.map((x, i) => <p className="ex" key={i}><T text={x} /></p>)}
    </>
  );
}

/* =====================================================================
   Quiz (4 choix). Retour immédiat : on affiche seulement la bonne réponse.
   ===================================================================== */
const LETTERS = ["A", "B", "C", "D"];
function Quiz({ questions, onAnswer, onEnd, autoRead, mainRef, endButtons }) {
  const [i, setI] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [res, setRes] = useState([]);
  const contRef = useRef(null);
  const q = questions[i];
  useEffect(() => {
    if (autoRead && q && chosen === null) { const t = setTimeout(() => tts.readPage(mainRef.current), 250); return () => clearTimeout(t); }
  }, [i]);
  useEffect(() => { if (chosen !== null && contRef.current) contRef.current.focus(); }, [chosen]);

  if (!q) {
    const ok = res.filter((r) => r.ok).length;
    const wrong = [...new Set(res.filter((r) => !r.ok).map((r) => r.id))].map((id) => BY_ID.get(id));
    return (
      <section className="card">
        <h2 className="h2"><T text={`Tu as trouvé ${ok} ${ok > 1 ? "bonnes réponses" : "bonne réponse"} sur ${res.length}.`} /></h2>
        <Bar value={ok} max={res.length} />
        {wrong.length > 0 && (
          <>
            <p className="label"><T text="À revoir :" /></p>
            <ul className="list">
              {wrong.map((it) => <li key={it.id}><b><T text={it.e} /></b><br /><span className="muted"><T text={it.d} /></span></li>)}
            </ul>
          </>
        )}
        <div className="row">{endButtons}</div>
      </section>
    );
  }
  const it = BY_ID.get(q.id);
  const choose = (k) => {
    if (chosen !== null) return;
    tts.stop();
    setChosen(k);
    const ok = q.options[k].ok;
    setRes((r) => [...r, { id: q.id, ok }]);
    onAnswer(q, ok);
  };
  const next = () => { tts.stop(); setChosen(null); setI(i + 1); if (i + 1 >= questions.length && onEnd) onEnd(); };
  return (
    <section className="card">
      <div className="count">Question {i + 1} sur {questions.length}</div>
      <Bar value={i} max={questions.length} />
      {q.dir === "ed" ? (
        <>
          <p className="prompt"><T text="Que veut dire cette expression ?" /></p>
          <h2 className="expr"><T text={it.e} /> <Reg r={it.r} /></h2>
        </>
      ) : (
        <>
          <p className="prompt"><T text="Quelle expression veut dire :" /></p>
          <p className="def big"><T text={it.d} /></p>
          <p className="label"><T text="Exemple :" /></p>
          <p className="ex"><T text={it.c} /></p>
        </>
      )}
      <div className="opts">
        {q.options.map((o, k) => {
          const cls = chosen === null ? "" : o.ok ? " correct" : " dim";
          return (
            <div className="opt-row" key={k}>
              <button className={"opt" + cls} onClick={() => choose(k)} aria-disabled={chosen !== null}>
                <span className="letter" aria-hidden="true">{chosen !== null && o.ok ? I.check : LETTERS[k]}</span>
                <span className="otext"><span data-sent="" data-say={`${LETTERS[k]}. ${o.text}`}>{o.text}</span></span>
              </button>
              {tts.available && <button className="btn icon small" onClick={() => tts.say(o.text)} aria-label={`Écouter la réponse ${LETTERS[k]}`} title="Écouter">{I.speaker}</button>}
            </div>
          );
        })}
      </div>
      {chosen !== null && (
        <div className="row end">
          <button ref={contRef} className="btn primary big" onClick={next}>Continuer</button>
        </div>
      )}
    </section>
  );
}

/* =====================================================================
   Découverte : quelques expressions tirées au hasard, puis quiz sur ces expressions
   ===================================================================== */
function Discover({ store, setStore, go, mainRef, setPageEnd }) {
  const S = store.settings;
  const [items] = useState(() => pickDiscovery(store.cards, S.level, S.discoverN));
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("learn");
  const [questions, setQuestions] = useState(null);
  const autoReadNext = useRef(false);

  useEffect(() => {
    if (phase !== "learn") { setPageEnd(null); return; }
    setPageEnd(() => () => {
      if (S.autoNext && i < items.length - 1) { autoReadNext.current = true; setI((x) => x + 1); }
    });
    if (autoReadNext.current || S.autoRead) {
      autoReadNext.current = false;
      const t = setTimeout(() => tts.readPage(mainRef.current, S.autoNext && i < items.length - 1 ? () => { autoReadNext.current = true; setI((x) => x + 1); } : undefined), 300);
      return () => clearTimeout(t);
    }
  }, [i, phase]);
  useEffect(() => () => setPageEnd(null), []);

  if (!items.length) return <section className="card"><p><T text="Tu as découvert toutes les expressions de ce niveau. Bravo !" /></p><button className="btn" onClick={() => go("home")}>Accueil</button></section>;

  const startQuiz = () => {
    tts.stop();
    setStore((st) => ({ ...st, cards: markSeen(st.cards, items.map((x) => x.id)), log: addLog(st.log, "d", items.length) }));
    setQuestions(discoveryQuiz(items));
    setPhase("quiz");
    window.scrollTo(0, 0);
  };
  if (phase === "quiz") {
    return (
      <>
        <p className="intro"><T text={`Petit quiz sur les ${items.length} expressions que tu viens de découvrir.`} /></p>
        <Quiz
          questions={questions} autoRead={S.autoRead} mainRef={mainRef}
          onAnswer={(q, ok) => setStore((st) => ({ ...st, cards: applyQuiz(st.cards, q.id, q.dir, ok), log: addLog(addLog(st.log, "q"), "ok", ok ? 1 : 0) }))}
          endButtons={<>
            <button className="btn primary" onClick={() => go("discover", { k: Date.now() })}>Découvrir d'autres expressions</button>
            <button className="btn" onClick={() => go("home")}>Accueil</button>
          </>}
        />
      </>
    );
  }
  const it = items[i];
  return (
    <section className="card">
      <div className="count">Expression {i + 1} sur {items.length}</div>
      <div className="dots" aria-hidden="true">{items.map((_, k) => <span key={k} className={k === i ? "on" : k < i ? "done" : ""} />)}</div>
      <ExprInfo it={it} />
      <div className="row between">
        <button className="btn" disabled={i === 0} onClick={() => { tts.stop(); setI(i - 1); }}>Précédent</button>
        {i < items.length - 1
          ? <button className="btn primary big" onClick={() => { tts.stop(); setI(i + 1); }}>Suivant</button>
          : <button className="btn primary big" onClick={startQuiz}>Commencer le quiz</button>}
      </div>
    </section>
  );
}

/* =====================================================================
   Quiz par niveau
   ===================================================================== */
function LevelQuiz({ store, setStore, go, mainRef }) {
  const S = store.settings;
  const [questions] = useState(() => levelQuiz(store.cards, S.level, S.quizN, S.quizType));
  return (
    <>
      <Quiz
        questions={questions} autoRead={S.autoRead} mainRef={mainRef}
        onAnswer={(q, ok) => setStore((st) => ({ ...st, cards: applyQuiz(st.cards, q.id, q.dir, ok), log: addLog(addLog(st.log, "q"), "ok", ok ? 1 : 0) }))}
        endButtons={<>
          <button className="btn primary" onClick={() => go("quiz", { k: Date.now() })}>Un autre quiz</button>
          <button className="btn" onClick={() => go("home")}>Accueil</button>
        </>}
      />
    </>
  );
}

/* =====================================================================
   Flashcards (rappel) : expression → sens, sens → expression, ou les deux
   ===================================================================== */
function Cards({ store, setStore, go, mainRef }) {
  const S = store.settings;
  const [ahead, setAhead] = useState(false);
  const [queue, setQueue] = useState(() => dueQueue(store.cards, S.level, S.cardDir, S.maxCards));
  const [pos, setPos] = useState(0);
  const [flip, setFlip] = useState(false);
  const [done, setDone] = useState(0);
  const showRef = useRef(null);
  const cur = queue[pos];
  useEffect(() => {
    if (S.autoRead && cur && !flip) { const t = setTimeout(() => tts.readPage(mainRef.current), 250); return () => clearTimeout(t); }
  }, [pos, queue]);
  useEffect(() => { if (showRef.current && !flip) showRef.current.focus(); }, [pos]);

  if (!cur) {
    const st = levelStats(store.cards, S.level, S.cardDir);
    return (
      <section className="card">
        <h2 className="h2"><T text={done ? `Bravo ! Tu as révisé ${done} ${done > 1 ? "cartes" : "carte"}.` : "Aucune carte à réviser pour le moment."} /></h2>
        {!done && <p><T text="Les cartes reviennent quand c'est le bon moment pour les revoir." /></p>}
        <div className="row">
          {st.seen > 0 && <button className="btn" onClick={() => { setAhead(true); setQueue(dueQueue(store.cards, S.level, S.cardDir, S.maxCards, true)); setPos(0); setFlip(false); }}>Réviser en avance</button>}
          <button className="btn primary" onClick={() => go("home")}>Accueil</button>
        </div>
      </section>
    );
  }
  const it = BY_ID.get(cur.id);
  const card = store.cards[cur.id];
  const rate = (g) => {
    tts.stop();
    setStore((st) => ({ ...st, cards: { ...st.cards, [cur.id]: { ...st.cards[cur.id], [cur.dir]: grade(st.cards[cur.id][cur.dir], g) } }, log: addLog(st.log, "r") }));
    let q = queue;
    if (g === "again") { q = queue.slice(); q.splice(Math.min(q.length, pos + 4), 0, { ...cur }); setQueue(q); }
    setDone((d) => d + 1);
    setFlip(false);
    setPos(pos + 1);
    window.scrollTo(0, 0);
  };
  const btn = (g, lab) => (
    <button className={"btn rate " + g} onClick={() => rate(g)}>
      <span>{lab}</span><small>{whenLabel(grade(card[cur.dir], g))}</small>
    </button>
  );
  return (
    <section className="card">
      <div className="count">Carte {pos + 1} sur {queue.length}{ahead ? " · en avance" : ""}</div>
      <Bar value={pos} max={queue.length} />
      {cur.dir === "ed" ? (
        <>
          <p className="prompt"><T text="Que veut dire cette expression ?" /></p>
          <h2 className="expr"><T text={it.e} /> <Reg r={it.r} /></h2>
          {flip && <div className="back"><ExprInfo it={it} head={false} /></div>}
        </>
      ) : (
        <>
          <p className="prompt"><T text="Quelle est l'expression ?" /></p>
          <p className="def big"><T text={it.d} /></p>
          <p className="label"><T text="Exemple :" /></p>
          <p className="ex"><T text={flip ? it.x[0] : it.c} /></p>
          {flip && <div className="back"><h2 className="expr"><T text={it.e} /> <Reg r={it.r} /></h2></div>}
        </>
      )}
      {!flip ? (
        <div className="row end"><button ref={showRef} className="btn primary big" onClick={() => { tts.stop(); setFlip(true); }}>Voir la réponse</button></div>
      ) : (
        <>
          <p className="prompt small"><T text="Avais-tu trouvé ?" /></p>
          <div className="rates">
            {btn("again", "À revoir")}
            {btn("hard", "Difficile")}
            {btn("good", "Je savais")}
          </div>
        </>
      )}
    </section>
  );
}

/* =====================================================================
   Progrès
   ===================================================================== */
function Progress({ store, go }) {
  const S = store.settings;
  const now = Date.now();
  const t = store.log[todayKey()] || { q: 0, ok: 0, r: 0, d: 0 };
  const [lvl, setLvl] = useState(S.level);
  const list = useMemo(() => DATA.filter((it) => inLevel(it, lvl) && store.cards[it.id] && store.cards[it.id].s)
    .map((it) => {
      const c = store.cards[it.id];
      const dirs = dirsOf(S.cardDir);
      const next = Math.min(...dirs.map((d) => c[d].due));
      const st = isMastered(c) ? "Bien retenue" : next <= now ? "À réviser" : "En cours";
      return { it, c, next, st };
    }).sort((a, b) => a.next - b.next), [store.cards, lvl, S.cardDir]);
  return (
    <>
      <section className="card">
        <h2 className="h2"><T text="Aujourd'hui" /></h2>
        <div className="stats">
          <div><b>{t.d}</b><span>découvertes</span></div>
          <div><b>{t.ok}<small> / {t.q}</small></b><span>bonnes réponses au quiz</span></div>
          <div><b>{t.r}</b><span>cartes révisées</span></div>
        </div>
      </section>
      <section className="card">
        <h2 className="h2"><T text="Par niveau" /></h2>
        <table className="tbl">
          <thead><tr><th>Niveau</th><th>Découvertes</th><th>À réviser</th><th>Bien retenues</th></tr></thead>
          <tbody>
            {LEVELS.map(([v, lab]) => {
              const st = levelStats(store.cards, v, S.cardDir);
              return <tr key={v}><td>{lab}</td><td>{st.seen} / {st.total}<Bar value={st.seen} max={st.total} /></td><td>{st.due}</td><td>{st.mastered}</td></tr>;
            })}
          </tbody>
        </table>
        <p className="muted small"><T text="Une expression est bien retenue quand ses cartes reviennent dans 3 semaines ou plus." /></p>
      </section>
      <section className="card">
        <h2 className="h2"><T text="Mes expressions" /></h2>
        <div className="seg">
          {LEVELS.map(([v, lab]) => <button key={v} className={"seg-b" + (lvl === v ? " on" : "")} onClick={() => setLvl(v)}>{lab}</button>)}
        </div>
        {list.length === 0 ? <p className="muted"><T text="Aucune expression découverte pour l'instant." /></p> : (
          <ul className="list">
            {list.map(({ it, next, st }) => (
              <li key={it.id} className="li-row">
                <span><b>{it.e}</b><br /><span className="muted small">{it.d}</span></span>
                <span className={"tag " + (st === "À réviser" ? "due" : st === "Bien retenue" ? "ok" : "")}>{st}{st === "En cours" ? " · " + whenLabel({ ivl: 1, due: next }) : ""}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <div className="row center"><button className="btn" onClick={() => go("home")}>Accueil</button></div>
    </>
  );
}

/* =====================================================================
   Réglages
   ===================================================================== */
function Field({ label, hint, children }) {
  return <label className="field"><span className="flabel">{label}{hint && <span className="hint">{hint}</span>}</span><span className="fctl">{children}</span></label>;
}
function Choice({ value, onChange, options }) {
  return <select value={value} onChange={(e) => onChange(e.target.value)}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>;
}
function Settings({ store, setStore, setS, go }) {
  const S = store.settings;
  const voices = useVoices();
  const fr = useMemo(() => sortedVoices().filter(isFr), [voices]);
  const others = useMemo(() => sortedVoices().filter((v) => !isFr(v)), [voices]);
  const [canInstall, setCanInstall] = useState(!!installEvt);
  const [msg, setMsg] = useState("");
  const fileRef = useRef(null);
  useEffect(() => { const f = () => setCanInstall(true); window.addEventListener("can-install", f); return () => window.removeEventListener("can-install", f); }, []);
  const num = (k) => (v) => setS({ [k]: Number(v) });

  const doExport = () => {
    const data = { app: "expressions-imagees", version: 1, exported: new Date().toISOString(), cards: store.cards, log: store.log, settings: store.settings };
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `expressions-imagees-cartes-${todayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    setMsg("Le fichier a été enregistré dans tes téléchargements.");
  };
  const doImport = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (d.app !== "expressions-imagees" || !d.cards) throw new Error("format");
        const n = Object.values(d.cards).filter((c) => c && c.s).length;
        if (!window.confirm(`Ce fichier contient ${n} expressions découvertes. Il va remplacer la progression de cet appareil. Continuer ?`)) return;
        setStore((st) => ({ cards: d.cards, log: d.log || {}, settings: { ...st.settings, ...(d.settings || {}) } }));
        setMsg(`Fichier importé : ${n} expressions découvertes.`);
      } catch (err) { setMsg("Ce fichier ne peut pas être lu. Choisis un fichier exporté depuis cette application."); }
      e.target.value = "";
    };
    rd.readAsText(f);
  };
  const reset = () => {
    if (window.confirm("Tout effacer ? La progression de cet appareil sera supprimée. Pense à exporter tes cartes avant.")) {
      setStore((st) => ({ cards: {}, log: {}, settings: st.settings }));
      setMsg("La progression a été effacée.");
    }
  };
  const vLabel = (v) => `${v.name} (${v.lang})${v.localService === false ? " · en ligne" : ""}`;

  return (
    <>
      <section className="card">
        <h2 className="h2">Synthèse vocale</h2>
        {!tts.available && <p className="note">Ce navigateur ne propose pas de synthèse vocale.</p>}
        {tts.available && voices.length > 0 && fr.length === 0 && <p className="note">Aucune voix française n'est installée sur cet appareil. Sur Android : Paramètres › Synthèse vocale › Google, langue français. Sur ordinateur, Edge et Chrome proposent des voix françaises de bonne qualité.</p>}
        <Field label="Voix" hint="Les meilleures voix françaises sont proposées en premier : voix naturelles (Edge), Google, voix améliorées (Apple). Une voix « en ligne » a besoin d'internet ; sans connexion, une voix de l'appareil la remplace.">
          <select value={S.voiceURI} onChange={(e) => setS({ voiceURI: e.target.value })}>
            <option value="">Automatique (meilleure voix française)</option>
            {fr.length > 0 && <optgroup label="Voix françaises">{fr.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{vLabel(v)}</option>)}</optgroup>}
            {others.length > 0 && <optgroup label="Autres langues">{others.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{vLabel(v)}</option>)}</optgroup>}
          </select>
        </Field>
        <Field label={`Vitesse : ${S.rate.toFixed(2).replace(".", ",")}`}><input type="range" min="0.5" max="1.5" step="0.05" value={S.rate} onChange={(e) => setS({ rate: Number(e.target.value) })} /></Field>
        <Field label={`Hauteur : ${S.pitch.toFixed(1).replace(".", ",")}`}><input type="range" min="0.5" max="2" step="0.1" value={S.pitch} onChange={(e) => setS({ pitch: Number(e.target.value) })} /></Field>
        <Field label={`Volume : ${Math.round(S.volume * 100)} %`}><input type="range" min="0" max="1" step="0.05" value={S.volume} onChange={(e) => setS({ volume: Number(e.target.value) })} /></Field>
        <div className="row"><button className="btn" onClick={() => tts.say("Bonjour ! Il pleut des cordes, prends ton parapluie.")} disabled={!tts.available}>{I.speaker} Tester la voix</button></div>
        <Field label="Surligner la phrase lue"><input type="checkbox" checked={S.highlight} onChange={(e) => setS({ highlight: e.target.checked })} /></Field>
        <Field label="Toucher un texte le lit" hint="Touche un mot ou une phrase pour l'entendre.">
          <Choice value={S.tapMode} onChange={(v) => setS({ tapMode: v })} options={[["word", "Le mot touché"], ["sentence", "La phrase touchée"], ["off", "Désactivé"]]} />
        </Field>
        <Field label="Lire automatiquement chaque question et chaque carte"><input type="checkbox" checked={S.autoRead} onChange={(e) => setS({ autoRead: e.target.checked })} /></Field>
        <Field label="Passer seul à l'expression suivante" hint="Pendant la découverte, après la lecture de la page."><input type="checkbox" checked={S.autoNext} onChange={(e) => setS({ autoNext: e.target.checked })} /></Field>
      </section>

      <section className="card">
        <h2 className="h2">Apprentissage</h2>
        <Field label="Expressions par découverte"><Choice value={S.discoverN} onChange={num("discoverN")} options={[[3, "3"], [4, "4"], [5, "5"], [6, "6"]]} /></Field>
        <Field label="Questions par quiz"><Choice value={S.quizN} onChange={num("quizN")} options={[[5, "5"], [10, "10"], [15, "15"], [20, "20"]]} /></Field>
        <Field label="Type de questions du quiz">
          <Choice value={S.quizType} onChange={(v) => setS({ quizType: v })} options={[["mix", "Les deux sens"], ["ed", "Expression → sens"], ["de", "Sens → expression"]]} />
        </Field>
        <Field label="Sens des flashcards" hint="Sens → expression : on lit le sens et l'exemple à trous, on retrouve l'expression.">
          <Choice value={S.cardDir} onChange={(v) => setS({ cardDir: v })} options={[["both", "Les deux sens"], ["ed", "Expression → sens"], ["de", "Sens → expression"]]} />
        </Field>
        <Field label="Cartes au maximum par séance"><Choice value={S.maxCards} onChange={num("maxCards")} options={[[10, "10"], [20, "20"], [30, "30"], [50, "50"]]} /></Field>
      </section>

      <section className="card">
        <h2 className="h2">Affichage</h2>
        <Field label={`Taille du texte : ${Math.round(S.scale * 100)} %`}><input type="range" min="0.9" max="1.5" step="0.05" value={S.scale} onChange={(e) => setS({ scale: Number(e.target.value) })} /></Field>
        <Field label="Thème"><Choice value={S.theme} onChange={(v) => setS({ theme: v })} options={[["auto", "Comme l'appareil"], ["light", "Clair"], ["dark", "Sombre"]]} /></Field>
      </section>

      <section className="card">
        <h2 className="h2">Mes cartes</h2>
        <p className="muted">La progression est enregistrée sur cet appareil. Pour la retrouver sur un autre appareil, exporte le fichier de cartes, puis importe-le sur l'autre appareil.</p>
        <div className="row">
          <button className="btn" onClick={doExport}>Exporter mes cartes</button>
          <button className="btn" onClick={() => fileRef.current && fileRef.current.click()}>Importer un fichier</button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={doImport} />
          <button className="btn danger" onClick={reset}>Tout effacer</button>
        </div>
        {msg && <p className="note" role="status">{msg}</p>}
      </section>

      <section className="card">
        <h2 className="h2">Installer l'application</h2>
        {canInstall ? (
          <button className="btn primary" onClick={async () => { const e = installEvt; if (!e) return; e.prompt(); try { await e.userChoice; } catch (x) {} installEvt = null; setCanInstall(false); }}>Installer sur cet appareil</button>
        ) : (
          <p className="muted">Dans Chrome ou Edge sur ordinateur : icône « Installer » à droite de la barre d'adresse. Sur Android : menu ⋮ puis « Installer l'application » ou « Ajouter à l'écran d'accueil ». Sur iPhone (Safari) : Partager puis « Sur l'écran d'accueil ».</p>
        )}
      </section>
      <div className="row center"><button className="btn" onClick={() => go("home")}>Accueil</button></div>
    </>
  );
}

/* =====================================================================
   Application
   ===================================================================== */
const TITLES = { home: "Expressions imagées", discover: "Découvrir", quiz: "Quiz", cards: "Flashcards", progress: "Mes progrès", settings: "Réglages" };
function App() {
  const [store, setStore] = useState(loadStore);
  const [screen, setScreen] = useState({ name: "home" });
  const [pageEnd, setPageEnd] = useState(null);
  const mainRef = useRef(null);
  const S = store.settings;
  useEffect(() => { saveStore(store); }, [store]);
  useEffect(() => {
    document.documentElement.dataset.theme = S.theme;
    document.documentElement.style.setProperty("--scale", S.scale);
  }, [S.theme, S.scale]);
  useEffect(() => { tts.configure({ voiceURI: S.voiceURI, rate: S.rate, pitch: S.pitch, volume: S.volume, highlight: S.highlight }); }, [S.voiceURI, S.rate, S.pitch, S.volume, S.highlight]);
  const setS = (patch) => setStore((st) => ({ ...st, settings: { ...st.settings, ...patch } }));
  const go = (name, extra = {}) => { tts.stop(); setPageEnd(null); setScreen({ name, ...extra }); window.scrollTo(0, 0); };

  const onTap = (e) => {
    if (!tts.available || S.tapMode === "off") return;
    if (e.target.closest("button, a, input, select, textarea, label, option")) return;
    const s = e.target.closest("[data-sent]");
    if (!s) return;
    if (S.tapMode === "sentence") tts.say(s.textContent);
    else { const w = wordAt(e.clientX, e.clientY); if (w) tts.say(w); }
  };

  const props = { store, setStore, setS, go, mainRef };
  const key = screen.name + (screen.k || "");
  let body;
  switch (screen.name) {
    case "discover": body = <Discover key={key} {...props} setPageEnd={setPageEnd} />; break;
    case "quiz": body = <LevelQuiz key={key} {...props} />; break;
    case "cards": body = <Cards key={key} {...props} />; break;
    case "progress": body = <Progress {...props} />; break;
    case "settings": body = <Settings {...props} />; break;
    default: body = <Home {...props} />;
  }
  const title = TITLES[screen.name] + (["discover", "quiz", "cards"].includes(screen.name) ? ` · ${levelName(S.level)}` : "");
  return (
    <>
      <Header
        title={title} mainRef={mainRef} onPageEnd={pageEnd || undefined}
        onBack={screen.name !== "home" ? () => go("home") : null}
        onSettings={screen.name !== "settings" ? () => go("settings") : null}
      />
      <main ref={mainRef} onClick={onTap}>{body}</main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
