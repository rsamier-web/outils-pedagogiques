import { GLOSSAIRE, THEMES_G } from "./glossaire.js";
import { LABELDEFS } from "../diagrams/index.jsx";

// Notions et concepts : questions-réponses (rappel actif), par partie du cours.
const NOTIONS = {
  1: [
    ["Les 3 fonctions du système nerveux ?", "Sensorielle (détecter), intégrative (analyser, décider), motrice (réagir)."],
    ["Fonction sensorielle : définition ?", "Détecter toute modification du milieu intérieur ou extérieur (stimulus) grâce aux récepteurs sensoriels."],
    ["Fonction intégrative : que fait le SNC ?", "Il analyse l’information sensorielle, la compare aux données en mémoire, en stocke une partie, décide et élabore une réponse."],
    ["Fonction motrice : quelles réponses ?", "Contraction ou relâchement de muscles (squelettiques, cardiaque, lisses) ou sécrétion de glandes."],
    ["Elsa saisit sa clé : nomme les 3 fonctions dans l’ordre.", "Sensorielle (la peau sent la clé) → intégrative (le cerveau la reconnaît et décide) → motrice (les muscles de la main la saisissent)."],
    ["SNC : composition ?", "Encéphale + moelle épinière."],
    ["SNP : composition ?", "Nerfs (crâniens et rachidiens), ganglions et récepteurs."],
    ["Encéphale : composition ?", "Cerveau (2 hémisphères, cortex), cervelet, tronc cérébral."],
    ["Nombre de paires de nerfs rachidiens et crâniens ?", "31 paires de nerfs rachidiens (moelle), 12 paires de nerfs crâniens (encéphale)."],
    ["Qu’est-ce qu’un ganglion nerveux ?", "Un organe relais sur le trajet d’un nerf, qui contient des corps cellulaires de neurones, des terminaisons d’axones et des cellules de soutien."],
    ["Voie afférente / efférente ?", "Afférente (sensorielle) : des récepteurs vers le SNC. Efférente (motrice) : du SNC vers les effecteurs."],
    ["Les deux voies sensorielles ?", "Somato-sensorielle (peau, muscles squelettiques, articulations) et viscéro-sensorielle (viscères, cœur, muscles lisses)."],
    ["Les deux voies motrices ?", "Somatique (volontaire → muscles squelettiques) et autonome (involontaire → cœur, muscles lisses, glandes)."],
    ["Les deux subdivisions du SN autonome ?", "Sympathique et parasympathique, aux effets opposés (antagonistes)."],
    ["Nerf sensitif, moteur, mixte ?", "Sensitif : fibres vers le SNC ; moteur : fibres depuis le SNC ; mixte : les deux (ex. : nerfs rachidiens)."],
  ],
  2: [
    ["Qu’est-ce qu’un récepteur sensoriel ?", "Un neurone sensoriel ou une structure cellulaire reliée à un neurone sensoriel, qui transforme un stimulus en message nerveux."],
    ["Récepteur « spécifique » : signification ?", "Il est sensible à un seul type de stimulus (lumière, son, pression…)."],
    ["Corpuscule de Meissner : rôle et localisation ?", "Tact léger (caresse, vêtements) ; dans le derme, juste sous l’épiderme."],
    ["Corpuscule de Pacini : rôle et localisation ?", "Pression forte (coup) ; dans le derme profond ; formé de couches emboîtées."],
    ["Récepteurs de la température et de la douleur ?", "Thermorécepteurs et nocicepteurs : des terminaisons nerveuses libres."],
    ["Densité des récepteurs du toucher : doigts / cuisse ?", "135 par cm² sur la pulpe des doigts ; 5 à 7 par cm² sur la face extérieure de la cuisse."],
    ["Fuseau neuromusculaire : structure ?", "Quelques fibres musculaires modifiées entourées par la dendrite d’un neurone sensitif."],
    ["Fuseau neuromusculaire : rôle ?", "Récepteur de l’étirement du muscle : il informe le SNC de l’état d’étirement (proprioception)."],
    ["Proprioception : définition ?", "Perception de la position et des mouvements de son propre corps."],
    ["Plaque motrice : définition ?", "Jonction (synapse) entre une ramification de l’axone d’un neurone moteur et une fibre musculaire."],
    ["Pourquoi l’axone moteur se ramifie-t-il dans le muscle ?", "Pour commander plusieurs fibres musculaires qui se contractent ensemble."],
    ["5 types de récepteurs selon le stimulus ?", "Mécanorécepteurs, thermorécepteurs, nocicepteurs, photorécepteurs, chimiorécepteurs."],
  ],
  3: [
    ["Les 3 parties d’un neurone ?", "Corps cellulaire (péricaryon), dendrites, axone unique."],
    ["Que contient le corps cellulaire ?", "Un gros noyau avec nucléole et des corps de Nissl (RE rugueux) qui fabriquent des protéines, dont des neurotransmetteurs."],
    ["Dendrites : forme et rôle ?", "Prolongements courts, très ramifiés ; ils reçoivent les informations et les conduisent vers le corps cellulaire."],
    ["Axone : caractéristiques ?", "Unique, part du cône d’implantation, diamètre constant, peut dépasser 1 m, riche en mitochondries, se termine par une arborisation terminale."],
    ["Sens du message dans les dendrites et l’axone ?", "Centripète dans les dendrites (vers le corps cellulaire), centrifuge dans l’axone (en s’éloignant du corps cellulaire)."],
    ["Pourquoi le RE rugueux est-il abondant dans le neurone ?", "Le neurone fabrique beaucoup de protéines (notamment des neurotransmetteurs)."],
    ["Bouton synaptique ?", "Renflement au bout d’une ramification de l’axone : premier élément de la synapse."],
    ["Synapse : définition ?", "Zone de jonction où le message passe d’un neurone à sa cellule cible (neurone, muscle, glande)."],
    ["Les 3 enveloppes d’un nerf, de l’intérieur vers l’extérieur ?", "Endonèvre (autour de chaque fibre), périnèvre (autour d’un fascicule), épinèvre (autour du nerf)."],
    ["Un nerf contient-il des corps cellulaires ?", "Non, jamais : seulement des fibres nerveuses. Les corps cellulaires sont dans le SNC ou les ganglions."],
    ["Pourquoi comparer un nerf à un câble électrique ?", "Structure : conducteurs isolés regroupés et protégés. Fonction : chaque fibre transmet son propre message."],
    ["Chiffres du cortex (manuel) ?", "Plus de 10 milliards de neurones, chacun en contact avec 1 000 à 10 000 autres : 10 000 à 100 000 milliards de synapses."],
    ["Formes de neurones citées ?", "Pyramidal (cortex), cellule de Purkinje (cervelet), neurone en T (ganglion rachidien), bipolaire (rétine) : toujours corps cellulaire + dendrites + 1 axone."],
  ],
  4: [
    ["Gaine de myéline : nature et aspect ?", "Enveloppe blanchâtre, phospholipidique : membranes de cellules gliales enroulées autour de l’axone."],
    ["Nœud de Ranvier ?", "Interruption de la myéline entre deux cellules gliales ; la membrane de l’axone touche le milieu extracellulaire."],
    ["Qui forme la myéline dans le SNP ? Dans le SNC ?", "SNP : cellules de Schwann. SNC : oligodendrocytes."],
    ["Cellule de Schwann : comment forme-t-elle la gaine ?", "Elle s’enroule jusqu’à 100 fois autour d’un segment d’axone ; le dernier tour contient le cytoplasme et le noyau."],
    ["Oligodendrocyte : particularité ?", "Ses prolongements aplatis forment la gaine de plusieurs axones (jusqu’à 40)."],
    ["Fibres amyélinisées du SNP ?", "Fins axones sans myéline, logés dans des gouttières de cellules de Schwann (jusqu’à 15 par cellule)."],
    ["Aspect de la myéline au MET ? Pourquoi ?", "Couches concentriques sombres : ce sont les membranes empilées de la cellule gliale enroulée."],
    ["Substance blanche / grise ?", "Blanche : axones myélinisés. Grise : corps cellulaires des neurones."],
    ["Sclérose en plaques ?", "Maladie auto-immune : le système immunitaire détruit la myéline du SNC ; message ralenti ou bloqué."],
    ["Les 2 types de cellules du SN ?", "Les neurones et les cellules gliales (névroglie dans le SNC)."],
    ["Différence neurones / cellules gliales ?", "Les cellules gliales ne transmettent pas de message nerveux mais peuvent se diviser ; la plupart des neurones ne se divisent plus."],
    ["5 rôles des cellules gliales ?", "Former la myéline ; soutenir et protéger ; contrôler les échanges sang-neurones et stabiliser le milieu ; arrêter certains toxiques ; réguler les synapses."],
    ["Plasticité neuronale ?", "Capacité des neurones à créer et réorganiser leurs connexions ; base de l’apprentissage et de la mémorisation."],
    ["Évolution de la plasticité avec l’âge ?", "Maximale chez le fœtus et le nouveau-né, elle diminue avec l’âge mais reste présente chez l’adulte."],
  ],
  5: [
    ["Os du crâne et de la face ?", "8 os crâniens (protègent l’encéphale) et 14 os de la face."],
    ["Composition de la colonne vertébrale ?", "7 cervicales, 12 thoraciques, 5 lombaires, sacrum (5 soudées), coccyx (4 soudées)."],
    ["Où s’arrête la moelle épinière ?", "Au niveau de la 2e vertèbre lombaire."],
    ["Où se trouve le LCR ?", "Autour de l’encéphale et de la moelle (espace sous-arachnoïdien), dans les ventricules et le canal de l’épendyme."],
    ["Qui sécrète le LCR ? Quel volume ?", "Des cellules gliales spécialisées des plexus choroïdes, à partir du plasma ; 80 à 150 mL."],
    ["3 rôles du LCR ?", "Amortir les chocs (l’encéphale flotte) ; milieu chimique stable ; échanges entre sang et tissu nerveux."],
    ["Les 3 méninges, de l’extérieur vers l’intérieur ?", "Dure-mère, arachnoïde, pie-mère (DAP)."],
    ["Où circule le LCR entre les méninges ?", "Dans l’espace sous-arachnoïdien, entre l’arachnoïde et la pie-mère."],
    ["Méningite ?", "Inflammation des méninges, souvent infectieuse ; la forme bactérienne est une urgence ; vaccins disponibles."],
  ],
  6: [
    ["Homéostasie : définition ?", "Maintien de la stabilité du milieu intérieur dans des limites acceptables ; équilibre dynamique, perpétuellement régulé."],
    ["3 « fourchettes » citées dans le manuel ?", "Température vers 37 °C (survie entre 35 et 41 °C), rythme cardiaque au repos 70 à 80/min, glycémie environ 1 g/L."],
    ["2 conditions du maintien de l’homéostasie ?", "Percevoir le moindre changement ; qu’une réponse puisse parvenir à la région concernée."],
    ["Étapes d’une boucle de régulation ?", "Stimulus → récepteur → voie afférente → centre de régulation → voie efférente → effecteur → réponse (rétrocontrôle)."],
    ["Rétrocontrôle négatif ?", "La réponse inhibe le processus qui l’a déclenchée : la variable revient vers la normale."],
    ["Coup de chaleur ?", "Température > 41 °C quand la régulation est dépassée : nausées, vertiges, confusion, perte du contrôle musculaire, syncope, voire mort."],
    ["Sympathique : rôle et effets ?", "Prépare à la fuite ou à la lutte : accélère le cœur, dilate pupilles et bronches, ralentit la digestion."],
    ["Parasympathique : rôle et effets ?", "Tâches de routine, économise l’énergie : ralentit le cœur, contracte les pupilles, stimule la digestion."],
    ["Sympathique / parasympathique : différences anatomiques ?", "Sympathique : moelle thoracique et lombaire, ganglions près de la moelle. Parasympathique : crâne (dont nerf X) et région sacrée, ganglions près ou dans l’organe."],
    ["Effet de la stimulation du nerf X sur le cœur ?", "Ralentissement fort, voire arrêt temporaire (cardio-modérateur)."],
    ["Effet de la section des nerfs X ?", "Accélération du cœur : au repos, les nerfs vagues le freinent en permanence."],
    ["Éléments d’un arc réflexe ?", "Récepteur → neurone sensoriel → centre nerveux (moelle, interneurone facultatif) → neurone moteur → effecteur."],
  ],
  7: [
    ["Trajet de la lumière dans l’œil ?", "Cornée → humeur aqueuse → pupille → cristallin → humeur vitrée → rétine."],
    ["Les 3 couches de la paroi de l’œil ?", "Sclérotique (blanc de l’œil), choroïde (vaisseaux), rétine (photorécepteurs)."],
    ["Bâtonnets / cônes ?", "Bâtonnets : vision en gris à faible luminosité. Cônes : vision des couleurs (rouge, vert, bleu) à forte luminosité."],
    ["Tache aveugle ?", "Départ du nerf optique (papille) : pas de photorécepteurs, donc pas de vision. Mise en évidence : expérience de Mariotte."],
    ["Récepteurs du goût ?", "Cellules sensorielles des bourgeons du goût, dans les papilles de la langue (chimiorécepteurs)."],
    ["Récepteurs de l’odorat ?", "Cellules réceptrices ciliées de la muqueuse olfactive ; message par le nerf olfactif (I)."],
    ["Les 3 parties de l’oreille ?", "Externe (pavillon, conduit), moyenne (tympan, marteau, enclume, étrier), interne (cochlée, vestibule, canaux semi-circulaires)."],
    ["Trajet du son ?", "Pavillon → conduit auditif → tympan → osselets → cochlée (cellules ciliées) → nerf VIII → encéphale."],
    ["Équilibre : récepteurs ?", "Cellules ciliées du vestibule (utricule, saccule) surmontées d’otolithes, et canaux semi-circulaires."],
    ["Son, fréquence, aigu / grave ?", "Son = vibration ; fréquence en Hz ; vibrations rapides = aigu, lentes = grave."],
    ["Règle des décibels ?", "+ 3 dB = son deux fois plus intense → durée d’exposition tolérable divisée par 2."],
    ["Niveau qui abîme l’oreille sur la durée ?", "85 dB, 8 heures par jour (environ 40 h par semaine)."],
    ["Pourquoi la surdité due au bruit est-elle irréversible ?", "Les cellules ciliées détruites ne se régénèrent pas ; les prothèses sont délicates et pas toujours efficaces."],
    ["4 conseils pour protéger son ouïe ?", "Baisser le volume, limiter la durée d’écoute, faire des pauses au calme, porter des bouchons d’oreilles (et s’éloigner des haut-parleurs)."],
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
  Object.entries(NOTIONS).forEach(([ch, list]) => decks.push({ id: "notions_" + ch, t: "Notions · partie " + ch, kind: "qa", cards: list.map(([q, a]) => ({ id: "n_" + slug(q), kind: "qa", front: q, back: a })) }));
  Object.entries(LABELDEFS).forEach(([fig, L]) => decks.push({ id: "fig_" + fig, t: "Schéma · " + L.t, kind: "fig", cards: L.def.items.map(it => ({ id: "f_" + fig + "_" + it.id, kind: "fig", fig, item: it.id, front: "Quel est l’élément signalé sur le schéma ?", back: it.name })) }));
  return decks;
}
export const NOTIONS_ALL = NOTIONS;
