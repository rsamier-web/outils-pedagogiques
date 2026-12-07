/* Données, planification des révisions (type Anki) et construction des questions. */
import DATA from "../data/vocabulaire.json";

export { DATA };
export const BY_ID = new Map(DATA.map((d) => [d.id, d]));

export const MIN = 60000;
export const DAY = 86400000;
/* ed : mot → définition · de : définition → mot */
export const DIRS = { ed: "Mot → définition", de: "Définition → mot" };

export const shuffle = (a) => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
};

export const inLevel = (it, lvl) => !lvl || it.n === lvl;
export const todayKey = (t = Date.now()) => {
  const d = new Date(t);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};

/* ---------- Distracteurs ---------- */
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const STOP = new Set(("etre avoir faire quelque chose quelqu'un tres plus pour dans avec sans sont fait tout toute tous " +
  "cette ceux autre autres meme bien quand comme elle elles leur leurs mais encore aussi rien personne entre partie " +
  "ensemble souvent")
  .split(" "));
const wordsOf = (t) => new Set(norm(t).replace(/[^a-z' -]/g, " ").split(/[\s'-]+/)
  .filter((w) => w.length >= 4 && !STOP.has(w)).map((w) => w.slice(0, 6)));
function overlap(A, B) {
  const m = Math.min(A.size, B.size);
  if (!m) return 0;
  let n = 0; for (const w of A) if (B.has(w)) n++;
  return n / m;
}
const WORDS = new Map(DATA.map((d) => [d.id, wordsOf(d.d)]));
/* Mots qu'on ne propose jamais ensemble : l'un est un cas particulier de l'autre (le losange est un
   parallélogramme, la Shoah est un génocide…) ou leurs définitions se recouvrent trop. */
const GROUPS = [
  ["polygone", "quadrilatère", "losange", "parallélogramme", "triangle isocèle", "triangle équilatéral"],
  ["angle", "angle droit"], ["segment", "rayon"], ["segment", "diamètre"],
  ["organe", "cœur"], ["organe", "poumon"], ["monarchie", "monarchie absolue"], ["république", "démocratie"],
  ["règle", "loi"], ["élection", "vote"], ["liberté", "droit"], ["génocide", "Shoah"],
  ["monothéisme", "christianisme"], ["monothéisme", "islam"], ["conquête", "colonisation"],
  ["micro-organisme", "bactérie"], ["micro-organisme", "virus"],
  ["vertébré", "mammifère"], ["vertébré", "reptile"], ["ovipare", "reptile"],
  ["héros", "personnage"], ["narrateur", "personnage"], ["vers", "alexandrin"], ["préjugé", "stéréotype"],
  ["racisme", "discrimination"], ["gène", "chromosome", "ADN"], ["métropole", "mégapole"],
  ["combustion", "transformation chimique"], ["développement", "développement durable"],
  ["seigneur", "vassal"], ["seigneur", "chevalier"], ["cité", "État"], ["objet technique", "robot"],
];
const BY_WORD = new Map(DATA.map((d) => [d.e, d.id]));
const APART = new Map(DATA.map((d) => [d.id, new Set()]));
for (const g of GROUPS) {
  const ids = g.map((w) => { const id = BY_WORD.get(w); if (!id) console.warn("Mot inconnu :", w); return id; }).filter(Boolean);
  for (const a of ids) for (const b of ids) if (a !== b) APART.get(a).add(b);
}
function tooClose(a, b) {
  if (APART.get(a.id).has(b.id)) return true;
  /* Les définitions proches mais opposées (artère / veine, conducteur / isolant) restent permises :
     ce sont justement les confusions à travailler. */
  return norm(a.d) === norm(b.d) || norm(a.e) === norm(b.e);
}

/* ---------- Cartes et planification ---------- */
export const newDir = () => ({ due: 0, ivl: 0, ease: 2.5, reps: 0, lapses: 0 });
export const newCard = () => ({ s: 0, p: false, ed: newDir(), de: newDir() });
const dayStart = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
function schedule(c, ivl, now) {
  c.ivl = ivl;
  c.due = ivl < 1 ? now + 10 * MIN : dayStart(now) + Math.round(ivl) * DAY;
  return c;
}
/* again : à revoir · hard : difficile · good : je savais · ok / ko : réponse juste / fausse au quiz (reconnaissance) */
export function grade(card, g, now = Date.now()) {
  const c = { ...card };
  if (g === "again" || g === "ko") {
    if (c.reps > 0) c.lapses++;
    c.reps = 0; c.ease = Math.max(1.3, c.ease - 0.2);
    return schedule(c, 0, now);
  }
  if (g === "hard") { c.ease = Math.max(1.3, c.ease - 0.15); c.reps++; return schedule(c, c.ivl < 1 ? 1 : Math.max(c.ivl + 1, c.ivl * 1.2), now); }
  if (g === "good") { c.reps++; return schedule(c, c.ivl < 1 ? 1 : c.ivl < 3 ? 3 : c.ivl * c.ease, now); }
  /* ok : un quiz réussi fait avancer la carte, mais moins qu'un rappel réussi */
  c.reps++;
  return schedule(c, c.ivl < 1 ? 1 : Math.max(c.ivl + 1, c.ivl * 1.5), now);
}
export function whenLabel(c, now = Date.now()) {
  if (c.ivl < 1) return "dans 10 min";
  const d = Math.round((c.due - dayStart(now)) / DAY);
  if (d <= 0) return "aujourd'hui";
  if (d === 1) return "demain";
  if (d < 31) return `dans ${d} jours`;
  const m = Math.round(d / 30);
  return m <= 1 ? "dans 1 mois" : `dans ${m} mois`;
}
export const isMastered = (c) => c && c.s && c.ed.ivl >= 21 && c.de.ivl >= 21;
export const dirsOf = (setting) => (setting === "both" ? ["ed", "de"] : [setting]);

/* Découverte : le mot et les deux sens de carte entrent dans les révisions. */
export function markSeen(cards, ids, now = Date.now()) {
  const out = { ...cards };
  for (const id of ids) {
    const c = out[id] || newCard();
    if (c.s) continue;
    out[id] = { ...c, s: now, src: "d", p: false, ed: schedule(newDir(), 0, now), de: schedule(newDir(), 0, now) };
    out[id].ed.due = now; out[id].de.due = now;
  }
  return out;
}

/* Réponse à une question de quiz. Un mot jamais vu et trouvé est considéré comme connu ;
   un mot jamais vu et manqué sera proposé en priorité dans la découverte. */
export function applyQuiz(cards, id, dir, ok, now = Date.now()) {
  const out = { ...cards };
  const c = out[id] || newCard();
  if (c.s) out[id] = { ...c, [dir]: grade(c[dir], ok ? "ok" : "ko", now) };
  else if (ok) {
    const other = dir === "ed" ? "de" : "ed";
    out[id] = { ...c, s: now, src: "q", p: false, [dir]: schedule(newDir(), 3, now), [other]: schedule(newDir(), 1, now) };
  } else out[id] = { ...c, p: true };
  return out;
}

export function levelStats(cards, lvl, cardDir, now = Date.now()) {
  const dirs = dirsOf(cardDir);
  let total = 0, seen = 0, due = 0, mastered = 0, prio = 0;
  for (const it of DATA) {
    if (!inLevel(it, lvl)) continue;
    total++;
    const c = cards[it.id];
    if (!c) continue;
    if (!c.s) { if (c.p) prio++; continue; }
    seen++;
    if (dirs.some((d) => c[d].due <= now)) due++;
    if (isMastered(c)) mastered++;
  }
  return { total, seen, due, mastered, prio };
}

/* ---------- Sélections ---------- */
export function pickDiscovery(cards, lvl, n) {
  const unseen = DATA.filter((it) => inLevel(it, lvl) && !(cards[it.id] && cards[it.id].s));
  const prio = shuffle(unseen.filter((it) => cards[it.id] && cards[it.id].p));
  let rest = shuffle(unseen.filter((it) => !(cards[it.id] && cards[it.id].p)));
  if (!lvl) rest.sort((a, b) => a.n - b.n);
  return [...prio, ...rest].slice(0, n);
}

export function dueQueue(cards, lvl, cardDir, max, ahead = false, now = Date.now()) {
  const dirs = dirsOf(cardDir);
  const q = [];
  for (const it of DATA) {
    if (!inLevel(it, lvl)) continue;
    const c = cards[it.id];
    if (!c || !c.s) continue;
    for (const d of dirs) if (ahead || c[d].due <= now) q.push({ id: it.id, dir: d, due: c[d].due });
  }
  q.sort((a, b) => a.due - b.due || Math.random() - 0.5);
  /* évite deux cartes du même mot à la suite */
  const out = [];
  const rest = q.slice(0, max);
  while (rest.length) {
    let k = rest.findIndex((x) => !out.length || x.id !== out[out.length - 1].id);
    if (k < 0) k = 0;
    out.push(rest.splice(k, 1)[0]);
  }
  return out;
}

/* Question à 4 choix. Les distracteurs viennent du même niveau, de préférence de la même matière
   et de la même forme grammaticale (nom, adjectif, verbe), pour qu'on ne puisse pas éliminer
   une réponse à sa seule forme. Dans le sens mot → définition, un des choix est le « piège »
   (définition plausible mais fausse, souvent celle d'un mot voisin). */
function makeQuestion(it, dir) {
  const pool = DATA.filter((o) => o.n === it.n);
  const trap = wordsOf(it.l || "");
  const self = WORDS.get(it.id);
  /* Mot « jumeau » : sa définition est le piège de ce mot, ou l'inverse (artère / veine, conducteur / isolant). */
  const twin = (o) => overlap(trap, WORDS.get(o.id)) >= 0.6 || overlap(wordsOf(o.l || ""), self) >= 0.6;
  const rank = (o) => (dir === "de" && twin(o) ? -1 : 0) + (o.t === it.t ? 0 : 2) + (o.g === it.g ? 0 : 1);
  const cands = shuffle(pool).filter((o) => o.id !== it.id && !tooClose(it, o)).sort((a, b) => rank(a) - rank(b));
  const opts = [];
  if (dir === "ed") {
    if (it.l) opts.push({ text: it.l, ok: false, lit: true });
    for (const o of cands) {
      if (opts.length >= 3) break;
      if (opts.some((x) => norm(x.text) === norm(o.d))) continue;
      if (it.l && overlap(trap, WORDS.get(o.id)) >= 0.6) continue; /* deux fausses réponses presque identiques */
      opts.push({ text: o.d, ok: false, id: o.id });
    }
    opts.push({ text: it.d, ok: true });
  } else {
    for (const o of cands) {
      if (opts.length >= 3) break;
      if (opts.some((x) => norm(x.text) === norm(o.e))) continue;
      opts.push({ text: o.e, ok: false, id: o.id });
    }
    opts.push({ text: it.e, ok: true });
  }
  return { id: it.id, dir, options: shuffle(opts) };
}

/* Quiz d'après découverte : d'abord mot → définition (plus facile), puis définition → mot. */
export function discoveryQuiz(items) {
  return [...shuffle(items).map((it) => makeQuestion(it, "ed")), ...shuffle(items).map((it) => makeQuestion(it, "de"))];
}

/* Quiz par niveau : d'abord les cartes à réviser, puis on alterne mots déjà vus et nouveaux. */
export function levelQuiz(cards, lvl, n, type, now = Date.now()) {
  const dirOf = () => (type === "mix" ? (Math.random() < 0.5 ? "ed" : "de") : type);
  const allowed = type === "mix" ? ["ed", "de"] : [type];
  const due = [], seen = [], fresh = [];
  for (const it of shuffle(DATA.filter((x) => inLevel(x, lvl)))) {
    const c = cards[it.id];
    if (c && c.s) {
      const dd = allowed.filter((d) => c[d].due <= now);
      if (dd.length) due.push([it, dd[Math.floor(Math.random() * dd.length)]]);
      else seen.push([it, dirOf()]);
    } else fresh.push([it, dirOf()]);
  }
  const picked = due.slice(0, n);
  let i = 0, j = 0;
  while (picked.length < n && (i < fresh.length || j < seen.length)) {
    if (i < fresh.length && (picked.length % 2 === 0 || j >= seen.length)) picked.push(fresh[i++]);
    else if (j < seen.length) picked.push(seen[j++]);
  }
  return shuffle(picked).map(([it, d]) => makeQuestion(it, d));
}
