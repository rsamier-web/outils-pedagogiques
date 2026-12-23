import React from "react";
import { Experience, Recap, MONTAGE_CU, MONTAGE_CA } from "./d1.jsx";
import { Enthalpie, DIAG_ENTH } from "./d2.jsx";
import { Etats, Diffusion, DeltaNg } from "./d3.jsx";
import { QuatreCas, EauEq, Balance, Arbre } from "./d4.jsx";
import { Solvay, SOLVAY_USINE } from "./d5.jsx";
import { Photos, LabelFig } from "./common.jsx";

const D = {
  experience: Experience, recap: Recap,
  enthalpie: Enthalpie, etats: Etats, diffusion: Diffusion, delta_ng: DeltaNg,
  quatre_cas: QuatreCas, eau_eq: EauEq, balance: Balance, arbre: Arbre, solvay: Solvay,
  diag_enth: () => <LabelFig def={DIAG_ENTH} caption="Diagramme d’enthalpie d’une réaction exothermique. Légende-le de mémoire avec « Je m’entraîne »." />,
  montage_cu: () => <LabelFig def={MONTAGE_CU} caption="Le montage de l’expérience n° 2 (formation de l’hydroxyde de cuivre(II))." />,
  montage_ca: () => <LabelFig def={MONTAGE_CA} caption="Le montage de l’expérience n° 3 (l’eau sur le calcium) : recueillir et identifier le gaz." />,
  solvay_usine: () => <LabelFig def={SOLVAY_USINE} caption="Schéma simplifié d’une installation Solvay. Les numéros renvoient aux quatre réactions du procédé." />,
};
export const DIAGRAM_IDS = Object.keys(D);
export function Diagram({ id, props }) {
  const C = D[id];
  if (!C) return <div className="feedback ko">Schéma introuvable : {id}</div>;
  return <C {...(props || {})} />;
}
// Schémas à légender (cartes mémoire, exercices de légende, évaluations)
export const LABELDEFS = {
  diag_enth: { def: DIAG_ENTH, t: "Le diagramme d’enthalpie" },
  montage_cu: { def: MONTAGE_CU, t: "Le montage de l’expérience 2" },
  montage_ca: { def: MONTAGE_CA, t: "Le montage de l’expérience 3" },
  solvay_usine: { def: SOLVAY_USINE, t: "L’installation Solvay" },
};
export function LabelView({ fig, highlight, numbers }) {
  const L = LABELDEFS[fig];
  return <LabelFig def={L.def} highlight={highlight} numbers={numbers} credit={L.credit} />;
}
export function Visual({ v }) {
  if (!v) return null;
  if (v.diagram) return <Diagram id={v.diagram} props={v.props} />;
  if (v.photos) return <Photos keys={v.photos} />;
  return null;
}
