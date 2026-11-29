/* =====================================================================
   Analyses linéaires · moteur commun
   React 18 (UMD) + htm, sans compilation.
   Le contenu de chaque texte est dans textes/*.js (voir LISEZMOI.md).
   ===================================================================== */
(() => {
"use strict";
const { useState, useEffect, useMemo, useRef, useCallback, createContext, useContext, Fragment } = React;
const htmlBrut = htm.bind(React.createElement);
// Plusieurs éléments racines -> un fragment (évite les avertissements de clés)
const html = (...a) => { const r = htmlBrut(...a); return Array.isArray(r) ? React.createElement(Fragment, null, ...r) : r; };
const CONFIG = window.AL_CONFIG || {};
const CATALOGUE = window.AL_CATALOGUE || { parcours: [] };

/* ---------- Stockage local (protégé) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
};
const PREFIX = (CONFIG.prefixeStockage || "al") + ":";
function usePersist(key, init) {
  const [v, setV] = useState(() => store.get(PREFIX + key, init));
  useEffect(() => { store.set(PREFIX + key, v); }, [key, v]);
  return [v, setV];
}

/* ---------- Chargement des fichiers de textes ---------- */
window.AL_DONNEES = window.AL_DONNEES || {};
let attente = null;
window.AL_ENREGISTRER = (d) => { window.AL_DONNEES[d.id] = d; if (attente) { attente(d); attente = null; } };
function chargerTexte(entree) {
  if (window.AL_DONNEES[entree.id]) return Promise.resolve(window.AL_DONNEES[entree.id]);
  return new Promise((ok, ko) => {
    attente = ok;
    const s = document.createElement("script");
    s.src = "textes/" + entree.fichier + "?v=" + (CONFIG.version || "1");
    s.onerror = () => ko(new Error("Fichier introuvable : " + entree.fichier));
    document.head.appendChild(s);
  });
}

/* ---------- Outils ---------- */
const melange = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lettres = "ABCDEFGH";
let UNITE = "v.";
const versLabel = (vs) => {
  if (!vs || !vs.length) return "";
  if (vs.length === 1) return UNITE + " " + vs[0];
  const suite = vs.every((x, k) => k === 0 || x === vs[k - 1] + 1);
  return suite ? `${UNITE} ${vs[0]}-${vs[vs.length - 1]}` : UNITE + " " + vs.slice(0, -1).join(", ") + " et " + vs[vs.length - 1];
};
// « 2-3, 6-7, 13 » -> [2,3,6,7,13]
const parseVers = (s) => {
  const out = [];
  String(s).split(/[,;]| et /).forEach((p) => {
    const m = p.match(/(\d+)\s*-\s*(\d+)/);
    if (m) { for (let i = +m[1]; i <= +m[2]; i++) out.push(i); }
    else { const n = p.match(/\d+/); if (n) out.push(+n[0]); }
  });
  return out;
};
// Espaces insécables devant ; : ? ! » et après « (typographie française)
const insecables = (t) => String(t).replace(/ ([;:?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
const normalise = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/* ---------- Contexte ---------- */
const Ctx = createContext(null);
const useAL = () => useContext(Ctx);

/* ---------- Texte enrichi : **gras**, *italique*, [[terme|texte]] ---------- */
function Rich({ s }) {
  const { gloss, showTerm } = useAL();
  if (!s) return null;
  const parts = String(s).split(/(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*\n]+\*|\[\[[^\]]+\]\])/g);
  return parts.map((p, i) => {
    if (!p) return null;
    if (p.startsWith("***")) return html`<b key=${i}><i>${p.slice(3, -3)}</i></b>`;
    if (p.startsWith("**")) return html`<b key=${i}>${p.slice(2, -2)}</b>`;
    if (p.startsWith("[[")) {
      const [id, txt] = p.slice(2, -2).split("|");
      const g = gloss[id];
      let label = txt;
      if (!label) { const t = (g ? g.terme : id).replace(/\s*\(.*\)\s*$/, ""); label = t.charAt(0).toLowerCase() + t.slice(1); }
      if (!g) return html`<span key=${i}>${label}</span>`;
      return html`<button key=${i} type="button" className="term" onClick=${(e) => showTerm(id, e.currentTarget)} aria-label=${label + " : voir la définition"}>${label}</button>`;
    }
    if (p.startsWith("*") && p.length > 2) return html`<i key=${i}>${p.slice(1, -1)}</i>`;
    return html`<${Fragment} key=${i}>${p}<//>`;
  });
}

/* ---------- Icônes ---------- */
const P = {
  menu: "M4 6h16M4 12h16M4 18h16",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  cols: "M3 4h18v16H3zM12 4v16",
  rows: "M3 4h18v16H3zM3 12h18",
  text: "M4 5h16M4 10h16M4 15h10M4 20h7",
  tool: "M4 4h16v16H4zM8 9h8M8 13h8M8 17h5",
  prev: "M15 18l-6-6 6-6",
  next: "M9 18l6-6-6-6",
  up: "M18 15l-6-6-6 6",
  down: "M6 9l6 6 6-6",
  x: "M18 6L6 18M6 6l12 12",
  check: "M20 6L9 17l-5-5",
  back: "M19 12H5M12 19l-7-7 7-7",
  dl: "M12 3v12M7 10l5 5 5-5M5 21h14",
  home: "M3 11l9-8 9 8M5 10v10h14V10"
};
const Ico = ({ n, label }) => html`<svg className="ico" viewBox="0 0 24 24" aria-hidden=${label ? undefined : "true"} role=${label ? "img" : undefined}>${label ? html`<title>${label}</title>` : null}<path d=${P[n]} /></svg>`;

/* =====================================================================
   Application
   ===================================================================== */
const ONGLETS = [
  { id: "analyse", label: "Analyse" },
  { id: "procedes", label: "Procédés" },
  { id: "glossaire", label: "Glossaire" },
  { id: "quiz", label: "Quiz" },
  { id: "exercices", label: "Exercices" },
  { id: "oral", label: "L’épreuve" }
];
const tousLesTextes = () => CATALOGUE.parcours.flatMap((p) => p.textes.map((t) => ({ ...t, parcours: p })));

function lireHash() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const [texte, onglet] = h.split("/");
  return { texte: texte || null, onglet: ONGLETS.some((o) => o.id === onglet) ? onglet : null };
}

function App() {
  const textes = useMemo(tousLesTextes, []);
  const premier = textes.find((t) => t.fichier);
  const h0 = lireHash();
  const [texteId, setTexteId] = useState(h0.texte && textes.some((t) => t.id === h0.texte && t.fichier) ? h0.texte : premier && premier.id);
  const [onglet, setOnglet] = useState(h0.onglet || "analyse");
  const [data, setData] = useState(null);
  const [erreur, setErreur] = useState(null);

  // Réglages d’affichage
  const [theme, setTheme] = usePersist("theme", "auto");
  const [police, setPolice] = usePersist("police", "noto");
  const [taille, setTaille] = usePersist("taille", 16);
  const [espace, setEspace] = usePersist("espace", false);
  const [vue, setVue] = usePersist("vue", "both");          // both | text | tool
  const [orient, setOrient] = usePersist("orient", "auto"); // auto | h | v
  const [ratio, setRatio] = usePersist("ratio", 0.42);
  const [showMvt, setShowMvt] = usePersist("mouvements", true);
  const [sideOpen, setSideOpen] = useState(false);
  const [sideHidden, setSideHidden] = usePersist("sideHidden", false);
  const [menu, setMenu] = useState(false);
  const etroit = useMedia("(max-width: 860px)");

  // Surlignage, repérage, popover
  const [hl, setHL] = useState([]);
  const [rep, setRep] = useState(null); // { sel:Set, result }
  const [pop, setPop] = useState(null);
  const [progress, setProgress] = usePersist("progression", {});

  useEffect(() => {
    const r = document.documentElement;
    const sombre = theme === "dark" || (theme === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    r.dataset.theme = sombre ? "dark" : "light";
    r.dataset.font = police; r.dataset.spacing = espace ? "wide" : "normal";
    r.style.setProperty("--base", taille + "px");
  }, [theme, police, taille, espace]);

  useEffect(() => {
    const t = textes.find((x) => x.id === texteId);
    if (!t || !t.fichier) return;
    setData(null); setErreur(null); setHL([]); setRep(null);
    chargerTexte(t).then((d) => { UNITE = d.forme === "prose" ? "l." : "v."; setData(d); }).catch((e) => setErreur(e.message));
  }, [texteId]);

  useEffect(() => {
    if (texteId) history.replaceState(null, "", "#" + texteId + "/" + onglet);
    setHL([]); setRep(null);
  }, [texteId, onglet]);

  useEffect(() => {
    const f = () => { const h = lireHash(); if (h.texte && h.texte !== texteId && textes.some((t) => t.id === h.texte && t.fichier)) setTexteId(h.texte); if (h.onglet) setOnglet(h.onglet); };
    addEventListener("hashchange", f); return () => removeEventListener("hashchange", f);
  }, [texteId]);

  useEffect(() => { if (data) document.title = data.titre + " · " + (CONFIG.titre || "Analyses linéaires"); }, [data]);

  const gloss = useMemo(() => Object.fromEntries(((data && data.glossaire) || []).map((g) => [g.id, g])), [data]);
  const showTerm = useCallback((id, el) => setPop({ id, el, rect: el.getBoundingClientRect() }), []);
  const prog = (progress && data && progress[data.id]) || {};
  const setProg = (fn) => setProgress((p) => { const cur = (p && p[data.id]) || {}; return { ...p, [data.id]: fn(cur) }; });

  // Si un exercice de repérage démarre, le texte doit être visible
  useEffect(() => { if (rep && vue === "tool") setVue("both"); }, [rep]);

  const o = orient === "auto" ? (etroit ? "v" : "h") : orient;
  const actuel = textes.find((t) => t.id === texteId);
  const ctx = { data, gloss, showTerm, hl, setHL, rep, setRep, prog, setProg, onglet, setOnglet, showMvt };

  return html`<${Ctx.Provider} value=${ctx}>
    <div className="app">
      <header className="header">
        <button className="btn flat icon" onClick=${() => etroit ? setSideOpen(true) : setSideHidden(!sideHidden)} aria-label="Liste des textes" title="Liste des textes"><${Ico} n="menu"/></button>
        <span className="logo" aria-hidden="true">AL</span>
        ${CONFIG.retour ? html`<a className="app-name hide-sm" href=${CONFIG.retour.href}>${CONFIG.retour.label}</a><span className="vsep hide-sm"></span>` : null}
        <span className="app-name hide-sm">${CONFIG.titre || "Analyses linéaires"}</span>
        <span className="vsep hide-sm"></span>
        <span className="page-name">${actuel ? actuel.titre : ""}</span>
        <span className="grow"></span>
        <div className="seg" role="group" aria-label="Volets affichés">
          <button className=${"btn icon" + (vue === "text" ? " on" : "")} onClick=${() => setVue("text")} title="Texte seul" aria-pressed=${vue === "text"}><${Ico} n="text" label="Texte seul"/></button>
          <button className=${"btn icon" + (vue === "both" ? " on" : "")} onClick=${() => setVue("both")} title="Texte et analyse" aria-pressed=${vue === "both"}><${Ico} n=${o === "h" ? "cols" : "rows"} label="Texte et analyse"/></button>
          <button className=${"btn icon" + (vue === "tool" ? " on" : "")} onClick=${() => setVue("tool")} title="Analyse seule" aria-pressed=${vue === "tool"}><${Ico} n="tool" label="Analyse seule"/></button>
        </div>
        <button className=${"btn icon" + (menu ? " on" : "")} onClick=${() => setMenu(!menu)} aria-expanded=${menu} title="Affichage"><${Ico} n="gear" label="Réglages d’affichage"/></button>
        ${menu ? html`<${Reglages} close=${() => setMenu(false)} ...${{ theme, setTheme, police, setPolice, taille, setTaille, espace, setEspace, orient, setOrient, showMvt, setShowMvt, resetProg: () => { if (confirm("Effacer la progression (quiz, exercices, cases cochées) pour tous les textes ?")) setProgress({}); } }} />` : null}
      </header>
      <div className=${"main" + (!etroit && sideHidden ? " no-side" : "")}>
        ${!etroit && sideHidden ? null : html`<${Sidebar} textes=${textes} texteId=${texteId} open=${sideOpen} choisir=${(id) => { setTexteId(id); setSideOpen(false); }} />`}
        <div className=${"scrim" + (sideOpen ? " open" : "")} onClick=${() => setSideOpen(false)}></div>
        ${erreur ? html`<div className="doc"><div className="fb ko"><div className="h">Impossible de charger le texte</div><div>${erreur}</div></div></div>`
          : !data ? html`<div className="doc"><p className="muted">Chargement…</p></div>`
          : html`<${Work} vue=${vue} orient=${o} ratio=${ratio} setRatio=${setRatio}
                    left=${html`<${TextPane} />`}
                    right=${html`<${ToolPane} />`} />`}
      </div>
    </div>
    ${pop && gloss[pop.id] ? html`<${Popover} g=${gloss[pop.id]} rect=${pop.rect} el=${pop.el} close=${() => setPop(null)} />` : null}
  <//>`;
}

function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia ? matchMedia(q).matches : false);
  useEffect(() => { if (!window.matchMedia) return; const mq = matchMedia(q); const f = () => setM(mq.matches); mq.addEventListener("change", f); return () => mq.removeEventListener("change", f); }, [q]);
  return m;
}

/* ---------- Réglages ---------- */
function Reglages(p) {
  const ref = useRef(null);
  useEffect(() => {
    const f = (e) => { if (ref.current && !ref.current.contains(e.target) && !e.target.closest("[aria-expanded]")) p.close(); };
    const k = (e) => { if (e.key === "Escape") p.close(); };
    document.addEventListener("mousedown", f); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", f); document.removeEventListener("keydown", k); };
  }, []);
  const Seg = ({ val, set, opts }) => html`<div className="seg">${opts.map(([v, l]) => html`<button key=${v} className=${"btn" + (val === v ? " on" : "")} onClick=${() => set(v)} aria-pressed=${val === v}>${l}</button>`)}</div>`;
  return html`<div className="menu" ref=${ref} role="dialog" aria-label="Réglages d’affichage">
    <div><div className="lbl">Thème</div><${Seg} val=${p.theme} set=${p.setTheme} opts=${[["auto", "Auto"], ["light", "Clair"], ["dark", "Sombre"]]} /></div>
    <div><div className="lbl">Police</div><${Seg} val=${p.police} set=${p.setPolice} opts=${[["noto", "Noto"], ["atkinson", "Atkinson"], ["lexend", "Lexend"]]} /></div>
    <div><div className="lbl">Taille du texte : ${p.taille} px</div>
      <div className="seg"><button className="btn" onClick=${() => p.setTaille(Math.max(13, p.taille - 1))} aria-label="Plus petit">A−</button><button className="btn" onClick=${() => p.setTaille(16)}>16</button><button className="btn" onClick=${() => p.setTaille(Math.min(24, p.taille + 1))} aria-label="Plus grand">A+</button></div></div>
    <label className="check"><input type="checkbox" checked=${p.espace} onChange=${(e) => p.setEspace(e.target.checked)} /> <span>Espacement élargi (lettres, mots, lignes)</span></label>
    <div><div className="lbl">Disposition des volets</div><${Seg} val=${p.orient} set=${p.setOrient} opts=${[["auto", "Auto"], ["h", "Côte à côte"], ["v", "L’un sous l’autre"]]} /></div>
    <label className="check"><input type="checkbox" checked=${p.showMvt} onChange=${(e) => p.setShowMvt(e.target.checked)} /> <span>Montrer les mouvements dans le texte</span></label>
    <button className="btn flat" onClick=${p.resetProg}>Effacer ma progression</button>
  </div>`;
}

/* ---------- Barre latérale ---------- */
function Sidebar({ textes, texteId, open, choisir }) {
  return html`<nav className=${"sidebar" + (open ? " open" : "")} aria-label="Textes">
    ${CATALOGUE.parcours.map((p) => html`<${Fragment} key=${p.id}>
      <div className="side-label">${p.titre}</div>
      ${p.oeuvre ? html`<div className="side-sub">${p.oeuvre}</div>` : null}
      ${p.textes.map((t) => html`<button key=${t.id} className=${"nav-item" + (t.id === texteId ? " active" : "")} disabled=${!t.fichier} onClick=${() => choisir(t.id)} aria-current=${t.id === texteId ? "page" : undefined}>
        <span className="num">${t.numero}</span><span>${t.titre}${t.auteur ? html`<br/><span className="muted small">${t.auteur}</span>` : null}</span>
        ${!t.fichier ? html`<span className="soon">à venir</span>` : null}
      </button>`)}
    <//>`)}
  </nav>`;
}

/* ---------- Deux volets redimensionnables ---------- */
function Work({ vue, orient, ratio, setRatio, left, right }) {
  const ref = useRef(null);
  const [drag, setDrag] = useState(false);
  const clamp = (r) => Math.min(0.82, Math.max(0.18, r));
  const move = (e) => {
    if (!drag || !ref.current) return;
    const b = ref.current.getBoundingClientRect();
    setRatio(clamp(orient === "h" ? (e.clientX - b.left) / b.width : (e.clientY - b.top) / b.height));
  };
  const key = (e) => {
    const d = { ArrowLeft: -0.03, ArrowUp: -0.03, ArrowRight: 0.03, ArrowDown: 0.03 }[e.key];
    if (d) { e.preventDefault(); setRatio(clamp(ratio + d)); }
    if (e.key === "Home") setRatio(0.42);
  };
  let style;
  if (vue === "both") {
    const t = `minmax(0, ${ratio}fr) 9px minmax(0, ${1 - ratio}fr)`;
    style = orient === "h" ? { gridTemplateColumns: t, gridTemplateRows: "minmax(0,1fr)" } : { gridTemplateRows: t, gridTemplateColumns: "minmax(0,1fr)" };
  } else style = { gridTemplateColumns: "minmax(0,1fr)", gridTemplateRows: "minmax(0,1fr)" };
  return html`<div className=${"work " + orient} ref=${ref} style=${style}>
    ${vue !== "tool" ? left : null}
    ${vue === "both" ? html`<div className=${"splitter" + (drag ? " drag" : "")} role="separator" tabIndex="0"
        aria-orientation=${orient === "h" ? "vertical" : "horizontal"} aria-valuenow=${Math.round(ratio * 100)} aria-valuemin="18" aria-valuemax="82"
        aria-label="Glisser pour redimensionner (flèches du clavier ; double-clic pour revenir à la taille d’origine)"
        onPointerDown=${(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); }}
        onPointerMove=${move} onPointerUp=${() => setDrag(false)} onPointerCancel=${() => setDrag(false)}
        onDoubleClick=${() => setRatio(0.42)} onKeyDown=${key}></div>` : null}
    ${vue !== "text" ? right : null}
  </div>`;
}

/* ---------- Volet du texte ---------- */
function TextPane() {
  const { data, hl, rep, setRep, showMvt: mvtOn, onglet } = useAL();
  // Pendant le quiz et les exercices, on cache les mouvements (sinon ils donnent les réponses)
  const showMvt = mvtOn && onglet !== "exercices" && onglet !== "quiz";
  const ref = useRef(null);
  const mv = data.mouvements || [];
  const mvDe = (n) => mv.findIndex((m) => n >= m.vers[0] && n <= m.vers[1]);
  const hlSet = new Set(hl);
  useEffect(() => {
    if (!hl.length || !ref.current) return;
    const el = ref.current.querySelector(`[data-n="${hl[0]}"]`);
    if (el) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [hl.join(",")]);
  let n = 0;
  const prose = data.forme === "prose";
  return html`<section className="pane" aria-label="Le texte">
    <div className="pane-head"><span className="pane-title">Texte</span><span className="muted small">${data.auteur}, ${data.oeuvre}</span></div>
    ${rep ? html`<div className="pick-banner">Clique sur les ${prose ? "lignes" : "vers"} pour les sélectionner, puis valide dans l’exercice.</div>` : null}
    <div className="pane-body" ref=${ref}>
      <div className=${"poem" + (prose ? " prose" : "")}>
        <h2>${data.titre}</h2>
        <div className="by">${data.auteur} · ${data.date}</div>
        ${data.texte.map((bloc, bi) => html`<div key=${bi} className="stanza" role="group" aria-label=${bloc.strophe || "Bloc " + (bi + 1)}>
          ${bloc.intertitre ? html`<div className="intertitre">${bloc.intertitre}</div>` : null}
          ${bloc.vers.map((v) => {
            n++; const num = n; const mi = mvDe(num);
            const debut = showMvt && mi >= 0 && mv[mi].vers[0] === num;
            const st = mi >= 0 ? { "--mc": `var(--m${mi + 1})` } : {};
            let cls = "verse";
            if (rep) {
              cls += " pick";
              if (rep.result) { if (rep.result.ok.includes(num)) cls += " ok"; else if (rep.result.ko.includes(num)) cls += " ko"; else if (rep.result.miss.includes(num)) cls += " miss"; }
              else if (rep.sel.has(num)) cls += " sel";
            } else if (hlSet.has(num)) cls += " hl";
            const toggle = () => { if (!rep || rep.result) return; const s = new Set(rep.sel); s.has(num) ? s.delete(num) : s.add(num); setRep({ ...rep, sel: s }); };
            return html`<${Fragment} key=${num}>
              ${debut ? html`<div className="mlabel" style=${{ ...st, display: "block", fontFamily: "var(--f-ui)", fontSize: ".75rem", fontWeight: 600, color: "var(--mc)", margin: ".2rem 0 .1rem 2.6rem" }}>Mouvement ${mi + 1} · ${mv[mi].titre}</div>` : null}
              <div className=${cls} data-n=${num} style=${showMvt && mi >= 0 ? { ...st, borderLeft: "3px solid var(--mc)" } : st}
                onClick=${rep ? toggle : undefined} role=${rep ? "checkbox" : undefined} aria-checked=${rep ? rep.sel.has(num) : undefined} tabIndex=${rep ? 0 : undefined}
                onKeyDown=${rep ? (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); } } : undefined}>
                <span className="n">${num}</span><span>${insecables(v)}</span>
              </div>
            <//>`;
          })}
        </div>`)}
        ${data.signature ? html`<div className="sign">${data.signature}</div>` : null}
      </div>
    </div>
  </section>`;
}

/* ---------- Popover de définition ---------- */
function Popover({ g, rect, el: ancre, close }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ left: rect.left, top: rect.bottom + 6 });
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const w = el.offsetWidth, h = el.offsetHeight;
    let left = Math.min(Math.max(8, rect.left), innerWidth - w - 8);
    let top = rect.bottom + 6; if (top + h > innerHeight - 8) top = Math.max(8, rect.top - h - 6);
    setPos({ left, top });
    el.focus({ preventScroll: true });
    const f = (e) => { if (!el.contains(e.target) && !e.target.classList.contains("term")) close(); };
    const k = (e) => { if (e.key === "Escape") close(); };
    const s = () => { if (!ancre || !ancre.isConnected) return close(); const r = ancre.getBoundingClientRect(); if (Math.abs(r.top - rect.top) > 6 || Math.abs(r.left - rect.left) > 6) close(); };
    document.addEventListener("mousedown", f); document.addEventListener("keydown", k); document.addEventListener("scroll", s, true);
    return () => { document.removeEventListener("mousedown", f); document.removeEventListener("keydown", k); document.removeEventListener("scroll", s, true); };
  }, [g.id]);
  return html`<div className="pop" ref=${ref} style=${pos} role="dialog" aria-label=${"Définition : " + g.terme} tabIndex="-1">
    <div className="row"><span className="t grow">${g.terme}</span><button className="btn flat icon" onClick=${close} aria-label="Fermer"><${Ico} n="x"/></button></div>
    <div><${Rich} s=${g.definition} /></div>
    ${g.exemples && g.exemples.length ? html`<ul>${g.exemples.map((x, i) => html`<li key=${i}><${Rich} s=${x} /></li>`)}</ul>` : null}
  </div>`;
}

/* ---------- Volet des outils ---------- */
function ToolPane() {
  const { onglet, setOnglet, data } = useAL();
  const Vue = { analyse: Analyse, procedes: Procedes, glossaire: Glossaire, quiz: Quiz, exercices: Exercices, oral: Oral }[onglet];
  return html`<section className="pane" aria-label="Analyse et entraînement">
    <div className="pane-head">
      <div className="tabs" role="tablist">
        ${ONGLETS.map((o) => html`<button key=${o.id} role="tab" aria-selected=${onglet === o.id} className=${"tab" + (onglet === o.id ? " active" : "")} onClick=${() => setOnglet(o.id)}>${o.label}</button>`)}
      </div>
    </div>
    <${Vue} key=${data.id + onglet} />
  </section>`;
}

/* ---------- Onglet Analyse ---------- */
function Analyse() {
  const { data, setHL } = useAL();
  const [mode, setMode] = useState("guide"); // guide | oral
  const etapes = useMemo(() => [
    { k: "intro", l: "Introduction" },
    { k: "lecture", l: "Lecture" },
    ...data.mouvements.map((m, i) => ({ k: "m" + i, l: "Mouvement " + (i + 1), i })),
    { k: "conclusion", l: "Conclusion" },
    { k: "entretien", l: "Entretien" },
    ...(data.arts && data.arts.length ? [{ k: "arts", l: "Arts" }] : [])
  ], [data.id]);
  const [idx, setIdx] = useState(0);
  const body = useRef(null);
  const e = etapes[idx];
  useEffect(() => {
    if (body.current) body.current.scrollTop = 0;
    if (e.i != null) { const m = data.mouvements[e.i]; setHL(range(m.vers[0], m.vers[1])); } else setHL([]);
  }, [idx, mode]);
  return html`<${Fragment}>
    <div className="steps" role="toolbar" aria-label="Étapes de l’analyse">
      <div className="seg" style=${{ marginRight: ".4rem" }}>
        <button className=${"btn" + (mode === "guide" ? " on" : "")} onClick=${() => setMode("guide")} aria-pressed=${mode === "guide"} title="Une étape à la fois, procédé par procédé">Pas à pas</button>
        <button className=${"btn" + (mode === "oral" ? " on" : "")} onClick=${() => setMode("oral")} aria-pressed=${mode === "oral"} title="Toute l’explication, rédigée comme à l’oral">Texte à dire</button>
      </div>
      ${mode === "guide" ? etapes.map((s, i) => html`<button key=${s.k} className=${"step" + (i === idx ? " active" : "")} style=${s.i != null ? { "--mc": `var(--m${s.i + 1})` } : {}} onClick=${() => setIdx(i)} aria-current=${i === idx ? "step" : undefined}>
        ${s.i != null ? html`<span className="dot"></span>` : null}${s.l}</button>`) : null}
    </div>
    <div className="pane-body" ref=${body}>
      ${mode === "oral" ? html`<${TexteADire} />` : html`<div className="doc">
        ${e.k === "intro" ? html`<${Intro} />` : null}
        ${e.k === "lecture" ? html`<${Lecture} />` : null}
        ${e.i != null ? html`<${Mouvement} i=${e.i} />` : null}
        ${e.k === "conclusion" ? html`<${Conclusion} />` : null}
        ${e.k === "entretien" ? html`<${Entretien} />` : null}
        ${e.k === "arts" ? html`<${Arts} />` : null}
        <div className="navfoot">
          <button className="btn" disabled=${idx === 0} onClick=${() => setIdx(idx - 1)}><${Ico} n="prev"/> ${idx > 0 ? etapes[idx - 1].l : "Précédent"}</button>
          <button className="btn primary" disabled=${idx === etapes.length - 1} onClick=${() => setIdx(idx + 1)}>${idx < etapes.length - 1 ? etapes[idx + 1].l : "Suivant"} <${Ico} n="next"/></button>
        </div>
      </div>`}
    </div>
  <//>`;
}

function Intro() {
  const { data } = useAL(); const I = data.introduction;
  return html`<${Fragment}>
    <h2>Introduction</h2>
    <p className="lead">À dire avant la lecture : présenter, situer. Puis, après la lecture : la problématique et l’annonce des mouvements.</p>
    <div className="prose stack">
      ${[I.accroche, I.auteur, I.oeuvre, I.contexte, I.situation].filter(Boolean).map((t, i) => html`<p key=${i}><${Rich} s=${t} /></p>`)}
    </div>
    <div className="box"><b>Lecture du texte</b> <span className="muted">(voir l’étape « Lecture »)</span></div>
    <div className="box key"><div className="t">PROBLÉMATIQUE</div><div><${Rich} s=${I.problematique} /></div>
      ${I.variante ? html`<div className="muted small" style=${{ marginTop: ".35rem" }}><${Rich} s=${I.variante} /></div>` : null}</div>
    <div className="box key"><div className="t">ANNONCE DES MOUVEMENTS</div><div><${Rich} s=${I.annonce} /></div></div>
    <${ListeMouvements} />
  <//>`;
}

function ListeMouvements() {
  const { data, setHL } = useAL();
  return html`<div className="stack">${data.mouvements.map((m, i) => html`<div key=${i} className="mhead" style=${{ "--mc": `var(--m${i + 1})`, cursor: "pointer" }} onMouseEnter=${() => setHL(range(m.vers[0], m.vers[1]))} onClick=${() => setHL(range(m.vers[0], m.vers[1]))}>
    <span className="k">MOUVEMENT ${i + 1} · ${versLabel(range(m.vers[0], m.vers[1]))}</span><span><b>${m.titre}</b>${m.sousTitre ? html` <span className="muted">· ${m.sousTitre}</span>` : null}</span></div>`)}</div>`;
}

function Lecture() {
  const { data } = useAL();
  return html`<${Fragment}>
    <h2>La lecture à voix haute</h2>
    <p className="lead">Elle compte pour 2 points. Lis le texte dans le volet de gauche en suivant ces conseils.</p>
    <ol className="stack">${data.lecture.map((c, i) => html`<li key=${i}><${Rich} s=${c} /></li>`)}</ol>
  <//>`;
}

function Mouvement({ i }) {
  const { data, setHL } = useAL();
  const m = data.mouvements[i];
  const [actif, setActif] = useState(null);
  const all = range(m.vers[0], m.vers[1]);
  return html`<${Fragment}>
    <div className="mhead" style=${{ "--mc": `var(--m${i + 1})` }}>
      <span className="k">MOUVEMENT ${i + 1} · ${versLabel(all)}</span>
      <h2>${m.titre}</h2>
      ${m.sousTitre ? html`<span className="muted">${m.sousTitre}</span>` : null}
    </div>
    <div className="box"><${Rich} s=${m.idee} /></div>
    ${m.points.map((pt, k) => html`<article key=${k} className=${"card point" + (actif === k ? " active" : "")} tabIndex="0"
        onClick=${() => { setActif(k); setHL(pt.vers); }} onFocus=${() => { setActif(k); setHL(pt.vers); }}
        aria-label=${"Citation : " + pt.citation}>
      <div className="quote">« ${pt.citation} »<span className="v">${versLabel(pt.vers)}</span></div>
      <div className="chips">${pt.procedes.map((c) => html`<span key=${c} className="chip">${c}</span>`)}</div>
      <div><${Rich} s=${pt.texte} /></div>
    </article>`)}
    ${m.transition ? html`<div className="trans"><b>Transition. </b><${Rich} s=${m.transition} /></div>` : null}
    <button className="btn flat" style=${{ alignSelf: "flex-start" }} onClick=${() => { setActif(null); setHL(all); }}>Surligner tout le mouvement</button>
  <//>`;
}

function Conclusion() {
  const { data } = useAL();
  return html`<${Fragment}>
    <h2>Conclusion</h2>
    <p className="lead">Elle répond à la problématique, puis ouvre vers une autre œuvre.</p>
    <div className="box key"><div className="t">BILAN</div><div><${Rich} s=${data.conclusion.bilan} /></div></div>
    <div className="box key"><div className="t">OUVERTURE</div><div><${Rich} s=${data.conclusion.ouverture} /></div></div>
  <//>`;
}

function Entretien() {
  const { data } = useAL();
  return html`<${Fragment}>
    <h2>Préparer l’entretien</h2>
    <p className="lead">Questions possibles de l’examinateur. Essaie de répondre à voix haute avant d’ouvrir la réponse.</p>
    ${data.entretien.map((e, i) => html`<details key=${i} className="acc"><summary><${Rich} s=${e.question} /></summary><div><${Rich} s=${e.reponse} /></div></details>`)}
  <//>`;
}

function Arts() {
  const { data } = useAL();
  return html`<${Fragment}>
    <h2>Liens avec les arts</h2>
    <p className="lead">Des rapprochements à utiliser en ouverture ou pendant l’entretien.</p>
    ${data.arts.map((a, i) => html`<div key=${i} className="card"><h3>${a.titre}</h3><div><${Rich} s=${a.texte} /></div></div>`)}
  <//>`;
}

function TexteADire() {
  const { data, setHL } = useAL();
  const I = data.introduction;
  const Par = ({ s, v }) => html`<p onMouseEnter=${() => v && setHL(v)} onClick=${() => v && setHL(v)} style=${v ? { cursor: "pointer" } : {}}><${Rich} s=${s} /></p>`;
  return html`<div className="doc prose">
    <p className="lead">Toute l’explication, telle qu’on peut la dire à l’oral. Survole un paragraphe pour voir les vers concernés.</p>
    <h3>Introduction</h3>
    ${[I.accroche, I.auteur, I.oeuvre, I.contexte, I.situation].filter(Boolean).map((t, i) => html`<${Par} key=${"i" + i} s=${t} />`)}
    <p className="muted"><i>[Lecture du texte]</i></p>
    <${Par} s=${"**Problématique.** " + I.problematique} />
    <${Par} s=${I.annonce} />
    ${data.mouvements.map((m, i) => html`<${Fragment} key=${i}>
      <h3 style=${{ color: `var(--m${i + 1})`, marginTop: ".6rem" }}>${i + 1}. ${m.titre} (${versLabel(range(m.vers[0], m.vers[1]))})</h3>
      ${m.points.map((pt, k) => html`<${Par} key=${k} s=${pt.texte} v=${pt.vers} />`)}
      ${m.transition ? html`<${Par} s=${"*" + m.transition + "*"} />` : null}
    <//>`)}
    <h3 style=${{ marginTop: ".6rem" }}>Conclusion</h3>
    <${Par} s=${data.conclusion.bilan} />
    <${Par} s=${data.conclusion.ouverture} />
  </div>`;
}

/* ---------- Onglet Procédés ---------- */
function Procedes() {
  const { data, setHL } = useAL();
  const [q, setQ] = useState("");
  const [actif, setActif] = useState(null);
  const liste = data.procedes.map((p, i) => ({ ...p, i })).filter((p) => !q || normalise(p.nom + " " + p.citation + " " + p.effet).includes(normalise(q)));
  return html`<div className="pane-body"><div className="doc">
    <h2>Tableau des procédés</h2>
    <p className="lead">Clique sur une ligne pour retrouver la citation dans le texte.</p>
    <input className="input" type="search" placeholder="Chercher un procédé, un mot…" value=${q} onInput=${(e) => setQ(e.target.value)} aria-label="Chercher dans le tableau" />
    <div className="tbl-wrap"><table className="tbl">
      <thead><tr><th>Procédé</th><th>Citation</th><th>Explication</th><th>Analyse (effet)</th></tr></thead>
      <tbody>${liste.map((p) => html`<tr key=${p.i} className=${actif === p.i ? "active" : ""} tabIndex="0" onClick=${() => { setActif(p.i); setHL(parseVers(p.vers)); }} onKeyDown=${(e) => { if (e.key === "Enter") { setActif(p.i); setHL(parseVers(p.vers)); } }}>
        <td data-l="Procédé"><b>${p.nom}</b></td><td data-l="Citation" className="q">« ${p.citation} »<div className="muted small" style=${{ fontStyle: "normal" }}>${UNITE} ${p.vers}</div></td><td data-l="Explication"><${Rich} s=${p.explication} /></td><td data-l="Analyse (effet)"><${Rich} s=${p.effet} /></td></tr>`)}</tbody>
    </table></div>
  </div></div>`;
}

/* ---------- Onglet Glossaire ---------- */
function Glossaire() {
  const { data } = useAL();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("tout");
  const cats = [...new Set(data.glossaire.map((g) => g.cat))];
  const liste = data.glossaire.filter((g) => (cat === "tout" || g.cat === cat) && (!q || normalise(g.terme + " " + g.definition).includes(normalise(q))));
  return html`<div className="pane-body"><div className="doc">
    <h2>Glossaire</h2>
    <p className="lead">${data.glossaire.length} mots du texte et de l’analyse, avec des exemples. Dans l’analyse, les mots soulignés en pointillés ouvrent leur définition.</p>
    <input className="input" type="search" placeholder="Chercher un mot…" value=${q} onInput=${(e) => setQ(e.target.value)} aria-label="Chercher dans le glossaire" />
    <div className="row">
      <button className=${"btn" + (cat === "tout" ? " on" : "")} onClick=${() => setCat("tout")}>Tout</button>
      ${cats.map((c) => html`<button key=${c} className=${"btn" + (cat === c ? " on" : "")} onClick=${() => setCat(c)}>${c}</button>`)}
    </div>
    <div className="gl">${liste.map((g) => html`<div key=${g.id} className="card">
      <div className="row"><span className="t grow">${g.terme}</span><span className="cat">${g.cat}</span></div>
      <div><${Rich} s=${g.definition} /></div>
      ${g.exemples && g.exemples.length ? html`<ul>${g.exemples.map((x, i) => html`<li key=${i}><${Rich} s=${x} /></li>`)}</ul>` : null}
    </div>`)}
    ${!liste.length ? html`<p className="muted">Aucun mot trouvé.</p>` : null}</div>
  </div></div>`;
}

/* ---------- Onglet Quiz ---------- */
function Quiz() {
  const { data, prog, setProg } = useAL();
  const Q = data.quiz;
  const [essai, setEssai] = useState(0);
  const ordres = useMemo(() => Q.map((q) => melange(q.options.length)), [essai, data.id]);
  const [i, setI] = useState(0);
  const [rep, setRep] = useState({}); // index question -> index option d’origine
  const [fini, setFini] = useState(false);
  const [revoir, setRevoir] = useState(false);
  const body = useRef(null);
  const q = Q[i]; const choisi = rep[i];
  const score = Object.entries(rep).filter(([k, v]) => Q[k].bonne === v).length;
  useEffect(() => { if (body.current) body.current.scrollTop = 0; }, [i, fini]);
  const terminer = () => { setFini(true); setProg((p) => ({ ...p, quizMeilleur: Math.max(p.quizMeilleur || 0, score) })); };
  const recommencer = () => { setEssai(essai + 1); setRep({}); setI(0); setFini(false); setRevoir(false); };

  if (fini) {
    const erreurs = Q.map((q, k) => k).filter((k) => rep[k] !== Q[k].bonne);
    return html`<div className="pane-body" ref=${body}><div className="doc">
      <h2>Résultat</h2>
      <div className="score">${score} / ${Q.length}</div>
      <p className="muted">Meilleur score : ${Math.max(prog.quizMeilleur || 0, score)} / ${Q.length}</p>
      <div className="row"><button className="btn primary" onClick=${recommencer}>Recommencer</button>
        ${erreurs.length ? html`<button className="btn" onClick=${() => setRevoir(!revoir)}>${revoir ? "Masquer" : "Revoir"} mes erreurs (${erreurs.length})</button>` : null}</div>
      ${revoir ? erreurs.map((k) => html`<div key=${k} className="card"><b>${k + 1}. <${Rich} s=${Q[k].q} /></b>
        <div className="fb ko"><div>Ta réponse : ${rep[k] != null ? html`<${Rich} s=${Q[k].options[rep[k]]} />` : "aucune"}</div></div>
        <div className="fb ok"><div className="h">Bonne réponse : <${Rich} s=${Q[k].options[Q[k].bonne]} /></div><div><${Rich} s=${Q[k].justification} /></div></div></div>`) : null}
    </div></div>`;
  }
  return html`<div className="pane-body" ref=${body}><div className="doc">
    <div className="row"><h2 className="grow">Quiz</h2><span className="muted small">Question ${i + 1} / ${Q.length} · ${score} bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""}</span></div>
    <div className="progress" aria-hidden="true"><span style=${{ width: ((i + (choisi != null ? 1 : 0)) / Q.length * 100) + "%" }}></span></div>
    <h3><${Rich} s=${q.q} /></h3>
    <div className="opts">${ordres[i].map((k, j) => {
      let c = "opt"; if (choisi != null) { if (k === q.bonne) c += " ok"; else if (k === choisi) c += " ko"; }
      return html`<button key=${k} className=${c} disabled=${choisi != null} onClick=${() => setRep({ ...rep, [i]: k })}><span className="l">${lettres[j]}</span><span><${Rich} s=${q.options[k]} /></span></button>`;
    })}</div>
    ${choisi != null ? html`<div className=${"fb " + (choisi === q.bonne ? "ok" : "ko")} role="status">
      <div className="h">${choisi === q.bonne ? "Bonne réponse" : "Pas tout à fait"}</div><div><${Rich} s=${q.justification} /></div></div>` : null}
    <div className="navfoot">
      <button className="btn" disabled=${i === 0} onClick=${() => setI(i - 1)}><${Ico} n="prev"/> Précédente</button>
      ${i < Q.length - 1 ? html`<button className="btn primary" disabled=${choisi == null} onClick=${() => setI(i + 1)}>Suivante <${Ico} n="next"/></button>`
        : html`<button className="btn primary" disabled=${choisi == null} onClick=${terminer}>Voir mon résultat</button>`}
    </div>
  </div></div>`;
}

/* ---------- Onglet Exercices ---------- */
const NIVEAUX = { 1: "Niveau 1 · Repérer", 2: "Niveau 2 · Appliquer", 3: "Niveau 3 · Produire" };
function Exercices() {
  const { data, prog } = useAL();
  const [fam, setFam] = useState(null);
  const faits = prog.exercices || {};
  if (fam != null) return html`<${Famille} f=${data.exercices[fam]} n=${fam} retour=${() => setFam(null)} suivante=${fam < data.exercices.length - 1 ? () => setFam(fam + 1) : null} />`;
  return html`<div className="pane-body"><div className="doc">
    <h2>S’entraîner</h2>
    <p className="lead">Chaque famille vise un critère de l’oral. Elle commence par un exemple résolu, puis propose des exercices de plus en plus complexes, avec une correction détaillée. Fais-les dans l’ordre.</p>
    <div className="fam-grid">${data.exercices.map((f, k) => {
      const tot = f.items.length; const ok = f.items.filter((_, j) => faits[f.id + ":" + j]).length;
      return html`<button key=${f.id} className="fam" onClick=${() => setFam(k)}>
        <span className="n">FAMILLE ${k + 1}</span><span className="t">${f.titre}</span><span className="c">${f.critere}</span>
        <span className=${"badge" + (ok === tot ? " done" : "")} style=${{ alignSelf: "flex-start", marginTop: ".2rem" }}>${ok} / ${tot} faits</span></button>`;
    })}</div>
  </div></div>`;
}

function Famille({ f, n, retour, suivante }) {
  const { prog, setProg } = useAL();
  const [vu, setVu] = useState(1);
  const body = useRef(null);
  const faits = prog.exercices || {};
  const marquer = (j, ok) => setProg((p) => ({ ...p, exercices: { ...(p.exercices || {}), [f.id + ":" + j]: ok || (p.exercices || {})[f.id + ":" + j] || false } }));
  useEffect(() => { if (body.current) body.current.scrollTop = 0; }, [f.id]);
  const ex = f.exemple;
  return html`<div className="pane-body" ref=${body}><div className="doc">
    <div className="row"><button className="btn flat" onClick=${retour}><${Ico} n="back"/> Toutes les familles</button></div>
    <div className="mhead" style=${{ "--mc": "var(--accent-text)" }}><span className="k">FAMILLE ${n + 1} · ${f.critere}</span><h2>${f.titre}</h2></div>
    <p className="lead"><${Rich} s=${f.objectif} /></p>
    <section className="worked" aria-label="Exemple résolu">
      <span className="k">EXEMPLE RÉSOLU</span>
      <div><b><${Rich} s=${ex.consigne} /></b></div>
      ${ex.etapes.slice(0, vu).map((s, k) => html`<div key=${k} className="wstep"><div className="h">${s.titre}</div><div><${Rich} s=${s.texte} /></div></div>`)}
      ${vu < ex.etapes.length ? html`<div className="row"><button className="btn" onClick=${() => setVu(vu + 1)}>Étape suivante (${vu + 1}/${ex.etapes.length})</button><button className="btn flat" onClick=${() => setVu(ex.etapes.length)}>Tout afficher</button></div>`
        : html`<div className="fb ok"><div className="h">À retenir</div><div><${Rich} s=${ex.reponse} /></div></div>`}
    </section>
    ${f.items.map((it, j) => html`<section key=${j} className="card" aria-label=${"Exercice " + (j + 1)}>
      <div className="row"><span className=${"badge n" + it.niveau}>${NIVEAUX[it.niveau]}</span><span className="muted small grow">Exercice ${j + 1}</span>${faits[f.id + ":" + j] ? html`<span className="badge done"><${Ico} n="check"/> réussi</span>` : null}</div>
      <div><b><${Rich} s=${it.consigne} /></b></div>
      <${Item} it=${it} cle=${f.id + ":" + j} fini=${(ok) => marquer(j, ok)} />
    </section>`)}
    <div className="navfoot"><button className="btn" onClick=${retour}><${Ico} n="back"/> Toutes les familles</button>
      ${suivante ? html`<button className="btn primary" onClick=${suivante}>Famille suivante <${Ico} n="next"/></button>` : null}</div>
  </div></div>`;
}

function Item({ it, cle, fini }) {
  const C = { qcm: ItemQcm, multi: ItemMulti, ordre: ItemOrdre, associer: ItemAssocier, reperage: ItemReperage, redaction: ItemRedaction }[it.type];
  return C ? html`<${C} it=${it} cle=${cle} fini=${fini} />` : html`<p className="muted">Type d’exercice inconnu : ${it.type}</p>`;
}
const Correction = ({ ok, s, titre }) => html`<div className=${"fb " + (ok == null ? "info" : ok ? "ok" : "ko")} role="status">
  <div className="h">${titre || (ok ? "Bravo, c’est juste" : "Pas encore : regarde la correction")}</div><div><${Rich} s=${s} /></div></div>`;

function ItemQcm({ it, fini }) {
  const ordre = useMemo(() => melange(it.options.length), []);
  const [c, setC] = useState(null);
  return html`<${Fragment}>
    <div className="opts">${ordre.map((k, j) => {
      let cl = "opt"; if (c != null) { if (k === it.bonne) cl += " ok"; else if (k === c) cl += " ko"; }
      return html`<button key=${k} className=${cl} disabled=${c != null} onClick=${() => { setC(k); fini(k === it.bonne); }}><span className="l">${lettres[j]}</span><span><${Rich} s=${it.options[k]} /></span></button>`;
    })}</div>
    ${c != null ? html`<${Correction} ok=${c === it.bonne} s=${it.correction} />` : null}
    ${c != null && c !== it.bonne ? html`<button className="btn flat" style=${{ alignSelf: "flex-start" }} onClick=${() => setC(null)}>Réessayer</button>` : null}
  <//>`;
}

function ItemMulti({ it, fini }) {
  const ordre = useMemo(() => melange(it.options.length), []);
  const [sel, setSel] = useState(new Set());
  const [v, setV] = useState(false);
  const juste = it.bonnes.length === sel.size && it.bonnes.every((b) => sel.has(b));
  return html`<${Fragment}>
    <div className="opts">${ordre.map((k, j) => {
      let cl = "opt" + (sel.has(k) ? " sel" : "");
      if (v) cl = "opt" + (it.bonnes.includes(k) ? " ok" : sel.has(k) ? " ko" : "");
      return html`<button key=${k} className=${cl} disabled=${v} aria-pressed=${sel.has(k)} onClick=${() => { const s = new Set(sel); s.has(k) ? s.delete(k) : s.add(k); setSel(s); }}>
        <span className="l">${sel.has(k) ? "☑" : "☐"}</span><span><${Rich} s=${it.options[k]} /></span></button>`;
    })}</div>
    ${!v ? html`<button className="btn primary" style=${{ alignSelf: "flex-start" }} disabled=${!sel.size} onClick=${() => { setV(true); fini(juste); }}>Vérifier</button>`
      : html`<${Correction} ok=${juste} s=${it.correction} /><button className="btn flat" style=${{ alignSelf: "flex-start" }} onClick=${() => { setV(false); setSel(new Set()); }}>Recommencer</button>`}
  <//>`;
}

function ItemOrdre({ it, fini }) {
  const init = useMemo(() => { let o; do { o = melange(it.elements.length); } while (it.elements.length > 1 && o.every((x, k) => x === k)); return o; }, []);
  const [o, setO] = useState(init);
  const [v, setV] = useState(false);
  const juste = o.every((x, k) => x === k);
  const bouge = (k, d) => { const n = [...o]; const t = k + d; if (t < 0 || t >= n.length) return; [n[k], n[t]] = [n[t], n[k]]; setO(n); };
  return html`<${Fragment}>
    <p className="muted small">Utilise les flèches pour déplacer les éléments.</p>
    <ol className="order-list">${o.map((x, k) => html`<li key=${x} className=${v ? (x === k ? "ok" : "ko") : ""}>
      <span className="muted small">${k + 1}.</span><span className="txt"><${Rich} s=${it.elements[x]} /></span>
      ${!v ? html`<button className="btn flat icon" disabled=${k === 0} onClick=${() => bouge(k, -1)} aria-label="Monter"><${Ico} n="up"/></button><button className="btn flat icon" disabled=${k === o.length - 1} onClick=${() => bouge(k, 1)} aria-label="Descendre"><${Ico} n="down"/></button>` : null}
    </li>`)}</ol>
    ${!v ? html`<button className="btn primary" style=${{ alignSelf: "flex-start" }} onClick=${() => { setV(true); fini(juste); }}>Vérifier</button>`
      : html`${!juste ? html`<div className="fb info"><div className="h">Le bon ordre</div><ol>${it.elements.map((e, k) => html`<li key=${k}><${Rich} s=${e} /></li>`)}</ol></div>` : null}
        <${Correction} ok=${juste} s=${it.correction} /><button className="btn flat" style=${{ alignSelf: "flex-start" }} onClick=${() => { setV(false); setO(init); }}>Recommencer</button>`}
  <//>`;
}

function ItemAssocier({ it, fini }) {
  const droite = useMemo(() => melange(it.paires.length), []);
  const [ch, setCh] = useState({});
  const [v, setV] = useState(false);
  const complet = it.paires.every((_, k) => ch[k] != null && ch[k] !== "");
  const juste = it.paires.every((_, k) => +ch[k] === k);
  return html`<${Fragment}>
    <div className="pairs">${it.paires.map((p, k) => html`<div key=${k} className=${"pair" + (v ? (+ch[k] === k ? " ok" : " ko") : "")}>
      <span className="q">${p[0]}</span>
      <select className="input" disabled=${v} value=${ch[k] == null ? "" : ch[k]} onChange=${(e) => setCh({ ...ch, [k]: e.target.value })} aria-label=${"Associer : " + p[0]}>
        <option value="">Choisir…</option>
        ${droite.map((d) => html`<option key=${d} value=${d}>${it.paires[d][1]}</option>`)}
      </select>
      ${v && +ch[k] !== k ? html`<span className="small" style=${{ gridColumn: "1 / -1", color: "var(--pos)" }}>Réponse : ${p[1]}</span>` : null}
    </div>`)}</div>
    ${!v ? html`<button className="btn primary" style=${{ alignSelf: "flex-start" }} disabled=${!complet} onClick=${() => { setV(true); fini(juste); }}>Vérifier</button>`
      : html`<${Correction} ok=${juste} s=${it.correction} /><button className="btn flat" style=${{ alignSelf: "flex-start" }} onClick=${() => { setV(false); setCh({}); }}>Recommencer</button>`}
  <//>`;
}

function ItemReperage({ it, cle, fini }) {
  const { rep, setRep, data } = useAL();
  const [moi, setMoi] = useState(false);
  const actif = moi && rep;
  const commencer = () => { setMoi(true); setRep({ cle, sel: new Set(), result: null }); };
  useEffect(() => () => { setRep((r) => (r && r.cle === cle ? null : r)); }, []);
  useEffect(() => { if (rep && rep.cle !== cle) setMoi(false); }, [rep && rep.cle]);
  const valider = () => {
    const sel = [...rep.sel];
    const result = { ok: sel.filter((x) => it.bonnes.includes(x)), ko: sel.filter((x) => !it.bonnes.includes(x)), miss: it.bonnes.filter((x) => !rep.sel.has(x)) };
    setRep({ ...rep, result }); fini(!result.ko.length && !result.miss.length);
  };
  const unite = data.forme === "prose" ? "lignes" : "vers";
  if (!actif) return html`<button className="btn primary" style=${{ alignSelf: "flex-start" }} onClick=${commencer}>Commencer : sélectionner dans le texte</button>`;
  const r = rep.result;
  return html`<${Fragment}>
    <p className="small">Sélection : ${rep.sel.size ? [...rep.sel].sort((a, b) => a - b).join(", ") : html`<span className="muted">clique sur les ${unite} dans le volet du texte</span>`}</p>
    ${!r ? html`<div className="row"><button className="btn primary" disabled=${!rep.sel.size} onClick=${valider}>Vérifier</button><button className="btn flat" onClick=${() => { setRep(null); setMoi(false); }}>Annuler</button></div>`
      : html`<div className="small muted">Dans le texte : <span style=${{ color: "var(--pos)" }}>vert = juste</span> · <span style=${{ color: "var(--neg)" }}>rouge = en trop</span> · <span style=${{ color: "var(--warn)" }}>orange = oublié</span></div>
        <${Correction} ok=${!r.ko.length && !r.miss.length} s=${it.correction} />
        <div className="row"><button className="btn" onClick=${commencer}>Recommencer</button><button className="btn flat" onClick=${() => { setRep(null); setMoi(false); }}>Terminer</button></div>`}
  <//>`;
}

function ItemRedaction({ it, cle, fini }) {
  const { prog, setProg } = useAL();
  const brouillons = prog.brouillons || {};
  const [txt, setTxt] = useState(brouillons[cle] || "");
  const [aide, setAide] = useState(false);
  const [v, setV] = useState(false);
  const [coche, setCoche] = useState({});
  useEffect(() => { const t = setTimeout(() => setProg((p) => ({ ...p, brouillons: { ...(p.brouillons || {}), [cle]: txt } })), 400); return () => clearTimeout(t); }, [txt]);
  const nb = it.criteres ? it.criteres.filter((_, k) => coche[k]).length : 0;
  useEffect(() => { if (v && it.criteres && nb === it.criteres.length) fini(true); }, [nb, v]);
  return html`<${Fragment}>
    ${it.aide && it.aide.length ? html`<div>${!aide ? html`<button className="btn flat" onClick=${() => setAide(true)}>Besoin d’un coup de pouce ?</button>`
      : html`<div className="box"><b className="small">Coup de pouce</b><ul className="small">${it.aide.map((a, k) => html`<li key=${k}><${Rich} s=${a} /></li>`)}</ul></div>`}</div>` : null}
    <textarea className="input" value=${txt} onInput=${(e) => setTxt(e.target.value)} placeholder="Écris ta réponse ici (elle est gardée dans ce navigateur)…" aria-label="Ta réponse"></textarea>
    ${!v ? html`<button className="btn primary" style=${{ alignSelf: "flex-start" }} onClick=${() => setV(true)}>Voir la correction</button>`
      : html`<div className="fb info"><div className="h">Exemple de réponse</div><div><${Rich} s=${it.modele} /></div></div>
        ${it.criteres ? html`<div className="box stack"><b className="small">Je vérifie ma réponse (${nb} / ${it.criteres.length})</b>
          ${it.criteres.map((c, k) => html`<label key=${k} className="check"><input type="checkbox" checked=${!!coche[k]} onChange=${(e) => setCoche({ ...coche, [k]: e.target.checked })} /><span><${Rich} s=${c} /></span></label>`)}</div>` : null}
        <button className="btn flat" style=${{ alignSelf: "flex-start" }} onClick=${() => setV(false)}>Masquer la correction</button>`}
  <//>`;
}

/* ---------- Onglet L’épreuve ---------- */
function Oral() {
  const { data, prog, setProg } = useAL();
  const E = CONFIG.epreuve || {};
  const coche = prog.checklist || {};
  const entree = tousLesTextes().find((t) => t.id === data.id);
  return html`<div className="pane-body"><div className="doc">
    <h2>${E.titre || "L’épreuve orale"}</h2>
    ${E.intro ? html`<p className="lead"><${Rich} s=${E.intro} /></p>` : null}
    ${E.bareme ? html`<div className="tbl-wrap"><table className="tbl oral-table"><thead><tr><th>Partie</th><th>Ce qui est évalué</th><th>Durée conseillée</th><th>Points</th></tr></thead>
      <tbody>${E.bareme.map((b, k) => html`<tr key=${k}><td data-l="Partie"><b>${b.partie}</b></td><td data-l="Ce qui est évalué"><${Rich} s=${b.quoi} /></td><td data-l="Durée conseillée">${b.duree}</td><td data-l="Points"><b>${b.points}</b></td></tr>`)}</tbody></table></div>` : null}
    ${E.criteres ? html`<h3>Ce que l’examinateur attend dans l’explication</h3><ul>${E.criteres.map((c, k) => html`<li key=${k}><${Rich} s=${c} /></li>`)}</ul>` : null}
    ${E.checklist ? html`<h3>Ma liste avant de passer · ${data.titre}</h3>
      <div className="box stack">${E.checklist.map((c, k) => html`<label key=${k} className="check"><input type="checkbox" checked=${!!coche[k]} onChange=${(e) => setProg((p) => ({ ...p, checklist: { ...(p.checklist || {}), [k]: e.target.checked } }))} /><span><${Rich} s=${c} /></span></label>`)}</div>` : null}
    ${E.source ? html`<p className="muted small"><${Rich} s=${E.source} /></p>` : null}
    ${entree && entree.fiche ? html`<a className="btn" style=${{ alignSelf: "flex-start" }} href=${entree.fiche} download><${Ico} n="dl"/> Télécharger la fiche complète (Markdown)</a>` : null}
  </div></div>`;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
})();
