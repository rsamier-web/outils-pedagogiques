// Illustrations intégrées (fonctionnent hors ligne) : Servier Medical Art (https://smart.servier.com),
// licence CC BY ; levure : Ewa Oz (CC0) ; via le dépôt libre Bioicons (bioicons.com).
import macrophage from "./art/svg/macrophage.svg";
import monocyte from "./art/svg/monocyte.svg";
import neutro from "./art/svg/neutrophil-granulocyte.svg";
import eosino from "./art/svg/eosinophil-granulocyte.svg";
import baso from "./art/svg/basophil-granulocyte.svg";
import lb from "./art/svg/b-lymphocyte.svg";
import lt from "./art/svg/t-lymphocyte.svg";
import dendri from "./art/svg/dendritic-cell-2.svg";
import gr from "./art/svg/erythrocyte.svg";
import plaq from "./art/svg/platetelet-1.svg";
import csh from "./art/svg/hematopoetic-stem-cell.svg";
import myelo from "./art/svg/myeloid-stem-cell.svg";
import lympho from "./art/svg/lymphoid-stem-cell.svg";
import toxo from "./art/svg/toxoplasma_gondii-bradyzoite.svg";
import bacterie from "./art/img/bacterium.webp";
import grippe from "./art/img/influenza.webp";
import vih from "./art/img/hiv.webp";
import phage from "./art/img/phage.webp";
import souris from "./art/img/mouse_gray.webp";
import sourisN from "./art/img/mouse_dark.webp";
import sourisJ from "./art/img/mouse_yellow.webp";
import rat from "./art/img/rat.webp";
import levure from "./art/img/yeast.webp";
import champignon from "./art/img/mushroom.webp";

export const ART = { macrophage, monocyte, neutro, eosino, baso, lb, lt, dendri, gr, plaq, csh, myelo, lympho, toxo, bacterie, grippe, vih, phage, souris, sourisN, sourisJ, rat, levure, champignon };
// rapport largeur / hauteur des images (pour les placer sans déformation)
export const RATIO = { macrophage: 150 / 161.8, monocyte: 127.2 / 148.6, neutro: 118.4 / 122.4, eosino: 111.2 / 124.2, baso: 116.6 / 122.2, lb: 121.7 / 118.2, lt: 123.9 / 127, dendri: 390.5 / 388.6, gr: 98.4 / 95.4, plaq: 200.1 / 184.3, csh: 147.4 / 156.6, myelo: 129.3 / 131.7, lympho: 124.9 / 128.4, toxo: 63 / 157, bacterie: 1, grippe: 1, vih: 1, phage: 1, souris: 1.09, sourisN: 1.09, sourisJ: 1.09, rat: 2.68, levure: 1, champignon: 1.22 };

export const SERVIER = "Illustrations : Servier Medical Art (smart.servier.com), licence CC BY 4.0";

// Photographies libres de Wikimedia Commons (chargées depuis Internet, avec la mention de l'auteur).
export const PHOTOS = {
  ecoli: { f: "E_coli_at_10000x.jpg", t: "Bactéries Escherichia coli au microscope électronique (× 10 000)", a: "USDA, Agricultural Research Service", l: "domaine public" },
  phage: { f: "Phage.jpg", t: "Bactériophages fixés sur la paroi d’une bactérie (microscope électronique, × 200 000)", a: "Graham Beards", l: "GFDL / CC BY-SA" },
  vih: { f: "HIV-budding-Color.jpg", t: "Virus VIH (en vert) qui sortent d’un lymphocyte (microscope électronique à balayage)", a: "CDC / C. Goldsmith", l: "domaine public" },
  candida: { f: "Candida_albicans_PHIL_3192_lores.jpg", t: "Culture du champignon microscopique Candida albicans (responsable de mycoses) sur gélose", a: "CDC / W. Kaplan", l: "domaine public" },
  toxo: { f: "Toxoplasma_gondii_tachy.jpg", t: "Toxoplasma gondii, le protozoaire de la toxoplasmose (coloration de Giemsa)", a: "CDC (DPDx)", l: "domaine public" },
  tetani: { f: "Clostridium_tetani_01.png", t: "Clostridium tetani, la bactérie du tétanos (bâtonnets avec une spore à une extrémité)", a: "CDC", l: "domaine public" },
  neutro: { f: "Neutrophil.jpg", t: "Granulocyte neutrophile (noyau en plusieurs lobes) entouré de globules rouges, frottis sanguin", a: "Tommaso Leonardi", l: "domaine public" },
  mono: { f: "Monocytes,_a_type_of_white_blood_cell_(Giemsa_stained).jpg", t: "Monocytes (grosses cellules, noyau en forme de haricot), frottis sanguin", a: "Graham Beards", l: "CC BY-SA 3.0" },
  lympho: { f: "Blood-lymphocyte1.jpg", t: "Lymphocyte (petit, noyau rond qui occupe presque toute la cellule) parmi des globules rouges", a: "Echinaceapallida", l: "licence libre (voir la page)" },
  sang: { f: "SEM_blood_cells.jpg", t: "Cellules du sang au microscope électronique : globules rouges, globules blancs et plaquettes", a: "National Cancer Institute", l: "domaine public" },
  phagocytose: { f: "Neutrophil_with_anthrax_copy.jpg", t: "Granulocyte neutrophile (jaune) en train de phagocyter des bactéries (orange)", a: "Volker Brinkmann", l: "CC BY 2.5" },
  leucos: { f: "Blausen_0909_WhiteBloodCells.png", t: "Les différents globules blancs (leucocytes)", a: "Blausen.com staff (2014), Medical gallery of Blausen Medical", l: "CC BY 3.0" },
  lymph: { f: "Blausen_0623_LymphaticSystem_Female.png", t: "Le système lymphatique : vaisseaux, ganglions et organes lymphoïdes", a: "Blausen.com staff (2014), Medical gallery of Blausen Medical", l: "CC BY 3.0" },
};
export const photoUrl = (f, w = 720) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=" + w;
export const photoPage = f => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f);
