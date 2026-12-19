// Illustrations intégrées (fonctionnent hors ligne) :
// œil, oreille, peau, encéphale, cellules de la rétine : Servier Medical Art (https://smart.servier.com), licence CC BY 3.0/4.0,
// récupérées via le dépôt libre Bioicons (bioicons.com) et converties en WebP ;
// neurone en T : Marnie Maddock (CC BY 4.0, Bioicons) ; neurone pyramidal : Fabian Mikulasch (CC0, Bioicons).
import oeil from "./art/img/eye-crosssection.webp";
import oreille from "./art/img/ear.webp";
import peau from "./art/img/skin.webp";
import encephale from "./art/img/brain-2.webp";
import neuroneT from "./art/img/sensory_neuron.webp";
import pyramidal from "./art/svg/pyramidal.svg";
import cone from "./art/svg/retina-cone-cell.svg";
import batonnets from "./art/svg/retina-rod-cell.svg";

export const ART = { oeil, oreille, peau, encephale, neuroneT, pyramidal, cone, batonnets };
// rapport largeur / hauteur des images (pour les placer sans déformation)
export const RATIO = { oeil: 1000 / 872, oreille: 1000 / 828, peau: 1000 / 963, encephale: 1000 / 1019, neuroneT: 900 / 314, pyramidal: 35.729 / 59.063, cone: 33.6 / 153.184, batonnets: 137.31 / 156.624 };

export const SERVIER = "Illustration : Servier Medical Art (smart.servier.com), licence CC BY";

// Photographies et schémas libres de Wikimedia Commons (chargés depuis Internet, avec la mention de l’auteur).
export const PHOTOS = {
  neurone: { f: "Blausen_0657_MultipolarNeuron.png", t: "Un neurone multipolaire : dendrites, corps cellulaire, axone entouré de myéline et terminaisons", a: "BruceBlaus (Blausen.com)", l: "CC BY 3.0" },
  nissl: { f: "Nissl_bodies_in_neurons_of_the_spinal_cord.jpg", t: "Corps cellulaires de neurones de la moelle épinière : les grains violets sont les corps de Nissl (réticulum endoplasmique rugueux) ; en bleu, les fibres myélinisées", a: "auteur indiqué sur la page", l: "licence libre (voir la page)" },
  purkinje: { f: "PurkinjeCell.jpg", t: "Neurones du cervelet (cellules de Purkinje, A) dessinés par Santiago Ramón y Cajal en 1899", a: "Santiago Ramón y Cajal", l: "domaine public" },
  glie: { f: "Blausen_0870_TypesofNeuroglia.png", t: "Les cellules gliales (névroglie) autour des neurones : astrocytes, oligodendrocytes, microglie…", a: "BruceBlaus (Blausen.com)", l: "CC BY 3.0" },
  astrocytes: { f: "NP_astrocyte_GFAP.jpg", t: "Tissu cérébral humain : les astrocytes (en brun) entourent les capillaires sanguins de leurs prolongements", a: "Jensflorian", l: "licence libre (voir la page)" },
  myeline_met: { f: "Myelinated_neuron.jpg", t: "Coupe transversale d’un axone myélinisé au microscope électronique à transmission : les couches concentriques sombres forment la gaine de myéline", a: "Electron Microscopy Facility, Trinity College", l: "domaine public" },
  blanche_grise: { f: "LFB_CNS_cortex_grey-white_matter_junction.jpg", t: "Limite entre substance blanche (à gauche, fibres myélinisées colorées en bleu) et substance grise (à droite, corps cellulaires de neurones)", a: "Jensflorian", l: "licence libre (voir la page)" },
  nerf_gray: { f: "Gray636.png", t: "Coupe transversale d’un nerf (nerf tibial) : plusieurs fascicules de fibres nerveuses entourés de tissu conjonctif", a: "Henry Gray, Anatomy of the Human Body (1918)", l: "domaine public" },
  jnm: { f: "Electron_micrograph_of_neuromuscular_junction_(cross-section).jpg", t: "Jonction neuromusculaire au microscope électronique : T = terminaison de l’axone, M = fibre musculaire", a: "Nrets", l: "licence libre (voir la page)" },
  lcr: { f: "Blausen_0216_CerebrospinalSystem.png", t: "Le liquide céphalo-rachidien remplit les ventricules de l’encéphale et entoure l’encéphale et la moelle épinière", a: "BruceBlaus (Blausen.com)", l: "CC BY 3.0" },
  meninges: { f: "Blausen_0110_BrainLayers.png", t: "Les enveloppes de l’encéphale : peau, os du crâne, méninges (dure-mère, arachnoïde, pie-mère)", a: "BruceBlaus (Blausen.com)", l: "CC BY 3.0" },
  irm: { f: "MRI_brain_sagittal_section.jpg", t: "IRM de la tête en coupe sagittale (de profil) : cerveau, cervelet, tronc cérébral et début de la moelle épinière", a: "auteur indiqué sur la page", l: "licence libre (voir la page)" },
  sna: { f: "Gray839.png", t: "Le système nerveux autonome : voies sympathiques (rouge) et parasympathiques (bleu) vers les organes", a: "Henry Gray, Anatomy of the Human Body (1918)", l: "domaine public" },
  fond_oeil: { f: "Fundus_photograph_of_normal_left_eye.jpg", t: "Fond d’œil gauche normal : le disque clair (à gauche) est la papille optique, d’où partent le nerf optique et les vaisseaux : c’est la tache aveugle", a: "Mikael Häggström", l: "domaine public" },
  olfaction: { f: "Head_Olfactory_Nerve_Labeled.png", t: "La cavité nasale, la muqueuse olfactive et le nerf olfactif (I) qui rejoint le bulbe olfactif de l’encéphale (légendes en anglais)", a: "Patrick J. Lynch (légendes : Opt1cs)", l: "CC BY 2.5" },
};
export const photoUrl = (f, w = 720) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=" + w;
export const photoPage = f => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f);
