/* Synthèse vocale (Web Speech API, gratuite).
   - Lecture de la page phrase par phrase, avec surlignage de la phrase lue.
   - Pause / Reprendre / Arrêter.
   - Lecture d'un mot ou d'une phrase touchés.
   Ordre de préférence des voix : voix « naturelles » (Edge), Google, voix améliorées (Apple),
   puis les autres voix françaises. */

const hasTTS = typeof window !== "undefined" && "speechSynthesis" in window;

let voices = [];
let cfg = { voiceURI: "", rate: 0.9, pitch: 1, volume: 1, highlight: true };
const subs = new Set();
let state = "idle"; // idle | playing | paused
let queue = [];
let idx = 0;
let gen = 0;
let onFinish = null;
let current = null;

const emit = () => subs.forEach((f) => f());

export const isFr = (v) => /^fr/i.test(v.lang);
const isGoogle = (v) => /google/i.test(v.name) || /google/i.test(v.voiceURI || "");
function quality(v) {
  const s = v.name + " " + (v.voiceURI || "");
  if (/natural|neural/i.test(s)) return 0;
  if (isGoogle(v)) return 1;
  if (/premium|enhanced|amélioré|siri/i.test(s)) return 2;
  return 3;
}
const rank = (v) => (isFr(v) ? 0 : 100) + (/^fr[-_]FR/i.test(v.lang) ? 0 : 10) + quality(v);
export function sortedVoices() {
  return voices.slice().sort((a, b) => rank(a) - rank(b) || a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name, "fr"));
}
const offline = () => { try { return navigator.onLine === false; } catch (e) { return false; } };
function pickVoice() {
  if (cfg.voiceURI) {
    const v = voices.find((x) => x.voiceURI === cfg.voiceURI);
    if (v && !(offline() && v.localService === false)) return v;
  }
  const fr = sortedVoices().filter(isFr);
  if (offline()) return fr.find((v) => v.localService !== false) || fr[0] || null;
  return fr[0] || null;
}
function loadVoices() {
  try { voices = (window.speechSynthesis.getVoices() || []).slice(); } catch (e) { voices = []; }
  emit();
}
if (hasTTS) {
  loadVoices();
  try {
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", loadVoices);
    else speechSynthesis.onvoiceschanged = loadVoices;
  } catch (e) {}
  setTimeout(loadVoices, 600);
  setTimeout(loadVoices, 2500);
}

/* Texte prêt à être dit : le trou de l'exemple est lu comme un silence, la barre « / » comme « ou ». */
export function prep(text) {
  return String(text || "")
    .replace(/_{3,}/g, " … ")
    .replace(/\s\/\s/g, ", ou ")
    .replace(/[«»]/g, "")
    .replace(/\s*→\s*/g, ", ")
    .replace(/\s×\s/g, " fois ")
    .replace(/−(?=\d)/g, "moins ")
    .replace(/\s+/g, " ")
    .trim();
}

function utter(text, onend) {
  if (!hasTTS) { if (onend) onend(); return; }
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  u.lang = v ? v.lang : "fr-FR";
  if (v) u.voice = v;
  u.rate = cfg.rate; u.pitch = cfg.pitch; u.volume = cfg.volume;
  const g = gen;
  u.onend = () => { if (g === gen && onend) onend(); };
  u.onerror = (e) => { if (g === gen && e.error !== "interrupted" && e.error !== "canceled" && onend) onend(); };
  try { speechSynthesis.speak(u); } catch (e) { if (onend) onend(); }
}

function clearHL() {
  if (current) { current.classList.remove("reading"); current = null; }
}

function step() {
  if (state !== "playing") return;
  clearHL();
  if (idx >= queue.length) {
    state = "idle"; queue = []; emit();
    const f = onFinish; onFinish = null;
    if (f) f();
    return;
  }
  const el = queue[idx];
  const text = el.isConnected ? prep(el.dataset.say || el.textContent) : "";
  if (!text) { idx++; step(); return; }
  if (cfg.highlight) {
    el.classList.add("reading"); current = el;
    try { el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
  }
  utter(text, () => { idx++; step(); });
}

function stop() {
  gen++;
  try { if (hasTTS) speechSynthesis.cancel(); } catch (e) {}
  clearHL();
  queue = []; idx = 0; onFinish = null;
  if (state !== "idle") { state = "idle"; emit(); }
}

export const tts = {
  available: hasTTS,
  subscribe(f) { subs.add(f); return () => subs.delete(f); },
  getState: () => state,
  getVoices: () => voices,
  hasFrench: () => voices.some(isFr),
  configure(c) { cfg = { ...cfg, ...c }; if (!cfg.highlight) clearHL(); },
  readPage(root, finish) {
    if (!hasTTS || !root) return;
    stop();
    queue = [...root.querySelectorAll("[data-sent]")].filter((el) => el.offsetParent !== null);
    idx = 0; onFinish = finish || null; gen++;
    state = "playing"; emit();
    setTimeout(step, 60);
  },
  pause() {
    if (state !== "playing") return;
    gen++;
    try { speechSynthesis.cancel(); } catch (e) {}
    state = "paused"; emit();
  },
  resume() {
    if (state !== "paused") return;
    state = "playing"; emit();
    setTimeout(step, 60);
  },
  stop,
  say(text) {
    if (!hasTTS) return;
    stop(); gen++;
    setTimeout(() => utter(prep(text)), 40);
  },
};

/* Mot situé sous le doigt ou le pointeur. */
export function wordAt(x, y) {
  let node = null, off = 0;
  try {
    if (document.caretRangeFromPoint) {
      const r = document.caretRangeFromPoint(x, y);
      if (!r) return null; node = r.startContainer; off = r.startOffset;
    } else if (document.caretPositionFromPoint) {
      const p = document.caretPositionFromPoint(x, y);
      if (!p) return null; node = p.offsetNode; off = p.offset;
    }
  } catch (e) { return null; }
  if (!node || node.nodeType !== 3) return null;
  const t = node.textContent;
  const re = /[\p{L}\p{M}'’-]/u;
  let a = off, b = off;
  while (a > 0 && re.test(t[a - 1])) a--;
  while (b < t.length && re.test(t[b])) b++;
  const w = t.slice(a, b).replace(/^['’-]+|['’-]+$/g, "");
  return w || null;
}
