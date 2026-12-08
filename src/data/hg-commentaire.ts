import type { LeconHG } from "./hg-types";

// Le commentaire de document en histoire-géographie : 22 leçons tirées de la partie II du document du professeur.

export const PARTIES_HGC = [
  { id: "exercice", titre: "L'exercice" },
  { id: "introductive", titre: "La question introductive" },
  { id: "comprehension", titre: "Les questions de compréhension" },
  { id: "ouverture", titre: "La question d'ouverture" },
  { id: "graphiques", titre: "Graphiques, tableaux et cartes" },
  { id: "conseils", titre: "Réussir sa copie" }
];

export const LECONS_HGC: LeconHG[] = [
  {
    id: "definition", m: "c", partie: "exercice", source: "II-1", titre: "Qu'est-ce que le commentaire de document ?",
    essentiel: "Huit habitudes qui font gagner des points.",
    blocs: [
      { etapes: [
        ["Numérote le texte", "Tu retrouveras plus vite les passages."],
        ["Lis plusieurs fois, questions comprises", "L'ordre des questions peut te guider."],
        ["Souligne les mots importants", ""],
        ["Réponds de préférence dans l'ordre", "Les questions s'enchaînent selon une logique."],
        ["Sois précis et bref", "Explique les mots techniques et les allusions historiques ou géographiques."],
        ["Rédige tes réponses en entier", "Avec des mots de liaison."],
        ["Saute deux lignes entre les réponses", ""],
        ["Écris le numéro de la question avant ta réponse", ""]
      ] },
      { regle: "L'ordre des questions est un guide : il suit la logique du document." },
      { valider: "« Tu retrouveras plus vite les passages » est un ajout. « Numéroter le texte » : les lignes, les paragraphes, ou les deux ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "Le commentaire de document est un exercice :", choix: ["Dirigé", "Rédigé libre", "Oral"], pourquoi: "« Le commentaire de document est un exercice dirigé. »" },
      { q: "Comment réponds-tu aux questions ?", choix: ["Directement et de façon précise", "Longuement, sans ordre", "Par oui ou non"], pourquoi: "Il faut répondre « directement de façon précise »." },
      { q: "Lequel n'est PAS apprécié selon le cours ?", choix: ["La vitesse de lecture", "Le sens critique", "L'aptitude à analyser un document"], pourquoi: "Le cours cite connaissances, analyse, réflexion et sens critique." }
    ]
  },
  {
    id: "trois-questions", m: "c", partie: "exercice", source: "II-2 et tableau récapitulatif", titre: "Les trois types de questions",
    essentiel: "Présenter, comprendre, ouvrir.",
    blocs: [
      { p: "Les questions d'un commentaire de document sont de **trois sortes**, et elles arrivent en général dans cet ordre :" },
      { etapes: [
        ["La question introductive", "Elle te fait **présenter le document**."],
        ["Les questions de compréhension", "Elles t'aident à **éclaircir les thèmes et les allusions** du texte."],
        ["La question d'ouverture", "Elle te fait **conclure** en montrant **ce que le document apporte**."]
      ] },
      { regle: "Présenter, comprendre, ouvrir." }
    ],
    quiz: [
      { q: "Quelle question porte sur la présentation du document ?", choix: ["La question introductive", "La question de compréhension", "La question d'ouverture"], pourquoi: "La question introductive porte sur la présentation du document." },
      { q: "Quelle question permet de conclure ?", choix: ["La question d'ouverture", "La question introductive", "La question de compréhension"], pourquoi: "La question d'ouverture conclut en montrant l'intérêt et l'apport du document." },
      { q: "Quelle question clarifie les thèmes et les allusions du passage ?", choix: ["La question de compréhension", "La question introductive", "La question d'ouverture"], pourquoi: "C'est le rôle de la question de compréhension." }
    ]
  },
  {
    id: "sept-elements", m: "c", partie: "introductive", source: "II-2-a et NB", titre: "Les 7 éléments de la présentation",
    essentiel: "Les sept points qui permettent de présenter un document.",
    blocs: [
      { p: "Pour présenter un document, tu peux donner sept éléments :" },
      { etapes: [["La nature", "Quel type de document ?"], ["L'origine", "D'où vient-il ?"], ["Le destinataire", "À qui s'adresse-t-il ?"], ["La date", "Quand ?"], ["L'auteur", "Qui l'a écrit ?"], ["Le contexte historique", "Dans quelles circonstances ?"], ["L'idée générale", "De quoi parle-t-il ?"]] },
      { p: "**Attention :** la question introductive ne demande pas toujours tout. Elle peut porter sur **un seul** de ces éléments ou sur **plusieurs**. Lis-la bien." },
      { regle: "Donne seulement les éléments que la question demande." },
      { valider: "Cette phrase « À retenir » est une déduction du NB." }
    ],
    quiz: [
      { q: "Combien d'éléments compte la présentation d'un document ?", choix: ["7", "3", "5"], pourquoi: "Nature, origine, destinataire, date, auteur, contexte historique, idée générale." },
      { q: "La question introductive porte-t-elle toujours sur tous les éléments ?", choix: ["Non, sur un ou plusieurs éléments", "Oui, toujours sur les 7"], pourquoi: "« La question introductive peut porter sur un ou plusieurs éléments. »" },
      { q: "Lequel n'est PAS un élément de la présentation ?", choix: ["La conclusion partielle", "Le destinataire", "La date", "L'idée générale"], pourquoi: "La conclusion partielle appartient à la dissertation." }
    ]
  },
  {
    id: "nature", m: "c", partie: "introductive", source: "II-2-a et tableau récapitulatif", titre: "La nature du document",
    essentiel: "Dire de quel type de document il s'agit.",
    blocs: [
      { p: "Donner la nature d'un document, c'est dire **à quelle famille il appartient** : un discours, un récit, un article de journal, un extrait d'ouvrage historique, une lettre, une carte, une photo, une série statistique…" },
      { p: "Pour la trouver, observe **la source** (d'où vient le document) et **le style** (la façon dont il est écrit)." },
      { regle: "Nature : « c'est un discours », « une lettre », « un article de journal », « une carte »…" }
    ],
    quiz: [
      { q: "Sur quoi t'appuies-tu pour trouver la nature du document ?", choix: ["La source et le style", "La longueur du texte", "La police d'écriture"], pourquoi: "Le tableau dit : « à partir de la source et du style »." },
      { q: "Laquelle de ces réponses est une nature de document ?", choix: ["Un article de journal", "Une date", "Un destinataire"], pourquoi: "Un article de journal est une rubrique de nature." },
      { q: "Une carte et une série statistique sont-elles des natures de document ?", choix: ["Oui", "Non"], pourquoi: "Le cours les cite parmi les rubriques." }
    ]
  },
  {
    id: "origine", m: "c", partie: "introductive", source: "II-2-a", titre: "L'origine (la source)",
    essentiel: "De quel ouvrage le document est-il tiré ?",
    blocs: [
      { p: "Donner l'origine, c'est dire **d'où vient le texte** : de quel ouvrage il est extrait. On parle aussi de **la source** du document." },
      { regle: "Origine = source = d'où vient le document." },
      { valider: "Faut-il ajouter : « elle se lit en général sous le document » ?" }
    ],
    quiz: [
      { q: "« L'origine du texte » veut dire :", choix: ["La source du document", "La naissance de l'auteur", "Le pays concerné"], pourquoi: "« Quelle est la source du document ? »" },
      { q: "À quelle question répond l'origine ?", choix: ["De quel ouvrage le texte est-il extrait ?", "À qui s'adresse le texte ?", "Quelle est l'idée maîtresse ?"], pourquoi: "C'est la question posée par le cours." },
      { q: "La nature et l'origine sont-elles la même chose ?", choix: ["Non : la nature est le type de document, l'origine est la source", "Oui"], pourquoi: "Ce sont deux éléments différents de la présentation." }
    ]
  },
  {
    id: "destinataire-date", m: "c", partie: "introductive", source: "II-2-a", titre: "Le destinataire et la date",
    essentiel: "À qui s'adresse le document, et quand.",
    blocs: [
      { def: [["Le destinataire", "La personne ou le groupe **à qui le document s'adresse**."], ["La date", "Elle peut être celle **des événements racontés**, ou celle **de la parution** du texte."]] },
      { regle: "Deux dates possibles : celle des événements, celle de la parution." },
      { valider: "Faut-il conseiller de préciser laquelle des deux dates on donne ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "Le destinataire est :", choix: ["Celui ou ceux à qui le document est destiné", "Celui qui écrit", "L'éditeur"], pourquoi: "C'est la définition du cours." },
      { q: "Selon le cours, la date peut être :", choix: ["Celle des événements relatés ou celle de la parution", "Seulement celle de l'examen", "Seulement la date de naissance de l'auteur"], pourquoi: "Les deux dates sont possibles." },
      { q: "Un document peut-il s'adresser à plusieurs personnes ?", choix: ["Oui", "Non"], pourquoi: "« Ceux ou celui à qui est destiné le document. »" }
    ]
  },
  {
    id: "auteur", m: "c", partie: "introductive", source: "II-2-a", titre: "L'auteur",
    essentiel: "Le présenter en peu de mots, avec ce qui aide à comprendre.",
    blocs: [
      { p: "Présente l'auteur **en quelques lignes** : ses dates (naissance, et décès s'il n'est plus en vie), **sa fonction** et **le rôle qu'il a joué dans l'histoire**." },
      { p: "Ne raconte pas toute sa vie. Garde seulement **ce qui aide à comprendre les faits** dont parle le document." },
      { regle: "Bref et utile." }
    ],
    quiz: [
      { q: "Comment présentes-tu l'auteur ?", choix: ["Brièvement", "En racontant toute sa vie", "Tu ne le présentes pas"], pourquoi: "« Présenter brièvement l'auteur. »" },
      { q: "Quels renseignements retiens-tu ?", choix: ["Ceux qui aident à comprendre les faits du document", "Tous ceux que je connais", "Seulement son nom"], pourquoi: "C'est la consigne du cours." },
      { q: "Lequel n'est PAS demandé ?", choix: ["Ses loisirs", "Sa fonction", "Son rôle dans l'histoire"], pourquoi: "Le cours demande naissance (décès), fonction et rôle dans l'histoire." }
    ]
  },
  {
    id: "contexte", m: "c", partie: "introductive", source: "II-2-a et tableau récapitulatif", titre: "Le contexte historique",
    essentiel: "Ce qui s'est passé avant, et qui explique le document.",
    blocs: [
      { p: "Le contexte historique, ce sont **les circonstances qui ont conduit** à l'événement dont parle le document." },
      { p: "Pour le présenter, décris **l'ambiance générale de l'époque** et **les événements qui ont amené** le fait étudié." },
      { regle: "Le contexte, c'est ce qui s'est passé avant et autour, et qui explique le document." },
      { valider: "Formulation simplifiée de la phrase « À retenir »." }
    ],
    quiz: [
      { q: "Le contexte historique, ce sont :", choix: ["Les circonstances qui ont mené à l'événement du document", "Les conséquences du document", "La biographie de l'auteur"], pourquoi: "C'est la définition du cours." },
      { q: "Pour situer le contexte, tu évoques :", choix: ["L'ambiance générale et les événements dont découle le fait étudié", "L'idée générale", "Le destinataire"], pourquoi: "C'est la réponse attendue du tableau récapitulatif." },
      { q: "Le contexte parle-t-il de ce qui s'est passé après le document ?", choix: ["Non, ce qui vient après relève de la portée", "Oui"], pourquoi: "Ce qui suit le document, c'est sa portée (question d'ouverture)." }
    ]
  },
  {
    id: "idee-generale", m: "c", partie: "introductive", source: "II-2-a et tableau récapitulatif", titre: "L'idée générale",
    essentiel: "Dire, en une idée, de quoi parle le document.",
    blocs: [
      { p: "L'idée générale, c'est **l'idée principale du document**. Quand on te demande de la dégager, dis simplement **de quoi parle le texte**." },
      { regle: "Une seule idée : ce dont parle le texte." },
      { valider: "Faut-il l'écrire en une seule phrase ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "L'idée générale, c'est :", choix: ["L'idée maîtresse du document", "Un détail du texte", "Ton avis"], pourquoi: "« C'est l'idée maîtresse du document. »" },
      { q: "À « Dégagez l'idée générale », tu dois :", choix: ["Dire ce dont parle le texte", "Recopier le premier paragraphe", "Donner la date"], pourquoi: "C'est la réponse attendue du tableau." },
      { q: "« Dégagez l'idée générale » est une question :", choix: ["Introductive", "De compréhension", "D'ouverture"], pourquoi: "Le tableau la range dans les questions introductives." }
    ]
  },
  {
    id: "presenter", m: "c", partie: "introductive", source: "Tableau récapitulatif", titre: "« Présentez le document »",
    essentiel: "Tous les éléments, dans un paragraphe suivi.",
    blocs: [
      { p: "Quand la consigne dit **« Présentez le document »**, tu dois tout réunir **dans un paragraphe bien enchaîné** : l'auteur, la nature du texte, son origine, le contexte historique et l'idée générale." },
      { p: "Pas de liste à tirets : les éléments s'enchaînent comme dans un petit texte." },
      { regle: "« Présentez » : un paragraphe suivi, pas une liste." },
      { completer: "Un exemple de présentation rédigée « en discours cohérent et soudé », sur un vrai document." }
    ],
    quiz: [
      { q: "« Présentez le document » demande :", choix: ["Un discours cohérent et soudé", "Une liste à tirets", "Un seul mot"], pourquoi: "C'est la réponse attendue du tableau." },
      { q: "Qu'entre dans « Présentez le document » ?", choix: ["L'auteur, la nature, l'origine, le contexte historique et l'idée générale", "Seulement l'auteur", "Seulement la date"], pourquoi: "Le tableau cite ces cinq éléments." },
      { q: "« Présentez le document » est une question :", choix: ["Introductive", "D'ouverture", "De compréhension"], pourquoi: "Elle porte sur la présentation." }
    ]
  },
  {
    id: "relever", m: "c", partie: "comprehension", source: "II-2-b et tableau récapitulatif", titre: "La question de compréhension et « Relevez »",
    essentiel: "Dire l'essentiel, sans recopier le texte.",
    blocs: [
      { p: "Les questions de compréhension servent à **éclaircir les thèmes et les allusions** du texte." },
      { p: "Quand on te dit **« Relevez dans le texte… »**, ne recopie pas des paragraphes entiers. Donne **l'essentiel de l'idée de l'auteur**, en peu de mots." },
      { regle: "Relever, ce n'est pas recopier un paragraphe entier." }
    ],
    quiz: [
      { q: "À quoi sert la question de compréhension ?", choix: ["Clarifier les thèmes et les allusions du passage", "Présenter l'auteur", "Conclure"], pourquoi: "C'est son rôle dans le cours." },
      { q: "À « Relevez dans le texte… », tu :", choix: ["Dis l'essentiel de l'idée de l'auteur sans recopier toute une partie", "Recopies tout le paragraphe", "Donnes ton avis"], pourquoi: "C'est la réponse attendue du tableau." },
      { q: "« Relevez dans le texte… » est une question :", choix: ["De compréhension", "Introductive", "D'ouverture"], pourquoi: "Le tableau la range dans les questions de compréhension." }
    ]
  },
  {
    id: "expliquer", m: "c", partie: "comprehension", source: "II-2-b et tableau récapitulatif", titre: "Expliquer un passage",
    essentiel: "Faire comprendre le passage : ce qu'il sous-entend, et les preuves.",
    blocs: [
      { p: "**Expliquer un passage**, c'est **le rendre clair** pour le lecteur. Pour cela :" },
      { liste: ["fais ressortir **ce que l'auteur sous-entend** sans le dire ;", "apporte **des preuves** de ce qu'il affirme."] },
      { regle: "Expliquer : dire ce que le passage veut dire, même ce qu'il ne dit pas clairement, et le prouver." }
    ],
    quiz: [
      { q: "Expliquer un passage, c'est :", choix: ["Le faire comprendre", "Le recopier", "Le résumer en un mot"], pourquoi: "« C'est le faire comprendre. »" },
      { q: "En expliquant, tu fais ressortir :", choix: ["Les non-dits", "Les fautes de l'auteur", "La date de parution"], pourquoi: "« En ressortant les non-dits. »" },
      { q: "Tu apportes aussi :", choix: ["Les preuves des affirmations de l'auteur", "Une ouverture", "Un plan"], pourquoi: "« En apportant les preuves des affirmations de l'auteur. »" }
    ]
  },
  {
    id: "commenter", m: "c", partie: "comprehension", source: "II-2-b et tableau récapitulatif", titre: "Commenter un passage",
    essentiel: "Expliquer, puis juger.",
    blocs: [
      { p: "**Commenter**, c'est aller un pas plus loin qu'expliquer :" },
      { etapes: [["D'abord, explique", "Éclaire le passage ou l'expression."], ["Puis, juge", "Montre, par un **raisonnement**, **les limites** de ce que dit l'auteur."]] },
      { regle: "Commenter = expliquer + jugement critique." }
    ],
    quiz: [
      { q: "Quelle est la différence entre expliquer et commenter ?", choix: ["Commenter ajoute un jugement raisonné sur les limites des propos", "Il n'y en a pas", "Commenter, c'est recopier"], pourquoi: "Commenter, c'est expliquer puis relever les limites par un jugement raisonné." },
      { q: "Dans un commentaire de passage, que relèves-tu par ton jugement ?", choix: ["Les limites des propos de l'auteur", "La nature du document", "Le destinataire"], pourquoi: "C'est la définition du cours." },
      { q: "Quel est le bon ordre ?", choix: ["Éclairer le passage, puis apporter un jugement critique", "Apporter un jugement, puis éclairer"], pourquoi: "Le tableau dit : éclairer… puis apporter un jugement critique." }
    ]
  },
  {
    id: "discuter", m: "c", partie: "comprehension", source: "II-2-b", titre: "Discuter ou critiquer",
    essentiel: "Peser le pour et le contre.",
    blocs: [
      { p: "**Discuter** ou **critiquer** une idée, c'est l'examiner honnêtement :" },
      { liste: ["en étudiant **le pour et le contre** ;", "ou en montrant **ce qui est juste et ce qui a des limites**."] },
      { regle: "Discuter : le pour ET le contre." }
    ],
    quiz: [
      { q: "Discuter une idée, c'est :", choix: ["Étudier le pour et le contre", "L'approuver totalement", "La rejeter totalement"], pourquoi: "C'est la définition du cours." },
      { q: "Autre façon de discuter :", choix: ["Relever les aspects pertinents et les limites", "Donner la date", "Recopier l'idée"], pourquoi: "Le cours propose les deux façons." },
      { q: "Ici, « critiquer » veut dire :", choix: ["Examiner les aspects pertinents et les limites", "Seulement dire du mal"], pourquoi: "Critiquer, c'est peser le pour et le contre." }
    ]
  },
  {
    id: "portee-interet", m: "c", partie: "ouverture", source: "II-2-c et tableau récapitulatif", titre: "La question d'ouverture",
    essentiel: "Montrer ce que le document a changé, et ce qu'il t'apprend.",
    blocs: [
      { p: "La question d'ouverture sert à **conclure** : elle te fait montrer ce que le document apporte. Deux notions t'y aident :" },
      { def: [["La portée", "**Ce que les faits racontés ont changé** dans la suite de l'histoire."], ["L'intérêt", "**La position** que le document te permet de prendre dans le débat qu'il soulève."]] },
      { h: "Comment on te la pose souvent" },
      { def: [
        ["« Que penses-tu… ? », « Es-tu d'accord avec… ? », « Partages-tu l'opinion… ? »", "Donne ta position dans le débat."],
        ["« Quelles solutions… ? »", "Appuie-toi sur **ton cours** et sur **tes connaissances**."],
        ["« Quelle est la portée historique… ? »", "Raconte **ce qui a suivi**, tout de suite ou plus tard, à cause du fait étudié."]
      ] },
      { regle: "Portée : ce qui s'est passé après, à cause des faits. Intérêt : ta position dans le débat." }
    ],
    quiz: [
      { q: "La portée du document, c'est :", choix: ["L'impact des faits rapportés sur la suite de l'histoire", "Le contexte", "La nature"], pourquoi: "C'est la définition du cours." },
      { q: "À « Quelle est la portée historique… ? », tu :", choix: ["Relates l'événement immédiat ou lointain résultant du fait évoqué", "Présentes l'auteur", "Recopies le texte"], pourquoi: "C'est la réponse attendue du tableau." },
      { q: "« Es-tu d'accord avec… ? » est une question :", choix: ["D'ouverture", "Introductive", "De compréhension"], pourquoi: "Ces formulations permettent de prendre position : question d'ouverture." }
    ]
  },
  {
    id: "tableau", m: "c", partie: "ouverture", source: "Tableau récapitulatif", titre: "Reconnaître le type de question",
    essentiel: "Chaque formulation appelle un type de réponse.",
    blocs: [
      { h: "Questions introductives" },
      { def: [["Dégagez l'idée générale", "Dire ce dont parle le texte."], ["Donnez la nature du document", "À partir de la source et du style, dire s'il s'agit d'un discours, d'une lettre…"], ["Situez le contexte historique", "Évoquer l'ambiance générale qui a prévalu à l'existence du fait étudié ; les événements dont découle le fait étudié."], ["Présentez le document", "Dans un discours cohérent et soudé, parler de l'auteur, de la nature du texte, de son origine, du contexte historique et de l'idée générale."]] },
      { h: "Questions de compréhension" },
      { def: [["Relevez dans le texte…", "Dire l'essentiel de l'idée exprimée par l'auteur sans avoir à recopier toute une partie du texte."], ["Expliquez, Commentez…", "Éclairer certaines expressions ou passages du texte, puis apporter un jugement critique."]] },
      { h: "Questions d'ouverture" },
      { def: [["Quelles solutions… ?", "Faire référence à son cours et à ses connaissances personnelles."], ["Quelle est la portée historique… ?", "Relater l'événement immédiat ou lointain résultant du fait évoqué."]] }
    ],
    quiz: [
      { q: "« Situez le contexte historique » est une question :", choix: ["Introductive", "De compréhension", "D'ouverture"], pourquoi: "Tableau récapitulatif." },
      { q: "« Quelles solutions… ? » demande de :", choix: ["Faire référence à son cours et à ses connaissances personnelles", "Recopier le texte", "Donner la nature du document"], pourquoi: "Tableau récapitulatif." },
      { q: "« Expliquez, Commentez… » est une question :", choix: ["De compréhension", "Introductive", "D'ouverture"], pourquoi: "Tableau récapitulatif." }
    ]
  },
  {
    id: "graphiques", m: "c", partie: "graphiques", source: "II-3 et note illustrative", titre: "Les graphiques à connaître",
    essentiel: "Courbe, histogramme, pyramide des âges, diagramme ombrothermique, diagramme circulaire.",
    blocs: [
      { liste: ["la **courbe d'évolution** ;", "l'**histogramme** (diagramme en bandes) ;", "la **pyramide des âges** ;", "le **diagramme ombrothermique** ;", "le **diagramme circulaire** ou **semi-circulaire**."] },
      { p: "Tu peux aussi avoir à commenter un **tableau statistique** et une **carte**." },
      { completer: "Une image de chaque graphique, tirée d'un manuel ou d'un sujet (nous ne voulons pas inventer de chiffres)." }
    ],
    quiz: [
      { q: "Lequel n'est PAS un des principaux graphiques ?", choix: ["Le tableau de conjugaison", "La courbe d'évolution", "La pyramide des âges"], pourquoi: "Le cours cite courbe, histogramme, pyramide, diagramme ombrothermique, circulaire." },
      { q: "Quel autre nom porte l'histogramme ?", choix: ["Diagramme en bandes", "Courbe", "Pyramide"], pourquoi: "« Histogramme (diagramme en bande). »" },
      { q: "Le diagramme peut-il être circulaire ou semi-circulaire ?", choix: ["Oui", "Non"], pourquoi: "Le cours cite les deux." }
    ]
  },
  {
    id: "description", m: "c", partie: "graphiques", source: "II-3", titre: "Commenter un graphique (1) : décrire",
    essentiel: "D'abord, dire ce que tu vois.",
    blocs: [
      { p: "On commente un graphique en **deux temps** : on le **décrit**, puis on l'**explique**." },
      { h: "Décrire, c'est montrer" },
      { liste: ["**l'ampleur** du phénomène : est-il important ou faible ?", "**la tendance générale** : dans quel sens va-t-il dans l'ensemble ?", "**les ruptures** : à quels moments les choses changent-elles ?"] },
      { regle: "Décrire : ampleur, tendance générale, ruptures." },
      { valider: "Les petites questions après chaque point sont un ajout pour aider l'élève." }
    ],
    quiz: [
      { q: "Combien d'étapes compte le commentaire d'un graphique ?", choix: ["2", "1", "3"], pourquoi: "La description, puis l'explication." },
      { q: "Quelle étape vient en premier ?", choix: ["La description", "L'explication"], pourquoi: "Le cours commence par la description." },
      { q: "La description montre :", choix: ["L'ampleur, la tendance générale et les ruptures", "La biographie de l'auteur", "Le destinataire"], pourquoi: "C'est ce que dit le cours." }
    ]
  },
  {
    id: "ligne-total", m: "c", partie: "graphiques", source: "NB de II-3", titre: "Le tableau statistique : la ligne total",
    essentiel: "Dans un tableau, la tendance se lit sur la ligne total.",
    blocs: [
      { p: "Dans un **tableau statistique**, ne te perds pas dans tous les chiffres : **la tendance générale** se lit sur **la ligne total**." },
      { regle: "Pour la tendance générale d'un tableau, regarde d'abord la ligne total." }
    ],
    quiz: [
      { q: "Dans un tableau statistique, où lis-tu la tendance générale ?", choix: ["Sur la ligne totale", "Sur la première ligne", "Dans le titre"], pourquoi: "« La tendance générale indiquée par le tableau est donnée par la ligne totale. »" },
      { q: "La tendance générale fait partie :", choix: ["De la description", "De l'explication"], pourquoi: "La description montre la tendance générale." },
      { q: "La ligne totale aide à :", choix: ["Décrire la tendance générale", "Trouver l'auteur", "Dater le document"], pourquoi: "C'est le NB du cours." }
    ]
  },
  {
    id: "explication", m: "c", partie: "graphiques", source: "II-3", titre: "Commenter un graphique (2) : expliquer",
    essentiel: "Ensuite, dire pourquoi.",
    blocs: [
      { p: "Après avoir décrit, tu **expliques** ce que tu as observé : pourquoi ça monte, pourquoi ça baisse, pourquoi ça change à tel moment. Tu t'appuies pour cela sur **des événements historiques, géographiques, économiques**…" },
      { regle: "D'abord ce que tu vois (description), ensuite pourquoi (explication)." },
      { valider: "L'ordre description puis explication est-il obligatoire ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "L'explication s'appuie sur :", choix: ["Des événements historiques, géographiques, économiques…", "Ton goût personnel", "La couleur du graphique"], pourquoi: "C'est ce que dit le cours." },
      { q: "Qu'explique-t-on ?", choix: ["Les phénomènes observés dans la description", "La nature du document", "Le destinataire"], pourquoi: "On explique les différents phénomènes observés." },
      { q: "Dans quel ordre commente-t-on un graphique ?", choix: ["Description, puis explication", "Explication, puis description"], pourquoi: "Le cours place la description en premier." }
    ]
  },
  {
    id: "carte", m: "c", partie: "graphiques", source: "Titre de II-3", titre: "Le commentaire de carte",
    essentiel: "Méthode à fournir par le professeur.",
    blocs: [
      { p: "Le document du professeur cite la **carte** parmi les documents à commenter, mais ne donne pas de méthode propre à la carte. Nous n'avons rien écrit à sa place." },
      { completer: "La méthode du commentaire de carte : mêmes étapes (description puis explication) ? Lecture du titre, de la légende, de l'échelle, de l'orientation ?" }
    ],
    quiz: []
  },
  {
    id: "conseils", m: "c", partie: "conseils", source: "II-4", titre: "Les 8 conseils pour réussir",
    essentiel: "Numéroter, lire, souligner, répondre dans l'ordre, être précis, rédiger, espacer, numéroter les réponses.",
    blocs: [
      { etapes: [
        ["Numérote le texte", ""],
        ["Lis plusieurs fois, questions comprises", "Leur ordre peut t'orienter."],
        ["Souligne les mots importants", ""],
        ["Réponds dans l'ordre, de préférence", "L'enchaînement des questions suit une logique."],
        ["Sois précis et concis", "Explique les termes techniques et les allusions historiques ou géographiques."],
        ["Rédige entièrement", "Avec des mots de liaison."],
        ["Espace tes réponses de deux lignes", ""],
        ["Écris le numéro de la question avant d'y répondre", ""]
      ] },
      { regle: "L'ordre des questions est un guide : il suit la logique du document." },
      { valider: "« Numéroter le texte » : les lignes, les paragraphes, ou les deux ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "Pourquoi lire aussi les questions avant de répondre ?", choix: ["Leur ordre peut t'orienter", "Pour les recopier", "Ça ne sert à rien"], pourquoi: "« Y compris les questions (dont l'ordre peut orienter l'élève). »" },
      { q: "Combien de lignes laisses-tu entre deux réponses ?", choix: ["2", "1", "Aucune"], pourquoi: "« Espacer les réponses de deux lignes. »" },
      { q: "Vaut-il mieux répondre aux questions dans l'ordre ?", choix: ["Oui, leur enchaînement suit une logique", "Non, l'ordre n'a pas d'importance"], pourquoi: "« De préférence dans l'ordre car leur enchaînement dénote d'une logique. »" },
      { q: "Que fais-tu avant chaque réponse ?", choix: ["J'écris le numéro de la question", "Je recopie tout le texte", "Je saute une page"], pourquoi: "« Préciser les numéros des questions. »" }
    ]
  }
];
