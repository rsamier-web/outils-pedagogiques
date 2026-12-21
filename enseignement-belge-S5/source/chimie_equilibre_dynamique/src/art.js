// Photographies libres de Wikimedia Commons (chargées depuis Internet, avec la mention de l’auteur et de la licence).
// Les schémas et simulations de l’application ont été dessinés pour elle d’après les documents du manuel.
export const PHOTOS = {
  no2: { f: "Nitrogen_dioxide_at_different_temperatures.jpg", t: "La même ampoule scellée de dioxyde d’azote (brun) et de tétraoxyde de diazote (incolore) à −196 °C, 0 °C, 23 °C, 35 °C et 50 °C (de gauche à droite) : plus il fait chaud, plus le gaz est brun", a: "Eframgoldberg", l: "CC BY-SA 3.0" },
  no2b: { f: "NO2_N2O4_evenwicht.jpg", t: "Trois tubes du même mélange {NO2}/{N2O4} à 5 °C, 20 °C et 85 °C", a: "Gedep", l: "CC BY-SA 4.0" },
  zn_hcl: { f: "Zn_reaction_with_HCl.JPG", t: "Un métal (ici du zinc) dans l’acide chlorhydrique : l’effervescence est due au dégagement de dihydrogène, comme avec le magnésium", a: "Chemicalinterest", l: "domaine public" },
  cristal: { f: "Potassium_dichromate_(synthetic).jpg", t: "Un cristal de dichromate de potassium (environ 1 cm)", a: "A13ean", l: "CC BY-SA 3.0" },
  solutions: { f: "Coloured-transition-metal-solutions.jpg", t: "Solutions colorées ; la 2e en partant de la gauche est une solution orange de dichromate de potassium : la couleur est due aux ions dichromate", a: "Ben Mills (Benjah-bmm27)", l: "domaine public" },
};
export const photoUrl = (f, w = 720) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=" + w;
export const photoPage = f => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.replace(/ /g, "_"));
