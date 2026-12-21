/* =====================================================================
   Analyse linéaire · Rimbaud, « Le Forgeron » (extrait, 1870)
   Texte : version distribuée par la professeure (« Oh je sais, maintenant ! »,
   « dague sous le manteau », « Maraud, ensemence ma terre ! »).
   Règle d'écriture : phrases courtes, tout est dit explicitement.
   Balisage : **gras**, *italique*, [[id]] ou [[id|texte affiché]].
   ===================================================================== */

AL_ENREGISTRER({
  id: "le-forgeron",
  numero: 3,
  titre: "Le Forgeron (extrait)",
  auteur: "Arthur Rimbaud",
  date: "1870",
  oeuvre: "Cahier de Douai (1870)",
  objetEtude: {
    titre: "La poésie du XIXe siècle au XXIe siècle",
    enjeu: "Lire un recueil de poésie en entier. Comprendre comment un poète utilise le rythme, les sons, les images et les formes pour dire ce qu’il pense et ce qu’il ressent."
  },
  parcours: {
    titre: "Émancipations créatrices",
    oeuvre: "Arthur Rimbaud, Cahier de Douai",
    enjeu: "« S’émanciper » veut dire « se libérer d’une autorité ». En 1870, Rimbaud a 16 ans. Il veut se libérer de sa mère, de l’école, de la religion, du pouvoir de Napoléon III et des règles de la poésie classique. Le parcours montre que cette libération est « créatrice » : elle produit des poèmes nouveaux."
  },

  forme: "vers",
  texte: [
    { strophe: "Première partie du discours", vers: [
      "« Oh je sais, maintenant ! Moi, je ne peux plus croire,",
      "Quand j’ai deux bonnes mains, mon front et mon marteau",
      "Qu’un homme vienne là, dague sous le manteau,",
      "Et me dise : « Maraud, ensemence ma terre ! »",
      "Que l’on arrive encor, quand ce serait la guerre,",
      "Me prendre mon garçon comme cela, chez moi !",
      "— Moi, je serais un homme, et toi, tu serais roi,",
      "Tu me dirais : Je veux ! — Tu vois bien, c’est stupide."
    ]},
    { strophe: "Seconde partie du discours", vers: [
      "Tu crois que j’aime à voir ta baraque splendide,",
      "Tes officiers dorés, tes mille chenapans,",
      "Tes palsembleu bâtards tournant comme des paons :",
      "Ils ont rempli ton nid de l’odeur de nos filles",
      "Et de petits billets pour nous mettre aux Bastilles",
      "Et nous dirons : C’est bien : les pauvres à genoux !",
      "Nous dorerons ton Louvre en donnant nos gros sous !",
      "Et tu te soûleras, tu feras belle fête.",
      "— Et ces Messieurs riront, les reins sur notre tête !"
    ]}
  ],
  signature: "Arthur Rimbaud, « Le Forgeron », Cahier de Douai, 1870 (extrait)",

  lecture: [
    "C’est un discours : le forgeron parle au roi Louis XVI. Lis avec la voix d’un homme en colère, fort et sûr de lui, mais sans crier.",
    "Les vers sont des alexandrins (12 syllabes). Ils riment deux par deux : ce sont des rimes plates (AABB).",
    "Vers 1 : dis « Oh » avec force. Marque bien les deux pauses, après « maintenant ! » et après « Moi, ».",
    "Vers 4 et 8 : les paroles rapportées (« Maraud, ensemence ma terre ! » ; « Je veux ! ») peuvent être dites avec une voix différente, plus autoritaire, comme si tu imitais le maître ou le roi.",
    "Vers 8 : fais une pause au tiret, puis dis « c’est stupide » avec mépris.",
    "Vers 14 à 17 : le ton devient moqueur. Dis « C’est bien » avec ironie, c’est-à-dire en faisant comprendre que tu penses le contraire.",
    "Prononciation : « encor » se dit comme « encore » ; « palsembleu » se dit pal-san-bleu ; « soûleras » se dit sou-le-ras."
  ],

  introduction: {
    accroche: "En 1789, la Révolution française commence. Le peuple, qui souffre de la misère et des impôts, se révolte contre le roi et contre les privilèges des nobles. En 1870, un poète de seize ans imagine qu’un homme du peuple parle directement au roi.",
    auteur: "Ce poète est **Arthur Rimbaud**. Il est né en 1854 à Charleville. C’est un excellent élève. Il veut se libérer de sa mère, de l’école, de la religion et du pouvoir de l’empereur Napoléon III. Il admire les idées républicaines et le poète Victor Hugo.",
    oeuvre: "En septembre et en octobre 1870, Rimbaud recopie vingt-deux poèmes pour le poète Paul Demeny. Ce recueil s’appelle aujourd’hui le ***Cahier de Douai***. « Le Forgeron » fait partie du premier ensemble de quinze poèmes. C’est le plus long poème du recueil.",
    contexte: "Le poème se passe en 1792, pendant la Révolution française, au palais des Tuileries, à Paris. Rimbaud s’inspire d’un fait réel : en juin 1792, un boucher a parlé avec violence au roi Louis XVI. Rimbaud remplace le boucher par un forgeron, un ouvrier qui travaille le fer. En 1870, Rimbaud utilise cette histoire pour critiquer aussi le pouvoir de son époque, celui de Napoléon III.",
    situation: "Dans cet extrait, le forgeron s’adresse au roi et le tutoie. Il explique qu’il ne veut plus obéir. Il dénonce la misère du peuple, puis les privilèges du roi et des nobles de la cour.",
    problematique: "Comment Rimbaud donne-t-il la parole à un homme du peuple pour dénoncer l’injustice du pouvoir royal ?",
    variante: "Autre formulation possible : en quoi ce discours du forgeron est-il un appel à la révolte ?",
    annonce: "Je suivrai le texte en deux mouvements. Des vers 1 à 8, le forgeron fait **une dénonciation pathétique des misères du peuple**. Des vers 9 à 17, il fait **une dénonciation satirique des privilèges du roi**."
  },

  mouvements: [
    {
      titre: "Une dénonciation pathétique des misères du peuple",
      sousTitre: "Le forgeron refuse d’obéir",
      vers: [1, 8],
      idee: "Le forgeron affirme sa force et sa dignité. Il refuse que les puissants lui prennent sa terre et son fils. Il montre que le roi n’est qu’un homme, comme lui.",
      points: [
        {
          citation: "« Oh je sais, maintenant !",
          vers: [1],
          procedes: ["Interjection", "Exclamation", "Adverbe de temps"],
          texte: "Les guillemets montrent que le forgeron commence à parler : c’est un discours direct. Il commence par « Oh ». C’est une [[interjection]] : un petit mot qui exprime une émotion forte. L’adverbe « maintenant » marque un changement : avant, il ne savait pas ; aujourd’hui, il a compris. La phrase est exclamative. Cela montre que le forgeron a pris conscience de l’injustice et qu’il est en colère."
        },
        {
          citation: "Moi, je ne peux plus croire",
          vers: [1],
          procedes: ["Pronoms de la première personne", "Négation"],
          texte: "Le forgeron répète la première personne : « Moi, je ». Le pronom « Moi » est mis en valeur au début de la phrase. La négation « ne… plus » indique la fin d’une habitude : il croyait avant, il ne croit plus. Cela montre que le forgeron affirme son identité. Il refuse d’obéir comme avant."
        },
        {
          citation: "deux bonnes mains, mon front et mon marteau",
          vers: [2],
          procedes: ["Énumération", "Déterminants possessifs", "Allitération"],
          texte: "Le forgeron cite ce qu’il possède : ses « mains », son « front » et son « marteau ». C’est une [[enumeration]]. Le [[determinant-possessif|déterminant possessif]] « mon » est répété. On entend aussi plusieurs fois le son [m] : « mains », « mon », « marteau ». C’est une [[alliteration]]. Les mains et le marteau représentent le travail. Le front représente l’intelligence. Cela montre que le forgeron est fort, travailleur et capable de penser seul. Il représente le peuple qui travaille."
        },
        {
          citation: "Qu’un homme vienne là, dague sous le manteau",
          vers: [3],
          procedes: ["Article indéfini", "Menace"],
          texte: "Le forgeron parle d’« un homme ». L’article indéfini « un » montre que ce maître est un homme ordinaire, comme lui. Il n’a donc aucune raison d’être supérieur. Cet homme cache une « dague », c’est-à-dire un poignard, « sous le manteau ». L’arme ne se voit pas, mais elle est prête à servir. Cela montre que les puissants commandent le peuple par la menace et par une violence cachée."
        },
        {
          citation: "Et me dise : « Maraud, ensemence ma terre ! »",
          vers: [4],
          procedes: ["Discours direct", "Impératif", "Déterminant possessif"],
          texte: "Le forgeron rapporte les paroles du maître : c’est le [[discours-direct|discours direct]]. Le maître dit « Maraud » : c’est une insulte ancienne qui signifie « vaurien, coquin ». Le maître méprise le paysan. Le verbe « ensemence » est à l’[[imperatif]] et la phrase est exclamative : c’est un ordre brutal. « Ensemencer » signifie « mettre des graines dans la terre pour la cultiver ». Le maître dit « ma terre » : la terre appartient au seigneur, mais c’est le paysan qui travaille. Cela montre l’injustice de la société d’avant la Révolution."
        },
        {
          citation: "Que l’on arrive encor, quand ce serait la guerre, / Me prendre mon garçon comme cela, chez moi !",
          vers: [5, 6],
          procedes: ["Pronom indéfini « on »", "Opposition", "Licence poétique"],
          texte: "Le pronom « l’on » ne désigne personne de précis : ce sont les représentants du pouvoir, sans visage. Il s’oppose au « moi » du forgeron. « Quand ce serait la guerre » signifie « même si c’était la guerre ». L’adverbe « encor » est écrit sans e final pour respecter le nombre de syllabes : c’est une [[licence-poetique|licence poétique]]. « Encor » montre que ces injustices se répètent. Le pouvoir prend le fils du forgeron pour en faire un soldat. Les mots « mon garçon » et « chez moi » expriment l’amour du père et son attachement à sa maison. Cela montre que le pouvoir entre de force dans la vie privée des familles. C’est le [[registre-pathetique|registre pathétique]] : le texte cherche à provoquer la pitié du lecteur."
        },
        {
          citation: "— Moi, je serais un homme, et toi, tu serais roi",
          vers: [7],
          procedes: ["Antithèse", "Parallélisme", "Tutoiement", "Rime moi / roi"],
          texte: "Le vers est construit en deux parties semblables : « Moi, je serais un homme » et « toi, tu serais roi ». C’est un [[parallelisme]]. Les mots « Moi » et « toi », « homme » et « roi » s’opposent : c’est une [[antithese]]. Le forgeron tutoie le roi : il lui parle comme à un égal. Le mot « roi » rime avec « moi » à la fin du vers 6. Cette rime rapproche deux mots que la société sépare. Cela montre que, pour le forgeron, le roi n’est qu’un homme comme lui."
        },
        {
          citation: "Tu me dirais : Je veux ! — Tu vois bien, c’est stupide.",
          vers: [7, 8],
          procedes: ["Conditionnel", "Discours direct", "Jugement"],
          texte: "Les verbes « serais » et « dirais » sont au [[conditionnel]] : le forgeron imagine une situation. Il imite le roi, qui donne des ordres avec seulement deux mots : « Je veux ! ». Puis il revient au présent de l’indicatif : « Tu vois bien, c’est stupide ». Le passage du conditionnel au présent sépare la situation imaginée et la réalité. Cela montre que le forgeron trouve absurde qu’un homme commande à un autre homme seulement parce qu’il est roi."
        }
      ],
      transition: "Le forgeron a dénoncé la misère du peuple et l’absurdité du pouvoir royal. Dans la seconde partie, il attaque directement le luxe du roi et de sa cour."
    },
    {
      titre: "Une dénonciation satirique des privilèges du roi",
      sousTitre: "La cour, le luxe et le mépris",
      vers: [9, 17],
      idee: "Le forgeron se moque du palais, des nobles et de leurs privilèges. Il montre que le peuple paie pour le luxe et les fêtes du roi, et qu’il est écrasé par les nobles.",
      points: [
        {
          citation: "Tu crois que j’aime à voir ta baraque splendide",
          vers: [9],
          procedes: ["Niveaux de langue", "Antithèse", "Ironie"],
          texte: "Le forgeron appelle le palais du roi une « baraque ». C’est un mot familier qui désigne une maison de mauvaise qualité. Il est associé à l’adjectif « splendide », qui est un mot élogieux. Ces deux mots s’opposent. Ce mélange des [[niveaux-de-langue|niveaux de langue]] crée un effet d’[[ironie]]. Cela montre que le forgeron n’est pas impressionné par la richesse du roi : il la méprise."
        },
        {
          citation: "Tes officiers dorés, tes mille chenapans",
          vers: [10],
          procedes: ["Énumération", "Hyperbole", "Vocabulaire péjoratif"],
          texte: "Le forgeron énumère les personnes de la cour. Les officiers sont « dorés » : leurs uniformes sont décorés d’or. Les autres sont des « chenapans », c’est-à-dire des vauriens, des personnes malhonnêtes. « Mille » est une [[hyperbole]] : une exagération. Le déterminant « tes » est répété. Cela montre que la cour est nombreuse, riche et malhonnête, et que tout ce luxe appartient au roi."
        },
        {
          citation: "Tes palsembleu bâtards tournant comme des paons",
          vers: [11],
          procedes: ["Comparaison", "Vocabulaire familier", "Rime chenapans / paons"],
          texte: "« Palsembleu » est un juron ancien, utilisé par les nobles. Le forgeron l’utilise pour désigner les nobles eux-mêmes. Il les appelle « bâtards », c’est-à-dire enfants nés hors du mariage : c’est une insulte. Ils tournent « comme des paons » : c’est une [[comparaison]]. Le paon est un oiseau qui ouvre sa queue colorée pour se montrer. Il représente l’orgueil et la vanité. Le mot « paons » rime avec « chenapans ». Cela montre que les nobles sont vaniteux et qu’ils ne servent à rien."
        },
        {
          citation: "Ils ont rempli ton nid de l’odeur de nos filles",
          vers: [12],
          procedes: ["Métaphore", "Opposition ton / nos"],
          texte: "Le « nid » désigne le palais du roi : c’est une [[metaphore]], qui continue l’image des oiseaux. « L’odeur de nos filles » signifie que les nobles ont amené dans le palais les filles du peuple. Rimbaud ne le dit pas directement, mais il veut dire que les nobles ont séduit ou abusé de ces jeunes filles. Le déterminant « ton » (le roi) s’oppose à « nos » (le peuple). Cela montre que les nobles utilisent leur pouvoir pour profiter des familles pauvres."
        },
        {
          citation: "Et de petits billets pour nous mettre aux Bastilles",
          vers: [13],
          procedes: ["Double sens", "Référence historique"],
          texte: "Le mot « billets » a deux sens. Un « billet doux » est une lettre d’amour : ce sens est lié aux filles du vers 12. Une « lettre de cachet » était un ordre écrit du roi qui permettait d’emprisonner quelqu’un sans jugement. La Bastille était une prison de Paris, symbole du pouvoir royal, prise par le peuple le 14 juillet 1789. Cela montre que le pouvoir du roi sert à la fois aux plaisirs des nobles et à l’emprisonnement du peuple."
        },
        {
          citation: "Et nous dirons : C’est bien : les pauvres à genoux !",
          vers: [14],
          procedes: ["Antiphrase", "Futur"],
          texte: "Le forgeron imagine ce que le peuple devrait dire : « C’est bien ». Mais il pense le contraire. C’est une [[antiphrase]] : on dit le contraire de ce que l’on pense, pour se moquer. « Les pauvres à genoux » décrit la position de soumission du peuple devant le roi. Cela montre que le forgeron refuse cette soumission et qu’il trouve cette situation révoltante."
        },
        {
          citation: "Nous dorerons ton Louvre en donnant nos gros sous !",
          vers: [15],
          procedes: ["Opposition ton / nos", "Champ lexical de l’argent", "Antithèse"],
          texte: "Le Louvre était un palais royal à Paris. Le verbe « dorerons » signifie « couvrirons d’or ». Les « gros sous » sont des pièces de peu de valeur, la monnaie des pauvres. Le palais doré du roi s’oppose aux petites pièces du peuple : c’est une antithèse. Les déterminants « ton » et « nos » opposent aussi le roi et le peuple. Cela montre que le luxe du roi est payé par les impôts des pauvres."
        },
        {
          citation: "Et tu te soûleras, tu feras belle fête.",
          vers: [16],
          procedes: ["Anaphore de « Et »", "Futur", "Accumulation"],
          texte: "Le mot « Et » est répété au début des vers 13, 14, 16 et 17. C’est une [[anaphore]]. Les verbes au futur s’accumulent : « dirons », « dorerons », « te soûleras », « feras belle fête ». « Se soûler » signifie boire de l’alcool jusqu’à être ivre. Cela montre que le roi passe son temps à boire et à faire la fête pendant que le peuple travaille et paie. C’est le [[registre-satirique|registre satirique]] : le forgeron se moque du roi pour le critiquer."
        },
        {
          citation: "— Et ces Messieurs riront, les reins sur notre tête !",
          vers: [17],
          procedes: ["Image de l’écrasement", "Ironie", "Exclamation"],
          texte: "« Ces Messieurs » désigne les nobles, avec ironie. Ils « riront » : ils se moquent du peuple. « Les reins sur notre tête » signifie que les nobles sont assis sur la tête du peuple. Cela montre que les nobles écrasent le peuple et le méprisent. Le point d’exclamation exprime la colère du forgeron. Cette exagération rend l’injustice insupportable pour le lecteur. Elle justifie l’idée de révolte."
        }
      ],
      transition: ""
    }
  ],

  conclusion: {
    bilan: "Pour conclure, dans cet extrait, Rimbaud donne la parole à un forgeron, un homme du peuple fort et fier, pour dénoncer l’injustice de la société d’avant la Révolution. Dans la première partie, le forgeron montre la misère du peuple : on lui prend sa terre et son fils. Il affirme aussi que le roi n’est qu’un homme comme lui. Dans la seconde partie, il se moque du luxe du roi et de la cour, payé par l’argent des pauvres. Le mélange de mots familiers et de mots élogieux, l’ironie et les oppositions entre « ton » et « nos » rendent cette critique très forte. Ce discours légitime la révolte du peuple. Rimbaud parle de 1792, mais il critique aussi le pouvoir de Napoléon III en 1870.",
    ouverture: "On peut rapprocher ce texte du monologue de Figaro dans *Le Mariage de Figaro* de Beaumarchais (1784, acte V, scène 3). Figaro, un valet, critique un comte qui a beaucoup de privilèges sans les avoir mérités. Comme le forgeron, il est un homme du peuple qui ose critiquer les privilèges des nobles, quelques années avant la Révolution."
  },

  entretien: [
    {
      question: "Pourquoi ce poème appartient-il au parcours « Émancipations créatrices » ?",
      reponse: "Parce qu’il parle d’une émancipation politique : le peuple se libère du pouvoir du roi. Rimbaud donne la parole à un homme du peuple, qui tutoie le roi et utilise des mots familiers. Rimbaud se libère aussi des règles de la poésie : il fait entrer dans l’alexandrin la langue orale et des mots comme « baraque » ou « chenapans ». Cette libération crée une poésie nouvelle, qui fait entendre la voix du peuple."
    },
    {
      question: "Pourquoi Rimbaud parle-t-il de 1792 alors qu’il écrit en 1870 ?",
      reponse: "Il était dangereux de critiquer directement l’empereur Napoléon III. En parlant de Louis XVI et de la Révolution, Rimbaud critique tous les pouvoirs injustes, y compris celui de son époque. Il montre aussi son admiration pour la Révolution et pour la République."
    },
    {
      question: "Pourquoi le personnage est-il un forgeron ?",
      reponse: "Le forgeron est un ouvrier qui travaille le fer avec un marteau. Il représente le travail, la force physique et le peuple. Rimbaud remplace le boucher de l’histoire réelle par un forgeron, car le forgeron fabrique des outils et des armes : il peut construire une nouvelle société."
    },
    {
      question: "Quel lien peut-on faire avec Victor Hugo ?",
      reponse: "Rimbaud admire Victor Hugo, qui défend le peuple et les pauvres dans ses poèmes et dans *Les Misérables* (1862). Comme Hugo, Rimbaud écrit un long poème qui raconte un moment d’histoire et donne une place importante au peuple."
    },
    {
      question: "Quels sont les registres de ce texte ?",
      reponse: "Le registre pathétique, quand le forgeron parle de son fils qu’on lui prend. Le registre satirique, quand il se moque du roi et de la cour. Le registre polémique, car c’est un discours de combat contre un adversaire. On peut aussi parler de registre épique, car le forgeron est présenté comme un héros du peuple."
    }
  ],

  arts: [
    {
      titre: "Daumier, Gargantua (1831)",
      texte: "Dans cette caricature, le dessinateur Honoré Daumier représente le roi Louis-Philippe comme un géant assis sur un trône. Des personnes pauvres lui apportent leur argent, qu’il avale. Daumier a été condamné à six mois de prison pour ce dessin. Comme le vers « Nous dorerons ton Louvre en donnant nos gros sous », ce dessin montre un roi qui vit de l’argent du peuple."
    },
    {
      titre: "Delacroix, La Liberté guidant le peuple (1830)",
      texte: "Ce tableau montre une révolution à Paris en 1830. Une femme, qui représente la Liberté, porte le drapeau tricolore et guide des hommes du peuple : des ouvriers, des bourgeois, un enfant. Comme le forgeron de Rimbaud, ces personnages montrent un peuple qui se révolte contre le pouvoir du roi."
    }
  ],

  procedes: [
    { nom: "Exclamation", citation: "Oh je sais, maintenant ! ; Maraud, ensemence ma terre ! ; chez moi ! ; Je veux !", vers: "1, 4, 6, 8", explication: "Phrase qui se termine par un point d’exclamation et exprime une émotion forte.", effet: "La colère et l’indignation du forgeron." },
    { nom: "Pronoms de la 1re personne", citation: "Moi, je ; Moi, je serais", vers: "1, 7", explication: "Le locuteur parle de lui-même (je, moi, me).", effet: "Le forgeron affirme son identité et sa dignité." },
    { nom: "Énumération et allitération en [m]", citation: "deux bonnes mains, mon front et mon marteau", vers: "2", explication: "Suite de mots ; répétition du son [m].", effet: "Le forgeron est fort, travailleur et intelligent : il représente le peuple." },
    { nom: "Discours direct", citation: "Maraud, ensemence ma terre ! ; Je veux !", vers: "4, 8", explication: "On rapporte exactement les paroles de quelqu’un.", effet: "Le forgeron imite les maîtres et le roi pour montrer leur autorité injuste." },
    { nom: "Impératif", citation: "ensemence ma terre", vers: "4", explication: "Mode du verbe qui sert à donner un ordre.", effet: "Le maître commande et le paysan travaille pour lui." },
    { nom: "Pronom indéfini « on »", citation: "Que l’on arrive encor", vers: "5", explication: "Pronom qui ne désigne personne de précis.", effet: "Le pouvoir est sans visage ; il s’oppose au « moi » du forgeron." },
    { nom: "Licence poétique", citation: "encor", vers: "5", explication: "Modification d’un mot pour respecter le nombre de syllabes.", effet: "« Encor » insiste sur la répétition des injustices." },
    { nom: "Parallélisme et antithèse", citation: "Moi, je serais un homme, et toi, tu serais roi", vers: "7", explication: "Deux parties construites de la même façon, avec des mots opposés.", effet: "Le roi n’est qu’un homme : il n’a aucune raison d’être supérieur." },
    { nom: "Conditionnel", citation: "je serais ; tu serais ; Tu me dirais", vers: "7-8", explication: "Mode du verbe qui exprime une situation imaginée.", effet: "Le forgeron imagine la situation pour en montrer l’absurdité." },
    { nom: "Niveaux de langue mélangés", citation: "baraque splendide ; chenapans ; palsembleu bâtards", vers: "9-11", explication: "Mélange de mots familiers et de mots élogieux.", effet: "Le luxe de la cour est méprisé et tourné en ridicule." },
    { nom: "Comparaison", citation: "tournant comme des paons", vers: "11", explication: "Rapprochement avec le mot « comme ».", effet: "Les nobles sont vaniteux et orgueilleux." },
    { nom: "Métaphore", citation: "ton nid", vers: "12", explication: "Image sans mot de comparaison : le palais devient un nid.", effet: "Elle continue l’image des oiseaux et rabaisse le palais." },
    { nom: "Double sens", citation: "petits billets", vers: "13", explication: "Un mot a deux sens dans la même phrase.", effet: "Billets doux et lettres de cachet : le pouvoir sert aux plaisirs et à la prison." },
    { nom: "Antiphrase", citation: "C’est bien : les pauvres à genoux !", vers: "14", explication: "On dit le contraire de ce que l’on pense.", effet: "Le forgeron refuse la soumission du peuple." },
    { nom: "Opposition des possessifs", citation: "ton Louvre / nos gros sous ; ton nid / nos filles", vers: "12, 15", explication: "Les déterminants « ton » et « nos » opposent deux groupes.", effet: "Le roi profite de ce qui appartient au peuple." },
    { nom: "Anaphore", citation: "Et… Et… Et… Et…", vers: "13-17", explication: "Répétition d’un mot au début de plusieurs vers.", effet: "Les injustices s’accumulent : la colère du forgeron augmente." },
    { nom: "Hyperbole", citation: "mille chenapans ; les reins sur notre tête", vers: "10, 17", explication: "Exagération.", effet: "Caricature du roi et de la cour : l’injustice devient insupportable." }
  ],

  glossaire: [
    { id: "forgeron", terme: "Forgeron", cat: "Mots du texte", definition: "Artisan qui travaille le fer chauffé avec un marteau, pour fabriquer des outils, des fers à cheval ou des armes.", exemples: ["Le forgeron frappe le fer sur l’enclume.", "Dans le poème, le forgeron représente le peuple qui travaille."] },
    { id: "dague", terme: "Dague", cat: "Mots du texte", definition: "Poignard, couteau de combat à lame courte.", exemples: ["« Dague sous le manteau » (v. 3).", "Le chevalier portait une dague à la ceinture."] },
    { id: "maraud", terme: "Maraud", cat: "Mots du texte", definition: "Insulte ancienne : vaurien, coquin, personne qui ne vaut rien.", exemples: ["« Maraud, ensemence ma terre ! » (v. 4).", "On trouve ce mot dans les comédies de Molière."] },
    { id: "aimer-a", terme: "Aimer à (+ infinitif)", cat: "Mots du texte", definition: "Tournure ancienne et littéraire de « aimer (+ infinitif) ».", exemples: ["« Tu crois que j’aime à voir ta baraque splendide » (v. 9) = tu crois que j’aime voir…", "« J’aime à croire que tu as raison. »"] },
    { id: "ensemencer", terme: "Ensemencer", cat: "Mots du texte", definition: "Mettre des graines dans la terre pour la cultiver.", exemples: ["« Maraud, ensemence ma terre ! » (v. 4).", "Au printemps, le paysan ensemence son champ."] },
    { id: "encor", terme: "Encor", cat: "Mots du texte", definition: "Orthographe ancienne et poétique de « encore ».", exemples: ["« Que l’on arrive encor » (v. 5).", "On l’écrit sans e pour compter une syllabe de moins."] },
    { id: "baraque", terme: "Baraque", cat: "Mots du texte", definition: "Mot familier : maison mal construite, cabane. Employé avec mépris pour une maison.", exemples: ["« Ta baraque splendide » (v. 9) désigne le palais du roi.", "Ils vivaient dans une baraque en bois."] },
    { id: "chenapan", terme: "Chenapan", cat: "Mots du texte", definition: "Vaurien, personne malhonnête ou qui ne fait rien de bien.", exemples: ["« Tes mille chenapans » (v. 10).", "Ce petit chenapan a encore volé des bonbons."] },
    { id: "palsembleu", terme: "Palsembleu", cat: "Mots du texte", definition: "Ancien juron des nobles. Il vient de « par le sang de Dieu ».", exemples: ["« Tes palsembleu bâtards » (v. 11) : les nobles sont désignés par leur juron.", "On trouve ce juron dans les comédies de Molière."] },
    { id: "batard", terme: "Bâtard", cat: "Mots du texte", definition: "Enfant né hors du mariage. Employé comme insulte.", exemples: ["« Tes palsembleu bâtards » (v. 11).", "Au Moyen Âge, un bâtard ne pouvait pas hériter."] },
    { id: "paon", terme: "Paon", cat: "Mots du texte", definition: "Grand oiseau dont le mâle a une longue queue colorée qu’il ouvre pour se montrer. Il représente l’orgueil.", exemples: ["« Tournant comme des paons » (v. 11).", "L’expression « fier comme un paon » signifie très orgueilleux."] },
    { id: "lettre-de-cachet", terme: "Lettre de cachet", cat: "Mots du texte", definition: "Avant la Révolution, ordre écrit du roi qui permettait d’emprisonner quelqu’un sans jugement.", exemples: ["Les « petits billets » du vers 13 font penser aux lettres de cachet.", "Voltaire a été emprisonné à la Bastille par une lettre de cachet."] },
    { id: "bastille", terme: "Bastille", cat: "Mots du texte", definition: "Prison de Paris où le roi faisait enfermer ses opposants. Le peuple l’a prise le 14 juillet 1789.", exemples: ["« Pour nous mettre aux Bastilles » (v. 13).", "Le 14 juillet est la fête nationale française."] },
    { id: "louvre", terme: "Louvre", cat: "Mots du texte", definition: "Palais des rois de France à Paris. C’est aujourd’hui un musée.", exemples: ["« Nous dorerons ton Louvre » (v. 15).", "La Joconde est exposée au Louvre."] },
    { id: "se-souler", terme: "Se soûler", cat: "Mots du texte", definition: "Boire de l’alcool jusqu’à être ivre.", exemples: ["« Et tu te soûleras » (v. 16).", "Il s’est soûlé pendant la fête."] },
    { id: "privilege", terme: "Privilège", cat: "Mots du texte", definition: "Avantage réservé à certaines personnes. Avant la Révolution, les nobles et le clergé avaient des privilèges : par exemple, ils ne payaient pas certains impôts.", exemples: ["La nuit du 4 août 1789, les privilèges sont abolis.", "Le forgeron dénonce les privilèges du roi et des nobles."] },
    { id: "interjection", terme: "Interjection", cat: "Figures et procédés", definition: "Petit mot invariable qui exprime une émotion forte : oh, ah, hélas, fi…", exemples: ["« Oh je sais, maintenant ! » (v. 1).", "« Hélas ! il est parti. »"] },
    { id: "enumeration", terme: "Énumération", cat: "Figures et procédés", definition: "Suite de plusieurs mots ou groupes de mots.", exemples: ["« deux bonnes mains, mon front et mon marteau » (v. 2).", "« Tes officiers dorés, tes mille chenapans » (v. 10)."] },
    { id: "alliteration", terme: "Allitération", cat: "Figures et procédés", definition: "Répétition d’un même son consonne dans des mots proches.", exemples: ["[m] : « mains », « mon », « marteau » (v. 2).", "« Pour qui sont ces serpents qui sifflent sur vos têtes ? » : [s]."] },
    { id: "parallelisme", terme: "Parallélisme", cat: "Figures et procédés", definition: "Deux groupes de mots construits de la même façon.", exemples: ["« Moi, je serais un homme, et toi, tu serais roi » (v. 7).", "« Qui vivra verra. »"] },
    { id: "antithese", terme: "Antithèse", cat: "Figures et procédés", definition: "Opposition de deux mots ou de deux idées contraires.", exemples: ["« homme » / « roi » (v. 7).", "« ton Louvre » / « nos gros sous » (v. 15)."] },
    { id: "comparaison", terme: "Comparaison", cat: "Figures et procédés", definition: "Rapprochement de deux éléments avec un mot de comparaison (comme, tel, pareil à…).", exemples: ["« tournant comme des paons » (v. 11).", "Il est rusé comme un renard."] },
    { id: "metaphore", terme: "Métaphore", cat: "Figures et procédés", definition: "Rapprochement de deux éléments sans mot de comparaison.", exemples: ["« ton nid » (v. 12) : le palais devient un nid.", "« Cet homme est un lion. »"] },
    { id: "hyperbole", terme: "Hyperbole", cat: "Figures et procédés", definition: "Exagération volontaire.", exemples: ["« tes mille chenapans » (v. 10).", "« Je te l’ai dit cent fois. »"] },
    { id: "antiphrase", terme: "Antiphrase", cat: "Figures et procédés", definition: "On dit le contraire de ce que l’on pense, pour se moquer. C’est une forme d’ironie.", exemples: ["« C’est bien : les pauvres à genoux ! » (v. 14).", "« Bravo ! » à quelqu’un qui vient de faire une bêtise."] },
    { id: "ironie", terme: "Ironie", cat: "Figures et procédés", definition: "Moquerie qui fait comprendre le contraire de ce qui est dit, ou qui fait semblant d’être sérieuse.", exemples: ["« ta baraque splendide » (v. 9).", "« Ces Messieurs » (v. 17)."] },
    { id: "anaphore", terme: "Anaphore", cat: "Figures et procédés", definition: "Répétition d’un mot au début de plusieurs vers ou de plusieurs phrases.", exemples: ["« Et » au début des vers 13, 14, 16 et 17.", "« Rome, l’unique objet de mon ressentiment ! / Rome… » (Corneille)."] },
    { id: "niveaux-de-langue", terme: "Niveaux de langue", cat: "Figures et procédés", definition: "Manières de parler selon la situation : familier (baraque), courant (maison), soutenu (demeure).", exemples: ["« baraque » est familier ; « splendide » est soutenu.", "Le mélange des niveaux crée un effet comique ou ironique."] },
    { id: "licence-poetique", terme: "Licence poétique", cat: "Versification", definition: "Liberté que le poète prend avec l’orthographe ou la grammaire pour respecter le nombre de syllabes ou la rime.", exemples: ["« encor » au lieu de « encore » (v. 5).", "« je voi » au lieu de « je vois » dans la poésie ancienne."] },
    { id: "alexandrin", terme: "Alexandrin", cat: "Versification", definition: "Vers de 12 syllabes.", exemples: ["« Moi¹ je² se³ rais⁴ un⁵ homme⁶ // et⁷ toi⁸ tu⁹ se¹⁰ rais¹¹ roi¹² » : le e de « homme » s’élide devant « et ».", "Tout le poème est en alexandrins."] },
    { id: "rimes-plates", terme: "Rimes plates (ou suivies)", cat: "Versification", definition: "Les vers riment deux par deux : AABB.", exemples: ["« marteau / manteau » (v. 2-3), « terre / guerre » (v. 4-5).", "« moi / roi » (v. 6-7)."] },
    { id: "discours-direct", terme: "Discours direct", cat: "Grammaire", definition: "On rapporte les paroles de quelqu’un exactement, souvent après deux-points.", exemples: ["Et me dise : « Maraud, ensemence ma terre ! » (v. 4).", "Il m’a dit : « Je viendrai demain. »"] },
    { id: "imperatif", terme: "Impératif", cat: "Grammaire", definition: "Mode du verbe qui sert à donner un ordre ou un conseil. Il n’a pas de sujet exprimé.", exemples: ["« ensemence ma terre » (v. 4).", "« Ferme la porte ! »"] },
    { id: "conditionnel", terme: "Conditionnel", cat: "Grammaire", definition: "Mode du verbe qui exprime une situation imaginée, une hypothèse ou un souhait.", exemples: ["« je serais un homme », « tu serais roi » (v. 7).", "« Si j’étais riche, je voyagerais. »"] },
    { id: "determinant-possessif", terme: "Déterminant possessif", cat: "Grammaire", definition: "Petit mot placé devant le nom qui indique à qui appartient quelque chose : mon, ton, son, notre, nos, votre…", exemples: ["« mon front et mon marteau » (v. 2).", "« ton Louvre » / « nos gros sous » (v. 15)."] },
    { id: "registre-pathetique", terme: "Registre pathétique", cat: "Registres et notions", definition: "Le texte cherche à provoquer la pitié du lecteur devant une souffrance.", exemples: ["« Me prendre mon garçon comme cela, chez moi ! » (v. 6).", "Une scène d’adieux entre un père et son fils."] },
    { id: "registre-satirique", terme: "Registre satirique", cat: "Registres et notions", definition: "Le texte se moque d’une personne ou d’un groupe pour le critiquer.", exemples: ["Le roi qui se soûle et fait la fête (v. 16).", "Une caricature d’un homme politique."] },
    { id: "registre-polemique", terme: "Registre polémique", cat: "Registres et notions", definition: "Le texte attaque un adversaire avec violence, pour le combattre.", exemples: ["Le discours du forgeron contre le roi.", "Un article de journal qui attaque un ministre."] }
  ],

  quiz: [
    { q: "À qui parle le forgeron dans le poème ?", options: ["Au roi Louis XVI", "À l’empereur Napoléon III", "À son fils", "À Dieu"], bonne: 0, justification: "Le poème se passe en 1792. Le forgeron s’adresse au roi Louis XVI et le tutoie." },
    { q: "Dans quel lieu et à quelle époque se passe la scène ?", options: ["Au palais des Tuileries, pendant la Révolution", "À Charleville, en 1870", "À Versailles, sous Louis XIV", "Sur un champ de bataille, en 1870"], bonne: 0, justification: "Le poème porte l’indication « Palais des Tuileries, vers le 10 août 92 »." },
    { q: "Pourquoi Rimbaud parle-t-il de 1792 en 1870 ?", options: ["Pour critiquer aussi le pouvoir de son époque", "Parce qu’il a vécu en 1792", "Parce qu’il aime Louis XVI", "Pour faire un cours d’histoire"], bonne: 0, justification: "Il était dangereux de critiquer directement Napoléon III. L’histoire de la Révolution permet de critiquer tous les pouvoirs injustes." },
    { q: "Quel mot commence le discours et exprime une émotion forte ?", options: ["Oh", "Moi", "Quand", "Et"], bonne: 0, justification: "« Oh » est une interjection : un petit mot qui exprime une émotion forte, ici la colère." },
    { q: "Que représentent « deux bonnes mains, mon front et mon marteau » ?", options: ["Le travail et l’intelligence du forgeron", "Les armes du roi", "Les richesses de la cour", "La religion"], bonne: 0, justification: "Les mains et le marteau représentent le travail ; le front représente la pensée." },
    { q: "Quel son est répété au vers 2 ?", options: ["[m]", "[s]", "[k]", "[r] uniquement"], bonne: 0, justification: "« mains », « mon », « mon », « marteau » : allitération en [m]." },
    { q: "« ensemence ma terre » : à quel mode est le verbe ?", options: ["À l’impératif", "Au conditionnel", "Au subjonctif", "À l’infinitif"], bonne: 0, justification: "L’impératif sert à donner un ordre : le maître commande au paysan." },
    { q: "Pourquoi « encor » est-il écrit sans e ?", options: ["C’est une licence poétique pour respecter le nombre de syllabes", "C’est une faute", "C’est un mot anglais", "C’est un mot latin"], bonne: 0, justification: "La licence poétique permet de modifier un mot pour respecter le vers." },
    { q: "Que dénonce le forgeron aux vers 5-6 ?", options: ["On lui prend son fils pour la guerre", "On lui prend son marteau", "On lui interdit de travailler", "On l’empêche d’aller à l’église"], bonne: 0, justification: "« Me prendre mon garçon comme cela, chez moi ! » : le pouvoir prend les fils du peuple pour en faire des soldats." },
    { q: "« Moi, je serais un homme, et toi, tu serais roi » : quels procédés ?", options: ["Un parallélisme et une antithèse", "Une métaphore et une hyperbole", "Une anaphore et une allitération", "Une litote et un euphémisme"], bonne: 0, justification: "Les deux parties sont construites de la même façon (parallélisme) et opposent homme / roi, moi / toi (antithèse)." },
    { q: "Pourquoi le forgeron tutoie-t-il le roi ?", options: ["Pour lui parler comme à un égal", "Par erreur", "Parce que c’est son ami", "Parce que c’est son fils"], bonne: 0, justification: "Le tutoiement montre que le forgeron ne reconnaît plus la supériorité du roi." },
    { q: "« je serais », « tu serais », « Tu me dirais » sont au…", options: ["conditionnel", "futur", "passé simple", "subjonctif"], bonne: 0, justification: "Le conditionnel exprime une situation imaginée, que le forgeron trouve « stupide »." },
    { q: "« ta baraque splendide » mélange…", options: ["un mot familier et un mot élogieux", "deux mots familiers", "deux mots latins", "deux mots anciens"], bonne: 0, justification: "« Baraque » est familier et méprisant ; « splendide » est élogieux. Ce mélange crée de l’ironie." },
    { q: "Que signifie « chenapans » ?", options: ["Vauriens, personnes malhonnêtes", "Soldats courageux", "Prêtres", "Paysans"], bonne: 0, justification: "Le forgeron insulte les gens de la cour." },
    { q: "Que représente le paon ?", options: ["L’orgueil et la vanité", "Le courage", "La sagesse", "La paix"], bonne: 0, justification: "Le paon ouvre sa queue pour se montrer. Les nobles « tournant comme des paons » sont vaniteux." },
    { q: "Quels sont les deux sens de « petits billets » (v. 13) ?", options: ["Lettres d’amour et ordres d’emprisonnement", "Billets de banque et tickets de train", "Lettres de remerciement et factures", "Tickets de théâtre et invitations"], bonne: 0, justification: "Les billets doux sont liés aux filles (v. 12) ; les lettres de cachet permettaient d’emprisonner sans jugement." },
    { q: "Qu’était la Bastille ?", options: ["Une prison de Paris prise le 14 juillet 1789", "Un palais royal", "Une église", "Un champ de bataille"], bonne: 0, justification: "La Bastille était le symbole du pouvoir royal et de l’emprisonnement sans jugement." },
    { q: "« C’est bien : les pauvres à genoux ! » est…", options: ["une antiphrase", "une comparaison", "une métaphore", "une litote"], bonne: 0, justification: "Le forgeron dit « C’est bien », mais il pense le contraire : c’est une antiphrase ironique." },
    { q: "Au vers 15, quelle opposition montre l’injustice ?", options: ["« ton Louvre » / « nos gros sous »", "« Moi » / « toi »", "« guerre » / « paix »", "« filles » / « garçons »"], bonne: 0, justification: "Le palais doré du roi est payé par les petites pièces du peuple." },
    { q: "Quel mot est répété au début des vers 13, 14, 16 et 17 ?", options: ["Et", "Tu", "Nous", "Moi"], bonne: 0, justification: "L’anaphore de « Et » accumule les injustices et montre que la colère du forgeron augmente." }
  ],

  exercices: [
    {
      id: "situer-lire",
      titre: "Situer et lire le texte",
      critere: "Introduction et lecture expressive (lecture : 2 points)",
      objectif: "Présenter le texte en quelques phrases et le lire à voix haute en respectant le vers.",
      exemple: {
        consigne: "Compter les syllabes du vers 7.",
        etapes: [
          { titre: "1. Je découpe le vers", texte: "Moi¹ je² se³ rais⁴ un⁵ hom⁶(me) // et⁷ toi⁸ tu⁹ se¹⁰ rais¹¹ roi¹²" },
          { titre: "2. Je vérifie le e muet", texte: "Le e de « homme » ne compte pas : il est suivi d’une voyelle (« et »), il s’élide." },
          { titre: "3. Je repère la césure", texte: "La pause tombe après « homme », à la virgule : elle sépare « moi » et « toi »." }
        ],
        reponse: "12 syllabes ; la césure sépare les deux parties du parallélisme."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Comment riment les vers de ce texte ?", options: ["Deux par deux (rimes plates : AABB)", "En alternance (ABAB)", "Ils ne riment pas", "En rimes embrassées (ABBA)"], bonne: 0, correction: "« marteau / manteau », « terre / guerre », « moi / roi » : les vers riment deux par deux." },
        { niveau: 1, type: "multi", consigne: "Quelles paroles peut-on lire avec une autre voix, plus autoritaire ? (plusieurs réponses)", options: ["Maraud, ensemence ma terre !", "Je veux !", "Moi, je ne peux plus croire", "les reins sur notre tête"], bonnes: [0, 1], correction: "« Maraud, ensemence ma terre ! » et « Je veux ! » sont les paroles du maître et du roi, rapportées au discours direct." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre les étapes du début de l’oral.", elements: ["Présenter Rimbaud et le Cahier de Douai", "Expliquer le contexte : 1792 et 1870", "Situer l’extrait : le forgeron parle au roi", "Lire le texte", "Poser la problématique", "Annoncer les deux mouvements"], correction: "On présente, on situe, on lit, puis on pose la question et on annonce le plan." },
        { niveau: 3, type: "redaction", consigne: "Rédige le contexte en 3 ou 4 phrases, comme à l’oral.", aide: ["Quand et où se passe la scène ?", "Quel fait réel a inspiré Rimbaud ?", "Pourquoi parler de 1792 en 1870 ?"], modele: "Le poème se passe en 1792, pendant la Révolution française, au palais des Tuileries. Rimbaud s’inspire d’un fait réel : un boucher a parlé avec violence au roi Louis XVI. Rimbaud remplace ce boucher par un forgeron. En 1870, il utilise cette histoire pour critiquer aussi le pouvoir de Napoléon III.", criteres: ["J’ai donné la date et le lieu.", "J’ai parlé du fait réel.", "J’ai fait le lien avec 1870.", "Mes phrases sont courtes."] }
      ]
    },
    {
      id: "problematique-mouvements",
      titre: "Problématique et mouvements",
      critere: "Explication : projet de lecture et structure (8 points)",
      objectif: "Découper le texte en mouvements, leur donner un titre et formuler une problématique.",
      exemple: {
        consigne: "Trouver où commence le deuxième mouvement.",
        etapes: [
          { titre: "1. Je cherche un changement de sujet", texte: "Aux vers 1-8, le forgeron parle de lui, de son travail et de son fils." },
          { titre: "2. Je repère le nouveau sujet", texte: "Au vers 9, il parle du palais, de la cour et du luxe : « ta baraque splendide »." },
          { titre: "3. Je donne un titre", texte: "« Une dénonciation satirique des privilèges du roi »." }
        ],
        reponse: "Le deuxième mouvement commence au vers 9 : le forgeron attaque le luxe du roi."
      },
      items: [
        { niveau: 1, type: "reperage", consigne: "Clique sur les vers où le forgeron parle de son travail ou de sa famille.", bonnes: [2, 4, 6, 12], correction: "v. 2 : ses mains et son marteau ; v. 4 : la terre qu’il doit cultiver ; v. 6 : son garçon ; v. 12 : « nos filles »." },
        { niveau: 2, type: "associer", consigne: "Associe chaque mouvement à son titre.", paires: [["Vers 1 à 8", "Une dénonciation pathétique des misères du peuple"], ["Vers 9 à 17", "Une dénonciation satirique des privilèges du roi"]], correction: "Le forgeron parle d’abord du peuple, puis du roi et de la cour." },
        { niveau: 2, type: "qcm", consigne: "Quelle problématique convient le mieux ?", options: ["Comment Rimbaud donne-t-il la parole à un homme du peuple pour dénoncer l’injustice du pouvoir royal ?", "Qu’est-ce qu’un forgeron ?", "Combien de vers compte le poème ?", "Louis XVI était-il un bon roi ?"], bonne: 0, correction: "La problématique porte sur le « comment » du texte et sur son sens." },
        { niveau: 3, type: "redaction", consigne: "Formule une autre problématique avec « En quoi… ».", aide: ["Pense à la révolte.", "Pense au discours du peuple."], modele: "En quoi ce discours du forgeron est-il un appel à la révolte ?", criteres: ["C’est une vraie question.", "Elle porte sur tout l’extrait.", "On peut y répondre avec les deux mouvements."] }
      ]
    },
    {
      id: "reperer-procedes",
      titre: "Repérer les procédés",
      critere: "Explication : identification précise des procédés (8 points)",
      objectif: "Reconnaître et nommer correctement les procédés d’écriture.",
      exemple: {
        consigne: "Identifier les procédés dans « Nous dorerons ton Louvre en donnant nos gros sous ! ».",
        etapes: [
          { titre: "1. Je repère les déterminants", texte: "« ton » (le roi) et « nos » (le peuple) : opposition des possessifs." },
          { titre: "2. Je repère les mots opposés", texte: "« dorerons », « Louvre » (luxe) / « gros sous » (pauvreté) : antithèse." },
          { titre: "3. Je repère la ponctuation", texte: "Point d’exclamation : la colère du forgeron." }
        ],
        reponse: "Opposition des possessifs, antithèse richesse / pauvreté, exclamation."
      },
      items: [
        { niveau: 1, type: "associer", consigne: "Associe chaque citation à son procédé.", paires: [["Maraud, ensemence ma terre !", "Discours direct et impératif"], ["tournant comme des paons", "Comparaison"], ["ton nid", "Métaphore"], ["C’est bien : les pauvres à genoux !", "Antiphrase"], ["tes mille chenapans", "Hyperbole"]], correction: "Chaque procédé est expliqué dans l’onglet « Procédés »." },
        { niveau: 2, type: "multi", consigne: "Quels mots sont familiers ou injurieux ? (plusieurs réponses)", options: ["baraque", "chenapans", "bâtards", "splendide", "dorés"], bonnes: [0, 1, 2], correction: "« Baraque », « chenapans » et « bâtards » sont familiers ou injurieux. « Splendide » et « dorés » sont élogieux." },
        { niveau: 2, type: "qcm", consigne: "Au vers 7, pourquoi la rime « moi / roi » est-elle importante ?", options: ["Elle rapproche deux mots que la société sépare : le roi n’est qu’un homme", "Elle est pauvre", "Elle montre que le forgeron est roi", "Elle n’a aucune importance"], bonne: 0, correction: "La rime associe le forgeron et le roi : ils sont égaux." },
        { niveau: 3, type: "reperage", consigne: "Clique sur les vers qui commencent par « Et ».", bonnes: [4, 13, 14, 16, 17], correction: "v. 4, 13, 14, 16 et 17. Dans la seconde partie (v. 13 à 17), l’anaphore de « Et » accumule les injustices." }
      ]
    },
    {
      id: "analyser-procede",
      titre: "Analyser un procédé",
      critere: "Explication : interprétation, lien forme / sens (8 points)",
      objectif: "Citer, nommer, puis expliquer l’effet (méthode C-N-I : Citer, Nommer, Interpréter).",
      exemple: {
        consigne: "Analyser « Moi, je serais un homme, et toi, tu serais roi » (v. 7).",
        etapes: [
          { titre: "Citer", texte: "« Moi, je serais un homme, et toi, tu serais roi »" },
          { titre: "Nommer", texte: "Parallélisme, antithèse homme / roi, tutoiement, conditionnel." },
          { titre: "Interpréter", texte: "Le roi n’est qu’un homme : il n’a aucune raison d’être supérieur au forgeron." }
        ],
        reponse: "Le parallélisme et l’antithèse montrent que le roi n’est qu’un homme : sa supériorité est absurde."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle est la meilleure analyse de « ta baraque splendide » ?", options: ["Le mot familier « baraque » s’oppose à « splendide » : ce mélange ironique montre que le forgeron méprise le luxe du roi.", "Le roi habite dans une baraque.", "C’est un compliment.", "C’est une comparaison."], bonne: 0, correction: "Il faut nommer ET interpréter." },
        { niveau: 2, type: "qcm", consigne: "Que montre « Me prendre mon garçon comme cela, chez moi ! » ?", options: ["Le pouvoir entre de force dans la vie des familles : le registre est pathétique", "Le forgeron veut que son fils parte", "Le fils est un voleur", "Le forgeron est heureux"], bonne: 0, correction: "Les possessifs « mon garçon » et « chez moi » expriment l’amour du père. Le texte provoque la pitié." },
        { niveau: 2, type: "redaction", consigne: "Analyse « Et de petits billets pour nous mettre aux Bastilles » avec la méthode C-N-I.", aide: ["Citer.", "Nommer : double sens de « billets ».", "Interpréter : à quoi sert le pouvoir du roi ?"], modele: "Le forgeron parle de « petits billets pour nous mettre aux Bastilles ». Le mot « billets » a un double sens : ce sont les billets doux, des lettres d’amour, et les lettres de cachet, des ordres du roi pour emprisonner sans jugement. La Bastille était une prison, symbole du pouvoir royal. Cela montre que le pouvoir du roi sert à la fois aux plaisirs des nobles et à l’emprisonnement du peuple.", criteres: ["J’ai cité.", "J’ai expliqué les deux sens.", "J’ai expliqué ce qu’est la Bastille.", "J’ai conclu sur l’injustice du pouvoir."] },
        { niveau: 3, type: "redaction", consigne: "Analyse les vers 16 et 17 en au moins quatre phrases.", aide: ["L’anaphore de « Et ».", "Les verbes au futur.", "« ces Messieurs » : ironie.", "« les reins sur notre tête » : l’écrasement."], modele: "Aux vers 16 et 17, l’anaphore de « Et » continue l’accumulation des injustices. Les verbes au futur, « te soûleras », « feras belle fête », « riront », montrent un roi qui boit et fait la fête. L’expression « ces Messieurs » désigne les nobles avec ironie. Enfin, « les reins sur notre tête » signifie que les nobles sont assis sur la tête du peuple : ils l’écrasent et le méprisent. Le point d’exclamation exprime la colère du forgeron. Cette caricature rend l’injustice insupportable et justifie la révolte.", criteres: ["J’ai parlé de l’anaphore.", "J’ai parlé du futur.", "J’ai parlé de l’ironie.", "J’ai expliqué l’image de l’écrasement.", "J’ai conclu sur la révolte."] }
      ]
    },
    {
      id: "expliquer-mouvement",
      titre: "Expliquer un mouvement à l’oral",
      critere: "Explication : progression, enchaînements et expression orale (8 points)",
      objectif: "Enchaîner plusieurs analyses avec des connecteurs et des transitions.",
      exemple: {
        consigne: "Construire l’explication orale des vers 9 à 11.",
        etapes: [
          { titre: "1. J’annonce l’idée", texte: "« Dans la seconde partie, le forgeron se moque du luxe du roi et de sa cour. »" },
          { titre: "2. J’avance dans l’ordre", texte: "« D’abord, la baraque splendide… Ensuite, les officiers et les chenapans… Enfin, les paons. »" },
          { titre: "3. J’analyse", texte: "Citer, nommer, interpréter." }
        ],
        reponse: "Idée → analyses dans l’ordre → transition."
      },
      items: [
        { niveau: 1, type: "multi", consigne: "Quels connecteurs indiquent une progression ? (plusieurs réponses)", options: ["D’abord", "Ensuite", "Puis", "Enfin", "Bon bah"], bonnes: [0, 1, 2, 3], correction: "« Bon bah » est oral et familier." },
        { niveau: 2, type: "ordre", consigne: "Remets dans l’ordre l’explication du premier mouvement.", elements: ["« Oh je sais, maintenant ! » : la prise de conscience", "« deux bonnes mains, mon front et mon marteau » : le travail", "« Maraud, ensemence ma terre ! » : l’ordre du maître", "« Me prendre mon garçon » : le fils pris pour la guerre", "« Moi, je serais un homme, et toi, tu serais roi » : l’égalité", "« c’est stupide » : l’absurdité du pouvoir"], correction: "On suit l’ordre des vers." },
        { niveau: 2, type: "qcm", consigne: "Quelle transition convient entre les deux mouvements ?", options: ["« Le forgeron a dénoncé la misère du peuple. Il attaque maintenant le luxe du roi et de sa cour. »", "« Je passe au vers 9. »", "« Le roi est méchant. »", "« Voilà pour la première partie. »"], bonne: 0, correction: "Une transition résume et annonce." },
        { niveau: 3, type: "redaction", consigne: "Rédige l’explication des vers 12 à 15 comme à l’oral (5 à 7 phrases).", aide: ["v. 12 : métaphore du nid, « nos filles ».", "v. 13 : double sens de « billets », Bastille.", "v. 14 : antiphrase.", "v. 15 : ton Louvre / nos gros sous."], modele: "Ensuite, le forgeron accuse les nobles. Au vers 12, le palais est appelé « ton nid » : cette métaphore continue l’image des oiseaux. Les nobles y ont amené « nos filles » : ils ont profité des jeunes filles du peuple. Au vers 13, les « petits billets » ont deux sens : les lettres d’amour et les ordres d’emprisonnement, qui menaient à la Bastille. Au vers 14, « C’est bien » est une antiphrase : le forgeron refuse la soumission des pauvres. Enfin, au vers 15, « ton Louvre » s’oppose à « nos gros sous » : le luxe du roi est payé par le peuple.", criteres: ["J’ai suivi l’ordre.", "J’ai utilisé des connecteurs.", "J’ai analysé quatre procédés.", "Mes phrases sont courtes."] }
      ]
    },
    {
      id: "intro-conclusion",
      titre: "Introduction et conclusion",
      critere: "Explication : clarté du projet et bilan (8 points)",
      objectif: "Construire une introduction complète et une conclusion qui répond à la problématique.",
      exemple: {
        consigne: "Construire la conclusion.",
        etapes: [
          { titre: "1. Je rappelle la question", texte: "Comment Rimbaud donne-t-il la parole au peuple pour dénoncer le pouvoir royal ?" },
          { titre: "2. Je résume", texte: "Misère du peuple et égalité des hommes → luxe du roi payé par les pauvres." },
          { titre: "3. Je relie à 1870", texte: "Rimbaud critique aussi Napoléon III." },
          { titre: "4. J’ouvre", texte: "Le monologue de Figaro chez Beaumarchais." }
        ],
        reponse: "Question → résumé → lien avec l’époque de Rimbaud → ouverture."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Quelle ouverture est la plus pertinente ?", options: ["Le monologue de Figaro chez Beaumarchais, où un valet critique les privilèges d’un noble.", "Rimbaud a arrêté la poésie à vingt ans.", "J’aime l’histoire.", "Les forgerons existent encore."], bonne: 0, correction: "L’ouverture rapproche une autre œuvre qui partage le même sujet : la critique des privilèges." },
        { niveau: 2, type: "multi", consigne: "Que doit contenir l’introduction ? (plusieurs réponses)", options: ["L’auteur et l’œuvre", "Le contexte (1792 et 1870)", "La problématique", "L’annonce des mouvements", "La conclusion"], bonnes: [0, 1, 2, 3], correction: "La conclusion vient à la fin." },
        { niveau: 3, type: "redaction", consigne: "Rédige la conclusion complète en 5 à 6 phrases.", aide: ["Problématique.", "Deux mouvements.", "Procédés principaux.", "Lien avec 1870.", "Ouverture."], modele: "Pour conclure, Rimbaud donne la parole à un forgeron pour dénoncer l’injustice du pouvoir royal. D’abord, le forgeron montre la misère du peuple, à qui l’on prend sa terre et ses fils, et il affirme que le roi n’est qu’un homme. Ensuite, il se moque du luxe du roi et de sa cour, payé par l’argent des pauvres. Le mélange des niveaux de langue, l’ironie et les oppositions entre « ton » et « nos » rendent la critique très forte. Rimbaud parle de 1792, mais il critique aussi le pouvoir de Napoléon III. On peut rapprocher ce texte du monologue de Figaro chez Beaumarchais.", criteres: ["J’ai répondu à la problématique.", "J’ai résumé les deux mouvements.", "J’ai nommé des procédés.", "J’ai proposé une ouverture."] }
      ]
    },
    {
      id: "grammaire",
      titre: "La question de grammaire",
      critere: "Question de grammaire (2 points)",
      objectif: "Analyser une phrase courte du texte selon les notions du programme de première.",
      exemple: {
        consigne: "Analyser la proposition « que j’aime à voir ta baraque splendide » (v. 9).",
        etapes: [
          { titre: "1. Je repère le mot introducteur", texte: "« que » est une conjonction de subordination. Il ne reprend aucun nom." },
          { titre: "2. Je donne la nature", texte: "C’est une proposition subordonnée conjonctive complétive." },
          { titre: "3. Je donne la fonction", texte: "Elle est complément d’objet direct du verbe « crois » (Tu crois quoi ?)." }
        ],
        reponse: "Subordonnée conjonctive complétive, introduite par « que », COD du verbe « crois »."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Dans « quand ce serait la guerre » (v. 5), la proposition exprime…", options: ["une concession (= même si c’était la guerre)", "le temps uniquement", "la cause", "le but"], bonne: 0, correction: "« Quand » suivi du conditionnel exprime ici la concession : même si c’était la guerre." },
        { niveau: 2, type: "qcm", consigne: "Dans « Qu’un homme vienne là » (v. 3), à quel mode est le verbe « vienne » ?", options: ["Au subjonctif", "À l’indicatif", "Au conditionnel", "À l’impératif"], bonne: 0, correction: "Après « je ne peux plus croire que », on emploie le subjonctif : « qu’un homme vienne »." },
        { niveau: 2, type: "multi", consigne: "Dans « Moi, je ne peux plus croire », quelles affirmations sont justes ? (plusieurs réponses)", options: ["« ne… plus » est une négation partielle", "« Moi » met en valeur le sujet « je »", "« croire » est à l’infinitif", "« ne… plus » est une négation totale"], bonnes: [0, 1, 2], correction: "« Ne… plus » est une négation partielle qui porte sur le temps (avant oui, maintenant non). « Moi » renforce le pronom sujet. « Croire » est à l’infinitif." },
        { niveau: 3, type: "redaction", consigne: "Transforme « Tu me dirais : Je veux ! » au discours indirect.", aide: ["Supprime les deux-points.", "Ajoute « que ».", "Change la personne : « je » devient « tu »."], modele: "Tu me dirais que tu veux.", criteres: ["J’ai supprimé les deux-points.", "J’ai ajouté « que ».", "J’ai changé la personne du verbe."] }
      ]
    },
    {
      id: "entretien",
      titre: "Préparer l’entretien",
      critere: "Deuxième partie : présentation de l’œuvre et entretien (8 points)",
      objectif: "Réagir aux questions de l’examinateur, faire des liens avec le recueil, le parcours et les arts.",
      exemple: {
        consigne: "Répondre à : « Pourquoi le personnage est-il un forgeron ? »",
        etapes: [
          { titre: "1. Je définis", texte: "Le forgeron travaille le fer avec un marteau." },
          { titre: "2. J’explique ce qu’il représente", texte: "Le travail, la force, le peuple." },
          { titre: "3. J’ajoute un fait", texte: "Dans l’histoire réelle, c’était un boucher : Rimbaud a choisi un forgeron." }
        ],
        reponse: "Définir → expliquer → ajouter un fait précis."
      },
      items: [
        { niveau: 1, type: "qcm", consigne: "Qui a dessiné Gargantua, une caricature du roi Louis-Philippe qui avale l’argent du peuple ?", options: ["Honoré Daumier", "Eugène Delacroix", "Claude Monet", "Pablo Picasso"], bonne: 0, correction: "Daumier a été condamné à six mois de prison pour ce dessin." },
        { niveau: 2, type: "associer", consigne: "Associe chaque œuvre à son lien avec le poème.", paires: [["Daumier, Gargantua", "Un roi qui vit de l’argent des pauvres"], ["Delacroix, La Liberté guidant le peuple", "Un peuple qui se révolte contre le roi"], ["Beaumarchais, monologue de Figaro", "Un homme du peuple qui critique les privilèges d’un noble"], ["Hugo, Les Misérables", "Un écrivain qui défend les pauvres"]], correction: "Chaque lien s’appuie sur un élément précis du texte." },
        { niveau: 3, type: "redaction", consigne: "Réponds à l’oral (4 à 6 phrases) : « En quoi ce poème illustre-t-il le parcours Émancipations créatrices ? »", aide: ["Émancipation politique du peuple.", "Langue familière dans l’alexandrin.", "Ce que cela crée."], modele: "S’émanciper, c’est se libérer d’une autorité. Dans ce poème, le peuple veut se libérer du pouvoir du roi : le forgeron tutoie Louis XVI et refuse d’obéir. Rimbaud se libère aussi des règles de la poésie : il fait entrer dans l’alexandrin des mots familiers comme « baraque » ou « chenapans ». Il crée ainsi une poésie qui fait entendre la voix du peuple.", criteres: ["J’ai défini l’émancipation.", "J’ai parlé de l’émancipation politique.", "J’ai parlé de la langue du poème.", "J’ai dit ce que cela crée."] }
      ]
    }
  ]
});
