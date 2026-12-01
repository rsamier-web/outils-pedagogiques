// Cours de méthode : pages courtes (segmentation), texte + visuel côte à côte (contiguïté),
// termes du glossaire signalés [[...]], une question de récupération à la fin de chaque leçon.
// Visuels : { diagram: id } ; { textroles: idTexte } ; { schema: idTexte | "livre" } ; { compare: [[mauvais, bon, commentaire], …] }

export const METHODE = [
  {
    id: "m1", titre: "Les cinq éléments d’un texte argumentatif", resume: "Thème, thèse, argument, explication, exemple : savoir les reconnaître.",
    pages: [
      {
        titre: "Le thème et la thèse",
        blocs: [
          "Un [[texte argumentatif]] cherche à faire partager une opinion. Pour l’analyser, on commence toujours par deux questions.",
          "**De quoi parle le texte ?** C’est le [[thème]] : un sujet, souvent un groupe nominal. Exemple : « le téléphone portable à l’école ».",
          "**Que pense l’auteur de ce sujet ?** C’est la [[thèse]] : une opinion, toujours une phrase complète. Exemple : « le téléphone devrait être interdit pendant les cours ».",
          "Astuce : le thème ne prend pas parti ; la thèse, si. Deux auteurs peuvent avoir le même thème et des thèses opposées.",
        ],
        visuel: { diagram: "theme-these" },
        retenir: ["Thème = de quoi parle le texte (un sujet, sans avis).", "Thèse = ce que l’auteur pense de ce sujet (une opinion, une phrase)."],
      },
      {
        titre: "Argument, explication, exemple",
        blocs: [
          "Pour défendre sa thèse, l’auteur donne des [[argument|arguments]] : des raisons. Un argument répond à la question « **pourquoi** l’auteur a-t-il raison ? ».",
          "Chaque argument est souvent développé par une [[explication]] (ou développement) : elle précise l’argument, montre comment il fonctionne.",
          "Puis vient parfois un [[exemple]] : un cas concret, précis, qui illustre l’argument. Il répond à la question « **par exemple ?** ».",
          "Regarde le texte coloré à droite : chaque couleur correspond à un rôle. Lis-le une fois en suivant les couleurs.",
        ],
        visuel: { textroles: "t1" },
        retenir: ["Argument = une raison (pourquoi ?).", "Explication = le développement de l’argument (comment ? en quoi ?).", "Exemple = un cas concret (par exemple ?)."],
      },
      {
        titre: "Les phrases qui ont une autre fonction",
        blocs: [
          "Toutes les phrases d’un texte argumentatif ne servent pas à argumenter. Certaines ont une **autre fonction** : accrocher le lecteur (une anecdote, une citation, une question), présenter le contexte, raconter, émouvoir.",
          "D’autres présentent l’avis adverse : c’est le [[contre-argument]] (ou la [[concession]], quand l’auteur admet qu’il a en partie raison : « certes… »). L’auteur y répond souvent par une [[réfutation]] (« pourtant… », « mais… »).",
          "C’est l’étape 3 de ta fiche page 78 : **repérer les parties qui ont une autre fonction que la fonction argumentative**. Elles ne vont pas dans le schéma comme des arguments.",
        ],
        visuel: { textroles: "t4" },
        retenir: ["Accroche, anecdote, contexte, citation = autre fonction.", "Contre-argument / concession = l’avis adverse ; réfutation = la réponse de l’auteur."],
      },
    ],
    check: { q: "« Les zoos modernes restent utiles s’ils protègent les espèces. » Cette phrase est…", o: ["le thème", "la thèse", "un exemple", "une explication"], a: 1, e: "C’est une opinion sur le sujet (les zoos), formulée en phrase complète : c’est la thèse. Le thème serait « l’utilité des zoos »." },
  },
  {
    id: "m2", titre: "Repérer grâce aux indices", resume: "Connecteurs, marques d’opinion, place des idées, types d’arguments.",
    pages: [
      {
        titre: "Où se cache la thèse ?",
        blocs: [
          "La thèse se trouve souvent **au début** (dans l’introduction) et elle est **reprise à la fin** (dans la conclusion). Le titre la résume parfois.",
          "Cherche les [[modalisateur|marques d’opinion]] : « selon moi », « je pense que », « il faut », « il est essentiel de », « devrait », des adjectifs comme « injuste » ou « indispensable ».",
          "Attention : la thèse n’est pas toujours la première phrase. Elle vient souvent **après une accroche** (une anecdote, une citation) ou **après une concession** (« Certes…, pourtant… »).",
        ],
        visuel: { compare: [["Chaque année, des millions de visiteurs se pressent devant les enclos des zoos.", "Accroche : ce n’est pas encore la thèse."], ["Certes, un animal en captivité ne vit pas comme dans la nature…", "Concession : l’avis adverse, admis en partie."], ["Pourtant, les zoos modernes restent utiles, à condition d’être d’abord des lieux de protection.", "La thèse arrive après « Pourtant »."]] },
        retenir: ["La thèse est souvent au début et reprise à la fin.", "Cherche les marques d’opinion et le mot qui suit une concession (pourtant, mais)."],
      },
      {
        titre: "Les connecteurs, des panneaux indicateurs",
        blocs: [
          "Les [[connecteur logique|connecteurs logiques]] indiquent le rôle de la phrase qui suit. Ce sont tes meilleurs indices.",
          "« D’abord, ensuite, de plus, enfin » annoncent souvent un **nouvel argument**. « En effet, car, c’est-à-dire » annoncent une **explication**. « Par exemple, ainsi, notamment » annoncent un **exemple**.",
          "« Certes, on objecte que, certains pensent » annoncent un **contre-argument** ; « mais, pourtant, cependant » annoncent la **réfutation** ou la thèse. « En somme, donc, bref » annoncent la **conclusion**.",
        ],
        visuel: { diagram: "connecteurs" },
        retenir: ["Les connecteurs annoncent le rôle de la phrase.", "Mais attention : « ainsi » peut annoncer un exemple ou une conséquence ; vérifie toujours le sens."],
      },
      {
        titre: "Argument ou exemple ? Le test",
        blocs: [
          "Les élèves confondent souvent argument et exemple. Voici un test simple.",
          "Un **argument** est **général** : il vaut pour beaucoup de cas et répond à « pourquoi ? ». Un **exemple** est **particulier** : il parle d’une personne, d’un lieu, d’une date, d’un chiffre précis.",
          "Essaie de mettre « Par exemple, » devant la phrase. Si cela fonctionne, c’est probablement un exemple. Essaie de mettre « parce que » devant : si cela fonctionne, c’est probablement un argument.",
          "Pour remonter d’un exemple à l’argument, demande-toi : « **qu’est-ce que cet exemple prouve ?** ». La réponse, formulée de façon générale, est l’argument.",
        ],
        visuel: { diagram: "arg-ou-ex" },
        retenir: ["Argument = général ; exemple = particulier (nom, date, lieu, chiffre).", "De l’exemple à l’argument : « Qu’est-ce que cela prouve ? »"],
      },
      {
        titre: "Les grands types d’arguments",
        blocs: [
          "Connaître les types d’arguments aide à les reconnaître plus vite.",
          "**Logique** (cause et conséquence) : « Les notifications détournent l’attention, donc les élèves apprennent moins bien. » **De valeur** (morale, justice, liberté) : « La vengeance est injuste. »",
          "**D’autorité** : on s’appuie sur un expert, un texte reconnu. **D’expérience** : on s’appuie sur un vécu. **Par l’analogie** : on compare deux situations.",
          "Dans un résumé, on ne nomme pas le type d’argument, mais savoir le reconnaître aide à **reformuler l’idée** au lieu de recopier les mots.",
        ],
        visuel: { diagram: "types-arguments" },
        retenir: ["Types fréquents : logique, de valeur, d’autorité, d’expérience, par analogie.", "Un exemple n’est pas un argument : il l’illustre."],
      },
    ],
    check: { q: "« En 2013, l’effondrement du Rana Plaza au Bangladesh a fait plus de mille morts. » Dans un texte contre la mode jetable, c’est…", o: ["la thèse", "un argument", "un exemple", "une conclusion"], a: 2, e: "C’est un cas précis (une date, un lieu, un chiffre). Il illustre l’argument général : la mode jetable repose sur l’exploitation de travailleurs." },
  },
  {
    id: "m3", titre: "La méthode du schéma (fiche p. 78)", resume: "Les six étapes, la structure de l’examen (car, parce que, par exemple) et le test de la phrase.",
    pages: [
      {
        titre: "Les six étapes de la procédure",
        blocs: [
          "Voici la procédure de ta fiche page 78. Elle transforme un texte long en un [[schéma argumentatif]] clair.",
          "**1.** Lire le texte et le comprendre. **2.** Repérer le thème (le sujet) et la thèse (l’idée défendue). **3.** Repérer les parties qui ont une autre fonction que la fonction argumentative.",
          "**4.** Repérer les arguments et les exemples. **5.** Tracer le schéma du texte : **hiérarchiser** et **reformuler** les informations. **6.** Rédiger le résumé du texte.",
          "Ne saute pas d’étape : chaque étape réduit la quantité d’informations à garder en tête. C’est ce qui rend la tâche possible.",
        ],
        visuel: { diagram: "procedure" },
        retenir: ["Comprendre → thème et thèse → autres fonctions → arguments et exemples → schéma (hiérarchiser, reformuler) → résumé."],
      },
      {
        titre: "Le schéma de l’examen : car, parce que, par exemple",
        blocs: [
          "Voici la structure rappelée pour l’examen. Le schéma se lit **de gauche à droite** : le **thème** (le sujet du texte), la **thèse** (l’avis de l’auteur), puis les **arguments**, les **explications** et les **exemples**.",
          "Trois connecteurs relient les colonnes : **car** entre la thèse et chaque argument, **parce que** entre un argument et son explication, **par exemple** entre une explication et son exemple.",
          "Le nombre d’arguments, d’explications et d’exemples dépend du texte. Un argument peut avoir **plusieurs explications** ; chaque **exemple** est placé à droite de **l’explication qu’il illustre**. Certaines explications n’ont pas d’exemple.",
          "Écris ces connecteurs sur les flèches de ton schéma : la grille de l’examen vérifie qu’ils sont présents.",
        ],
        visuel: { diagram: "schema-examen" },
        retenir: ["Thème → thèse → car → argument → parce que → explication → par exemple → exemple.", "Chaque exemple est relié à son explication."],
      },
      {
        titre: "Le test de la phrase complète",
        blocs: [
          "Pour vérifier que ton schéma fonctionne, **chaque ligne doit former une phrase à partir de la thèse** : thèse + car + argument + parce que + explication (+ par exemple + exemple) = une phrase complète.",
          "Si la phrase ne veut rien dire, c’est qu’une case est mal placée (un exemple dans la colonne des arguments) ou mal formulée (un nom isolé comme « perte de concentration », qui ne se lit pas après « car »).",
          "Dans cette application, le bouton **« Faire le test de la phrase »** sous chaque schéma construit ces phrases pour toi : lis-les, ou écoute-les.",
        ],
        visuel: { diagram: "test-phrase" },
        retenir: ["Chaque ligne du schéma = une phrase complète qui commence par la thèse.", "Une phrase bancale signale une case mal placée ou mal formulée."],
      },
      {
        titre: "Un schéma complet, de gauche à droite",
        blocs: [
          "Voici le schéma complet d’un texte d’entraînement, présenté comme à l’examen. Observe : chaque argument occupe **sa propre ligne** (ou plusieurs, s’il a plusieurs explications) ; on voit immédiatement combien il y a d’arguments et ce qui dépend de quoi. C’est cela, [[hiérarchiser]].",
          "Les connecteurs figurent en tête des colonnes : **car** devant les arguments, **parce que** devant les explications, **par exemple** devant les exemples.",
          "Le contre-argument et sa réfutation se placent dans une case à part, sous le schéma : ils ne forment pas une ligne d’argument.",
          "Clique sur « Faire le test de la phrase » sous le schéma pour lire chaque ligne comme une phrase.",
        ],
        visuel: { schema: "t2" },
        retenir: ["Thème → thèse → arguments → explications → exemples, de gauche à droite.", "Une ligne par argument (ou par explication) ; contre-argument dans une case à part."],
      },
      {
        titre: "Reformuler : écrire court et avec tes mots",
        blocs: [
          "Dans le schéma, on n’écrit pas de longues phrases recopiées. On [[reformuler|reformule]] : on dit la même idée, plus court, avec d’autres mots. C’est obligatoire : on n’oublie pas de reformuler les informations dans le schéma.",
          "Deux techniques : **raccourcir** (garder le noyau de la phrase) et **généraliser** (remplacer une liste par un mot qui la résume : « climat, école, logement » → « leur avenir »).",
          "Mais chaque case doit rester **une proposition qui se lit après son connecteur**. « Perte de concentration » est court, mais « car perte de concentration » ne forme pas une phrase : écris plutôt « ils se concentrent moins bien ». Les groupes nominaux conviennent pour le thème et pour les exemples.",
          "Attention : reformuler n’est pas transformer. Le sens doit rester exactement celui de l’auteur. C’est le critère de [[fidélité]].",
        ],
        visuel: { compare: [["« Chaque notification attire l’attention, et il faut ensuite plusieurs minutes pour se remettre au travail. »", "Copié : trop long, et non reformulé."], ["Perte de concentration.", "Trop réduit : « car perte de concentration » ne forme pas une phrase."], ["Les notifications détournent l’attention.", "Reformulé, court, et lisible après « parce que »."]] },
        retenir: ["Raccourcir, généraliser, sans transformer.", "Chaque case se lit après son connecteur (car, parce que, par exemple)."],
      },
    ],
    check: { q: "À quelle étape de la procédure repère-t-on une anecdote d’introduction ?", o: ["Étape 2 : thème et thèse", "Étape 3 : les parties qui ont une autre fonction", "Étape 5 : tracer le schéma", "Étape 6 : rédiger le résumé"], a: 1, e: "Une anecdote d’accroche n’argumente pas : on la repère à l’étape 3 pour ne pas la confondre avec un argument." },
  },
  {
    id: "m4", titre: "Du schéma au résumé (fiche p. 86)", resume: "Changer d’énonciateur, attribuer, hiérarchiser, rester neutre, reformuler.",
    pages: [
      {
        titre: "Changer d’énonciateur",
        blocs: [
          "Dans le texte source, l’auteur parle souvent en son nom : « je pense », « selon moi ». Dans ton résumé, **c’est toi qui écris** : tu rédiges à la **3e personne**.",
          "« Je refuse la haine » devient « El Bachiri refuse la haine » ou « l’auteur refuse la haine ».",
          "C’est ce qu’on appelle [[changer d’énonciateur]]. Tu transmets la pensée de l’auteur à un lecteur qui n’a pas lu le texte.",
        ],
        visuel: { diagram: "enonciation" },
        retenir: ["Résumé à la 3e personne : « il », « elle », « l’auteur », « El Bachiri »."],
      },
      {
        titre: "Attribuer les propos et choisir le bon verbe",
        blocs: [
          "Attribue les idées à l’auteur en utilisant son **nom de famille** (El Bachiri) ou son **prénom et son nom** (Mohamed El Bachiri). Jamais seulement le prénom.",
          "Évite de répéter « il dit que ». Choisis un [[verbe introducteur]] précis, qui montre ce que fait l’auteur : il **affirme**, **soutient**, **dénonce**, **regrette**, **reconnaît**, **réfute**, **plaide pour**, **appelle à**…",
          "Le verbe est déjà une information : « il admet que » montre une concession, « il dénonce » montre une critique.",
        ],
        visuel: { diagram: "verbes" },
        retenir: ["Nom de famille, ou prénom + nom ; jamais le prénom seul.", "Un verbe précis à la place de « dire »."],
      },
      {
        titre: "L’introduction et le développement",
        blocs: [
          "**L’introduction** donne la **source** (auteur, titre, date, éventuellement le genre), le **thème** et la **thèse**. En une ou deux phrases.",
          "**Le développement** suit l’ordre du schéma : **un paragraphe par argument** (ou un paragraphe par groupe d’arguments si la consigne est courte). Chaque paragraphe commence par l’argument et peut contenir l’explication essentielle.",
          "Organise le tout avec des **connecteurs logiques** adéquats : d’abord, ensuite, de plus, enfin ; en effet, car ; certes… mais.",
          "On **supprime les exemples** : on garde l’idée qu’ils illustrent. C’est l’une des trois consignes de l’examen pour résumer à partir du schéma : respecter la hiérarchie des informations, utiliser des connecteurs logiques, supprimer les exemples.",
        ],
        visuel: { diagram: "schema-vers-resume" },
        retenir: ["Intro : source + thème + thèse.", "Un paragraphe par argument, dans l’ordre du schéma, avec connecteurs.", "On supprime les exemples."],
      },
      {
        titre: "Neutralité et reformulation",
        blocs: [
          "[[neutralité|Neutralité]] : tu transmets l’avis de l’auteur, **pas le tien**. Pas de « je trouve que », pas de « l’auteur a bien raison », pas de « malheureusement ».",
          "**Reformulation obligatoire** : tu n’as pas le droit de recopier des phrases du texte. Mais attention, **ne transforme pas** les propos de l’auteur : pas d’ajout, pas de contresens, pas d’exagération.",
          "Si un mot-clé est irremplaçable (par exemple « jihad de l’amour »), tu peux le citer entre guillemets, une fois, brièvement.",
        ],
        visuel: { compare: [["Mohamed dit qu’il ne faut pas se venger, et je trouve qu’il a tout à fait raison.", "Prénom seul, verbe « dire », avis personnel : trois erreurs."], ["El Bachiri estime que la vengeance ne fait que reproduire le mal.", "Nom de famille, verbe précis, neutralité, reformulation."]] },
        retenir: ["Pas d’avis personnel.", "Reformuler, sans transformer le sens."],
      },
      {
        titre: "Intelligibilité et nombre de mots",
        blocs: [
          "[[intelligibilité|Intelligibilité]] : ton lecteur **n’a pas lu le texte** ; il doit tout comprendre sans lui. Évite les allusions (« comme dans l’exemple des colombes ») et explique les noms propres si nécessaire.",
          "Organise tes **paragraphes** de façon cohérente et veille aux **connecteurs** et aux [[anaphore|anaphores]] : « il », « celui-ci », « cette idée » doivent renvoyer clairement à quelqu’un ou à quelque chose.",
          "Le **nombre de mots** imposé fait partie de la pertinence dans la grille de l’examen : **compte tes mots** et indique le total. La [[recevabilité]], elle, concerne la langue : orthographe, grammaire, syntaxe, ponctuation, lexique.",
        ],
        visuel: { diagram: "criteres" },
        retenir: ["Le lecteur doit comprendre sans le texte source.", "Respecter le nombre de mots ; soigner la langue (recevabilité)."],
      },
    ],
    check: { q: "Quelle phrase respecte la fiche page 86 ?", o: ["Mohamed raconte que sa femme est morte et ça m’a beaucoup touché.", "El Bachiri affirme que la haine ne peut être combattue que par l’amour.", "Je pense qu’il faut répondre à la haine par l’amour.", "Il dit des choses sur l’amour et la haine."], a: 1, e: "Nom de famille, verbe précis (affirme), 3e personne, neutralité et idée claire : c’est la seule phrase conforme." },
  },
  {
    id: "m5", titre: "Évaluer un résumé : les critères", resume: "Pertinence, intelligibilité, recevabilité : et les erreurs fréquentes.",
    pages: [
      {
        titre: "Les critères d’un bon résumé (grille de l’examen)",
        blocs: [
          "La grille de l’examen regroupe les indicateurs en trois critères.",
          "**Pertinence** : l’introduction, la sélection des informations (rien d’inutile), la complétude (rien ne manque), la fidélité (rien de transformé), la neutralité, la reformulation (pas de copier-coller), l’attribution des informations à l’auteur et l’énonciation, le respect du nombre de mots.",
          "**Intelligibilité** : l’organisation des paragraphes, les connecteurs logiques et les anaphores, la compréhension aisée pour le lecteur. **Recevabilité** : l’orthographe, la grammaire, la syntaxe, la ponctuation et le lexique.",
          "La leçon « Les grilles d’évaluation de l’examen » détaille chaque niveau.",
        ],
        visuel: { diagram: "criteres" },
        retenir: ["Pertinence (8 indicateurs), intelligibilité (3), recevabilité (la langue)."],
      },
      {
        titre: "Les erreurs les plus fréquentes",
        blocs: [
          "**Recopier** des morceaux de phrases du texte. **Garder les exemples** et oublier l’argument qu’ils illustrent.",
          "**Résumer mécaniquement** paragraphe par paragraphe, en donnant autant de place à une anecdote qu’à un argument. Au contraire, la place de chaque idée dépend de son **importance**.",
          "**Trop réduire** : un texte « télégraphique », sans connecteurs, qu’on ne comprend plus. **Dépasser** le nombre de mots.",
          "**Oublier de changer d’énonciateur** (« je ») ou **donner son avis**.",
        ],
        visuel: { compare: [["Inès a acheté cinq t-shirts. Un jean demande beaucoup d’eau. Le Rana Plaza s’est effondré.", "Une suite d’exemples sans arguments ni liens : non pertinent et inintelligible."], ["Selon Delvaux, la mode jetable nuit à l’environnement, exploite les travailleurs et ne fait pas réellement économiser.", "Les arguments, reformulés et reliés."]] },
        retenir: ["Ni copie, ni exemples, ni avis.", "Proportionner selon l’importance, pas selon la longueur des paragraphes."],
      },
    ],
    check: { q: "Un résumé raconte en détail l’anecdote d’ouverture et oublie le troisième argument. Quel critère est surtout touché ?", o: ["La recevabilité (la langue)", "La pertinence (sélection et complétude)", "L’intelligibilité", "Aucun"], a: 1, e: "Il garde une information non pertinente (l’anecdote) et il en manque une (un argument) : ce sont deux indicateurs de la pertinence." },
  },
  {
    id: "m6", titre: "Résumer un livre entier", resume: "Un essai fait de fragments : regrouper par idées, pas par chapitres.",
    pages: [
      {
        titre: "Un livre n’est pas un texte court",
        blocs: [
          "Un livre comme Un jihad de l’amour contient une cinquantaine de fragments. Impossible de faire « un paragraphe par fragment » !",
          "La méthode change d’échelle : on lit le livre par **grands mouvements**, puis on **regroupe** les fragments qui défendent la même idée. Plusieurs fragments, parfois éloignés, servent souvent un **même argument**.",
          "Par exemple, le refus de la vengeance apparaît dans « Fraternité », « Vengeance », « La peine de mort », « Les auteurs » et « Politique » : un seul argument, cinq fragments.",
        ],
        visuel: { diagram: "mouvements" },
        retenir: ["Lire par mouvements.", "Regrouper les fragments par idée : plusieurs fragments = un argument."],
      },
      {
        titre: "Trier les fragments par fonction",
        blocs: [
          "Dans un essai-témoignage, beaucoup de pages **racontent** (le jour de l’attentat, l’enfance) ou **expriment des émotions** (les poèmes à Loubna). Elles comptent énormément dans le livre, mais elles ne sont pas des arguments.",
          "Elles ont une autre fonction : **émouvoir** le lecteur ([[pathos]]) et rendre l’auteur **crédible** ([[éthos]]) : il parle en victime, en musulman pratiquant, en enfant de Molenbeek.",
          "Dans le résumé, on les évoque en **une phrase** de présentation de l’auteur. Le reste du résumé est consacré à la thèse et aux arguments.",
        ],
        visuel: { diagram: "fonctions-livre" },
        retenir: ["Récit et lyrisme = autre fonction (émouvoir, rendre crédible).", "Une phrase pour le contexte, le reste pour les arguments."],
      },
      {
        titre: "Du schéma du livre au résumé",
        blocs: [
          "Une fois le schéma du livre terminé, la rédaction suit la fiche page 86, comme pour un texte court.",
          "Pour un résumé d’environ 200 mots : une **introduction** de 40 à 50 mots (auteur, titre, date, genre, contexte en une phrase, thème et thèse), puis **un court paragraphe par argument** (25 à 35 mots chacun).",
          "Choisis un ordre logique pour les arguments, puisque le livre est fragmentaire : par exemple, du refus de la vengeance à l’éducation.",
        ],
        visuel: { schema: "livre" },
        retenir: ["Intro de 40 à 50 mots, puis un paragraphe court par argument.", "Un ordre logique, annoncé par des connecteurs."],
      },
    ],
    check: { q: "Le fragment où l’auteur raconte comment il a appris la mort de sa femme sert surtout à…", o: ["prouver que la vengeance est inutile", "émouvoir le lecteur et montrer d’où l’auteur parle", "définir le mot jihad", "réfuter un contre-argument"], a: 1, e: "C’est un récit : il a une autre fonction que l’argumentation (pathos et éthos). On l’évoque en une phrase dans le résumé." },
  },
  {
    id: "m7", titre: "Du schéma au texte argumentatif", resume: "Le chemin inverse : déplier un schéma en paragraphes rédigés.",
    pages: [
      {
        titre: "D’une ligne du schéma à un paragraphe",
        blocs: [
          "Le schéma fonctionne dans les deux sens. Tu sais passer d’un texte à son schéma ; tu peux aussi **déplier** un schéma pour écrire un texte argumentatif.",
          "Chaque ligne du schéma devient un **paragraphe** : 1. la phrase-argument, introduite par un connecteur d’énumération ; 2. une ou deux phrases d’explication (« En effet, … ») ; 3. un exemple (« Par exemple, … ») ; 4. éventuellement une phrase de lien avec la thèse.",
          "Entraîne-toi avec les trames de l’atelier : les débuts de phrases sont déjà là, tu complètes.",
        ],
        visuel: { compare: [["Argument : Le rire aide à supporter le malheur. → Explication : reprendre du pouvoir sur l’épreuve. → Exemple : les malades et les soignants.", "Une ligne de schéma."], ["Ensuite, le rire aide à supporter le malheur. En effet, rire d’une épreuve, c’est reprendre un peu de pouvoir sur elle. Par exemple, bien des malades disent que l’humour les a aidés à tenir.", "Le paragraphe rédigé."]] },
        retenir: ["Argument (connecteur) → explication (en effet) → exemple (par exemple) → lien avec la thèse."],
      },
      {
        titre: "Introduction et conclusion",
        blocs: [
          "**L’introduction** amène le thème (une accroche : un fait, une question), puis formule la thèse clairement. Elle peut annoncer les arguments.",
          "**La conclusion** reformule la thèse en résumant les arguments, puis propose une **ouverture** (une question, un conseil, un appel).",
          "Pour convaincre davantage, ajoute un **contre-argument** et sa **réfutation** avant la conclusion : tu montres que tu as pensé à l’avis adverse.",
        ],
        visuel: { diagram: "plan-texte" },
        retenir: ["Intro : accroche + thèse (+ annonce).", "Conclusion : thèse reformulée + ouverture.", "Un contre-argument réfuté renforce le texte."],
      },
    ],
    check: { q: "En dépliant un schéma, quel connecteur introduit le mieux l’explication d’un argument ?", o: ["Par exemple", "En effet", "En conclusion", "Certes"], a: 1, e: "« En effet » annonce une explication (une justification) de ce qui précède." },
  },
  {
    id: "m8", titre: "Les grilles d’évaluation de l’examen", resume: "Comment tes deux productions seront évaluées, critère par critère.",
    pages: [
      {
        titre: "Partie 1 : la grille du schéma",
        blocs: [
          "À l’examen, tu dois schématiser et résumer deux textes : Un jihad de l’amour et un texte non exploité en classe. La compétence évaluée est l’**UAA 2 : résumer l’avis d’autrui** (séquence 4 du manuel, p. 65 à 90).",
          "Le schéma est évalué sur cinq points : une **mise en page cohérente** (lecture de gauche à droite), **toutes les composantes présentes**, une **formulation** reformulée dont les lignes forment des **phrases cohérentes**, les **connecteurs logiques adéquats** (car, parce que, par exemple), et la **langue**.",
          "Utilise cette grille comme une liste de vérification : dans les ateliers, tu peux t’évaluer toi-même avec elle.",
        ],
        visuel: { grille: "schema" },
        retenir: ["Gauche à droite, rien ne manque, lignes = phrases, connecteurs présents, langue soignée."],
      },
      {
        titre: "Partie 2 : la grille du résumé",
        blocs: [
          "Le résumé est évalué sur trois critères : la **pertinence** (huit indicateurs), l’**intelligibilité** (trois indicateurs) et la **recevabilité** (la langue).",
          "Beaucoup d’indicateurs **comptent les erreurs** : une information non pertinente, une information manquante, une information transformée, un « copier-coller » injustifié… Chaque erreur fait descendre d’un niveau.",
          "Lis les niveaux à droite et clique sur « Comment vérifier ? » pour savoir comment te relire.",
        ],
        visuel: { grille: "resume" },
        retenir: ["Pertinence, intelligibilité, recevabilité.", "Chaque information inutile, manquante, transformée ou copiée coûte un niveau."],
      },
      {
        titre: "Où perd-on le plus de points ?",
        blocs: [
          "**Sélection** : un exemple ou une anecdote gardés. **Complétude** : un argument oublié. **Fidélité** : une idée exagérée ou inversée (par exemple sur le sens du mot « jihad »).",
          "**Reformulation** : une phrase recopiée. **Attribution** : le prénom seul, le verbe « dire », un « je ». **Nombre de mots** : un résumé trop long.",
          "Dans le schéma : une case mal placée ou une ligne qui ne forme pas une phrase, et des connecteurs absents.",
        ],
        visuel: { compare: [["Mohamed dit que le jihad, c’est la guerre contre la haine. Par exemple, il parle de Mère Teresa.", "Attribution (prénom, « dit »), fidélité (« la guerre »), sélection (un exemple)."], ["El Bachiri rappelle que le jihad désigne d’abord un effort sur soi-même, et non une guerre.", "Nom de famille, verbe précis, idée fidèle et reformulée, sans exemple."]] },
        retenir: ["Relis ton résumé indicateur par indicateur avant de le rendre."],
      },
    ],
    check: { q: "Dans la grille du résumé, à quel critère appartient le respect du nombre de mots ?", o: ["La recevabilité", "La pertinence", "L’intelligibilité", "Il n’est pas évalué"], a: 1, e: "Dans la grille de l’examen, le respect du nombre de mots imposé est un indicateur de la pertinence. La recevabilité concerne la langue." },
  },
];
