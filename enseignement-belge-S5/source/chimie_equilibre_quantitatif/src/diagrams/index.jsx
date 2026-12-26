import React from "react";
import { GraphC, Notation, Concentration, Puissances, Relation, GRAPHE_DEF } from "./e1.jsx";
import { Constructeur, Solide, Initiales, Temperature, DegreAvancement, EchelleK, EXPR_DEF } from "./e2.jsx";
import { Methode, SecondDegre, Choix, AdvTable, TABLEAU_DEF } from "./e3.jsx";
import { Pressions, Ocean, Ampoule, Carres, AMPOULE_DEF } from "./e4.jsx";
import { Photos, LabelFig } from "./common.jsx";

const D = {
  graphe: GraphC, notation: Notation, concentration: Concentration, puissances: Puissances, relation: Relation,
  constructeur: Constructeur, solide: Solide, initiales: Initiales, temperature: Temperature, avancement: DegreAvancement, echelle: EchelleK,
  methode: Methode, second_degre: SecondDegre, choix: Choix, pressions: Pressions, ocean: Ocean, ampoule: Ampoule, carres: Carres,
  expression: () => <LabelFig def={EXPR_DEF} caption="L’expression générale de la constante d’équilibre. Légende-la de mémoire avec « Je m’entraîne »." />,
  graphe_leg: () => <LabelFig def={GRAPHE_DEF} caption="Concentrations initiales et concentrations à l’équilibre sur un graphique." />,
  tableau_leg: () => <LabelFig def={TABLEAU_DEF} caption="Le tableau d’avancement (bilan de matière), l’outil de tous les calculs du chapitre." />,
  ampoule_leg: () => <LabelFig def={AMPOULE_DEF} caption="Une ampoule à décanter contenant deux liquides non miscibles." />,
};
export const DIAGRAM_IDS = Object.keys(D);
export { AdvTable };
export function Diagram({ id, props }) {
  const C = D[id];
  if (!C) return <div className="feedback ko">Schéma introuvable : {id}</div>;
  return <C {...(props || {})} />;
}
// Schémas à légender (cartes mémoire, exercices de légende, évaluations)
export const LABELDEFS = {
  expression: { def: EXPR_DEF, t: "L’expression de Kc" },
  tableau: { def: TABLEAU_DEF, t: "Le tableau d’avancement" },
  graphe: { def: GRAPHE_DEF, t: "Le graphique des concentrations" },
  ampoule: { def: AMPOULE_DEF, t: "L’ampoule à décanter" },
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
