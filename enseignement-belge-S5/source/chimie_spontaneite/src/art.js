// Photographies libres de Wikimedia Commons (chargées depuis Internet, avec la mention de l’auteur et de la licence).
// Licences vérifiées sur Wikimedia Commons en décembre 2026.
// Les schémas et simulations de l’application ont été dessinés pour elle d’après les documents du manuel.
export const PHOTOS = {
  precipite: { f: "Precipitado.jpg", t: "Expérience n° 2 : le précipité bleu d’hydroxyde de cuivre(II) {Cu(OH)2} se forme dès qu’on verse la solution d’hydroxyde de sodium dans la solution de sulfate de cuivre(II)", a: "José Furtado", l: "CC BY-SA 4.0" },
  phenol: { f: "Phenolphthalein solution.jpg", t: "La phénolphtaléine est rose en milieu basique (ici une solution contenant de l’hydroxyde de sodium) et incolore en milieu acide ou neutre", a: "Andyman1125", l: "CC BY-SA 3.0" },
  calcium: { f: "Calcium (20 Ca).jpg", t: "Du calcium métallique en morceaux, conservé à l’abri de l’air humide", a: "Hi-Res Images of Chemical Elements", l: "CC BY 3.0" },
  bicarb: { f: "Baking soda and vinegar.jpg", t: "Expérience n° 4 : l’hydrogénocarbonate de sodium (bicarbonate) dans le vinaigre : une forte effervescence de dioxyde de carbone", a: "katerha", l: "CC BY 2.0" },
  baoh2: { f: "Ba(OH)2 octahydrate.JPG", t: "Expérience n° 5 : des cristaux d’hydroxyde de baryum octahydraté {Ba(OH)2·8H2O}", a: "Leiem", l: "CC BY-SA 4.0" },
  coldpack: { f: "Instantcare Instant Cold Pack, Oude Pekela (2019) 01.jpg", t: "Une poche de froid instantané (premiers secours) : quand on la plie, un sel se dissout dans l’eau : cette dissolution endothermique spontanée refroidit la poche", a: "Donald Trung Quoc Don", l: "CC BY-SA 4.0" },
  mg_hcl: { f: "HCl & magnesium.jpg", t: "Du magnésium dans l’acide chlorhydrique : effervescence de dihydrogène. La réaction est exothermique, le désordre augmente : elle est complète", a: "Dr.T", l: "CC BY-SA 3.0" },
  zn_hcl: { f: "Zn reaction with HCl.JPG", t: "Du zinc dans l’acide chlorhydrique : une réaction exothermique spontanée qui produit du dihydrogène", a: "Chemicalinterest", l: "domaine public" },
  rouille: { f: "Rust on iron.jpg", t: "La rouille : le fer réagit spontanément avec le dioxygène de l’air (réaction exothermique), mais très lentement", a: "Laitr Keiows", l: "CC BY-SA 3.0" },
  glacons: { f: "Melting icecubes.gif", t: "Des glaçons fondent spontanément à température ambiante : la fusion absorbe de l’énergie, mais le désordre augmente (solide → liquide)", a: "Moussa", l: "domaine public" },
  etats: { f: "Solids liquids and gases - particle model.jpg", t: "Le modèle particulaire : solide (particules ordonnées et serrées), liquide, gaz (particules dispersées dans tout le volume)", a: "Brightyellowjeans", l: "CC BY-SA 4.0" },
  haber: { f: "Ammoniak Reaktor BASF.jpg", t: "Un ancien réacteur à haute pression (1921) pour la synthèse de l’ammoniac {N2} + 3 {H2} ⇌ 2 {NH3}, une réaction exothermique mais incomplète", a: "Drahkrub", l: "CC BY-SA 3.0" },
  couillet: { f: "Couillet - Usine Solvay - 1939 - 01.jpg", t: "L’usine historique Solvay de Couillet (Charleroi) en 1939, où la production de carbonate de sodium a commencé en 1863", a: "auteur inconnu", l: "domaine public" },
  solvay_schema: { f: "Solvay process reaction scheme.svg", t: "Le procédé Solvay, un cycle fermé : en vert les matières premières (NaCl, CaCO₃), en rouge les produits (Na₂CO₃, CaCl₂), en noir les substances recyclées", a: "Sponk", l: "CC BY-SA 3.0" },
  verre: { f: "Murano furnace and pipe.jpg", t: "Fabrication du verre : le carbonate de sodium sert de fondant, il abaisse la température de fusion de la silice du sable", a: "Wknight94", l: "CC BY-SA 3.0" },
};
export const photoUrl = (f, w = 720) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=" + w;
export const photoPage = f => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.replace(/ /g, "_"));
