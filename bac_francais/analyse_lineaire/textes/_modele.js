/* =====================================================================
   MODÈLE À COPIER pour ajouter un texte.
   1. Copier ce fichier sous un nouveau nom (ex. 02_les_effares.js).
   2. Remplir les champs (voir 01_dormeur_du_val.js comme exemple complet).
   3. Dans catalogue.js, mettre le nom du fichier dans « fichier ».
   4. (Facultatif) Générer la fiche Markdown :
        node outils/generer_fiche.mjs textes/02_les_effares.js fiches/02_les_effares.md
      puis ajouter « fiche: "fiches/02_les_effares.md" » dans catalogue.js.

   Balisage dans les textes : **gras**, *italique*, [[id-du-glossaire]] ou [[id|mot affiché]].
   Types d’exercices : qcm, multi, ordre, associer, reperage, redaction.
   Dans les QCM et le quiz, la bonne réponse peut être n’importe où : l’application mélange les options.
   ===================================================================== */

AL_ENREGISTRER({
  id: "identifiant-unique",            // le même que dans catalogue.js
  numero: 0,
  titre: "Titre du texte",
  auteur: "Auteur",
  date: "date",
  oeuvre: "Œuvre (date)",
  objetEtude: { titre: "Objet d’étude", enjeu: "Enjeu de l’objet d’étude." },
  parcours: { titre: "Intitulé du parcours", oeuvre: "Auteur, œuvre intégrale", enjeu: "Enjeu du parcours." },

  forme: "vers",                        // "vers" ou "prose" (pour la prose : une entrée par ligne imprimée)
  texte: [
    { strophe: "Premier bloc", vers: ["Ligne 1", "Ligne 2"] }
  ],
  signature: "",

  lecture: ["Conseil de lecture à voix haute."],

  introduction: {
    accroche: "", auteur: "", oeuvre: "", contexte: "", situation: "",
    problematique: "Question ?",
    variante: "",
    annonce: ""
  },

  mouvements: [
    {
      titre: "Titre du mouvement", sousTitre: "", vers: [1, 2], idee: "Idée principale.",
      points: [
        { citation: "citation", vers: [1], procedes: ["Procédé"], texte: "Explication à dire à l’oral." }
      ],
      transition: ""
    }
  ],

  conclusion: { bilan: "", ouverture: "" },
  entretien: [{ question: "", reponse: "" }],
  arts: [],                             // facultatif : [{ titre, texte }]

  procedes: [
    { nom: "Procédé", citation: "citation", vers: "1", explication: "Définition simple.", effet: "Effet dans le texte." }
  ],

  glossaire: [
    { id: "mot", terme: "Mot", cat: "Mots du texte", definition: "Définition.", exemples: ["Exemple 1.", "Exemple 2."] }
  ],

  quiz: [
    { q: "Question ?", options: ["Bonne réponse", "Autre", "Autre", "Autre"], bonne: 0, justification: "Pourquoi." }
  ],

  exercices: [
    {
      id: "famille", titre: "Titre de la famille", critere: "Critère de l’oral visé", objectif: "Objectif.",
      exemple: { consigne: "", etapes: [{ titre: "1.", texte: "" }], reponse: "" },
      items: [
        { niveau: 1, type: "qcm", consigne: "", options: ["", ""], bonne: 0, correction: "" },
        { niveau: 1, type: "multi", consigne: "", options: ["", "", ""], bonnes: [0, 1], correction: "" },
        { niveau: 2, type: "ordre", consigne: "", elements: ["dans le bon ordre", "…"], correction: "" },
        { niveau: 2, type: "associer", consigne: "", paires: [["gauche", "droite"]], correction: "" },
        { niveau: 2, type: "reperage", consigne: "", bonnes: [1, 2], correction: "" },
        { niveau: 3, type: "redaction", consigne: "", aide: [""], modele: "", criteres: [""] }
      ]
    }
  ]
});
