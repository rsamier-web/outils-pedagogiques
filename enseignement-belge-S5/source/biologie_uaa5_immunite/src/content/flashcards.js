import { GLOSSAIRE, THEMES_G } from "./glossaire.js";
import { LABELDEFS } from "../diagrams/index.jsx";

// Notions et concepts : questions-réponses (rappel actif), par chapitre.
const NOTIONS = {
  1: [
    ["Différence entre épidémie et pandémie ?", "Épidémie : propagation rapide limitée à une région ou un continent. Pandémie : propagation rapide à l’échelle mondiale."],
    ["Quelle pandémie a été la plus dévastatrice de l’histoire ?", "La grippe espagnole (1918-1919) : 25 à 100 millions de morts."],
    ["Combien de décès dus à la Covid-19 ont été déclarés à l’OMS ?", "Plus de 7 millions (l’OMS estime les décès en excès à environ 22 millions)."],
    ["Quelles pandémies du dossier tuent encore aujourd’hui ?", "Fièvre jaune, choléra, sida, Covid-19."],
    ["Agent et transmission de la peste ?", "Bactérie Yersinia pestis, transmise par piqûre de puce (rongeurs)."],
    ["Qu’est-ce qu’un micro-organisme ?", "Un être vivant invisible à l’œil nu, observable seulement au microscope."],
    ["Bactéries de notre microbiote vs cellules humaines ?", "Environ 39 000 milliards de bactéries pour 30 000 milliards de cellules."],
    ["Où le microbiote est-il le plus concentré ?", "Dans le gros intestin (10¹¹ à 10¹² micro-organismes par gramme)."],
    ["Pourquoi le liquide interstitiel attire-t-il les microbes ?", "Il apporte tout ce qu’il faut pour vivre et se multiplier."],
    ["Cite 4 utilités des micro-organismes non pathogènes.", "Yaourt, fromage, pain, bière (alimentation) ; digestion ; protection de la peau et de l’intestin ; production d’antibiotiques ou d’insuline ; compost, épuration."],
    ["Les 4 types de microbes du cours ?", "Bactéries, champignons (mycètes), protozoaires, virus."],
    ["Tétanos : microbe, entrée, prévention ?", "Bactérie Clostridium tetani ; plaie souillée ; vaccination (rappel tous les 10 ans) et désinfection."],
    ["Mycose : microbe, contamination, traitement ?", "Champignon microscopique ; contact peau/muqueuses ; antifongiques."],
    ["Toxoplasmose : microbe, contamination ?", "Protozoaire Toxoplasma gondii ; viande mal cuite, crudités mal lavées, excréments de chat, mère → fœtus."],
    ["Grippe : microbe, transmission, prévention ?", "Virus influenza ; gouttelettes respiratoires ; vaccin annuel, lavage des mains, tousser dans le coude."],
    ["Sida : microbe, transmission, traitement ?", "Virus VIH ; sexuelle, sanguine, mère → enfant ; antiviraux (trithérapie), pas de vaccin."],
    ["Que signifie « eucaryote » ?", "Cellule qui possède un vrai noyau contenant l’ADN."],
    ["Que signifie « procaryote » ?", "Cellule sans noyau : l’ADN baigne dans le cytoplasme (bactéries)."],
    ["À quoi ressemble une cellule de mycète ?", "À une cellule végétale : paroi et vacuoles (mais pas de chloroplastes)."],
    ["À quoi ressemble un protozoaire ?", "À une cellule animale."],
    ["Tailles : cellule animale, bactérie, virus ?", "Cellule animale 10 à 100 µm ; bactérie 1 à 10 µm ; virus 10 à 100 nm."],
    ["Structures d’une bactérie (9) ?", "Capsule, paroi, membrane plasmique, cytoplasme, chromosome (ADN), plasmide, ribosomes, pili, flagelle."],
    ["Structure d’un virus ?", "Une capside (coque de protéines) qui entoure le matériel génétique (ADN ou ARN). Pas de cellule."],
    ["Pourquoi un virus n’est-il pas considéré comme vivant ?", "Il n’est pas une cellule et ne peut se reproduire qu’en détournant une cellule hôte."],
    ["Les 3 étapes de la scissiparité ?", "Réplication de l’ADN ; formation d’une cloison médiane ; étranglement → 2 cellules filles."],
    ["E. coli (division toutes les 20 min) : combien après 3 h ?", "9 divisions → 2⁹ = 512 bactéries."],
    ["Combien de divisions pour un milliard de bactéries ?", "Environ 30 divisions (2³⁰ ≈ 1 milliard), soit une dizaine d’heures pour E. coli."],
    ["Deux modes d’action des bactéries pathogènes ?", "Multiplication et invasion (→ septicémie) ; production de toxines qui agissent à distance (tétanos)."],
    ["Les 3 grandes étapes du cycle viral ?", "1. Attachement, pénétration, décapsidation. 2. Expression des gènes viraux et réplication. 3. Assemblage et sortie de 100 à 200 virus."],
    ["Comment un virus reconnaît-il sa cellule hôte ?", "Grâce à des récepteurs de surface complémentaires."],
    ["Les 3 modes d’action des antiviraux ?", "Empêcher l’entrée du virus ; inhiber la réplication du génome ; inhiber la formation ou la sortie des nouveaux virions."],
    ["Pourquoi ne pas abuser des antibiotiques ?", "Ils sélectionnent les bactéries résistantes (risques individuels, collectifs, environnementaux)."],
  ],
  2: [
    ["Dans quoi baignent les cellules ?", "Dans le liquide interstitiel."],
    ["Qu’est-ce que la filtration ?", "Le passage d’une partie du plasma (et de globules blancs) à travers la paroi des capillaires, sous l’effet de la pression sanguine."],
    ["Qu’est-ce qui reste dans le sang lors de la filtration ?", "Les globules rouges, les plaquettes et les grosses protéines."],
    ["Composition du liquide interstitiel ?", "90 % d’eau, globules blancs, nutriments, O₂, CO₂, hormones, déchets."],
    ["Quand le liquide interstitiel devient-il de la lymphe ?", "Quand il entre dans les capillaires lymphatiques."],
    ["Trajet de la lymphe ?", "Capillaires lymphatiques → vaisseaux lymphatiques → canal thoracique et grande veine lymphatique → veines sous-clavières (sang)."],
    ["Qu’est-ce qui fait avancer la lymphe ?", "Les contractions musculaires (pas de pompe)."],
    ["Organes lymphoïdes primaires : rôle et exemples ?", "Production et maturation des globules blancs : moelle osseuse rouge, thymus."],
    ["Organes lymphoïdes secondaires : rôle et exemples ?", "Stockage et activation des globules blancs : ganglions, rate, amygdales, végétations, appendice, follicules de l’intestin."],
    ["Deux fonctions du système lymphatique ?", "Drainer le liquide interstitiel vers le sang ; défendre l’organisme."],
    ["Composition du sang ?", "55 % de plasma, 45 % de cellules (hématies, leucocytes, plaquettes)."],
    ["Rôle des hématies et des plaquettes ?", "Hématies : transport de l’O₂ et du CO₂. Plaquettes : coagulation."],
    ["Valeurs de référence des leucocytes (cours) ?", "3 500 à 10 000 par mm³ (patients : 4 400 à 10 000)."],
    ["Que montre le patient 2 (14 600 leucocytes/mm³) ?", "Une hyperleucocytose : il a une infection ; les leucocytes sont des cellules de défense."],
    ["Monocyte : description ?", "Le plus gros leucocyte, noyau en haricot, cytoplasme abondant, le moins nombreux ; devient macrophage dans les tissus."],
    ["Granulocyte : description ?", "Le plus nombreux, cytoplasme granuleux, noyau lobé (polynucléaire) ; vit quelques heures."],
    ["Lymphocyte : description ?", "Le plus petit (taille d’un globule rouge), noyau rond, cytoplasme réduit ; réponse spécifique ; vit plusieurs années."],
    ["Leucocytes présents dans les tissus ?", "Macrophages, mastocytes, cellules dendritiques."],
    ["Deux propriétés d’une cellule souche ?", "L’auto-renouvellement et la différenciation."],
    ["Les 4 types de cellules souches ?", "Totipotentes, pluripotentes, multipotentes, unipotentes."],
    ["Où trouve-t-on des cellules souches totipotentes ?", "Chez le zygote et pendant les premières divisions de l’embryon."],
    ["Conclusion de l’expérience de Till et McCulloch ?", "La moelle osseuse contient des cellules souches capables de reconstituer toutes les cellules du sang."],
    ["Que donnent les cellules souches myéloïdes ?", "Globules rouges, plaquettes, granulocytes, monocytes (→ macrophages, cellules dendritiques), mastocytes."],
    ["Que donnent les cellules souches lymphoïdes ?", "Les lymphocytes B et T."],
    ["Où mûrissent les lymphocytes B et T ?", "B : moelle osseuse (bone marrow). T : thymus."],
    ["Qu’est-ce que la maturation des lymphocytes ?", "Devenir capable de défendre l’organisme (immunocompétent)."],
  ],
  3: [
    ["Qu’est-ce qu’une greffe ?", "La transplantation d’un organe ou d’un tissu d’un donneur vers un receveur."],
    ["Autogreffe et isogreffe : définition et résultat ?", "Même individu / vrais jumeaux : la greffe réussit."],
    ["Allogreffe : définition et résultat ?", "Même espèce, individus différents : rejet (vers le 12e jour)."],
    ["Xénogreffe : définition et résultat ?", "Espèces différentes : rejet plus rapide (vers le 10e jour)."],
    ["Étapes du rejet d’un greffon ?", "Pâle → rosé → brunâtre → gonflement, rougeur, saignements → desséché, se détache."],
    ["Condition de réussite d’une greffe ?", "Donneur et receveur génétiquement identiques : les cellules du greffon sont reconnues comme soi."],
    ["Sur quoi l’immunité est-elle basée ?", "Reconnaître le soi et le non-soi ; tolérer le soi, rejeter le non-soi."],
    ["Pourquoi toutes nos cellules ont-elles les mêmes marqueurs ?", "Elles proviennent toutes d’une même cellule, le zygote."],
    ["Que signifient CMH et HLA ?", "Complexe majeur d’histocompatibilité ; Human Leucocyte Antigens (chez l’humain)."],
    ["Nature chimique des molécules du CMH ?", "Des glycoprotéines (protéines de la membrane portant des sucres)."],
    ["Marqueurs majeurs vs mineurs ?", "Majeurs (CMH) : combinaison unique à chaque individu. Mineurs (groupes sanguins ABO, Rhésus) : communs à plusieurs individus."],
    ["Qu’est-ce qu’un antigène ?", "Une molécule reconnue comme étrangère, capable de déclencher une réaction immunitaire."],
    ["Où peut se trouver un antigène ?", "Fixé à la surface d’une cellule (bactérie, cellule infectée, cancéreuse) ou libre (toxine)."],
    ["Caractéristiques de la réponse innée ?", "Dès la naissance, permanente, immédiate, non spécifique."],
    ["Cellules de la réponse innée ?", "Mastocytes, macrophages, cellules dendritiques, granulocytes."],
    ["Caractéristiques de la réponse adaptative ?", "Spécifique, ciblée, efficace, mais lente (au moins une dizaine de jours)."],
    ["Cellules de la réponse adaptative ?", "Cellules présentatrices d’antigènes, lymphocytes B et T."],
    ["Pourquoi sommes-nous rarement malades ?", "Les réponses innée et adaptative agissent en synergie."],
  ],
  4: [
    ["Pourquoi dit-on que la réponse innée est innée ?", "Elle est présente dès la naissance, génétiquement héritée, sans apprentissage."],
    ["Les 6 voies d’entrée des microbes ?", "Respiratoire, féco-orale/alimentaire, sanguine, traumatisme de la peau, sexuelle, fœto-maternelle."],
    ["Les 3 types de barrières naturelles ?", "Mécaniques, biochimiques, biologiques."],
    ["Pourquoi la peau est-elle une bonne barrière ?", "Épiderme de 10 à 30 couches de cellules kératinisées, renouvelées ; la desquamation évacue les microbes."],
    ["Rôle du mucus ?", "Il protège contre le dessèchement et piège les microbes."],
    ["Rôle des cils des voies respiratoires ?", "Propulser le mucus (et les microbes) vers la gorge. La nicotine les paralyse."],
    ["Exemples de lavage ?", "Larmes, urine, sécrétions vaginales, salive, sueur ; vomissements, diarrhée, toux, éternuements expulsent les pathogènes."],
    ["Qu’est-ce que le lysozyme ? Où le trouve-t-on ?", "Enzyme qui détruit la paroi des bactéries ; salive, larmes, sécrétions nasales, lait maternel, sueur, liquide interstitiel."],
    ["pH de la peau et origine ?", "3 à 5, grâce à la sueur et au sébum."],
    ["Composition et rôle du suc gastrique ?", "Acide chlorhydrique, enzymes, mucus ; détruit bactéries et toxines."],
    ["Comment la flore commensale nous protège-t-elle ?", "Elle occupe la place des pathogènes (compétition) et produit des bactériocines."],
    ["Les 4 signes de l’inflammation ?", "Rougeur, chaleur, gonflement, douleur."],
    ["Caractéristiques de la réaction inflammatoire ?", "2e ligne de défense, innée, stéréotypée, non spécifique, locale et brève (peut devenir chronique)."],
    ["Les cellules sentinelles ?", "Mastocytes, macrophages, cellules dendritiques des tissus."],
    ["Qu’est-ce que l’alerte chimique ?", "La libération de médiateurs chimiques (cytokines, dont l’histamine) par les sentinelles."],
    ["Conséquences de la vasodilatation ?", "Plus de sang : rougeur et chaleur ; capillaires plus perméables."],
    ["Qu’est-ce que la diapédèse ?", "La sortie des leucocytes (et du plasma) hors des capillaires vers les tissus."],
    ["Origine du gonflement et de la douleur ?", "L’œdème (plasma sorti des capillaires) comprime les nerfs."],
    ["Les 4 étapes de la phagocytose ?", "Adhésion, ingestion, digestion, rejet des déchets."],
    ["Phagosome, lysosome, phagolysosome ?", "Phagosome : vésicule contenant le microbe ; lysosome : vésicule d’enzymes ; phagolysosome : les deux fusionnés."],
    ["Composition du pus ?", "Globules blancs morts ou affaiblis, cellules mortes de l’épiderme, microbes."],
    ["Origine de la fièvre ?", "Des pyrogènes endogènes alertent l’hypothalamus, qui élève la température."],
    ["4 effets bénéfiques de la fièvre ?", "Circulation plus rapide ; phagocytose et anticorps renforcés ; croissance des microbes freinée ; réparation accélérée."],
    ["Danger de la fièvre ?", "À 41 °C ou prolongée : dénaturation d’enzymes indispensables, parfois mortelle."],
    ["Antalgique : rôle et exemples ?", "Diminue la douleur ; non opiacés (paracétamol, aspirine, ibuprofène), opiacés (codéine, tramadol, morphine, fentanyl)."],
    ["Anti-inflammatoire : rôle et exemples ?", "Bloque la synthèse de médiateurs de l’inflammation ; aspirine, ibuprofène."],
    ["Risque des antalgiques opiacés ?", "Dépendance rapide ; surdosage parfois mortel (fentanyl)."],
  ],
};

const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "_").slice(0, 44);

// dir : "md" (mot → définition), "dm" (définition → mot), "both"
export function buildDecks(dir = "md") {
  const decks = [];
  Object.entries(THEMES_G).forEach(([th, t]) => {
    const terms = GLOSSAIRE.filter(g => g.theme === th);
    const cards = [];
    terms.forEach(g => {
      if (dir !== "dm") cards.push({ id: "v_" + g.id, kind: "voc", dir: "md", front: g.terme, back: g.def, ex: g.ex });
      if (dir !== "md") cards.push({ id: "r_" + g.id, kind: "voc", dir: "dm", front: g.terme, back: g.def, ex: g.ex });
    });
    decks.push({ id: "voc_" + th, t: "Vocabulaire · " + t, kind: "voc", cards, nTerms: terms.length });
  });
  Object.entries(NOTIONS).forEach(([ch, list]) => decks.push({ id: "notions_" + ch, t: "Notions · chapitre " + ch, kind: "qa", cards: list.map(([q, a]) => ({ id: "n_" + slug(q), kind: "qa", front: q, back: a })) }));
  Object.entries(LABELDEFS).forEach(([fig, L]) => decks.push({ id: "fig_" + fig, t: "Schéma · " + L.t, kind: "fig", cards: L.def.items.map(it => ({ id: "f_" + fig + "_" + it.id, kind: "fig", fig, item: it.id, front: "Quel est l’élément signalé sur le schéma ?", back: it.name })) }));
  return decks;
}
export const NOTIONS_ALL = NOTIONS;
