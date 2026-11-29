import React from "react";
import { Pandemies, Microbiote, Tailles, Cellules, Bacterie, Phage, Scissiparite, CycleViral, ModesBacteries, Resistance, Traitements, BACTERIE, PHAGE } from "./ch1.jsx";
import { Echanges, Lymph, Leucocytes, Hemogramme, Hematopoiese, Souches, Till, LYMPH, HEMATO } from "./ch2.jsx";
import { Greffes, SoiNonSoi, Antigenes, DeuxReponses } from "./ch3.jsx";
import { VoiesEntree, Barrieres, Inflammation, Phagocytose, Fievre, Medicaments, Defense } from "./ch4.jsx";
import { Memoire, VaccinClassique, TypesVaccins, ArnmVecteur, Collective, ActivePassive, Serovaccination, Plasma } from "./ch7.jsx";
import { Photos, LabelFig } from "./common.jsx";

const D = {
  pandemies: Pandemies, microbiote: Microbiote, tailles: Tailles, cellules: Cellules, bacterie: Bacterie, phage: Phage, scissiparite: Scissiparite,
  cycle_viral: CycleViral, modes: ModesBacteries, resistance: Resistance, traitements: Traitements,
  echanges: Echanges, lymph: Lymph, leucocytes: Leucocytes, hemogramme: Hemogramme, hematopoiese: Hematopoiese, souches: Souches, till: Till,
  greffes: Greffes, soi: SoiNonSoi, antigenes: Antigenes, deux_reponses: DeuxReponses,
  voies: VoiesEntree, barrieres: Barrieres, inflammation: Inflammation, phagocytose: Phagocytose, fievre: Fievre, medicaments: Medicaments, defense: Defense,
  memoire: Memoire, vaccin_classique: VaccinClassique, types_vaccins: TypesVaccins, arnm_vecteur: ArnmVecteur, collective: Collective, active_passive: ActivePassive, serovaccination: Serovaccination, plasma: Plasma,
};
export const DIAGRAM_IDS = Object.keys(D);
export function Diagram({ id, props }) {
  const C = D[id];
  if (!C) return <div className="feedback ko">Schéma introuvable : {id}</div>;
  return <C {...(props || {})} />;
}
// Schémas à légender (cartes mémoire, exercices de légende)
export const LABELDEFS = { bacterie: { def: BACTERIE, t: "Une bactérie" }, phage: { def: PHAGE, t: "Un virus bactériophage" }, lymph: { def: LYMPH, t: "Le système lymphatique" }, hemato: { def: HEMATO, t: "L’hématopoïèse" } };
export function LabelView({ fig, highlight, numbers }) {
  const L = LABELDEFS[fig];
  if (fig === "lymph") return <Lymph highlight={highlight} numbers={numbers} />;
  return <LabelFig def={L.def} highlight={highlight} numbers={numbers} />;
}
export function Visual({ v }) {
  if (!v) return null;
  if (v.diagram) return <Diagram id={v.diagram} props={v.props} />;
  if (v.photos) return <Photos keys={v.photos} />;
  return null;
}
