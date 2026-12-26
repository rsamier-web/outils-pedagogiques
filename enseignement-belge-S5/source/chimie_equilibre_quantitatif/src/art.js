// Photographies libres de Wikimedia Commons (chargées depuis Internet, avec la mention de l’auteur et de la licence).
// Licences vérifiées sur Wikimedia Commons en décembre 2026.
export const PHOTOS = {
  cu_hno3: { f: "CopperReaction.JPG", t: "Du cuivre dans l’acide nitrique concentré : il se forme un gaz brunâtre, le dioxyde d’azote {NO2}, et une solution bleu-vert d’ions cuivre(II)", a: "The mad scientist", l: "domaine public" },
  smog: { f: "SmogOverMexicoCity.jpg", t: "Le smog photochimique au-dessus de Mexico : un voile brunâtre dû en partie au dioxyde d’azote", a: "Fidel Gonzalez", l: "CC BY-SA 3.0" },
  no2: { f: "Nitrogen_dioxide_at_different_temperatures.jpg", t: "La même ampoule scellée de {NO2} (brun) et de {N2O4} (incolore), de −196 °C à 50 °C : la couleur change parce que {Kc} dépend de la température", a: "Eframgoldberg", l: "CC BY-SA 3.0" },
  agcl: { f: "Silver chloride (AgCl).jpg", t: "Le chlorure d’argent {AgCl}, un solide blanc très peu soluble dans l’eau", a: "Luisbrudna", l: "CC BY-SA 4.0" },
  pbi2: { f: "Lead (II) iodide precipitating out of solution.JPG", t: "L’iodure de plomb(II) {PbI2}, un précipité jaune très peu soluble", a: "PRHaney", l: "CC BY-SA 3.0" },
  haber: { f: "Ammoniak Reaktor BASF.jpg", t: "Un ancien réacteur à haute pression (1921) pour la synthèse industrielle de l’ammoniac", a: "Drahkrub", l: "CC BY-SA 3.0" },
  detendeur: { f: "Depiction of a two-gauge pressure regulator connected to a cylinder.png", t: "Un détendeur à deux manomètres sur une bouteille de gaz : l’un mesure la pression dans la bouteille, l’autre la pression délivrée", a: "Open Critical Care et Organisation mondiale de la santé", l: "CC BY 4.0" },
  ptero: { f: "Limacina helicina 7.jpg", t: "Un ptéropode, Limacina helicina : un petit escargot marin des eaux polaires", a: "Russ Hopcroft, UAF / NOAA", l: "domaine public" },
  coquille: { f: "A pteropod shell is shown dissolving over time.jpg", t: "Infographie de la NOAA (en anglais) : le {CO2} absorbé par la mer réagit avec l’eau et avec les ions carbonate, dont les animaux à coquille ont besoin pour fabriquer leur coquille", a: "NOAA", l: "domaine public" },
  corail: { f: "Gulf of Eilat (Red Sea) coral reefs.jpg", t: "Un récif corallien : le squelette des coraux est fait de carbonate de calcium", a: "Daviddarom", l: "domaine public" },
  stibine: { f: "Stibnite-stibnite china giant2.jpg", t: "La stibine {Sb2S3}, le minerai d’antimoine", a: "Robert M. Lavinsky", l: "CC BY-SA 3.0" },
  nickel: { f: "Electrolytic nickel section.jpg", t: "Du nickel, un métal blanc argenté utilisé dans les alliages des pièces de monnaie", a: "Hi-Res Images of Chemical Elements", l: "CC BY 3.0" },
  bigarade: { f: "Bitter orange - Citrus aurantium 10.JPG", t: "Des oranges amères : leur arôme est imité par un ester, l’acétate d’octyle", a: "Zeynel Cebeci", l: "CC BY-SA 4.0" },
};
export const photoUrl = (f, w = 720) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=" + w;
export const photoPage = f => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.replace(/ /g, "_"));
