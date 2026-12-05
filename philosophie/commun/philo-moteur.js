/* Cours de philosophie — moteur commun (React 18 + htm).
   Chaque page de notion définit window.NOTION, puis charge ce fichier.
   Les données partagées : window.GLOSSAIRE (philo-glossaire.js) et window.PHILOSOPHES (philo-philosophes.js).
   Balises dans les textes : {g:id|mot} = mot du glossaire ; {p:id|Nom} = philosophe ; **gras** ; *italique*. */
(function () {
'use strict';
const { useState, useEffect, useMemo, useRef, useCallback, createContext, useContext } = React;
function h(type, props, ...children) { if (props && 'class' in props) { props = Object.assign({}, props, { className: props.class }); delete props.class; } return React.createElement(type, props, ...children); }
const html = htm.bind(h);
const N = window.NOTION;
const G = window.GLOSSAIRE || {};
const P = window.PHILOSOPHES || {};
const KEY = 'philo-' + N.id + '-';

/* ---------- Stockage local (protégé) ---------- */
function load(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function useStored(k, d) {
  const [v, setV] = useState(() => load(k, d));
  const set = useCallback(x => { setV(prev => { const n = typeof x === 'function' ? x(prev) : x; save(k, n); return n; }); }, [k]);
  return [v, set];
}
function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

/* ---------- Texte brut (pour la voix) ---------- */
function plain(t) {
  if (t == null) return '';
  if (Array.isArray(t)) return t.map(plain).join(' ');
  return String(t).replace(/\{[gp]:[^|}]+\|([^}]+)\}/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/<[^>]+>/g, ' ');
}

/* ---------- Synthèse vocale ---------- */
const TTS = (function () {
  const ok = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  let voices = [];
  const listeners = new Set();
  let speakingId = null;
  function score(v) {
    const n = (v.name || '') + ' ' + (v.voiceURI || '');
    let s = 0;
    if (/natural|neural|online/i.test(n)) s += 100;
    if (/google/i.test(n)) s += 60;
    if (/premium|enhanced|amélie|amelie|thomas|audrey|aurélie|aurelie|marie|denise|henri|vivienne|eloise|remy|rémy|daniel|julie|paul|hortense/i.test(n)) s += 35;
    if (/compact|espeak|e-speak/i.test(n)) s -= 50;
    if ((v.lang || '').toLowerCase().replace('_', '-') === 'fr-fr') s += 12; else s += 5;
    if (v.localService === false) s += 3;
    return s;
  }
  function refresh() {
    if (!ok) return;
    voices = (speechSynthesis.getVoices() || []).filter(v => (v.lang || '').toLowerCase().startsWith('fr')).sort((a, b) => score(b) - score(a));
    listeners.forEach(f => f());
  }
  if (ok) { refresh(); speechSynthesis.onvoiceschanged = refresh; setTimeout(refresh, 400); setTimeout(refresh, 1500); }
  function chunks(text) {
    const parts = plain(text).replace(/\s+/g, ' ').trim().match(/[^.!?;:]+[.!?;:]*|[.!?;:]+/g) || [];
    const out = []; let cur = '';
    parts.forEach(p => { if ((cur + p).length > 220 && cur) { out.push(cur.trim()); cur = p; } else cur += p; });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function stop() { if (!ok) return; speechSynthesis.cancel(); speakingId = null; listeners.forEach(f => f()); }
  function speak(text, id) {
    if (!ok) return;
    speechSynthesis.cancel();
    const prefs = load('philo-voix', {});
    const v = voices.find(x => x.voiceURI === prefs.uri) || voices[0];
    const list = chunks(text);
    speakingId = id || 'x';
    listeners.forEach(f => f());
    list.forEach((c, i) => {
      const u = new SpeechSynthesisUtterance(c);
      u.lang = (v && v.lang) || 'fr-FR'; if (v) u.voice = v;
      u.rate = prefs.rate || 0.95; u.pitch = 1;
      if (i === list.length - 1) u.onend = () => { if (speakingId === (id || 'x')) { speakingId = null; listeners.forEach(f => f()); } };
      speechSynthesis.speak(u);
    });
  }
  return { ok, voices: () => voices, speak, stop, speaking: () => speakingId, on: f => { listeners.add(f); return () => listeners.delete(f); }, refresh };
})();
function useTTS() { const [, setT] = useState(0); useEffect(() => TTS.on(() => setT(t => t + 1)), []); return TTS; }

/* ---------- Icônes ---------- */
const ICON = {
  home: 'M3 11 12 4l9 7M5 9.5V20h5v-6h4v6h5V9.5',
  door: 'M5 21V4h10v17M15 6h4v15M11 12h.01',
  key: 'M14 7a4 4 0 1 1-3.5 6.1L4 19.5V21h3v-2h2v-2h2l1.4-1.4A4 4 0 0 1 14 7z',
  seg: 'M6 4h12v16H6zM9 8h6M9 12h6M9 16h4',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  img: 'M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4M15 9h.01',
  book: 'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  check: 'M4 12l5 5L20 6',
  quiz: 'M9.1 9a3 3 0 1 1 4.4 2.6c-.9.5-1.5 1.2-1.5 2.4M12 18h.01M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0',
  brain: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4.5A2.5 2.5 0 0 0 9 4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1',
  talk: 'M4 5h16v11H9l-5 4z',
  pen: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  steps: 'M4 20h4v-4h4v-4h4V8h4',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  form: 'M5 3h14v18H5zM8 7h8M8 11h8M8 15h5',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.8-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.8H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  speaker: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
  stop: 'M6 6h12v12H6z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  x: 'M6 6l12 12M18 6 6 18',
  left: 'M14.5 6l-6 6 6 6', right: 'M9.5 6l6 6-6 6',
  dl: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  copy: 'M8 8h11v13H8zM5 16V3h11',
  redo: 'M4.5 12a7.5 7.5 0 1 0 2.3-5.4M4.5 4v4h4'
};
function Icon({ n }) { return html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${ICON[n] || ''}/></svg>`; }

/* ---------- Contexte : ouvrir glossaire / philosophe / toast ---------- */
const Ctx = createContext(null);

function Rich({ t }) {
  const ctx = useContext(Ctx);
  if (t == null) return null;
  if (Array.isArray(t)) return t.map((x, i) => html`<${React.Fragment} key=${i}><${Rich} t=${x}/>${i < t.length - 1 ? ' ' : ''}<//>`);
  const s = String(t);
  const re = /\{([gp]):([^|}]+)\|([^}]+)\}|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  const out = []; let last = 0, m, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1] === 'g') {
      const id = m[2];
      out.push(G[id] ? html`<button key=${k++} class="term" onClick=${() => ctx.openTerm(id)} title="Voir la définition">${m[3]}</button>` : m[3]);
    } else if (m[1] === 'p') {
      const id = m[2];
      out.push(P[id] ? html`<button key=${k++} class="philo" onClick=${() => ctx.openPhilo(id)} title="Voir la fiche du philosophe">${m[3]}</button>` : m[3]);
    } else if (m[4]) out.push(html`<b key=${k++}>${m[4]}</b>`);
    else if (m[5]) out.push(html`<i key=${k++}>${m[5]}</i>`);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
function Paras({ t }) { const a = Array.isArray(t) ? t : [t]; return a.map((x, i) => html`<p key=${i}><${Rich} t=${x}/></p>`); }

function Speak({ text, id, label }) {
  const tts = useTTS();
  if (!tts.ok) return null;
  const on = tts.speaking() === id;
  return html`<button class=${'btn small' + (on ? ' speak-on' : '')} onClick=${() => on ? tts.stop() : tts.speak(text, id)} title=${on ? 'Arrêter la lecture' : 'Écouter ce texte'}>
    <${Icon} n=${on ? 'stop' : 'speaker'}/>${on ? 'Arrêter' : (label || 'Écouter')}</button>`;
}

const BOX = { def: 'Définition', ten: 'Tension', aut: 'Auteur', ex: 'Exemple', pie: 'Piège', rep: 'Mot-repère', ret: 'À retenir' };
function Box({ type, titre, texte, children }) {
  return html`<div class=${'box ' + type}>
    <span class="tag">${BOX[type]}</span>${titre ? html`<h4><${Rich} t=${titre}/></h4>` : null}
    ${texte ? html`<${Paras} t=${texte}/>` : null}${children}</div>`;
}

/* ---------- Schéma + texte explicatif (double codage) ---------- */
function Schema({ s, id }) {
  if (!s) return null;
  const txt = [s.titre, plain(s.explication), s.memo ? 'À mémoriser : ' + plain(s.memo) : ''].join('. ');
  return html`<figure class="schema" style=${{ margin: 0 }}>
    <div class="spread"><h3>${s.titre}</h3><${Speak} text=${txt} id=${'sch-' + id}/></div>
    <div class="svgbox" dangerouslySetInnerHTML=${{ __html: s.svg }} role="img" aria-label=${s.titre}></div>
    <figcaption class="schema-expl">
      <h4>Lire le schéma</h4>
      <${Paras} t=${s.explication}/>
      ${s.memo ? html`<div class="memo"><b>À mémoriser</b><ul>${s.memo.map((m, i) => html`<li key=${i}><${Rich} t=${m}/></li>`)}</ul></div>` : null}
    </figcaption></figure>`;
}

/* ---------- Fenêtres : glossaire et philosophe ---------- */
function Pop({ titre, onClose, speakText, speakId, children }) {
  useEffect(() => { const f = e => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, [onClose]);
  return html`<div class="pop-scrim" onClick=${e => { if (e.target === e.currentTarget) onClose(); }}>
    <div class="pop" role="dialog" aria-modal="true" aria-label=${titre}>
      <div class="pop-head"><h2>${titre}</h2>${speakText ? html`<${Speak} text=${speakText} id=${speakId}/>` : null}
        <button class="btn flat small" onClick=${onClose} aria-label="Fermer"><${Icon} n="x"/></button></div>
      <div class="pop-body">${children}</div></div></div>`;
}
function TermBody({ id }) {
  const g = G[id]; if (!g) return null;
  return html`<div class="box def"><span class="tag">Définition simple</span><p><${Rich} t=${g.def}/></p></div>
    <div class="box ex"><span class="tag">Exemples d'utilisation en philosophie</span><ul>${g.exemples.map((e, i) => html`<li key=${i}><${Rich} t=${e}/></li>`)}</ul></div>
    ${g.attention ? html`<div class="box pie"><span class="tag">Ne pas confondre</span><p><${Rich} t=${g.attention}/></p></div>` : null}`;
}
function termText(id) { const g = G[id]; return g ? `${g.terme}. ${plain(g.def)} Exemples : ${plain(g.exemples)}${g.attention ? ' Ne pas confondre : ' + plain(g.attention) : ''}` : ''; }
function PhiloBody({ id }) {
  const p = P[id]; if (!p) return null;
  const mine = (p.oeuvres || []).filter(o => !o.notions || o.notions.includes(N.id));
  const others = (p.oeuvres || []).filter(o => o.notions && !o.notions.includes(N.id));
  return html`<p class="kicker">${p.dates} · ${p.periode}${p.horsListe ? ' · auteur hors de la liste officielle du programme' : ''}</p>
    <p><${Rich} t=${p.bio}/></p>
    <div class="box aut"><span class="tag">Idées fondamentales</span><ul>${p.idees.map((x, i) => html`<li key=${i}><${Rich} t=${x}/></li>`)}</ul></div>
    ${p.notion && p.notion[N.id] ? html`<div class="box rep"><span class="tag">Pour la notion « ${N.titre.toLowerCase()} »</span><p><${Rich} t=${p.notion[N.id]}/></p></div>` : null}
    <div><h4>Œuvres à connaître</h4><ul>${mine.concat(others).map((o, i) => html`<li key=${i}><i>${o.titre}</i> (${o.date})${o.note ? html` : <${Rich} t=${o.note}/>` : null}</li>`)}</ul></div>`;
}
function philoText(id) { const p = P[id]; return p ? `${p.nom}, ${p.dates}. ${plain(p.bio)} Idées fondamentales : ${plain(p.idees)}. ${p.notion && p.notion[N.id] ? plain(p.notion[N.id]) : ''} Œuvres : ${(p.oeuvres || []).map(o => o.titre + ', ' + o.date).join(' ; ')}.` : ''; }

/* ---------- Pages du cours ---------- */
function Legend() {
  return html`<div class="legend">${Object.entries(BOX).map(([k, v]) => html`<span key=${k} style=${{ borderColor: { def: 'var(--accent)', ten: 'var(--neu)', aut: 'var(--pos)', ex: 'var(--violet)', pie: 'var(--neg)', rep: 'var(--teal)', ret: 'var(--muted)' }[k] }}>${v}</span>`)}</div>`;
}
function Accueil({ go, done }) {
  const nSeg = N.segments.length, nDone = N.segments.filter(s => done[s.id]).length;
  return html`<div class="page">
    <div><p class="muted small">Philosophie · Terminale générale · ${N.perspective}</p><h1>${N.titre}</h1></div>
    <p class="question">${N.entree.question}</p>
    <p class="lead">${N.accroche}</p>
    <div class="card alt"><h3>Ton parcours, en six étapes</h3>
      <ol>
        <li><b>Avant le cours</b> : la fiche d'entrée et les mots-repères (15 minutes). Tu découvres le vocabulaire <i>avant</i> les problèmes.</li>
        <li><b>Le cours</b> : ${nSeg} segments. Un segment = un seul problème. Lis le schéma et son texte ensemble.</li>
        <li><b>Les outils</b> : glossaire, philosophes, galerie des schémas. Tu y reviens quand tu en as besoin.</li>
        <li><b>Vérifier</b> : quiz et questions de restitution. Réponds de mémoire avant de regarder la réponse.</li>
        <li><b>Argumenter</b> : des questions ouvertes pour apprendre à défendre une idée.</li>
        <li><b>La dissertation</b> : méthode, exemples résolus, exercices de plus en plus difficiles, puis ta propre dissertation.</li>
      </ol>
      <div class="progress" aria-label="Progression"><div style=${{ width: (100 * nDone / nSeg) + '%' }}></div></div>
      <p class="small muted">${nDone} segment${nDone > 1 ? 's' : ''} sur ${nSeg} marqué${nDone > 1 ? 's' : ''} comme compris.</p>
      <div class="row"><button class="btn primary" onClick=${() => go('entree')}>Commencer par la fiche d'entrée</button>
        <button class="btn" onClick=${() => go('seg-' + (N.segments.find(s => !done[s.id]) || N.segments[0]).id)}>Reprendre le cours</button></div></div>
    <div class="card"><h3>Comment lire ce cours</h3>
      <p>Chaque type d'information a toujours la même couleur. Tu sais tout de suite ce que tu lis.</p><${Legend}/>
      <p>Les mots <button class="term" onClick=${() => {}} tabIndex="-1">soulignés en pointillés</button> sont dans le glossaire : clique dessus pour voir leur définition et des exemples. Les noms de <span class="philo" style=${{ cursor: 'default' }}>philosophes en vert</span> ouvrent leur fiche.</p>
      <p>Le bouton <b>Écouter</b> lit le texte à voix haute. Tu peux choisir la voix et la vitesse dans <b>Réglages</b>.</p></div>
    ${N.sources ? html`<details class="fold"><summary>Sources de ce cours</summary><div><ul>${N.sources.map((s, i) => html`<li key=${i}><${Rich} t=${s}/></li>`)}</ul></div></details>` : null}
  </div>`;
}
function Entree({ go }) {
  const e = N.entree;
  return html`<div class="page">
    <div class="spread"><h1>Fiche d'entrée</h1><${Speak} text=${[e.question, plain(e.definition), (e.sens || []).map(s => s.titre + ' : ' + plain(s.texte)).join('. ')].join('. ')} id="entree"/></div>
    <p class="question">${e.question}</p>
    <p class="oneline">C'est la question qui guide tout le cours. Chaque segment y répond sous un angle différent.</p>
    <${Box} type="def" titre="Définition minimale" texte=${e.definition}/>
    ${e.sens ? html`<div class="grid2">${e.sens.map((s, i) => html`<div class="card" key=${i}><h3>${s.titre}</h3><${Paras} t=${s.texte}/></div>`)}</div>` : null}
    <${Schema} s=${e.schema} id="entree"/>
    ${e.piege ? html`<${Box} type="pie" texte=${e.piege}/>` : null}
    ${e.activation ? html`<details class="fold"><summary>Active ce que tu sais déjà (2 minutes, sans regarder la suite)</summary><div><ol>${e.activation.map((a, i) => html`<li key=${i}><${Rich} t=${a}/></li>`)}</ol><p class="small muted">Garde tes réponses : tu les compareras à la fin du cours.</p></div></details>` : null}
    <div class="row"><button class="btn primary" onClick=${() => go('reperes')}>Suite : les mots-repères</button></div>
  </div>`;
}
function Reperes({ go }) {
  return html`<div class="page">
    <h1>Les mots-repères utiles</h1>
    <p class="lead">Les mots-repères sont des couples de mots du programme officiel. Ce ne sont pas des définitions à réciter : ce sont des <b>outils pour construire une tension</b> dans un sujet.</p>
    ${N.reperes.map((r, i) => html`<div class="box rep" key=${i}>
      <div class="spread"><span class="tag">Mot-repère · ${r.nom}</span><${Speak} text=${r.nom + '. ' + plain(r.distinction) + ' Dans un sujet : ' + plain(r.usage)} id=${'rep' + i}/></div>
      <p><${Rich} t=${r.distinction}/></p><p><b>Dans un sujet sur ${N.titre.toLowerCase()} :</b> <${Rich} t=${r.usage}/></p></div>`)}
    <div class="row"><button class="btn primary" onClick=${() => go('seg-' + N.segments[0].id)}>Commencer le cours</button></div>
  </div>`;
}
function Segment({ s, i, go, done, setDone }) {
  const next = N.segments[i + 1];
  const all = [s.titre, s.question, plain(s.resume), (s.blocs || []).map(b => (BOX[b.type] || '') + ' ' + (b.titre ? plain(b.titre) : '') + '. ' + plain(b.texte)).join('. '), 'À retenir : ' + plain(s.retenir)].join('. ');
  return html`<div class="page">
    <div class="spread"><p class="muted small">Segment ${i + 1} sur ${N.segments.length}</p><${Speak} text=${all} id=${'seg' + s.id} label="Écouter le segment"/></div>
    <h1>${s.titre}</h1>
    <p class="question">${s.question}</p>
    <p class="oneline"><b>En une phrase :</b> <${Rich} t=${s.resume}/></p>
    ${(s.blocs || []).map((b, k) => b.type === 'txt' ? html`<div key=${k}><${Paras} t=${b.texte}/></div>` :
      b.type === 'schema' ? html`<${Schema} key=${k} s=${N.schemas[b.ref]} id=${b.ref}/>` :
      html`<${Box} key=${k} type=${b.type} titre=${b.titre} texte=${b.texte}/>`)}
    ${s.reperes ? html`<${Box} type="rep" titre="Les mots-repères utilisés dans ce segment"><p>${s.reperes.map((r, k) => html`<span class="chip" key=${k}>${r}</span>`)}</p><//>` : null}
    <${Box} type="ret" texte=${s.retenir}/>
    <div class="row">
      <button class=${'btn' + (done[s.id] ? '' : ' primary')} onClick=${() => setDone(d => ({ ...d, [s.id]: !d[s.id] }))}><${Icon} n="check"/>${done[s.id] ? 'Compris (cliquer pour annuler)' : "J'ai compris ce segment"}</button>
      ${next ? html`<button class="btn" onClick=${() => go('seg-' + next.id)}>Segment suivant <${Icon} n="right"/></button>` : html`<button class="btn" onClick=${() => go('tensions')}>La carte des tensions <${Icon} n="right"/></button>`}
    </div></div>`;
}
function Tensions({ go }) {
  return html`<div class="page"><h1>La carte des tensions</h1>
    <p class="lead">Une seule image pour réviser toute la notion. Chaque ligne est une tension : un problème qui peut structurer une dissertation.</p>
    <${Schema} s=${N.schemas[N.carte]} id=${N.carte}/>
    ${N.tensions ? html`<table class="t"><thead><tr><th>Tension</th><th>Pôle 1</th><th>Pôle 2</th><th>Pour la dépasser</th></tr></thead><tbody>
      ${N.tensions.map((t, i) => html`<tr key=${i}><td><b>${t.nom}</b></td><td><${Rich} t=${t.a}/></td><td><${Rich} t=${t.b}/></td><td><${Rich} t=${t.depasser}/></td></tr>`)}</tbody></table>` : null}
    <div class="row"><button class="btn primary" onClick=${() => go('quiz')}>Vérifier avec le quiz</button></div></div>`;
}
function Galerie() {
  const ids = Object.keys(N.schemas);
  return html`<div class="page"><h1>Galerie des schémas</h1>
    <p class="lead">Tous les schémas de la notion, avec leur texte. Pour réviser : regarde d'abord le schéma seul, essaie de l'expliquer à voix haute, puis lis le texte pour vérifier.</p>
    ${ids.map(id => html`<${Schema} key=${id} s=${N.schemas[id]} id=${id}/>`)}</div>`;
}
function Glossaire() {
  const ctx = useContext(Ctx);
  const [q, setQ] = useState(''); const [tous, setTous] = useState(false);
  const ids = Object.keys(G).filter(id => tous || (G[id].notions || []).includes(N.id)).sort((a, b) => G[a].terme.localeCompare(G[b].terme, 'fr'));
  const f = q.trim().toLowerCase();
  const list = ids.filter(id => !f || G[id].terme.toLowerCase().includes(f) || plain(G[id].def).toLowerCase().includes(f));
  return html`<div class="page"><h1>Glossaire</h1>
    <p class="lead">Les mots difficiles du cours, expliqués simplement, avec des exemples d'utilisation en philosophie. Clique sur un mot pour l'ouvrir.</p>
    <div class="row"><input type="text" class="search" placeholder="Chercher un mot…" value=${q} onInput=${e => setQ(e.target.value)} aria-label="Chercher un mot"/>
      <button class=${'pill' + (!tous ? ' on' : '')} onClick=${() => setTous(false)}>Mots de cette notion</button>
      <button class=${'pill' + (tous ? ' on' : '')} onClick=${() => setTous(true)}>Tous les mots (4 notions)</button></div>
    <p class="small muted">${list.length} mot${list.length > 1 ? 's' : ''}</p>
    <div class="grid2">${list.map(id => html`<button key=${id} class="tile" onClick=${() => ctx.openTerm(id)}><b>${G[id].terme}</b><span class="small"><${Rich} t=${G[id].def}/></span></button>`)}</div></div>`;
}
function Philosophes() {
  const ctx = useContext(Ctx);
  const [tous, setTous] = useState(false);
  const ids = Object.keys(P).filter(id => tous || (P[id].notions || []).includes(N.id)).sort((a, b) => (P[a].ordre || 0) - (P[b].ordre || 0));
  return html`<div class="page"><h1>Les philosophes</h1>
    <p class="lead">Clique sur un philosophe : sa biographie courte, ses idées fondamentales et les œuvres à connaître s'affichent. Ils sont rangés par ordre chronologique.</p>
    <div class="row"><button class=${'pill' + (!tous ? ' on' : '')} onClick=${() => setTous(false)}>Pour cette notion</button>
      <button class=${'pill' + (tous ? ' on' : '')} onClick=${() => setTous(true)}>Tous (4 notions)</button></div>
    <div class="grid2">${ids.map(id => html`<button key=${id} class="tile" onClick=${() => ctx.openPhilo(id)}>
      <b>${P[id].nom}</b><span class="small muted">${P[id].dates} · ${P[id].periode}${P[id].horsListe ? ' · hors liste' : ''}</span>
      <span class="small">${P[id].notion && P[id].notion[N.id] ? plain(P[id].notion[N.id]).slice(0, 150) + (plain(P[id].notion[N.id]).length > 150 ? '…' : '') : plain(P[id].idees[0])}</span></button>`)}</div></div>`;
}

/* ---------- Quiz ---------- */
const CATS = { notion: 'La notion', reperes: 'Mots-repères', tensions: 'Tensions', auteurs: 'Auteurs et œuvres', glossaire: 'Vocabulaire' };
function autoQuestions() {
  const out = [];
  const gids = Object.keys(G).filter(id => (G[id].notions || []).includes(N.id));
  gids.forEach(id => {
    const others = shuffle(gids.filter(x => x !== id)).slice(0, 3);
    if (others.length < 3) return;
    const choix = shuffle([id].concat(others));
    out.push({ cat: 'glossaire', auto: true, q: 'Quel mot correspond à cette définition ? « ' + plain(G[id].def) + ' »', choix: choix.map(c => G[c].terme), ok: choix.indexOf(id), exp: G[id].terme + ' : ' + plain(G[id].def) });
  });
  const pids = Object.keys(P).filter(id => (P[id].notions || []).includes(N.id));
  pids.forEach(id => {
    const o = (P[id].oeuvres || []).find(x => !x.notions || x.notions.includes(N.id)); if (!o) return;
    const others = shuffle(pids.filter(x => x !== id)).slice(0, 3); if (others.length < 3) return;
    const choix = shuffle([id].concat(others));
    out.push({ cat: 'auteurs', auto: true, q: 'Qui a écrit « ' + o.titre + ' » (' + o.date + ') ?', choix: choix.map(c => P[c].nom), ok: choix.indexOf(id), exp: P[id].nom + ' a écrit ' + o.titre + '. ' + (o.note ? plain(o.note) : '') });
  });
  return out;
}
function Quiz() {
  const bank = useMemo(() => N.quiz.concat(autoQuestions()), []);
  const [cats, setCats] = useState(Object.keys(CATS));
  const [run, setRun] = useState(null);
  const [best, setBest] = useStored(KEY + 'quiz-best', 0);
  const pool = bank.filter(q => cats.includes(q.cat));
  function start(n) {
    const qs = shuffle(pool).slice(0, n).map(q => { const order = shuffle(q.choix.map((c, i) => i)); return { ...q, choix: order.map(i => q.choix[i]), ok: order.indexOf(q.ok) }; });
    setRun({ qs, i: 0, pick: null, score: 0, wrong: [] });
  }
  if (!run) return html`<div class="page"><h1>Quiz</h1>
    <p class="lead">Vérifie ta compréhension et ta mémoire. Choisis les thèmes, puis lance une série. Après chaque réponse, une explication s'affiche.</p>
    <div class="card"><h3>Thèmes</h3><div class="row">${Object.entries(CATS).map(([k, v]) => html`<button key=${k} class=${'pill' + (cats.includes(k) ? ' on' : '')} onClick=${() => setCats(c => c.includes(k) ? c.filter(x => x !== k) : c.concat(k))}>${v} (${bank.filter(q => q.cat === k).length})</button>`)}</div>
      <p class="small muted">${pool.length} questions disponibles. Meilleur score : ${best} %.</p>
      <div class="row"><button class="btn primary" disabled=${pool.length === 0} onClick=${() => start(10)}>Série de 10 questions</button>
        <button class="btn" disabled=${pool.length === 0} onClick=${() => start(pool.length)}>Toutes les questions (${pool.length})</button></div></div></div>`;
  const { qs, i, pick } = run;
  if (i >= qs.length) {
    const pct = Math.round(100 * run.score / qs.length);
    if (pct > best) setTimeout(() => setBest(pct), 0);
    return html`<div class="page"><h1>Résultat</h1><p class="score">${run.score} / ${qs.length} (${pct} %)</p>
      <p>${pct >= 80 ? 'Très bien : tu maîtrises ces points. Refais ce quiz dans quelques jours pour ancrer tes connaissances.' : pct >= 50 ? 'C’est un bon début. Relis les explications des erreurs ci-dessous, puis refais une série.' : 'Reprends les segments du cours concernés, puis recommence. Se tromper aujourd’hui aide à mieux retenir demain.'}</p>
      ${run.wrong.length ? html`<div class="card"><h3>À revoir</h3>${run.wrong.map((w, k) => html`<div key=${k} class="box pie"><p><b><${Rich} t=${w.q}/></b></p><p>Bonne réponse : <${Rich} t=${w.choix[w.ok]}/></p><p class="small"><${Rich} t=${w.exp}/></p></div>`)}</div>` : null}
      <div class="row"><button class="btn primary" onClick=${() => start(10)}>Nouvelle série</button><button class="btn" onClick=${() => setRun(null)}>Changer de thèmes</button></div></div>`;
  }
  const q = qs[i];
  function answer(k) { if (pick !== null) return; const good = k === q.ok; setRun(r => ({ ...r, pick: k, score: r.score + (good ? 1 : 0), wrong: good ? r.wrong : r.wrong.concat(q) })); }
  return html`<div class="page">
    <div class="spread"><span class="pill">${CATS[q.cat]}</span><span class="small muted">Question ${i + 1} / ${qs.length} · ${run.score} bonne${run.score > 1 ? 's' : ''} réponse${run.score > 1 ? 's' : ''}</span></div>
    <div class="progress"><div style=${{ width: (100 * i / qs.length) + '%' }}></div></div>
    <div class="spread"><h2><${Rich} t=${q.q}/></h2><${Speak} text=${plain(q.q) + '. ' + q.choix.map((c, k) => 'Réponse ' + 'ABCD'[k] + ' : ' + plain(c)).join('. ')} id=${'q' + i}/></div>
    <div class="choices">${q.choix.map((c, k) => html`<button key=${k} class=${'choice' + (pick !== null && k === q.ok ? ' ok' : '') + (pick === k && k !== q.ok ? ' ko' : '')} disabled=${pick !== null} onClick=${() => answer(k)}><span class="k">${'ABCD'[k]}</span><span><${Rich} t=${c}/></span></button>`)}</div>
    ${pick !== null ? html`<div class=${'feedback ' + (pick === q.ok ? 'ok' : 'ko')}><p><b>${pick === q.ok ? 'Bonne réponse.' : 'Pas tout à fait.'}</b> <${Rich} t=${q.exp}/></p></div>
      <div class="row"><button class="btn primary" onClick=${() => setRun(r => ({ ...r, i: r.i + 1, pick: null }))}>${i + 1 < qs.length ? 'Question suivante' : 'Voir le résultat'}</button></div>` : null}
  </div>`;
}

/* ---------- Restitution ---------- */
function Restitution() {
  const [st, setSt] = useStored(KEY + 'restit', {});
  const [open, setOpen] = useState({});
  const [filtre, setFiltre] = useState('tout');
  const items = N.restitution.map((r, i) => ({ ...r, i })).filter(r => filtre === 'tout' || (filtre === 'revoir' ? st[r.i] !== 'ok' : st[r.i] === 'ok'));
  const nOk = N.restitution.filter((r, i) => st[i] === 'ok').length;
  return html`<div class="page"><h1>Questions de restitution</h1>
    <p class="lead">Réponds <b>de mémoire</b>, à voix haute ou par écrit, puis affiche la réponse attendue. Sois honnête : marque « Je savais » seulement si ta réponse contenait l'essentiel.</p>
    <div class="row"><button class=${'pill' + (filtre === 'tout' ? ' on' : '')} onClick=${() => setFiltre('tout')}>Toutes (${N.restitution.length})</button>
      <button class=${'pill' + (filtre === 'revoir' ? ' on' : '')} onClick=${() => setFiltre('revoir')}>À revoir (${N.restitution.length - nOk})</button>
      <button class=${'pill' + (filtre === 'ok' ? ' on' : '')} onClick=${() => setFiltre('ok')}>Je savais (${nOk})</button></div>
    ${items.map(r => html`<div class="card" key=${r.i}>
      <div class="spread"><h3>${r.i + 1}. <${Rich} t=${r.q}/></h3>${st[r.i] === 'ok' ? html`<span class="pill on">Je savais</span>` : st[r.i] === 'ko' ? html`<span class="pill">À revoir</span>` : null}</div>
      ${open[r.i] ? html`<div class="box def"><span class="tag">Réponse attendue</span><${Paras} t=${r.r}/></div>
        <div class="row"><button class="btn small" onClick=${() => setSt(s => ({ ...s, [r.i]: 'ok' }))}><${Icon} n="check"/>Je savais</button>
        <button class="btn small" onClick=${() => setSt(s => ({ ...s, [r.i]: 'ko' }))}>À revoir</button><${Speak} text=${plain(r.r)} id=${'rr' + r.i}/></div>` :
        html`<div class="row"><button class="btn small" onClick=${() => setOpen(o => ({ ...o, [r.i]: true }))}>Afficher la réponse</button></div>`}
    </div>`)}</div>`;
}

/* ---------- Argumenter ---------- */
function Ouvertes() {
  const [rep, setRep] = useStored(KEY + 'ouvertes', {});
  return html`<div class="page"><h1>Argumenter</h1>
    <p class="lead">Ces questions n'ont pas une seule bonne réponse. Elles t'entraînent à <b>défendre une idée</b> avec un argument, une explication, une référence et un exemple. C'est la brique de base de la dissertation.</p>
    <${Box} type="def" titre="Le paragraphe argumenté en cinq temps">
      <p><b>1. L'idée</b> : ce que tu affirmes, en une phrase. <b>2. L'explication</b> : pourquoi c'est vrai (« En effet… »). <b>3. La référence</b> : un philosophe qui t'aide (« Comme le montre… »). <b>4. L'exemple</b> : un cas concret (« Par exemple… »). <b>5. Le bilan</b> : ce que cela répond à la question (« Ainsi… »).</p><//>
    ${N.ouvertes.map((o, i) => html`<div class="card" key=${i}>
      <h3>${i + 1}. <${Rich} t=${o.q}/></h3>
      <details class="fold"><summary>Pistes pour réfléchir</summary><div><ul>${o.pistes.map((p, k) => html`<li key=${k}><${Rich} t=${p}/></li>`)}</ul></div></details>
      <label class="fld">Ma réponse argumentée<span class="hint">Elle est enregistrée sur cet appareil.</span>
        <textarea rows="5" value=${rep[i] || ''} onInput=${e => { const v = e.target.value; setRep(r => ({ ...r, [i]: v })); }} placeholder="Je pense que… En effet… Comme le montre… Par exemple… Ainsi…"></textarea></label>
      <details class="fold"><summary>Voir un exemple de paragraphe argumenté</summary><div><${Paras} t=${o.exemple}/><div class="row"><${Speak} text=${plain(o.exemple)} id=${'ex' + i}/></div></div></details>
    </div>`)}</div>`;
}

/* ---------- Dissertation ---------- */
const METHODE = [
  { t: 'Analyser le sujet', d: ['Lis le sujet lentement. Souligne chaque mot important. Pour chaque mot, écris **deux ou trois sens possibles**. Les petits mots comptent aussi : « peut-on », « faut-il », « seulement », « toujours ».', 'Repère le **mot-repère** du programme qui peut t’aider (par exemple : croire / savoir).'], ex: 'Sujet : « La raison peut-elle tout expliquer ? » « Tout » : tous les faits de la nature ? aussi les sentiments, la foi, le sens de la vie ? « Expliquer » : donner la cause ? donner le sens ?' },
  { t: 'Trouver le paradoxe', d: ['Le sujet pose un problème parce que **deux réponses opposées semblent toutes les deux défendables**. Écris d’abord la réponse spontanée (l’opinion commune), puis l’objection qui la met en difficulté.'], ex: 'Réponse spontanée : oui, la science explique de plus en plus de choses. Objection : la raison ne peut pas démontrer ses propres principes, ni dire pourquoi la vie vaut d’être vécue.' },
  { t: 'Formuler la problématique', d: ['La problématique est **la question précise** à laquelle ta dissertation répond. Elle fait apparaître les deux pôles du paradoxe. Elle n’est pas une simple répétition du sujet.'], ex: 'La raison est-elle un pouvoir sans limite de rendre le réel intelligible, ou rencontre-t-elle des réalités qui lui échappent par nature ?' },
  { t: 'Construire le plan', d: ['Trois parties. **I** : la thèse la plus évidente, défendue sérieusement. **II** : ses limites, l’objection forte. **III** : une réponse qui dépasse l’opposition (une distinction, un changement de point de vue). Chaque partie contient deux ou trois paragraphes argumentés.'], ex: 'I. La raison explique le réel (science). II. Elle bute sur ses propres principes et sur le sens. III. Elle peut connaître ses limites et les respecter (Kant, Pascal).' },
  { t: 'Écrire un paragraphe argumenté', d: ['Une idée par paragraphe : **idée** (une phrase), **explication** (« En effet… »), **référence** (« Comme le montre… »), **exemple** (« Par exemple… »), **bilan** (« Ainsi… »).'], ex: 'La science moderne montre que la nature est rationnelle. En effet, elle trouve des lois qui permettent de prévoir. Comme le dit Galilée, le livre de la nature est écrit en langue mathématique. Par exemple, Le Verrier a calculé la position de Neptune avant de l’observer. Ainsi, la raison semble capable de tout expliquer dans la nature.' },
  { t: 'Rédiger l’introduction', d: ['Cinq temps : **l’accroche** (un exemple, une situation, une citation expliquée) ; **la définition** des termes ; **le paradoxe** ; **la problématique** ; **l’annonce du plan**.'], ex: 'Accroche concrète → définitions → « Pourtant… » → question → « Nous verrons d’abord…, puis…, enfin… ».' },
  { t: 'Faire les transitions', d: ['Entre deux parties : une phrase qui **résume** la partie finie, puis une phrase qui **annonce la limite** qui oblige à continuer.'], ex: 'Ainsi, la raison explique bien les phénomènes de la nature. Mais peut-elle justifier ses propres principes ?' },
  { t: 'Rédiger la conclusion', d: ['Trois temps : **le bilan** du chemin parcouru ; **la réponse nette** à la problématique (pas de « tout dépend ») ; **l’ouverture** vers une autre question ou une autre notion.'], ex: 'La raison n’explique pas tout, mais elle peut savoir ce qu’elle n’explique pas. Reste à savoir si la foi peut prendre le relais de la raison.' }
];
function Methode() {
  return html`<div class="page"><h1>La méthode de la dissertation</h1>
    <p class="lead">La dissertation de philosophie répond à une question par un raisonnement organisé. Voici les huit étapes, chacune avec un exemple sur la notion.</p>
    ${METHODE.map((m, i) => html`<div class="card" key=${i}><div class="spread"><h3>${i + 1}. ${m.t}</h3><${Speak} text=${m.t + '. ' + plain(m.d) + ' Exemple : ' + plain(m.ex)} id=${'m' + i}/></div>
      <${Paras} t=${m.d}/><${Box} type="ex" texte=${m.ex}/></div>`)}</div>`;
}
function Exemples() {
  const [k, setK] = useState(0);
  const e = N.dissertation.exemples[k];
  return html`<div class="page"><h1>Exemples résolus</h1>
    <p class="lead">Lis un exemple complet, lentement. Les notes en violet expliquent <b>pourquoi</b> chaque étape est faite ainsi. Avant d'ouvrir une partie, essaie de deviner ce qu'elle va contenir.</p>
    <div class="row">${N.dissertation.exemples.map((x, i) => html`<button key=${i} class=${'pill' + (i === k ? ' on' : '')} onClick=${() => setK(i)}>Exemple ${i + 1}</button>`)}</div>
    <p class="question">« ${e.sujet} »</p>
    <h2>1. Analyse des termes</h2>
    <table class="t"><thead><tr><th>Terme</th><th>Sens possibles</th></tr></thead><tbody>${e.termes.map((t, i) => html`<tr key=${i}><td><b>${t[0]}</b></td><td><${Rich} t=${t[1]}/></td></tr>`)}</tbody></table>
    ${e.notes && e.notes.termes ? html`<p class="annot"><${Rich} t=${e.notes.termes}/></p>` : null}
    <h2>2. Paradoxe et problématique</h2>
    <${Box} type="ten" titre="Le paradoxe" texte=${e.paradoxe}/>
    <${Box} type="def" titre="La problématique" texte=${e.problematique}/>
    <h2>3. Introduction rédigée</h2>
    <div class="card alt"><${Paras} t=${e.intro}/><div class="row"><${Speak} text=${plain(e.intro)} id=${'intro' + k}/></div></div>
    ${e.notes && e.notes.intro ? html`<p class="annot"><${Rich} t=${e.notes.intro}/></p>` : null}
    <h2>4. Plan détaillé</h2>
    ${e.plan.map((p, i) => html`<details class="fold" key=${i} open=${i === 0}><summary>${['I', 'II', 'III'][i]}. <${Rich} t=${p.titre}/></summary><div>
      ${p.args.map((a, j) => html`<div class="box aut" key=${j}><span class="tag">Argument ${j + 1}</span><p><b><${Rich} t=${a.idee}/></b></p><p><${Rich} t=${a.texte}/></p></div>`)}
      ${p.transition ? html`<p class="annot">Transition : <${Rich} t=${p.transition}/></p>` : null}</div></details>`)}
    <h2>5. Conclusion rédigée</h2>
    <div class="card alt"><${Paras} t=${e.conclusion}/><div class="row"><${Speak} text=${plain(e.conclusion)} id=${'concl' + k}/></div></div>
    ${e.notes && e.notes.conclusion ? html`<p class="annot"><${Rich} t=${e.notes.conclusion}/></p>` : null}</div>`;
}
function Exercice({ x, i }) {
  const [pick, setPick] = useState(null);
  const [cls, setCls] = useState({});
  const [checked, setChecked] = useState(false);
  const [txt, setTxt] = useStored(KEY + 'exo-' + i, '');
  const [show, setShow] = useState(false);
  let body;
  if (x.type === 'qcm') {
    body = html`<div class="choices">${x.choix.map((c, k) => html`<button key=${k} class=${'choice' + (pick !== null && k === x.ok ? ' ok' : '') + (pick === k && k !== x.ok ? ' ko' : '')} disabled=${pick !== null} onClick=${() => setPick(k)}><span class="k">${'ABCD'[k]}</span><span><${Rich} t=${c}/></span></button>`)}</div>
      ${pick !== null ? html`<div class=${'feedback ' + (pick === x.ok ? 'ok' : 'ko')}><p><b>${pick === x.ok ? 'Bonne réponse.' : 'Pas tout à fait.'}</b> <${Rich} t=${x.exp}/></p></div><div class="row"><button class="btn small" onClick=${() => setPick(null)}><${Icon} n="redo"/>Recommencer</button></div>` : null}`;
  } else if (x.type === 'classer') {
    const nb = x.items.filter((it, k) => cls[k] === it.ok).length;
    body = html`<table class="t"><tbody>${x.items.map((it, k) => html`<tr key=${k}><td><${Rich} t=${it.t}/></td><td style=${{ width: '9rem' }}>
      <select value=${cls[k] || ''} onChange=${e => { const v = e.target.value; setCls(c => ({ ...c, [k]: v })); setChecked(false); }} aria-label="Partie">
        <option value="">Choisir…</option>${x.cases.map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select>
      ${checked ? html`<div class="small" style=${{ color: cls[k] === it.ok ? 'var(--pos)' : 'var(--neg)' }}>${cls[k] === it.ok ? 'Juste' : 'Réponse : ' + it.ok}</div>` : null}</td></tr>`)}</tbody></table>
      <div class="row"><button class="btn small primary" onClick=${() => setChecked(true)}>Vérifier</button>${checked ? html`<span>${nb} / ${x.items.length} bien placés.</span>` : null}</div>
      ${checked ? html`<div class="feedback ok"><p><${Rich} t=${x.exp}/></p></div>` : null}`;
  } else {
    body = html`${x.amorce ? html`<div class="card alt"><${Paras} t=${x.amorce}/></div>` : null}
      <textarea rows="6" value=${txt} onInput=${e => setTxt(e.target.value)} placeholder=${x.placeholder || 'Écris ta réponse ici.'}></textarea>
      <div class="row"><button class="btn small" onClick=${() => setShow(s => !s)}>${show ? 'Masquer le corrigé' : 'Comparer avec un corrigé'}</button></div>
      ${show ? html`<div class="box def"><span class="tag">Un corrigé possible</span><${Paras} t=${x.corrige}/></div>${x.criteres ? html`<div class="box rep"><span class="tag">Vérifie que ta réponse…</span><ul>${x.criteres.map((c, k) => html`<li key=${k}>${c}</li>`)}</ul></div>` : null}` : null}`;
  }
  return html`<div class="card"><div class="spread"><span class="pill">Niveau ${x.niveau} · ${['', 'Repérer', 'Problématiser', 'Organiser', 'Relier', 'Rédiger'][x.niveau] || ''}</span></div>
    <h3><${Rich} t=${x.consigne}/></h3>${x.sujet ? html`<p class="question">« ${x.sujet} »</p>` : null}${body}</div>`;
}
function Exercices() {
  const [niv, setNiv] = useState(1);
  const ex = N.dissertation.exercices.map((x, i) => ({ x, i })).filter(o => o.x.niveau === niv);
  return html`<div class="page"><h1>Exercices de difficulté croissante</h1>
    <p class="lead">Commence au niveau 1. Passe au niveau suivant quand tu réussis la plupart des exercices. Le niveau 5 te prépare directement à rédiger ta dissertation.</p>
    <div class="row">${[1, 2, 3, 4, 5].map(n => html`<button key=${n} class=${'pill' + (n === niv ? ' on' : '')} onClick=${() => setNiv(n)}>Niveau ${n} · ${['', 'Repérer', 'Problématiser', 'Organiser', 'Relier', 'Rédiger'][n]}</button>`)}</div>
    ${ex.map(o => html`<${Exercice} key=${o.i} x=${o.x} i=${o.i}/>`)}</div>`;
}
const TRAME = [
  { k: 'termes', t: 'Analyse des termes', h: 'Pour chaque mot important du sujet : deux ou trois sens possibles.', ph: '« … » peut signifier… ou bien…' },
  { k: 'paradoxe', t: 'Le paradoxe', h: 'La réponse spontanée, puis l’objection qui la met en difficulté.', ph: 'Spontanément, on pense que… Pourtant…' },
  { k: 'problematique', t: 'La problématique', h: 'La question précise à laquelle ta dissertation répond.', ph: 'Il faut donc se demander si…' },
  { sec: 'Introduction' },
  { k: 'accroche', t: 'Accroche', h: 'Un exemple, une situation ou une citation expliquée, en lien direct avec le sujet.', ph: '' },
  { k: 'definitions', t: 'Définitions et paradoxe', h: 'Définis les termes, puis fais apparaître le problème.', ph: 'Si l’on entend par… alors… Pourtant…' },
  { k: 'annonce', t: 'Problématique et annonce du plan', h: 'La question, puis tes trois parties.', ph: 'Nous verrons d’abord que…, puis que…, enfin que…' }
];
['I', 'II', 'III'].forEach((r, p) => {
  TRAME.push({ sec: 'Partie ' + r });
  TRAME.push({ k: 'p' + p + 'idee', t: 'Idée directrice de la partie ' + r, h: 'La grande réponse de cette partie, en une phrase.', ph: '' });
  [1, 2].forEach(a => TRAME.push({ k: 'p' + p + 'a' + a, t: 'Paragraphe ' + a, h: 'Idée → explication → référence → exemple → bilan.', ph: 'Tout d’abord, … En effet, … Comme le montre … Par exemple, … Ainsi, …', big: true }));
  if (p < 2) TRAME.push({ k: 'p' + p + 'trans', t: 'Transition vers la partie ' + ['II', 'III'][p], h: 'Résume la partie, puis annonce sa limite.', ph: 'Ainsi, … Mais …' });
});
TRAME.push({ sec: 'Conclusion' });
TRAME.push({ k: 'bilan', t: 'Bilan', h: 'Le chemin parcouru, en quelques phrases.', ph: 'Nous avons d’abord vu que…' });
TRAME.push({ k: 'reponse', t: 'Réponse à la problématique', h: 'Une réponse nette, nuancée mais pas « tout dépend ».', ph: 'Finalement, …' });
TRAME.push({ k: 'ouverture', t: 'Ouverture', h: 'Une question nouvelle, vers une autre notion.', ph: 'Reste à savoir si…' });
const VERIF = ['J’ai défini chaque mot important du sujet.', 'Ma problématique n’est pas une simple répétition du sujet.', 'Mes trois parties répondent toutes à la problématique.', 'Chaque paragraphe contient une idée, une explication, une référence et un exemple.', 'Mes références sont expliquées avec mes propres mots.', 'Mes transitions résument et relancent.', 'Ma conclusion répond nettement à la question.'];
function MaDissertation() {
  const ctx = useContext(Ctx);
  const sujets = N.dissertation.sujets;
  const [sujet, setSujet] = useStored(KEY + 'trame-sujet', sujets[0]);
  const [libre, setLibre] = useState(!sujets.includes(sujet));
  const [d, setD] = useStored(KEY + 'trame-' + sujet, {});
  const [verif, setVerif] = useStored(KEY + 'trame-verif', {});
  const filled = TRAME.filter(f => f.k && (d[f.k] || '').trim()).length, total = TRAME.filter(f => f.k).length;
  function texte() {
    const lines = ['# Ma dissertation de philosophie — notion : ' + N.titre.toLowerCase(), '', '## Sujet', sujet, ''];
    TRAME.forEach(f => { if (f.sec) lines.push('## ' + f.sec, ''); else lines.push('### ' + f.t, (d[f.k] || '(non rempli)').trim(), ''); });
    return lines.join('\n');
  }
  function fichier() {
    return [
      '# Demande de retour sur une dissertation de philosophie (Terminale générale)', '',
      '## Consigne pour l’IA', '',
      'Tu es professeur de philosophie en classe de Terminale générale. Un élève te soumet la trame de sa dissertation, remplie étape par étape.',
      'Fais un retour bienveillant, précis et utilisable. Utilise un langage simple, sans implicite. Tutoie l’élève.', '',
      'Organise ta réponse ainsi :',
      '1. **Ce qui est réussi** : trois points forts précis, avec une citation courte de la copie.',
      '2. **Compréhension du sujet** : les termes sont-ils bien analysés ? le paradoxe est-il réel ?',
      '3. **Problématique** : est-elle une vraie question, différente du sujet ?',
      '4. **Plan** : les trois parties répondent-elles à la problématique ? progressent-elles ? la troisième dépasse-t-elle l’opposition ?',
      '5. **Paragraphes** : chacun contient-il idée, explication, référence expliquée, exemple, bilan ? Signale les références inexactes.',
      '6. **Introduction, transitions, conclusion** : sont-elles complètes ?',
      '7. **Trois conseils prioritaires**, du plus important au moins important.',
      '8. **Un paragraphe réécrit** : reprends le paragraphe le plus faible et propose une version améliorée, en expliquant les changements.',
      '9. **Une appréciation globale** et une note indicative sur 20, en rappelant qu’elle est approximative.', '',
      'Ne réécris pas toute la dissertation à la place de l’élève.', '',
      '---', '', texte(), '',
      '---', '', '## Auto-vérification faite par l’élève', '',
      VERIF.map((v, i) => '- [' + (verif[i] ? 'x' : ' ') + '] ' + v).join('\n'), '',
      '_Fichier généré par l’application « ' + N.titre + ' » — outils pédagogiques de philosophie._'
    ].join('\n');
  }
  function telecharger() {
    const blob = new Blob([fichier()], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    const date = new Date().toISOString().slice(0, 10);
    a.download = 'dissertation-' + N.id + '-' + date + '.md'; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    ctx.toast('Fichier téléchargé. Dépose-le dans une conversation avec une IA (Claude, par exemple) pour obtenir un retour.');
  }
  function copier() { const t = fichier(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => ctx.toast('Texte copié. Colle-le dans une conversation avec une IA.')).catch(() => ctx.toast('La copie n’a pas fonctionné : utilise le téléchargement.')); }
  return html`<div class="page"><h1>Ma dissertation</h1>
    <p class="lead">Remplis la trame étape par étape. Ton travail est enregistré automatiquement sur cet appareil. Quand tu as fini, génère un fichier à donner à une IA pour obtenir un retour détaillé.</p>
    <div class="card"><label class="fld">Le sujet
      ${libre ? html`<input type="text" value=${sujet} onInput=${e => setSujet(e.target.value)} placeholder="Écris ton sujet ici"/>` :
        html`<select value=${sujet} onChange=${e => setSujet(e.target.value)}>${sujets.map(s => html`<option key=${s} value=${s}>${s}</option>`)}</select>`}</label>
      <div class="row"><button class="btn small flat" onClick=${() => { setLibre(l => !l); if (libre) setSujet(sujets[0]); }}>${libre ? 'Choisir un sujet dans la liste' : 'Écrire un autre sujet'}</button>
        <span class="small muted">${filled} rubrique${filled > 1 ? 's' : ''} remplie${filled > 1 ? 's' : ''} sur ${total}</span></div>
      <div class="progress"><div style=${{ width: (100 * filled / total) + '%' }}></div></div></div>
    ${TRAME.map((f, i) => f.sec ? html`<h2 key=${i}>${f.sec}</h2>` :
      html`<label class="fld" key=${i}>${f.t}<span class="hint">${f.h}</span>
        <textarea rows=${f.big ? 6 : 3} value=${d[f.k] || ''} placeholder=${f.ph} onInput=${e => { const v = e.target.value; setD(o => ({ ...o, [f.k]: v })); }}></textarea></label>`)}
    <h2>Je vérifie</h2>
    <div class="card">${VERIF.map((v, i) => html`<label key=${i} class="row" style=${{ alignItems: 'flex-start', flexWrap: 'nowrap' }}><input type="checkbox" checked=${!!verif[i]} onChange=${e => { const c = e.target.checked; setVerif(o => ({ ...o, [i]: c })); }}/><span>${v}</span></label>`)}</div>
    <div class="card alt"><h3>Obtenir un retour d'une IA</h3>
      <p>Le fichier contient ta trame et une consigne précise pour l'IA : points forts, compréhension du sujet, problématique, plan, paragraphes, conseils prioritaires, un paragraphe réécrit et une note indicative.</p>
      <div class="row"><button class="btn primary" onClick=${telecharger}><${Icon} n="dl"/>Générer le fichier (.md)</button>
        <button class="btn" onClick=${copier}><${Icon} n="copy"/>Copier le texte</button>
        <button class="btn flat" onClick=${() => { if (confirm('Effacer toute la trame de ce sujet ? Cette action est définitive.')) setD({}); }}>Effacer la trame</button></div></div></div>`;
}

/* ---------- Réglages ---------- */
function Reglages() {
  const tts = useTTS();
  const [prefs, setPrefs] = useStored('philo-voix', { rate: 0.95 });
  const [theme, setTheme] = useStored('philo-theme', 'auto');
  const [taille, setTaille] = useStored('philo-taille', 16);
  const voices = tts.voices();
  return html`<div class="page"><h1>Réglages</h1>
    <div class="card"><h3>Synthèse vocale</h3>
      ${!tts.ok ? html`<p>Ce navigateur ne propose pas de synthèse vocale.</p>` : html`
      <p class="small">Les voix viennent de ton appareil et de ton navigateur. Les meilleures voix françaises sont proposées en premier : voix « Natural » de Microsoft Edge, voix Google de Chrome, Amélie ou Thomas sur Apple. Si la liste est courte, essaie Microsoft Edge, qui propose les voix les plus naturelles.</p>
      <label class="fld">Voix<select value=${prefs.uri || (voices[0] && voices[0].voiceURI) || ''} onChange=${e => setPrefs(p => ({ ...p, uri: e.target.value }))}>
        ${voices.length ? voices.map((v, i) => html`<option key=${v.voiceURI + i} value=${v.voiceURI}>${v.name} (${v.lang})${i === 0 ? ' — recommandée' : ''}</option>`) : html`<option value="">Voix par défaut</option>`}</select></label>
      <label class="fld">Vitesse : ${(prefs.rate || 0.95).toFixed(2)}<input type="range" min="0.6" max="1.4" step="0.05" value=${prefs.rate || 0.95} onInput=${e => setPrefs(p => ({ ...p, rate: +e.target.value }))}/></label>
      <div class="row"><${Speak} text=${'Bonjour. Voici la voix choisie pour lire le cours sur ' + N.titre.toLowerCase() + '.'} id="test" label="Tester la voix"/><button class="btn small flat" onClick=${() => tts.refresh()}>Actualiser la liste</button></div>`}</div>
    <div class="card"><h3>Affichage</h3>
      <label class="fld">Thème<select value=${theme} onChange=${e => setTheme(e.target.value)}><option value="auto">Automatique (selon l'appareil)</option><option value="light">Clair</option><option value="dark">Sombre</option></select></label>
      <label class="fld">Taille du texte : ${taille} px<input type="range" min="14" max="22" step="1" value=${taille} onInput=${e => setTaille(+e.target.value)}/></label></div></div>`;
}

/* ---------- Application ---------- */
function App() {
  const [page, setPage] = useStored(KEY + 'page', 'accueil');
  const [done, setDone] = useStored(KEY + 'done', {});
  const [menu, setMenu] = useState(false);
  const [pop, setPop] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const [theme] = useStored('philo-theme', 'auto');
  const [taille] = useStored('philo-taille', 16);
  const contentRef = useRef(null);
  useEffect(() => { const r = document.documentElement; if (theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', theme); }, [theme]);
  useEffect(() => { document.documentElement.style.setProperty('--base', taille + 'px'); }, [taille]);
  const ctx = useMemo(() => ({
    openTerm: id => { TTS.stop(); setPop({ k: 'g', id }); },
    openPhilo: id => { TTS.stop(); setPop({ k: 'p', id }); },
    toast: m => { setToastMsg(m); setTimeout(() => setToastMsg(null), 4500); }
  }), []);
  function go(p) { TTS.stop(); setPage(p); setMenu(false); if (contentRef.current) contentRef.current.scrollTop = 0; }
  const NAV = [
    { lbl: null, items: [['accueil', 'Accueil et parcours', 'home']] },
    { lbl: 'Étape 1 · Avant le cours', items: [['entree', "Fiche d'entrée", 'door'], ['reperes', 'Mots-repères', 'key']] },
    { lbl: 'Étape 2 · Le cours', items: N.segments.map((s, i) => ['seg-' + s.id, (i + 1) + '. ' + s.court, 'seg', done[s.id]]).concat([['tensions', 'Carte des tensions', 'map']]) },
    { lbl: 'Étape 3 · Les outils', items: [['schemas', 'Galerie des schémas', 'img'], ['glossaire', 'Glossaire', 'book'], ['philosophes', 'Philosophes', 'user']] },
    { lbl: 'Étape 4 · Vérifier', items: [['quiz', 'Quiz', 'quiz'], ['restitution', 'Restitution', 'brain']] },
    { lbl: 'Étape 5 · Argumenter', items: [['ouvertes', 'Questions ouvertes', 'talk']] },
    { lbl: 'Étape 6 · La dissertation', items: [['methode', 'La méthode', 'steps'], ['exemples', 'Exemples résolus', 'star'], ['exercices', 'Exercices', 'pen'], ['trame', 'Ma dissertation', 'form']] },
    { lbl: null, items: [['reglages', 'Réglages (voix, affichage)', 'gear']] }
  ];
  let view, name = '';
  const segI = N.segments.findIndex(s => 'seg-' + s.id === page);
  if (segI >= 0) { view = html`<${Segment} s=${N.segments[segI]} i=${segI} go=${go} done=${done} setDone=${setDone}/>`; name = N.segments[segI].court; }
  else {
    const M = { accueil: Accueil, entree: Entree, reperes: Reperes, tensions: Tensions, schemas: Galerie, glossaire: Glossaire, philosophes: Philosophes, quiz: Quiz, restitution: Restitution, ouvertes: Ouvertes, methode: Methode, exemples: Exemples, exercices: Exercices, trame: MaDissertation, reglages: Reglages };
    const C = M[page] || Accueil;
    view = html`<${C} go=${go} done=${done}/>`;
    NAV.forEach(g => g.items.forEach(it => { if (it[0] === page) name = it[1]; }));
  }
  return html`<${Ctx.Provider} value=${ctx}><div class="app">
    <header class="header">
      <button class="btn flat small menu-btn" onClick=${() => setMenu(m => !m)} aria-label="Menu"><${Icon} n="menu"/></button>
      <a class="app-name" href="index.html">Philosophie</a><span class="sep"></span>
      <span class="page-name">${N.titre} · ${name}</span><span class="spacer"></span>
      ${TTS.ok ? html`<button class="btn flat small" onClick=${() => TTS.stop()} title="Arrêter la voix"><${Icon} n="stop"/></button>` : null}
    </header>
    <div class="main">
      <nav class=${'sidebar' + (menu ? ' open' : '')} aria-label="Pages du cours">
        ${NAV.map((g, gi) => html`<${React.Fragment} key=${gi}>${g.lbl ? html`<div class="side-label">${g.lbl}</div>` : (gi ? html`<div style=${{ height: '.6rem' }}></div>` : null)}
          ${g.items.map(it => html`<button key=${it[0]} class=${'nav-item' + (page === it[0] ? ' active' : '')} onClick=${() => go(it[0])}><${Icon} n=${it[2]}/><span class="lbl">${it[1]}</span>${it[3] ? html`<span class="st done">✓</span>` : null}</button>`)}<//>`)}
      </nav>
      <div class=${'scrim' + (menu ? ' open' : '')} onClick=${() => setMenu(false)}></div>
      <main class="content" ref=${contentRef}>${view}</main>
    </div>
    ${pop && pop.k === 'g' && G[pop.id] ? html`<${Pop} titre=${G[pop.id].terme} onClose=${() => { TTS.stop(); setPop(null); }} speakText=${termText(pop.id)} speakId=${'g-' + pop.id}><${TermBody} id=${pop.id}/><//>` : null}
    ${pop && pop.k === 'p' && P[pop.id] ? html`<${Pop} titre=${P[pop.id].nom} onClose=${() => { TTS.stop(); setPop(null); }} speakText=${philoText(pop.id)} speakId=${'p-' + pop.id}><${PhiloBody} id=${pop.id}/><//>` : null}
    ${toastMsg ? html`<div class="toast" role="status">${toastMsg}</div>` : null}
  </div><//>`;
}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
})();
