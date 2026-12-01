// Grilles d'évaluation de l'examen de décembre (feuille de matière, français S5).
// Chaque indicateur : niveaux du meilleur au moins bon ; « aide » = comment vérifier soi-même.

export const GRILLE_SCHEMA = {
  titre: "Partie 1 · Le schéma",
  criteres: [
    { id: "s1", c: "Mise en page", t: "La mise en page est cohérente (le schéma se lit de gauche à droite).", niveaux: ["Oui", "Non"], aide: "Thème → thèse → arguments → explications → exemples, de gauche à droite. Chaque exemple est à droite de l’explication qu’il illustre." },
    { id: "s2", c: "Composantes", t: "Toutes les composantes du schéma sont présentes.", niveaux: ["Oui", "Non"], aide: "Thème, thèse, tous les arguments, leurs explications et leurs exemples : rien ne manque." },
    { id: "s3", c: "Formulation", t: "Formulation des informations + les lignes du schéma forment des phrases cohérentes.", niveaux: ["Oui", "Suffisamment", "Insuffisamment", "Non"], aide: "Les informations sont reformulées, sans être transformées. Fais le test de la phrase : « thèse, car argument, parce que explication, par exemple exemple » doit se lire correctement pour chaque ligne." },
    { id: "s4", c: "Connecteurs", t: "Les connecteurs logiques adéquats sont présents.", niveaux: ["Oui", "Partiellement", "Non"], aide: "« car » entre la thèse et les arguments, « parce que » entre l’argument et l’explication, « par exemple » entre l’explication et l’exemple." },
    { id: "s5", c: "Langue", t: "Langue (orthographe, grammaire).", niveaux: ["Correcte", "Quelques erreurs", "Nombreuses erreurs"], aide: "Relis chaque case : accords, conjugaisons, majuscules aux noms propres." },
  ],
};

export const GRILLE_RESUME = {
  titre: "Partie 2 · Le résumé",
  groupes: [
    { g: "Pertinence", criteres: [
      { id: "r1", c: "Introduction", t: "Introduction", niveaux: ["Pertinente et suffisante", "Pertinente et insuffisante", "Non pertinente"], aide: "Source (auteur, titre, date), thème et thèse." },
      { id: "r2", c: "Sélection", t: "Sélection des informations", niveaux: ["Toutes les infos pertinentes", "1 info non pertinente", "+ d’1 info non pertinente"], aide: "Aucun exemple, aucune anecdote, aucune répétition." },
      { id: "r3", c: "Complétude", t: "Complétude des informations", niveaux: ["Informations complètes", "1 information manquante", "2 informations manquantes", "+ de 2 informations manquantes"], aide: "Chaque argument du schéma (et son explication principale) se retrouve dans le résumé." },
      { id: "r4", c: "Fidélité", t: "Fidélité au texte source", niveaux: ["Oui", "1 info transformée", "2 infos transformées", "+ de 2 infos transformées"], aide: "Aucune idée exagérée, inversée, ajoutée." },
      { id: "r5", c: "Neutralité", t: "Neutralité", niveaux: ["Oui", "Non"], aide: "Aucun avis personnel, aucun jugement (« il a raison », « malheureusement »)." },
      { id: "r6", c: "Reformulation", t: "Reformulation", niveaux: ["Oui", "1 « copier-coller » injustifié", "2 « copier-coller » injustifiés", "+ de 2 « copier-coller » injustifiés"], aide: "Aucune phrase recopiée. Un mot-clé irremplaçable entre guillemets est justifié." },
      { id: "r7", c: "Attribution", t: "Attribution des informations à l’auteur et énonciation correcte", niveaux: ["Oui", "Partiellement", "Non"], aide: "3e personne ; nom de famille (ou prénom + nom) ; verbes introducteurs ; jamais « je »." },
      { id: "r8", c: "Nombre de mots", t: "Respect du nombre de mots imposé", niveaux: ["Oui", "Non"], aide: "Compte tes mots et indique le total." },
    ] },
    { g: "Intelligibilité", criteres: [
      { id: "r9", c: "Paragraphes", t: "Organisation des paragraphes cohérente", niveaux: ["Oui", "Partiellement", "Non"], aide: "Introduction, puis un paragraphe par argument, dans l’ordre du schéma (hiérarchie des informations)." },
      { id: "r10", c: "Connecteurs et anaphores", t: "Connecteurs logiques et anaphores", niveaux: ["0 erreur", "1 erreur", "2 à 3 erreurs", "4 erreurs ou plus"], aide: "Chaque connecteur exprime le bon lien ; chaque « il », « celui-ci », « cette idée » renvoie clairement à quelqu’un ou à quelque chose." },
      { id: "r11", c: "Compréhension", t: "Compréhension aisée pour le lecteur", niveaux: ["Oui", "1 information incompréhensible", "2 informations incompréhensibles", "+ de 2 informations incompréhensibles"], aide: "Un lecteur qui n’a pas lu le texte comprend tout." },
    ] },
    { g: "Recevabilité", criteres: [
      { id: "r12", c: "Orthographe", t: "Orthographe et grammaire", niveaux: ["Correcte", "Quelques erreurs", "Nombreuses erreurs"], aide: "Évaluée en fonction du nombre de mots." },
      { id: "r13", c: "Syntaxe", t: "Syntaxe et ponctuation", niveaux: ["Correcte", "Quelques erreurs", "Nombreuses erreurs"], aide: "Phrases complètes, bien ponctuées." },
      { id: "r14", c: "Lexique", t: "Lexique", niveaux: ["Précis et varié", "Quelques imprécisions", "Pauvre ou impropre"], aide: "Verbes précis plutôt que « dire », « faire », « mettre »." },
    ] },
  ],
};

export const RESUME_CRITERES = GRILLE_RESUME.groupes.flatMap(g => g.criteres.map(c => ({ ...c, g: g.g })));

export const grilleTexte = () => [
  "GRILLE DU SCHÉMA :",
  ...GRILLE_SCHEMA.criteres.map(c => "- " + c.t + " (" + c.niveaux.join(" / ") + ")"),
  "GRILLE DU RÉSUMÉ :",
  ...GRILLE_RESUME.groupes.flatMap(g => [g.g + " :", ...g.criteres.map(c => "- " + c.t + " (" + c.niveaux.join(" / ") + ")")]),
].join("\n");
