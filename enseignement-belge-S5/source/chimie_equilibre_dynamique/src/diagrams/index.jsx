import React from "react";
import { MgHcl, FeScn, AvantApres, MATERIEL } from "./c1.jsx";
import { Graph, LireGraphe, TableauMethode, Stoechio, GRAPHE_EQ } from "./c2.jsx";
import { Dichromate, Cristal, Isole, Dynamique, FLACON } from "./c3.jsx";
import { Equation, Simulation, Canot, Berlins, No2, EQUATION } from "./c4.jsx";
import { Photos, LabelFig } from "./common.jsx";

const D = {
  mg_hcl: MgHcl, fe_scn: FeScn, avant_apres: AvantApres,
  graphe: Graph, lire_graphe: LireGraphe, tableau: TableauMethode, stoechio: Stoechio,
  dichromate: Dichromate, cristal: Cristal, isole: Isole, dynamique: Dynamique,
  equation: Equation, simulation: Simulation, canot: Canot, berlins: Berlins, no2: No2,
  materiel: () => <LabelFig def={MATERIEL} caption="Le matériel utilisé dans les expériences du chapitre." />,
  flacon: () => <LabelFig def={FLACON} caption="Une solution saturée avec excès en système isolé : un exemple d’état d’équilibre dynamique." />,
  graphe_eq: () => <LabelFig def={GRAPHE_EQ} caption="Évolution des concentrations des réactifs et du produit jusqu’à l’état d’équilibre dynamique (réaction Fe³⁺ + SCN⁻)." />,
  equation_eq: () => <LabelFig def={EQUATION} caption="Équation d’une réaction qui aboutit à un état d’équilibre dynamique." />,
};
export const DIAGRAM_IDS = Object.keys(D);
export function Diagram({ id, props }) {
  const C = D[id];
  if (!C) return <div className="feedback ko">Schéma introuvable : {id}</div>;
  return <C {...(props || {})} />;
}
// Schémas à légender (cartes mémoire, exercices de légende, évaluations)
export const LABELDEFS = {
  flacon: { def: FLACON, t: "La solution saturée avec excès" },
  equation: { def: EQUATION, t: "L’équation d’un équilibre" },
  graphe: { def: GRAPHE_EQ, t: "Le graphique d’un équilibre" },
  materiel: { def: MATERIEL, t: "Le matériel de laboratoire" },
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
