import React from "react";
import { Fonctions, Organisation, Encephale, CorpsSN, NerfsCraniens, ENCEPHALE, CORPS } from "./p1.jsx";
import { Recepteurs, Peau, PeauStim, Densite, Fuseau, Plaque, PEAU, PLAQUE } from "./p2.jsx";
import { Neurone, Formes, Nerf, Synapse, NEURONE, NERF, SYNAPSE } from "./p3.jsx";
import { Myeline, Enroulement, SchwannOligo, Moelle, Sep, Glie, Plasticite, MYELINE, MOELLE } from "./p4.jsx";
import { Os, Lcr, Choc, Meninges, MENINGES } from "./p5.jsx";
import { Homeostasie, Boucle, Sna, CoeurExp, Reflexe } from "./p6.jsx";
import { Oeil, Retine, Mariotte, Gout, Odorat, Oreille, TrajetSon, Equilibre, Son, Decibels, Surdite, OEIL, GOUT, ODORAT, OREILLE } from "./p7.jsx";
import { Photos, LabelFig } from "./common.jsx";
import { SERVIER } from "../art.js";

const D = {
  fonctions: Fonctions, organisation: Organisation, encephale: Encephale, corps: CorpsSN, craniens: NerfsCraniens,
  recepteurs: Recepteurs, peau: Peau, peau_stim: PeauStim, densite: Densite, fuseau: Fuseau, plaque: Plaque,
  neurone: Neurone, formes: Formes, nerf: Nerf, synapse: Synapse,
  myeline: Myeline, enroulement: Enroulement, schwann_oligo: SchwannOligo, moelle: Moelle, sep: Sep, glie: Glie, plasticite: Plasticite,
  os: Os, lcr: Lcr, choc: Choc, meninges: Meninges,
  homeostasie: Homeostasie, boucle: Boucle, sna: Sna, coeur_exp: CoeurExp, reflexe: Reflexe,
  oeil: Oeil, retine: Retine, mariotte: Mariotte, gout: Gout, odorat: Odorat, oreille: Oreille, trajet_son: TrajetSon, equilibre: Equilibre, son: Son, decibels: Decibels, surdite: Surdite,
};
export const DIAGRAM_IDS = Object.keys(D);
export function Diagram({ id, props }) {
  const C = D[id];
  if (!C) return <div className="feedback ko">Schéma introuvable : {id}</div>;
  return <C {...(props || {})} />;
}
// Schémas à légender (cartes mémoire, exercices de légende, évaluations)
export const LABELDEFS = {
  neurone: { def: NEURONE, t: "Le neurone" },
  corps: { def: CORPS, t: "Le système nerveux dans le corps" },
  encephale: { def: ENCEPHALE, t: "L’encéphale", credit: SERVIER },
  nerf: { def: NERF, t: "Coupe d’un nerf" },
  myeline: { def: MYELINE, t: "La fibre myélinisée" },
  moelle: { def: MOELLE, t: "La moelle épinière" },
  meninges: { def: MENINGES, t: "Les méninges" },
  peau: { def: PEAU, t: "La peau et ses récepteurs", credit: SERVIER },
  plaque: { def: PLAQUE, t: "La plaque motrice" },
  synapse: { def: SYNAPSE, t: "La synapse" },
  oeil: { def: OEIL, t: "L’œil", credit: SERVIER },
  oreille: { def: OREILLE, t: "L’oreille", credit: SERVIER },
  gout: { def: GOUT, t: "Le goût" },
  odorat: { def: ODORAT, t: "L’odorat" },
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
