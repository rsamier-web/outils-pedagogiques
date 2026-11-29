import React, { useState, useEffect, useMemo, useRef } from "react";
import { Fig, Img, useStep, StepNav, Body, Arrow, Defs } from "./common.jsx";
import { T, Icon } from "../ui.jsx";
import { SERVIER } from "../art.js";

// ---------- petites formes ----------
export const Ab = ({ x, y, r = 0, s = 1, c = "#2e86c1" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 10 L0 0 L-7 -9 M0 0 L7 -9" stroke={c} strokeWidth={3} fill="none" strokeLinecap="round" /></g>;
const Vir = ({ x, y, s = 1, dead, frag }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dead ? .55 : 1}>
  {!frag && [0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={0} y1={0} x2={21 * Math.cos(a * Math.PI / 180)} y2={21 * Math.sin(a * Math.PI / 180)} stroke="var(--virus)" strokeWidth={2} />)}
  {!frag && <polygon points="0,-15 13,-7.5 13,7.5 0,15 -13,7.5 -13,-7.5" fill="#e8daef" stroke="var(--virus)" strokeWidth={2.5} />}
  {[0, 120, 240].map(a => <polygon key={a} points="0,-6 5,3 -5,3" transform={`rotate(${a}) translate(0 ${frag ? -4 : -20})`} fill="#e74c3c" stroke="#922b21" />)}
  {dead && <path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="var(--neg)" strokeWidth={3} />}
</g>;
const Syringe = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <rect x={-30} y={-6} width={44} height={12} rx={2} fill="#ecf0f1" stroke="#7f8c8d" /><rect x={-26} y={-4} width={26} height={8} fill="#5dade2" opacity={.8} />
  <rect x={-40} y={-2} width={10} height={4} fill="#7f8c8d" /><rect x={-42} y={-7} width={3} height={14} fill="#7f8c8d" /><line x1={14} y1={0} x2={34} y2={0} stroke="#7f8c8d" strokeWidth={1.5} />
</g>;

// ================= Mémoire immunitaire : réponses primaire et secondaire =================
const MEM = [
  { t: "Premier contact avec l’antigène", d: "Lors du premier contact (infection ou vaccin), les anticorps n’apparaissent qu’après environ une semaine, en quantité modeste : c’est la réponse primaire." },
  { t: "Les anticorps diminuent, la mémoire reste", d: "Avec le temps, le taux d’anticorps baisse. Mais des lymphocytes B et T mémoire, spécifiques de cet antigène, restent dans l’organisme : c’est la mémoire immunitaire." },
  { t: "Deuxième contact (ou rappel)", d: "Lors d’un nouveau contact, les cellules mémoire réagissent tout de suite : la réponse secondaire est plus rapide, plus forte et plus durable. Le microbe est éliminé avant de rendre malade." },
];
export function Memoire() {
  const [i, setI] = useStep(MEM.length);
  const X = d => 60 + d * 9.5, Y = v => 230 - v * 33;
  const f1 = d => d < 6 ? 0 : d <= 14 ? 1.1 * Math.pow((d - 6) / 8, 1.6) : 1.1 * Math.exp(-(d - 14) / 14);
  const f2 = d => d < 31 ? 0 : d <= 38 ? 5.6 * Math.pow((d - 31) / 7, 1.3) : 5.6 * Math.exp(-(d - 38) / 40);
  const tot = d => f1(d) + f2(d);
  const pts = (fn, a, b) => Array.from({ length: (b - a) * 2 + 1 }, (_, k) => a + k / 2).map(d => `${X(d).toFixed(1)},${Y(fn(d)).toFixed(1)}`).join(" ");
  const end = i === 0 ? 20 : i === 1 ? 30 : 60;
  return <Fig caption="Allure générale du taux d’anticorps (sans valeurs précises). La ligne pointillée représente le seuil au-dessus duquel la personne est protégée.">
    <svg viewBox="0 0 660 280" role="img" aria-label="Réponse immunitaire primaire et secondaire">
      <Defs />
      <line x1={60} y1={230} x2={640} y2={230} stroke="var(--muted)" /><line x1={60} y1={30} x2={60} y2={230} stroke="var(--muted)" />
      {[0, 10, 20, 30, 40, 50, 60].map(d => <g key={d}><line x1={X(d)} x2={X(d)} y1={230} y2={235} stroke="var(--muted)" /><text x={X(d)} y={250} textAnchor="middle" fontSize={12} className="axis">{d}</text></g>)}
      <text x={640} y={272} textAnchor="end" fontSize={12} className="axis">jours</text>
      <text x={22} y={130} fontSize={12} className="axis" textAnchor="middle" transform="rotate(-90 22 130)">taux d’anticorps</text>
      <line x1={60} x2={640} y1={Y(.6)} y2={Y(.6)} stroke="var(--pos)" strokeDasharray="6 4" /><text x={636} y={Y(.6) - 5} textAnchor="end" fontSize={11.5} fill="var(--pos-strong)">seuil de protection</text>
      <polyline points={pts(tot, 0, end)} fill="none" stroke="var(--accent-strong)" strokeWidth={3} />
      <g><Syringe x={X(0)} y={262} r={-90} s={.55} /><text x={X(0) + 10} y={274} fontSize={11.5}>1er contact</text></g>
      {i === 2 && <g><Syringe x={X(31)} y={262} r={-90} s={.55} /><text x={X(31) + 10} y={274} fontSize={11.5}>2e contact / rappel</text></g>}
      <text x={X(4)} y={Y(2.5)} fontSize={14} fontWeight={700} fill="var(--accent-strong)" className="halo">réponse primaire</text>
      <text x={X(4)} y={Y(2.5) + 17} fontSize={12.5} className="axis halo">lente (≈ 1 semaine), faible</text>
      {i >= 1 && <g><Img k="lb" cx={X(24)} cy={Y(2.2)} w={30} /><Img k="lt" cx={X(28)} cy={Y(2.2)} w={30} /><text x={X(26)} y={Y(2.2) - 22} textAnchor="middle" fontSize={12.5} className="halo">cellules mémoire</text></g>}
      {i === 2 && <g><text x={X(35.5)} y={Y(5.2)} textAnchor="end" fontSize={14} fontWeight={700} fill="var(--accent-strong)" className="halo">réponse secondaire</text><text x={X(35.5)} y={Y(5.2) + 17} textAnchor="end" fontSize={12.5} className="axis halo">rapide, forte, durable</text></g>}
    </svg>
    <StepNav i={i} set={setI} steps={MEM} />
  </Fig>;
}

// ================= Fonctionnement d'un vaccin classique =================
const VC = [
  { t: "Préparer l’antigène", d: "On récupère soit le microbe entier rendu inoffensif (tué, dit inactivé, ou affaibli, dit atténué), soit un morceau du microbe qui porte ses antigènes, soit sa toxine rendue inoffensive (anatoxine)." },
  { t: "Ajouter des adjuvants", d: "On ajoute souvent des adjuvants : des substances qui renforcent la réaction de l’organisme au vaccin." },
  { t: "Injecter le vaccin", d: "Le vaccin est injecté (ou parfois avalé, comme l’ancien vaccin oral contre la polio). Les antigènes ne peuvent pas rendre malade." },
  { t: "L’organisme réagit", d: "La réponse innée donne l’alerte, puis la réponse adaptative se met en place : des lymphocytes B produisent des anticorps spécifiques et il se forme des lymphocytes B et T mémoire." },
  { t: "Le vrai microbe arrive", d: "Plus tard, si le vrai microbe entre, les cellules mémoire le reconnaissent tout de suite : la réponse secondaire, rapide et forte, l’élimine avant qu’il ne rende malade." },
];
export function VaccinClassique() {
  const [i, setI] = useStep(VC.length);
  return <Fig credit={SERVIER}>
    <svg viewBox="0 0 660 270" role="img" aria-label="Fonctionnement d’un vaccin classique">
      <Defs />
      {i === 0 && <g>
        <Vir x={110} y={110} s={1.6} /><Arrow d="M160 110 L230 70" /><Arrow d="M160 110 L230 115" /><Arrow d="M160 110 L230 165" />
        <Vir x={280} y={65} s={1.2} dead /><text x={310} y={70} fontSize={13}>microbe tué (inactivé) ou affaibli (atténué)</text>
        <Vir x={280} y={117} s={1.4} frag /><text x={310} y={122} fontSize={13}>morceau du microbe portant ses antigènes</text>
        <g transform="translate(280 170)">{[0, 1, 2].map(k => <circle key={k} cx={k * 9 - 9} cy={0} r={5} fill="#8e44ad" opacity={.5} />)}<path d="M-16 -10 L16 10" stroke="var(--neg)" strokeWidth={3} /></g><text x={310} y={175} fontSize={13}>toxine rendue inoffensive (anatoxine)</text>
        <text x={50} y={230} fontSize={13} className="axis">le microbe dangereux</text>
      </g>}
      {i === 1 && <g>
        <path d="M280 60 L280 110 L240 200 Q236 214 250 214 L390 214 Q404 214 400 200 L360 110 L360 60 Z" fill="#eaf2f8" stroke="#5d6d7e" strokeWidth={2.5} />
        <path d="M258 170 L382 170 L398 205 Q400 212 392 212 L248 212 Q240 212 242 205 Z" fill="#aed6f1" opacity={.8} />
        <Vir x={290} y={190} s={.8} frag /><Vir x={340} y={192} s={.8} frag />
        {[[310, 185], [325, 198], [360, 186], [300, 205]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={4} fill="#f5b041" />)}
        <text x={420} y={150} fontSize={13}>antigènes</text><text x={420} y={170} fontSize={13} fill="#b9770e">+ adjuvants (renforcent la réaction)</text>
      </g>}
      {i === 2 && <g>
        <path d="M120 160 Q300 120 540 150 L540 210 Q300 190 120 220 Z" fill="var(--body)" />
        <text x={500} y={240} fontSize={12} className="axis">bras</text>
        <Syringe x={330} y={110} r={60} s={1.6} />
        <Vir x={350} y={185} s={.6} frag /><Vir x={320} y={178} s={.6} frag /><Vir x={370} y={176} s={.6} frag />
      </g>}
      {i === 3 && <g>
        <Vir x={100} y={130} s={.9} frag /><Img k="dendri" cx={170} cy={130} w={60} /><Arrow d="M205 130 L250 130" />
        <Img k="lb" cx={290} cy={100} w={46} /><Img k="lt" cx={290} cy={170} w={46} /><text x={290} y={70} textAnchor="middle" fontSize={12}>lymphocyte B</text><text x={290} y={207} textAnchor="middle" fontSize={12}>lymphocyte T</text><text x={170} y={175} textAnchor="middle" fontSize={12}>cellule dendritique</text><text x={100} y={105} textAnchor="middle" fontSize={12}>antigène</text>
        {[[350, 70, -20], [370, 95, 10], [355, 120, 30], [385, 60, -40], [390, 125, 0]].map(([a, b, r], k) => <Ab key={k} x={a} y={b} r={r} s={1.2} />)}
        <text x={410} y={100} fontSize={13}>anticorps spécifiques</text>
        <Arrow d="M320 170 L420 190" />
        <Img k="lb" cx={450} cy={200} w={34} /><Img k="lt" cx={490} cy={200} w={34} /><text x={520} y={205} fontSize={13} fontWeight={700}>LB et LT mémoire</text>
        <text x={120} y={250} fontSize={12} className="axis">pas de maladie : l’antigène est inoffensif</text>
      </g>}
      {i === 4 && <g>
        <Vir x={200} y={130} s={1.5} /><Img k="lb" cx={110} cy={90} w={40} /><Img k="lt" cx={110} cy={170} w={40} /><text x={60} y={225} fontSize={12}>cellules mémoire</text>
        {[[170, 95, 150], [240, 95, -150], [165, 165, 30], [240, 170, -30], [200, 85, 180], [200, 180, 0]].map(([a, b, r], k) => <Ab key={k} x={a} y={b} r={r} s={1.1} />)}
        <Arrow d="M280 130 L360 130" /><Vir x={420} y={130} s={1.4} dead /><text x={460} y={125} fontSize={14} fontWeight={700} fill="var(--pos-strong)">microbe éliminé :</text><text x={460} y={145} fontSize={13}>pas de maladie</text>
      </g>}
    </svg>
    <StepNav i={i} set={setI} steps={VC} />
  </Fig>;
}

// ================= Les types de vaccins =================
const TYPES = [
  { n: "Vivant atténué", i: "att", w: "le microbe vivant, affaibli", ex: "rougeole-oreillons-rubéole (ROR), BCG (tuberculose), fièvre jaune, rotavirus" },
  { n: "Inactivé (tué)", i: "dead", w: "le microbe entier, tué", ex: "polio injectable, rage, grippe, hépatite A" },
  { n: "Anatoxine", i: "tox", w: "la toxine rendue inoffensive", ex: "tétanos, diphtérie" },
  { n: "Sous-unitaire (fragment)", i: "frag", w: "un morceau du microbe portant ses antigènes", ex: "hépatite B, papillomavirus (HPV), coqueluche acellulaire" },
  { n: "ARN messager", i: "arn", w: "les instructions (ARNm) pour fabriquer un antigène, dans une enveloppe de lipides", ex: "vaccins contre la Covid-19 de Pfizer-BioNTech et Moderna" },
  { n: "Vecteur viral", i: "vec", w: "un virus inoffensif qui porte le gène d’un antigène", ex: "vaccins contre la Covid-19 d’AstraZeneca et Janssen ; vaccin contre Ebola" },
];
function TypeIcon({ i }) {
  return <svg viewBox="-30 -30 60 60" width="56" height="56" aria-hidden="true">
    {i === "att" && <g opacity={.7}><Vir x={0} y={0} s={1.1} /></g>}
    {i === "dead" && <Vir x={0} y={0} s={1.1} dead />}
    {i === "tox" && <g>{[-10, 0, 10].map(k => <circle key={k} cx={k} cy={0} r={6} fill="#8e44ad" opacity={.6} />)}<path d="M-18 -10 L18 10" stroke="var(--neg)" strokeWidth={3} /></g>}
    {i === "frag" && <Vir x={0} y={0} s={2} frag />}
    {i === "arn" && <g><circle r={22} fill="#fdebd0" stroke="#e67e22" strokeDasharray="3 2" strokeWidth={2} /><path d="M-14 0 q4 -7 7 0 q4 7 7 0 q4 -7 7 0 q4 7 7 0" fill="none" stroke="#c0392b" strokeWidth={2.5} /></g>}
    {i === "vec" && <g><polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" fill="#d6eaf8" stroke="#2874a6" strokeWidth={2} /><path d="M-8 0 q3 -6 6 0 q3 6 6 0 q3 -6 6 0" fill="none" stroke="#c0392b" strokeWidth={2.5} /></g>}
  </svg>;
}
export function TypesVaccins() {
  return <Fig caption="Tous les vaccins ont le même but : présenter un antigène au système immunitaire sans rendre malade, pour qu’il fabrique des anticorps et des cellules mémoire.">
    <div className="vgrid">{TYPES.map(t => <div key={t.n} className="vcard"><TypeIcon i={t.i} /><b>{t.n}</b><span className="small"><b>On injecte :</b> {t.w}</span><span className="small muted">Exemples : {t.ex}</span></div>)}</div>
  </Fig>;
}

// ================= Vaccins à ARN messager et à vecteur viral =================
const AV = {
  arn: [
    { t: "Fabrication en laboratoire", d: "L’ARN messager qui contient le gène de la protéine Spike du coronavirus est fabriqué en laboratoire, puis enfermé dans une enveloppe de lipides pour pouvoir entrer dans la cellule sans être détruit." },
    { t: "Administration du vaccin", d: "Le vaccin entre dans les cellules proches du point d’injection. L’ARN messager reste dans le cytoplasme : il n’entre pas dans le noyau." },
    { t: "Le vaccin dans l’organisme", d: "La cellule lit l’ARN messager et fabrique des protéines Spike, inoffensives. L’ARN messager est ensuite détruit ; il ne modifie pas le génome de la cellule." },
    { t: "Activation du système immunitaire", d: "Les protéines Spike sont présentées au système immunitaire, qui les enregistre et s’active : anticorps, lymphocytes et cellules mémoire." },
    { t: "Exposition au virus", d: "Si le vrai virus arrive, le système immunitaire reconnaît sa protéine Spike et produit rapidement des globules blancs et des anticorps spécifiques qui le combattent." },
  ],
  vec: [
    { t: "Fabrication en laboratoire", d: "Le gène portant les instructions pour fabriquer la protéine Spike est ajouté à l’ADN d’un vecteur viral : un autre virus rendu inoffensif pour l’humain." },
    { t: "Administration du vaccin", d: "Le vecteur entre dans les cellules proches du point d’injection. Son ADN entre ensuite dans le noyau de la cellule." },
    { t: "Le vaccin dans l’organisme", d: "Dans le noyau, le gène ajouté est transcrit en ARN, puis traduit dans le cytoplasme en protéines Spike inoffensives. L’ADN du vecteur ne modifie pas le génome de la cellule." },
    { t: "Activation du système immunitaire", d: "Les protéines Spike sont présentées au système immunitaire, qui les enregistre et s’active : anticorps, lymphocytes et cellules mémoire." },
    { t: "Exposition au virus", d: "Si le vrai virus arrive, le système immunitaire reconnaît sa protéine Spike et produit rapidement des globules blancs et des anticorps spécifiques qui le combattent." },
  ],
};
const Spike = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0 L0 -9 M-5 -13 L0 -9 L5 -13" stroke="#e74c3c" strokeWidth={3} fill="none" strokeLinecap="round" /></g>;
export function ArnmVecteur() {
  const [k, setK] = useState("arn");
  const [i, setI] = useStep(5);
  const arn = k === "arn";
  const rna = (x, y, c = "#c0392b") => <path d={`M${x} ${y} q5 -8 10 0 q5 8 10 0 q5 -8 10 0 q5 8 10 0`} fill="none" stroke={c} strokeWidth={2.6} />;
  const vec = (x, y, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}><polygon points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10" fill="#d6eaf8" stroke="#2874a6" strokeWidth={2} />{[30, 90, 150, 210, 270, 330].map(a => <circle key={a} cx={24 * Math.cos(a * Math.PI / 180)} cy={24 * Math.sin(a * Math.PI / 180)} r={3} fill="#2874a6" />)}<path d="M-9 0 q3 -6 6 0 q3 6 6 0 q3 -6 6 0" fill="none" stroke="#1e8449" strokeWidth={2.4} /></g>;
  return <Fig controls={<div className="seg" role="group" aria-label="Type de vaccin">
    <button className={arn ? "on" : ""} onClick={() => { setK("arn"); setI(0); }}>Vaccin à ARN messager</button>
    <button className={!arn ? "on" : ""} onClick={() => { setK("vec"); setI(0); }}>Vaccin à vecteur viral</button></div>}
    caption="D’après le document du cours « Comment fonctionnent les vaccins à ARN messager et à vecteur viral contre la Covid-19 ? ». Les deux vaccins apportent les instructions pour fabriquer la protéine Spike du SARS-CoV-2.">
    <svg viewBox="0 0 660 320" role="img" aria-label="Fonctionnement des vaccins à ARN messager et à vecteur viral">
      <Defs />
      {i === 0 ? <g>
        {arn ? <g><circle cx={200} cy={150} r={60} fill="#fdebd0" stroke="#e67e22" strokeWidth={3} strokeDasharray="5 3" />{rna(165, 150)}<text x={200} y={240} textAnchor="middle" fontSize={13}>ARN messager (gène de Spike)</text><text x={200} y={258} textAnchor="middle" fontSize={13}>dans une enveloppe de lipides</text></g>
          : <g>{vec(200, 150, 2.3)}<text x={200} y={240} textAnchor="middle" fontSize={13}>virus inoffensif (vecteur)</text><text x={200} y={258} textAnchor="middle" fontSize={13}>+ gène de Spike ajouté à son ADN (en vert)</text></g>}
        <Syringe x={460} y={150} r={0} s={2.2} /><text x={440} y={220} textAnchor="middle" fontSize={13} className="axis">préparé en laboratoire</text>
      </g> : <g>
        <circle cx={330} cy={158} r={122} fill="#eaf5ea" stroke="#27ae60" strokeWidth={3} />
        <circle cx={330} cy={158} r={40} fill="#d7bde2" stroke="#8e44ad" strokeWidth={2} /><text x={330} y={153} textAnchor="middle" fontSize={12}>noyau</text>
        <path d="M312 175 q4 -6 8 0 q4 6 8 0 q4 -6 8 0" fill="none" stroke="#6c3483" strokeWidth={2.2} />
        <text x={330} y={312} textAnchor="middle" fontSize={12} className="axis">cellule près du point d’injection</text>
        {i === 1 && (arn ? <>{rna(220, 120)}<Arrow d="M150 80 L210 115" /><text x={30} y={70} fontSize={12.5}>l’ARNm entre</text><text x={30} y={86} fontSize={12.5}>et reste dans le cytoplasme</text></>
          : <>{vec(205, 100, .8)}<Arrow d="M228 115 L298 150" c="#1e8449" id="ahg" /><path d="M318 150 q4 -6 8 0 q4 6 8 0" fill="none" stroke="#1e8449" strokeWidth={2.4} /><text x={30} y={60} fontSize={12.5}>l’ADN du vecteur</text><text x={30} y={76} fontSize={12.5}>entre dans le noyau</text></>)}
        {i === 2 && <>{arn ? rna(220, 120) : <><path d="M318 150 q4 -6 8 0 q4 6 8 0" fill="none" stroke="#1e8449" strokeWidth={2.4} />{rna(390, 120, "#1e8449")}<Arrow d="M360 150 L392 128" c="#1e8449" id="ahg" /><text x={480} y={40} fontSize={12}>transcrit en ARN dans le noyau,</text><text x={480} y={56} fontSize={12}>puis traduit dans le cytoplasme</text></>}
          {[[262, 205, 20], [290, 235, -30], [372, 232, 40], [400, 200, -10], [250, 170, 60]].map(([a, b, r], q) => <Spike key={q} x={a} y={b} r={r} />)}
          <text x={470} y={235} fontSize={12.5} fontWeight={700} fill="#b3303f">protéines Spike</text><text x={470} y={252} fontSize={12.5} fill="#b3303f">(inoffensives)</text><text x={470} y={285} fontSize={12} className="axis">le génome de la cellule</text><text x={470} y={300} fontSize={12} className="axis">n’est pas modifié</text></>}
        {i >= 3 && <>{[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => <Spike key={a} x={330 + 124 * Math.cos(a * Math.PI / 180)} y={158 + 124 * Math.sin(a * Math.PI / 180)} r={a + 90} />)}</>}
        {i === 3 && <><Img k="dendri" cx={560} cy={90} w={60} /><Img k="lb" cx={580} cy={190} w={40} /><Img k="lt" cx={590} cy={250} w={40} />{[[540, 160, -20], [620, 170, 30], [560, 230, 10]].map(([a, b, r], q) => <Ab key={q} x={a} y={b} r={r} />)}<text x={480} y={30} fontSize={12.5}>le système immunitaire</text><text x={480} y={46} fontSize={12.5}>enregistre Spike et s’active</text></>}
        {i === 4 && <><g transform="translate(560 100)"><circle r={24} fill="#f5b7b1" stroke="#922b21" strokeWidth={2} />{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <Spike key={a} x={26 * Math.cos(a * Math.PI / 180)} y={26 * Math.sin(a * Math.PI / 180)} r={a + 90} />)}</g>
          {[[520, 70, 135], [600, 70, -135], [520, 135, 45], [600, 138, -45]].map(([a, b, r], q) => <Ab key={q} x={a} y={b} r={r} />)}
          <text x={500} y={170} fontSize={12.5}>SARS-CoV-2 reconnu</text><text x={500} y={186} fontSize={12.5}>et neutralisé</text><text x={500} y={202} fontSize={12.5}>par les anticorps</text></>}
      </g>}
    </svg>
    <StepNav i={i} set={setI} steps={AV[k]} />
  </Fig>;
}

// ================= Immunité collective : simulation =================
const NC = 26, NR = 14;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function Collective() {
  const [cov, setCov] = useState(50);
  const [seed, setSeed] = useState(7);
  const [state, setState] = useState(null);
  const timer = useRef(null);
  const pop = useMemo(() => { const r = rng(seed * 7919 + 13); const n = NC * NR; const fragile = new Set(); while (fragile.size < 10) fragile.add(Math.floor(r() * n)); const order = Array.from({ length: n }, (_, k) => k); for (let k = n - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; } const vacc = new Set(order.filter(k => !fragile.has(k)).slice(0, Math.round(n * cov / 100))); return { vacc, fragile, r }; }, [cov, seed]);
  useEffect(() => { clearInterval(timer.current); setState(null); }, [cov, seed]);
  useEffect(() => () => clearInterval(timer.current), []);
  const start = () => {
    clearInterval(timer.current);
    const r = rng(seed * 31 + cov);
    const c0 = Math.floor(NR / 2) * NC + Math.floor(NC / 2);
    let start = c0; for (let d = 0; d < 50 && pop.vacc.has(start); d++) start = c0 + d;
    let inf = new Set([start]); let front = [start]; setState({ inf: new Set(inf), done: false });
    timer.current = setInterval(() => {
      const nf = [];
      front.forEach(k => { const x = k % NC, y = Math.floor(k / NC); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= NC || Y >= NR) continue; const j = Y * NC + X; if (inf.has(j) || pop.vacc.has(j)) continue; if (r() < .42) { inf.add(j); nf.push(j); } } });
      front = nf;
      setState({ inf: new Set(inf), done: nf.length === 0 });
      if (!nf.length) clearInterval(timer.current);
    }, 220);
  };
  const n = NC * NR, nv = pop.vacc.size, inf = state ? state.inf : new Set();
  const nonVacc = n - nv, sick = inf.size, fragSick = [...pop.fragile].filter(k => inf.has(k)).length;
  return <Fig caption="Simulation simplifiée : chaque malade peut contaminer ses voisins non vaccinés ; on considère ici que le vaccin protège à 100 %. Les personnes encadrées en orange ne peuvent pas être vaccinées (bébés, personnes malades) : seule la vaccination des autres les protège.">
    <div className="row small"><label className="row" style={{ flex: "1 1 16rem" }}>Couverture vaccinale : <b>{cov} %</b><input type="range" min={0} max={95} step={5} value={cov} onChange={e => setCov(+e.target.value)} aria-label="Couverture vaccinale" /></label>
      <button className="btn small primary" onClick={start}><Icon n="play" />Lancer l’épidémie</button><button className="btn small" onClick={() => setSeed(s => s + 1)}><Icon n="shuffle" />Autre population</button></div>
    <svg viewBox={`0 0 ${NC * 24} ${NR * 24}`} role="img" aria-label="Population et propagation de la maladie">
      {Array.from({ length: n }, (_, k) => { const x = (k % NC) * 24 + 12, y = Math.floor(k / NC) * 24 + 12; const v = pop.vacc.has(k), s = inf.has(k), f = pop.fragile.has(k);
        return <g key={k}><circle cx={x} cy={y - 4} r={4} fill={s ? "#e74c3c" : v ? "#3498db" : "#aab7b8"} /><path d={`M${x - 7} ${y + 9} Q${x} ${y - 4} ${x + 7} ${y + 9} Z`} fill={s ? "#e74c3c" : v ? "#3498db" : "#aab7b8"} />{f && <rect x={x - 10} y={y - 11} width={20} height={22} rx={4} fill="none" stroke="#e67e22" strokeWidth={2} />}</g>; })}
    </svg>
    <div className="row small"><span className="key"><i style={{ background: "#3498db" }} />vacciné</span><span className="key"><i style={{ background: "#aab7b8" }} />non vacciné</span><span className="key"><i style={{ background: "#e74c3c" }} />malade</span><span className="key"><i style={{ background: "transparent", border: "2px solid #e67e22" }} />ne peut pas être vacciné</span></div>
    {state && <div className={"feedback " + (state.done ? (sick / Math.max(1, nonVacc) < .1 ? "ok" : "ko") : "info")} aria-live="polite">{state.done ? <T as="span">{`Épidémie terminée : **${sick} malade${sick > 1 ? "s" : ""}** sur ${nonVacc} personnes non vaccinées (${Math.round(100 * sick / Math.max(1, nonVacc))} %) ; ${fragSick === 0 ? "aucune des 10 personnes qui ne peuvent pas être vaccinées n’a été touchée" : fragSick + " des 10 personnes qui ne peuvent pas être vaccinées " + (fragSick > 1 ? "ont été touchées" : "a été touchée")}. ${sick / Math.max(1, nonVacc) < .1 ? "La maladie s’est vite arrêtée : c’est l’immunité collective. Relance avec « Autre population » pour vérifier." : "Augmente la couverture vaccinale et relance."}`}</T> : `La maladie se propage… ${sick} malades`}</div>}
  </Fig>;
}

// ================= Vaccination ou sérothérapie : immunité active ou passive =================
export function ActivePassive() {
  const [sv, setSv] = useState(true); const [ss, setSs] = useState(true);
  const X = w => 70 + w * 28, Y = v => 220 - v * 150;
  const vacc = w => w < 1 ? 0 : w < 6 ? Math.pow((w - 1) / 5, 1.5) * .7 : .7 + .3 * Math.min(1, (w - 6) / 3);
  const ser = w => .95 * Math.exp(-w / 2.6);
  const line = fn => Array.from({ length: 81 }, (_, k) => k / 4).map(w => `${X(w).toFixed(1)},${Y(Math.min(1, fn(w))).toFixed(1)}`).join(" ");
  return <Fig caption="Allure générale : le sérum protège tout de suite mais pendant quelques semaines seulement ; le vaccin met du temps à agir mais protège longtemps (avec des rappels).">
    <div className="row small"><label className="chk"><input type="checkbox" checked={ss} onChange={e => setSs(e.target.checked)} /><span style={{ color: "#c0392b", fontWeight: 600 }}>sérothérapie (immunité passive)</span></label><label className="chk"><input type="checkbox" checked={sv} onChange={e => setSv(e.target.checked)} /><span style={{ color: "var(--accent-strong)", fontWeight: 600 }}>vaccination (immunité active)</span></label></div>
    <svg viewBox="0 0 660 260" role="img" aria-label="Évolution de la protection après un sérum ou un vaccin">
      <line x1={70} y1={220} x2={640} y2={220} stroke="var(--muted)" /><line x1={70} y1={50} x2={70} y2={220} stroke="var(--muted)" />
      {[0, 4, 8, 12, 16, 20].map(w => <g key={w}><line x1={X(w)} x2={X(w)} y1={220} y2={225} stroke="var(--muted)" /><text x={X(w)} y={240} textAnchor="middle" fontSize={12} className="axis">{w}</text></g>)}
      <text x={640} y={256} textAnchor="end" fontSize={12} className="axis">semaines après l’injection</text>
      <text x={26} y={140} fontSize={12} className="axis" textAnchor="middle" transform="rotate(-90 26 140)">anticorps dans le sang</text>
      <line x1={70} x2={640} y1={Y(.25)} y2={Y(.25)} stroke="var(--pos)" strokeDasharray="6 4" /><text x={636} y={Y(.25) - 5} textAnchor="end" fontSize={11.5} fill="var(--pos-strong)">seuil de protection</text>
      {ss && <><polyline points={line(ser)} fill="none" stroke="#c0392b" strokeWidth={3} /><text x={X(1.2)} y={Y(.93)} fontSize={12.5} fill="#b3303f" fontWeight={700} className="halo">sérum : immédiat, temporaire</text></>}
      {sv && <><polyline points={line(vacc)} fill="none" stroke="var(--accent-strong)" strokeWidth={3} /><text x={X(10)} y={Y(.83)} fontSize={12.5} fill="var(--accent-strong)" fontWeight={700} className="halo">vaccin : lent, durable (mémoire)</text></>}
    </svg>
    <div className="tbl-wrap"><table className="tbl"><thead><tr><th></th><th>Vaccination</th><th>Sérothérapie</th></tr></thead><tbody>
      <tr><td>On injecte</td><td>des antigènes inoffensifs</td><td>des anticorps « tout prêts » (sérum)</td></tr>
      <tr><td>Immunité</td><td>active : l’organisme fabrique ses anticorps</td><td>passive : les anticorps viennent d’ailleurs</td></tr>
      <tr><td>Délai</td><td>quelques semaines</td><td>immédiate</td></tr>
      <tr><td>Durée</td><td>longue (mémoire, rappels)</td><td>courte (quelques semaines)</td></tr>
      <tr><td>Usage</td><td>préventif, avant la maladie</td><td>curatif ou d’urgence, quand la maladie est déclarée ou le risque immédiat</td></tr>
    </tbody></table></div>
  </Fig>;
}

// ================= Sérovaccination antitétanique (graphique du cours) =================
const TK = [[0, 0], [0.005, 1], [0.025, 2], [0.1, 3], [0.5, 4], [1, 4.45], [10, 5.6]];
const pos = v => { if (v <= 0) return 0; for (let k = 1; k < TK.length; k++) { const [a, pa] = TK[k - 1], [b, pb] = TK[k]; if (v <= b) { if (a === 0) return pb * v / b; return pa + (pb - pa) * Math.log(v / a) / Math.log(b / a); } } return 5.6; };
const SER = [[0, .012], [.5, .5], [1, .11], [2, .03], [3, .011], [4, .0058], [5, .0042], [6, .003], [7, .0015], [8, .0008], [9, .0005]];
const VAC = [[0, 0], [1, .0015], [2, .018], [3, .05], [4, .07], [4.3, .075], [5, .4], [6, .8], [7, .9], [8, .6], [8.3, .5], [9, 12]];
const interp = (D, t) => { for (let k = 1; k < D.length; k++) if (t <= D[k][0]) { const [a, va] = D[k - 1], [b, vb] = D[k]; const f = (t - a) / (b - a); return va <= 0 || vb <= 0 ? va + (vb - va) * f : Math.exp(Math.log(va) + (Math.log(vb) - Math.log(va)) * f); } return D[D.length - 1][1]; };
export function Serovaccination() {
  const [t, setT] = useState(3);
  const [show, setShow] = useState({ s: true, v: true });
  const X = w => 80 + w * 62, Y = v => 260 - pos(v) * 40;
  const curve = D => { const pts = []; for (let w = 0; w <= 9; w += .05) pts.push(`${X(w).toFixed(1)},${Y(interp(D, w)).toFixed(1)}`); return pts.join(" "); };
  const vs = interp(SER, t), vv = interp(VAC, t), prot = Math.max(vs, vv) >= .01;
  const f = v => v >= 1 ? v.toFixed(1).replace(".", ",") : v >= .01 ? v.toFixed(3).replace(".", ",") : v.toFixed(4).replace(".", ",");
  return <Fig caption="Taux d’antitoxines tétaniques (UI/mL de plasma) après une sérovaccination : sérum et vaccin injectés le jour 0, puis deux rappels de vaccin (semaines 4 et 8). Graphique redessiné d’après le document du cours ; l’échelle verticale n’est pas régulière.">
    <div className="row small"><label className="chk"><input type="checkbox" checked={show.s} onChange={e => setShow(o => ({ ...o, s: e.target.checked }))} /><span style={{ color: "#c0392b", fontWeight: 600 }}>anticorps du sérum</span></label><label className="chk"><input type="checkbox" checked={show.v} onChange={e => setShow(o => ({ ...o, v: e.target.checked }))} /><span style={{ color: "var(--accent-strong)", fontWeight: 600 }}>anticorps produits grâce au vaccin</span></label></div>
    <svg viewBox="0 0 700 330" role="img" aria-label="Évolution des anticorps antitétaniques après une sérovaccination">
      <Defs />
      <rect x={80} y={Y(.15)} width={560} height={Y(.01) - Y(.15)} className="protzone" />
      <line x1={80} x2={640} y1={Y(.01)} y2={Y(.01)} stroke="var(--pos)" strokeDasharray="6 4" />
      <text x={636} y={Y(.15) + 16} textAnchor="end" fontSize={12} fill="var(--pos-strong)">zone de protection</text>
      <text x={636} y={Y(.01) + 14} textAnchor="end" fontSize={11} fill="var(--pos-strong)">seuil ≈ 0,01 UI/mL</text>
      <line x1={80} y1={260} x2={650} y2={260} stroke="var(--muted)" /><line x1={80} y1={20} x2={80} y2={260} stroke="var(--muted)" />
      {TK.map(([v]) => <g key={v}><line x1={75} x2={80} y1={Y(v)} y2={Y(v)} stroke="var(--muted)" /><text x={70} y={Y(v) + 4} textAnchor="end" fontSize={11.5} className="axis">{String(v).replace(".", ",")}</text></g>)}
      <path d={`M74 ${Y(1) - 12} l12 -4 M74 ${Y(1) - 7} l12 -4`} stroke="var(--muted)" />
      {Array.from({ length: 10 }, (_, w) => <g key={w}><line x1={X(w)} x2={X(w)} y1={260} y2={265} stroke="var(--muted)" /><text x={X(w)} y={280} textAnchor="middle" fontSize={12} className="axis">{w}</text></g>)}
      <text x={650} y={298} textAnchor="end" fontSize={12} className="axis">temps (semaines)</text>
      {[[0, "sérum + vaccin"], [4, "rappel 1"], [8, "rappel 2"]].map(([w, l]) => <g key={w}><path d={`M${X(w)} 318 L${X(w)} 300`} stroke="var(--accent-strong)" strokeWidth={2} markerEnd="url(#ahb)" /><text x={X(w) + 6} y={322} fontSize={12} fill="var(--accent-strong)" fontWeight={700}>{l}</text></g>)}
      {show.s && <polyline points={curve(SER)} fill="none" stroke="#c0392b" strokeWidth={3} />}
      {show.v && <polyline points={curve(VAC)} fill="none" stroke="var(--accent-strong)" strokeWidth={3} />}
      <line x1={X(t)} x2={X(t)} y1={20} y2={260} stroke="var(--text)" strokeDasharray="3 3" />
      {show.s && <circle cx={X(t)} cy={Y(vs)} r={5} fill="#c0392b" />}{show.v && <circle cx={X(t)} cy={Y(vv)} r={5} fill="var(--accent-strong)" />}
    </svg>
    <label className="row"><span className="small">Semaine : <b>{String(t).replace(".", ",")}</b></span><input type="range" min={0} max={9} step={.5} value={t} onChange={e => setT(+e.target.value)} style={{ flex: "1 1 12rem" }} aria-label="Semaine" /></label>
    <div className={"feedback " + (prot ? "ok" : "ko")}>Semaine {String(t).replace(".", ",")} : sérum {f(vs)} UI/mL · vaccin {f(vv)} UI/mL → {prot ? "la personne est protégée" : "la personne n’est pas protégée"} {prot ? (vs >= vv ? "(surtout grâce au sérum)." : "(grâce à ses propres anticorps).") : "."}</div>
  </Fig>;
}

// ================= Plasma de convalescent (Covid-19) =================
const PL = [
  { t: "Une personne est infectée", d: "Au début, elle n’a pas encore d’anticorps dans le sang pour combattre ce nouveau virus." },
  { t: "Immunité active", d: "Son système immunitaire fabrique de nouveaux anticorps spécifiques : la personne se rétablit. On dit qu’elle est convalescente." },
  { t: "Don de plasma", d: "On prélève son plasma (la partie liquide du sang, qui contient les anticorps)." },
  { t: "Transfusion : immunité passive", d: "Un autre malade, infecté par le même virus, reçoit ce plasma : les anticorps tout prêts l’aident à combattre le virus." },
  { t: "Et les résultats ?", d: "En 2020, ces essais semblaient prometteurs. Le grand essai britannique RECOVERY (2021) n’a toutefois montré aucun bénéfice sur la mortalité des patients hospitalisés : on ne l’utilise plus que dans des cas très particuliers. La vaccination reste la meilleure protection." },
];
export function Plasma() {
  const [i, setI] = useStep(PL.length);
  const person = (x, fill, viruses, abs) => <g><g transform={`translate(${x - 72} 12) scale(.48)`}><Body fill={fill} /></g>
    {viruses && [[x - 14, 85], [x + 14, 95], [x, 120]].map(([a, b], k) => <g key={k} transform={`translate(${a} ${b}) scale(.5)`}><circle r={10} fill="#7d3c98" />{[0, 60, 120, 180, 240, 300].map(q => <line key={q} x1={0} y1={0} x2={15 * Math.cos(q * Math.PI / 180)} y2={15 * Math.sin(q * Math.PI / 180)} stroke="#7d3c98" strokeWidth={2.5} />)}</g>)}
    {abs && [[x - 18, 105, 20], [x + 18, 112, -20], [x + 2, 135, 0], [x - 14, 150, 30]].map(([a, b, r], k) => <Ab key={k} x={a} y={b} r={r} />)}</g>;
  return <Fig caption="D’après une infographie de l’AFP reproduite dans le cours (thérapie par plasma d’un convalescent).">
    <svg viewBox="0 0 660 330" role="img" aria-label="Thérapie par plasma de convalescent">
      <Defs />
      {person(140, "var(--body)", i === 0, i >= 1)}
      <text x={140} y={315} textAnchor="middle" fontSize={13}>{i === 0 ? "personne infectée" : "personne guérie (convalescente)"}</text>
      {i >= 2 && <g><rect x={290} y={110} width={70} height={100} rx={10} fill="#fcf3cf" stroke="#b7950b" strokeWidth={2} />{[[310, 140, 0], [335, 160, 20], [315, 185, -20]].map(([a, b, r], k) => <Ab key={k} x={a} y={b} r={r} />)}<text x={325} y={230} textAnchor="middle" fontSize={12.5}>plasma riche</text><text x={325} y={246} textAnchor="middle" fontSize={12.5}>en anticorps</text><Arrow d="M210 160 L285 160" /></g>}
      {i >= 3 && <g><Arrow d="M365 160 L440 160" />{person(520, "var(--body)", true, true)}<text x={520} y={315} textAnchor="middle" fontSize={13}>autre malade transfusé</text>
        <text x={430} y={40} fontSize={13} fontWeight={700} fill="var(--accent-strong)">immunité passive</text></g>}
      {i >= 1 && <text x={60} y={40} fontSize={13} fontWeight={700} fill="var(--pos-strong)">immunité active</text>}
    </svg>
    <StepNav i={i} set={setI} steps={PL} />
  </Fig>;
}
