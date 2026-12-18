// Génère la fiche Markdown d'un texte à partir de son fichier de données.
// Usage (depuis le dossier analyse_lineaire) :
//   node outils/generer_fiche.mjs textes/01_dormeur_du_val.js fiches/01_dormeur_du_val.md
import fs from "node:fs";
import vm from "node:vm";

const [, , source, cible] = process.argv;
if (!source || !cible) {
  console.error("Usage : node outils/generer_fiche.mjs textes/xx.js fiches/xx.md");
  process.exit(1);
}

let D = null;
vm.runInNewContext(fs.readFileSync(source, "utf8"), { AL_ENREGISTRER: (d) => { D = d; } });
if (!D) throw new Error("Le fichier n'appelle pas AL_ENREGISTRER(...)");

const U = D.forme === "prose" ? "l." : "v.";
const gloss = Object.fromEntries(D.glossaire.map((g) => [g.id, g]));
const affiche = (id, txt) => {
  if (txt) return txt;
  const t = (gloss[id]?.terme || id).replace(/\s*\(.*\)\s*$/, "");
  return t.charAt(0).toLowerCase() + t.slice(1);
};
// Balisage maison -> Markdown
const md = (s = "") => s.replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, id, t) => affiche(id, t));

// Mélange déterministe (même ordre à chaque génération)
function melange(arr, graine) {
  let x = graine * 9301 + 49297;
  const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  const idx = arr.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}
const lettres = "abcdefgh";
const cell = (s) => md(s).replace(/\|/g, "\\|").replace(/\n/g, " ");

const L = [];
const p = (...x) => L.push(...x);

p(`# Analyse linéaire : ${D.auteur}, « ${D.titre} »`, "");
p(`*${D.oeuvre}* · ${D.date}`, "");

// 1. Objet d'étude
p("## 1. L’objet d’étude", "");
p(`**${D.objetEtude.titre}**`, "");
p(`Œuvre intégrale : ${D.parcours.oeuvre}. Texte étudié : « ${D.titre} » (${D.date}).`, "");

// 2. Parcours
p("## 2. Le parcours et son enjeu", "");
p(`**Parcours : « ${D.parcours.titre} »**, associé à l’œuvre intégrale : ${D.parcours.oeuvre}.`, "");
p(`**Enjeu du parcours.** ${md(D.parcours.enjeu)}`, "");
p(`**Enjeu de l’objet d’étude.** ${md(D.objetEtude.enjeu)}`, "");

// 3. Texte numéroté
p(`## 3. Le texte`, "");
p(`### ${D.titre}`, "");
let n = 0;
for (const st of D.texte) {
  if (st.intertitre) p(`**${st.intertitre}**`, "");
  for (const v of st.vers) {
    n++;
    p(`\`${String(n).padStart(2, " ")}\`  ${v}  `);
  }
  p("");
}
if (D.signature) p(`*${D.signature}*`, "");

// 4. Analyse linéaire
p("## 4. L’analyse linéaire", "");
const I = D.introduction;
p("### Introduction", "");
p(md(I.accroche), "");
p(md(I.auteur), "");
p(md(I.oeuvre), "");
p(md(I.contexte), "");
p(md(I.situation), "");
p("*Lecture du texte.*", "");
p(`**Problématique :** ${md(I.problematique)}`, "");
if (I.variante) p(`*${md(I.variante)}*`, "");
p(`**Annonce des mouvements :** ${md(I.annonce)}`, "");

p("### Conseils pour la lecture à voix haute", "");
for (const c of D.lecture) p(`- ${md(c)}`);
p("");

D.mouvements.forEach((m, i) => {
  const [a, b] = m.vers;
  p(`### Mouvement ${i + 1} : ${m.titre} (${U} ${a}-${b})`, "");
  if (m.sousTitre) p(`*${m.sousTitre}.* ${md(m.idee)}`, "");
  for (const pt of m.points) {
    const suite = pt.vers.every((x, k) => k === 0 || x === pt.vers[k - 1] + 1);
    const vv = pt.vers.length === 1 ? `${U} ${pt.vers[0]}`
      : suite ? `${U} ${pt.vers[0]}-${pt.vers[pt.vers.length - 1]}`
      : `${U} ${pt.vers.slice(0, -1).join(", ")} et ${pt.vers[pt.vers.length - 1]}`;
    p(`**« ${pt.citation} »** (${vv}) · *${pt.procedes.join(", ")}*`, "");
    p(md(pt.texte), "");
  }
  if (m.transition) p(`> **Transition.** ${md(m.transition)}`, "");
});

p("### Conclusion", "");
p(md(D.conclusion.bilan), "");
p(`**Ouverture.** ${md(D.conclusion.ouverture)}`, "");

p("### Préparer l’entretien", "");
for (const e of D.entretien) {
  p(`**${md(e.question)}**`, "");
  p(md(e.reponse), "");
}

if (D.arts?.length) {
  p("### Liens avec les arts", "");
  for (const a of D.arts) {
    p(`**${a.titre}.** ${md(a.texte)}`, "");
  }
}

// 5. Tableau des procédés
p("## 5. Tableau récapitulatif des procédés", "");
p("| Procédé | Citation | Explication | Analyse (effet) |");
p("|---|---|---|---|");
for (const r of D.procedes) {
  p(`| **${cell(r.nom)}** | « ${cell(r.citation)} » (${U} ${cell(r.vers)}) | ${cell(r.explication)} | ${cell(r.effet)} |`);
}
p("");

// 6. Glossaire
p("## 6. Glossaire", "");
const cats = [...new Set(D.glossaire.map((g) => g.cat))];
for (const c of cats) {
  p(`### ${c}`, "");
  for (const g of D.glossaire.filter((x) => x.cat === c)) {
    p(`**${g.terme}** : ${md(g.definition)}  `);
    p(`*Exemples :* ${g.exemples.map(md).join(" · ")}`, "");
  }
}

// 7. Quiz
p("## 7. Quiz : 20 QCM", "");
p("*Une seule bonne réponse par question.*", "");
const ordres = D.quiz.map((q, i) => melange(q.options, i + 7));
D.quiz.forEach((q, i) => {
  p(`**${i + 1}. ${md(q.q)}**  `);
  ordres[i].forEach((k, j) => p(`${lettres[j]}) ${md(q.options[k])}  `));
  p("");
});

// 8. Correction
p("## 8. Correction du quiz", "");
D.quiz.forEach((q, i) => {
  const pos = ordres[i].indexOf(q.bonne);
  p(`**${i + 1}. ${md(q.q)}**  `);
  p(`Réponse **${lettres[pos]}) ${md(q.options[q.bonne])}**  `);
  p(`*Justification :* ${md(q.justification)}`, "");
});

fs.writeFileSync(cible, L.join("\n"));
console.log(`Fiche écrite : ${cible} (${L.length} lignes)`);
