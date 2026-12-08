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
    essentiel: "Un exercice où tu expliques un document en répondant à des questions.",
    blocs: [
      { p: "**Le commentaire de document est un exercice dirigé qui consiste à exploiter un document pour l'expliquer ou l'éclairer. Le document est accompagné de questions auxquelles tu dois répondre directement et de façon précise.**" },
      { h: "Un exercice « dirigé »" },
      { p: "Contrairement à la dissertation, où tu construis seul ton plan, ici ce sont **les questions qui te guident**. Elles te conduisent pas à pas : présenter le document, le comprendre, puis en tirer une réflexion." },
      { h: "Quels documents ?" },
      { p: "Le document peut être un texte (discours, récit, article de journal, extrait d'ouvrage historique…), mais aussi une carte, une photo, une série statistique, un graphique ou un tableau." },
      { h: "Ce que le correcteur évalue" },
      { liste: ["ton **niveau de connaissance** ;", "ton **aptitude à analyser un document** ;", "ta **capacité de réflexion** ;", "ton **sens critique**."] },
      { piege: "Réponds à la question posée, et seulement à elle. Une réponse longue qui tourne autour du sujet ne rapporte pas de points." },
      { regle: "Le commentaire de document : expliquer un document en répondant aux questions, directement et avec précision." },
      { valider: "Le « Piège à éviter » est un ajout." }
    ],
    quiz: [
      { q: "Le commentaire de document est un exercice :", choix: ["Dirigé", "Rédigé libre", "Oral"], pourquoi: "« Le commentaire de document est un exercice dirigé. »" },
      { q: "Comment réponds-tu aux questions ?", choix: ["Directement et de façon précise", "Longuement, sans ordre", "Par oui ou non"], pourquoi: "Il faut répondre « directement de façon précise »." },
      { q: "Lequel n'est PAS apprécié selon le cours ?", choix: ["La vitesse de lecture", "Le sens critique", "L'aptitude à analyser un document"], pourquoi: "Le cours cite connaissances, analyse, réflexion et sens critique." }
    ]
  },
  {
    id: "trois-questions", m: "c", partie: "exercice", source: "II-2 et tableau récapitulatif", titre: "Les trois types de questions",
    essentiel: "Les questions sont de trois types : introductive, de compréhension, d'ouverture.",
    blocs: [
      { p: "**Le questionnaire d'un commentaire de document comprend trois types de questions : la question introductive, les questions de compréhension et la question d'ouverture.**" },
      { etapes: [
        ["La question introductive", "Elle porte sur la **présentation du document** : sa nature, son origine, son auteur, son contexte…"],
        ["Les questions de compréhension", "Elles visent à **clarifier les thèmes et les allusions** du passage : relever, expliquer, commenter, discuter."],
        ["La question d'ouverture", "Elle permet de **conclure** en montrant **l'intérêt et l'apport** du document."]
      ] },
      { h: "Pourquoi les reconnaître" },
      { p: "Chaque type de question attend un type de réponse. Si tu reconnais d'abord le type de la question, tu sais déjà ce que tu dois faire. Une leçon de ce cours reprend le tableau de toutes les formulations." },
      { h: "Exemples de formulations" },
      { liste: ["Introductive : « Présentez le document. », « Dégagez l'idée générale du texte. »", "Compréhension : « Relevez dans le texte… », « Expliquez le passage souligné. », « Commentez… »", "Ouverture : « Quelle est la portée historique de… ? », « Partagez-vous l'opinion de l'auteur ? »"] },
      { h: "Ce qu'on n'attend pas" },
      { p: "Le commentaire de document ne demande pas d'introduction ni de conclusion générales : tu réponds directement à chaque question, en commençant par son numéro." },
      { valider: "« Pas d'introduction ni de conclusion générales » vient d'un guide de méthodologie publié en Côte d'Ivoire. À confirmer par le professeur." },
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
    essentiel: "Présenter un document, c'est donner jusqu'à sept éléments.",
    blocs: [
      { p: "**La question introductive porte sur la présentation du document. Cette présentation comporte sept éléments : la nature, l'origine, le destinataire, la date, l'auteur, le contexte historique et l'idée générale.**" },
      { etapes: [["La nature", "Quel type de document est-ce ?"], ["L'origine", "De quel ouvrage est-il tiré ? (sa source)"], ["Le destinataire", "À qui est-il destiné ?"], ["La date", "Quand se déroulent les faits, ou quand le texte a-t-il paru ?"], ["L'auteur", "Qui est-il, quel rôle a-t-il joué ?"], ["Le contexte historique", "Dans quelles circonstances le document s'inscrit-il ?"], ["L'idée générale", "Quelle est l'idée maîtresse du document ?"]] },
      { h: "Attention à la consigne" },
      { p: "La question introductive **peut porter sur un seul ou sur plusieurs** de ces éléments. Si on te demande seulement la nature du document, tu ne donnes que la nature. Chaque élément fait l'objet d'une leçon." },
      { regle: "Donne exactement les éléments que la question demande." },
      { valider: "« Si on te demande seulement la nature… » est une déduction du NB." }
    ],
    quiz: [
      { q: "Combien d'éléments compte la présentation d'un document ?", choix: ["7", "3", "5"], pourquoi: "Nature, origine, destinataire, date, auteur, contexte historique, idée générale." },
      { q: "La question introductive porte-t-elle toujours sur tous les éléments ?", choix: ["Non, sur un ou plusieurs éléments", "Oui, toujours sur les 7"], pourquoi: "« La question introductive peut porter sur un ou plusieurs éléments. »" },
      { q: "Lequel n'est PAS un élément de la présentation ?", choix: ["La conclusion partielle", "Le destinataire", "La date", "L'idée générale"], pourquoi: "La conclusion partielle appartient à la dissertation." }
    ]
  },
  {
    id: "nature", m: "c", partie: "introductive", source: "II-2-a et tableau récapitulatif", titre: "La nature du document",
    essentiel: "La nature, c'est le type de document.",
    blocs: [
      { p: "**Donner la nature du document, c'est le classer dans une rubrique : discours, récit, article de journal, extrait d'ouvrage historique, lettre, carte, photo, série statistique…**" },
      { h: "Comment la trouver" },
      { p: "Appuie-toi sur deux indices :" },
      { liste: ["**la source** : d'où vient le document ? Un journal, un livre d'histoire, une déclaration officielle… ;", "**le style** : comment est-il écrit ? Un discours s'adresse à un public, une lettre à un destinataire, un récit raconte."] },
      { h: "Comment l'écrire" },
      { p: "Une phrase simple suffit : « Ce document est un discours », « Il s'agit d'un article de journal »." },
      { h: "Exemples" },
      { liste: ["Un texte prononcé devant un public : un discours.", "Un texte écrit à une personne : une lettre.", "Un texte tiré d'un journal : un article de presse.", "Un tableau de chiffres publié par l'INS : un tableau statistique."] },
      { valider: "Exemples ajoutés." },
      { regle: "Nature : « c'est un discours », « une lettre », « un article de journal », « une carte »…" },
      { valider: "Les exemples d'indices de style et la phrase-modèle sont des ajouts." }
    ],
    quiz: [
      { q: "Sur quoi t'appuies-tu pour trouver la nature du document ?", choix: ["La source et le style", "La longueur du texte", "La police d'écriture"], pourquoi: "Le tableau dit : « à partir de la source et du style »." },
      { q: "Laquelle de ces réponses est une nature de document ?", choix: ["Un article de journal", "Une date", "Un destinataire"], pourquoi: "Un article de journal est une rubrique de nature." },
      { q: "Une carte et une série statistique sont-elles des natures de document ?", choix: ["Oui", "Non"], pourquoi: "Le cours les cite parmi les rubriques." }
    ]
  },
  {
    id: "origine", m: "c", partie: "introductive", source: "II-2-a", titre: "L'origine (la source)",
    essentiel: "L'origine, c'est la source : l'ouvrage d'où vient le texte.",
    blocs: [
      { p: "**Donner l'origine du texte, c'est dire de quel ouvrage il est extrait. Autrement dit, c'est donner la source du document.**" },
      { h: "Ne pas confondre avec la nature" },
      { p: "La **nature** dit quel type de document c'est (un discours, une lettre…). L'**origine** dit d'où il vient (tel ouvrage, tel journal). Ce sont deux éléments différents de la présentation." },
      { h: "Exemple" },
      { p: "Sous un tableau, on lit : « Source : INS, RGPH 2021 ». L'origine est donc : les résultats du recensement général de la population et de l'habitat de 2021, publiés par l'Institut national de la statistique (INS)." },
      { p: "En général, la source se lit **sous le document**. Regarde-la toujours avant de répondre : elle donne souvent l'origine, la date et parfois l'auteur." },
      { valider: "Exemple tiré des vrais chiffres de l'INS utilisés dans l'application." },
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
    essentiel: "Le destinataire, c'est à qui s'adresse le document ; la date, c'est quand.",
    blocs: [
      { p: "**Le destinataire est la personne ou le groupe à qui le document est destiné. La date est celle du déroulement des événements racontés, ou celle de la parution du texte.**" },
      { h: "Le destinataire" },
      { p: "Un document peut s'adresser à **une seule personne** (une lettre, par exemple) ou à **plusieurs** (un peuple, des soldats, des lecteurs…). Le connaître aide à comprendre pourquoi l'auteur s'exprime de cette façon." },
      { h: "La date" },
      { p: "Deux dates sont possibles : **la date des événements** que relate le texte, ou **la date de parution** du texte. Elles ne sont pas toujours les mêmes : un texte peut raconter des faits anciens." },
      { regle: "Deux dates possibles : celle des événements, celle de la parution." },
      { valider: "Les explications « le connaître aide à comprendre… » et « un texte peut raconter des faits anciens » sont des ajouts. Faut-il préciser laquelle des deux dates on donne ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "Le destinataire est :", choix: ["Celui ou ceux à qui le document est destiné", "Celui qui écrit", "L'éditeur"], pourquoi: "C'est la définition du cours." },
      { q: "Selon le cours, la date peut être :", choix: ["Celle des événements relatés ou celle de la parution", "Seulement celle de l'examen", "Seulement la date de naissance de l'auteur"], pourquoi: "Les deux dates sont possibles." },
      { q: "Un document peut-il s'adresser à plusieurs personnes ?", choix: ["Oui", "Non"], pourquoi: "« Ceux ou celui à qui est destiné le document. »" }
    ]
  },
  {
    id: "auteur", m: "c", partie: "introductive", source: "II-2-a", titre: "L'auteur",
    essentiel: "Présenter l'auteur brièvement, avec ce qui aide à comprendre le document.",
    blocs: [
      { p: "**Présenter l'auteur, c'est donner brièvement sa date de naissance (et de décès s'il ne vit plus), sa fonction et le rôle qu'il a joué dans l'histoire.**" },
      { h: "Ce qu'il faut dire" },
      { liste: ["ses **dates** : naissance, et décès s'il n'est plus en vie ;", "sa **fonction** : ce qu'il était ou ce qu'il faisait ;", "son **rôle dans l'histoire**."] },
      { h: "Ce qu'il faut garder" },
      { p: "Ne retiens de lui que **les renseignements qui aident à comprendre les faits évoqués** dans le document. La présentation de l'auteur n'est pas une biographie complète." },
      { piege: "Raconter toute la vie de l'auteur fait perdre du temps et ne rapporte pas de points." },
      { regle: "Bref et utile." },
      { valider: "Le « Piège à éviter » est un ajout." }
    ],
    quiz: [
      { q: "Comment présentes-tu l'auteur ?", choix: ["Brièvement", "En racontant toute sa vie", "Tu ne le présentes pas"], pourquoi: "« Présenter brièvement l'auteur. »" },
      { q: "Quels renseignements retiens-tu ?", choix: ["Ceux qui aident à comprendre les faits du document", "Tous ceux que je connais", "Seulement son nom"], pourquoi: "C'est la consigne du cours." },
      { q: "Lequel n'est PAS demandé ?", choix: ["Ses loisirs", "Sa fonction", "Son rôle dans l'histoire"], pourquoi: "Le cours demande naissance (décès), fonction et rôle dans l'histoire." }
    ]
  },
  {
    id: "contexte", m: "c", partie: "introductive", source: "II-2-a et tableau récapitulatif", titre: "Le contexte historique",
    essentiel: "Le contexte historique, ce sont les circonstances qui ont mené à l'événement.",
    blocs: [
      { p: "**Le contexte historique retranscrit les circonstances à la suite desquelles on est arrivé à l'événement décrit dans le document.**" },
      { h: "Comment le situer" },
      { p: "Quand on te demande de situer le contexte historique, évoque :" },
      { liste: ["**l'ambiance générale** qui a prévalu à l'existence du fait étudié : la situation de l'époque ;", "**les événements dont découle** le fait étudié : ce qui s'est passé avant et qui l'a provoqué."] },
      { h: "Ne pas confondre avec la portée" },
      { p: "Le **contexte** regarde **avant** le document : ce qui l'explique. La **portée** (question d'ouverture) regarde **après** : ce que les faits ont entraîné." },
      { regle: "Le contexte, c'est ce qui s'est passé avant et autour, et qui explique le document." },
      { valider: "La comparaison avec la portée est une déduction du document." }
    ],
    quiz: [
      { q: "Le contexte historique, ce sont :", choix: ["Les circonstances qui ont mené à l'événement du document", "Les conséquences du document", "La biographie de l'auteur"], pourquoi: "C'est la définition du cours." },
      { q: "Pour situer le contexte, tu évoques :", choix: ["L'ambiance générale et les événements dont découle le fait étudié", "L'idée générale", "Le destinataire"], pourquoi: "C'est la réponse attendue du tableau récapitulatif." },
      { q: "Le contexte parle-t-il de ce qui s'est passé après le document ?", choix: ["Non, ce qui vient après relève de la portée", "Oui"], pourquoi: "Ce qui suit le document, c'est sa portée (question d'ouverture)." }
    ]
  },
  {
    id: "idee-generale", m: "c", partie: "introductive", source: "II-2-a et tableau récapitulatif", titre: "L'idée générale",
    essentiel: "L'idée générale, c'est l'idée maîtresse du document.",
    blocs: [
      { p: "**L'idée générale est l'idée maîtresse du document. La dégager, c'est dire ce dont parle le texte.**" },
      { h: "Comment la trouver" },
      { p: "Après avoir lu le document plusieurs fois, demande-toi : « De quoi parle-t-il, au fond ? » Ta réponse ne doit pas porter sur un détail, mais sur l'ensemble du document." },
      { h: "Dans quel type de question" },
      { p: "« Dégagez l'idée générale » est une **question introductive**." },
      { h: "Comment l'écrire" },
      { p: "Une ou deux phrases suffisent. Commence par : « Ce document montre que… » ou « Dans ce texte, l'auteur… ». Exemple pour le tableau des recensements : « Ce document montre que la population de la Côte d'Ivoire a fortement augmenté de 1975 à 2021. »" },
      { valider: "Formules et exemple ajoutés." },
      { regle: "L'idée générale : ce dont parle le document, dans son ensemble." },
      { valider: "« Comment la trouver » est un ajout. Faut-il l'écrire en une seule phrase ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "L'idée générale, c'est :", choix: ["L'idée maîtresse du document", "Un détail du texte", "Ton avis"], pourquoi: "« C'est l'idée maîtresse du document. »" },
      { q: "À « Dégagez l'idée générale », tu dois :", choix: ["Dire ce dont parle le texte", "Recopier le premier paragraphe", "Donner la date"], pourquoi: "C'est la réponse attendue du tableau." },
      { q: "« Dégagez l'idée générale » est une question :", choix: ["Introductive", "De compréhension", "D'ouverture"], pourquoi: "Le tableau la range dans les questions introductives." }
    ]
  },
  {
    id: "presenter", m: "c", partie: "introductive", source: "Tableau récapitulatif", titre: "« Présentez le document »",
    essentiel: "« Présentez le document » : tous les éléments, dans un texte suivi.",
    blocs: [
      { p: "**À la consigne « Présentez le document », tu dois, dans un discours cohérent et soudé, parler de l'auteur, de la nature du texte, de son origine, du contexte historique et de l'idée générale.**" },
      { h: "Un discours cohérent et soudé" },
      { p: "Cela veut dire **un paragraphe rédigé**, où les éléments s'enchaînent avec des mots de liaison, et non une liste à tirets. Chaque élément conduit au suivant." },
      { h: "Les éléments à réunir" },
      { liste: ["l'**auteur** ;", "la **nature** du texte ;", "son **origine** ;", "le **contexte historique** ;", "l'**idée générale**."] },
      { h: "Exemple" },
      { p: "Document : un tableau de la population de la Côte d'Ivoire aux recensements de 1975 à 2021. Réponse possible : « Ce document est un tableau statistique. Il est tiré des résultats des recensements généraux de la population, publiés par l'Institut national de la statistique (INS) de Côte d'Ivoire. Il présente l'évolution de la population ivoirienne de 1975 à 2021. Il montre que cette population a plus que quadruplé en un peu moins de cinquante ans, passant d'environ 6,7 millions à environ 29,4 millions d'habitants. »" },
      { p: "Remarque : un tableau n'a pas d'auteur au sens d'une personne ; c'est l'organisme (ici l'INS) qui tient ce rôle." },
      { valider: "Exemple sur les vrais chiffres de l'INS. Pour un texte historique, il manque encore un exemple fourni par le professeur." },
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
    essentiel: "Les questions de compréhension éclairent le texte ; « relever », c'est dire l'essentiel.",
    blocs: [
      { p: "**Les questions de compréhension visent à clarifier les thèmes et les allusions du passage étudié. À la consigne « Relevez dans le texte… », tu dois dire l'essentiel de l'idée exprimée par l'auteur, sans recopier toute une partie du texte.**" },
      { h: "Les quatre consignes de compréhension" },
      { p: "On peut te demander de **relever**, d'**expliquer**, de **commenter** ou de **discuter**. Chacune fait l'objet d'une leçon." },
      { h: "Relever, ce n'est pas recopier" },
      { p: "Tu vas chercher dans le texte ce qui répond à la question, puis tu en donnes **l'essentiel**. Tu peux citer quelques mots du texte, mais pas des paragraphes entiers." },
      { h: "Comment rédiger un relevé" },
      { p: "Annonce ce que tu as trouvé, puis appuie-toi sur quelques mots du texte entre guillemets, avec la ligne : « L'auteur dénonce la misère des paysans : il parle de « … » (ligne 4). »" },
      { piege: "Ne réponds jamais par une liste à tirets : rédige des phrases complètes." },
      { valider: "Conseil « pas de tirets » tiré d'un guide de méthodologie publié en Côte d'Ivoire." },
      { regle: "Relever, ce n'est pas recopier un paragraphe entier." },
      { valider: "« Tu peux citer quelques mots du texte » est un ajout." }
    ],
    quiz: [
      { q: "À quoi sert la question de compréhension ?", choix: ["Clarifier les thèmes et les allusions du passage", "Présenter l'auteur", "Conclure"], pourquoi: "C'est son rôle dans le cours." },
      { q: "À « Relevez dans le texte… », tu :", choix: ["Dis l'essentiel de l'idée de l'auteur sans recopier toute une partie", "Recopies tout le paragraphe", "Donnes ton avis"], pourquoi: "C'est la réponse attendue du tableau." },
      { q: "« Relevez dans le texte… » est une question :", choix: ["De compréhension", "Introductive", "D'ouverture"], pourquoi: "Le tableau la range dans les questions de compréhension." }
    ]
  },
  {
    id: "expliquer", m: "c", partie: "comprehension", source: "II-2-b et tableau récapitulatif", titre: "Expliquer un passage",
    essentiel: "Expliquer un passage, c'est le faire comprendre.",
    blocs: [
      { p: "**Expliquer un passage, c'est le faire comprendre, en faisant ressortir les non-dits et en apportant les preuves des affirmations de l'auteur.**" },
      { h: "Faire ressortir les non-dits" },
      { p: "Un auteur ne dit pas toujours tout clairement. Expliquer, c'est dire ce que le passage **sous-entend** : ce qu'il veut dire sans l'écrire mot pour mot." },
      { h: "Apporter les preuves" },
      { p: "Quand l'auteur affirme quelque chose, tu montres, grâce à tes connaissances, **sur quoi repose son affirmation**." },
      { p: "Le tableau récapitulatif le résume ainsi : il s'agit d'**éclairer** certaines expressions ou certains passages du texte." },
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
    essentiel: "Commenter, c'est expliquer, puis juger les limites des propos de l'auteur.",
    blocs: [
      { p: "**Commenter un passage, c'est l'expliquer, puis relever à travers un jugement raisonné les limites des propos de l'auteur.**" },
      { etapes: [["D'abord, expliquer", "Comme dans la leçon précédente : éclaire le passage, ses non-dits, ses preuves."], ["Ensuite, juger", "Montre, par un raisonnement, **les limites** de ce que dit l'auteur : ce qu'il oublie, exagère ou ne prend pas en compte."]] },
      { h: "La différence avec « expliquer »" },
      { p: "Expliquer s'arrête à faire comprendre. Commenter ajoute **un jugement critique**." },
      { regle: "Commenter = expliquer + jugement critique." },
      { valider: "« Ce qu'il oublie, exagère ou ne prend pas en compte » est un ajout." }
    ],
    quiz: [
      { q: "Quelle est la différence entre expliquer et commenter ?", choix: ["Commenter ajoute un jugement raisonné sur les limites des propos", "Il n'y en a pas", "Commenter, c'est recopier"], pourquoi: "Commenter, c'est expliquer puis relever les limites par un jugement raisonné." },
      { q: "Dans un commentaire de passage, que relèves-tu par ton jugement ?", choix: ["Les limites des propos de l'auteur", "La nature du document", "Le destinataire"], pourquoi: "C'est la définition du cours." },
      { q: "Quel est le bon ordre ?", choix: ["Éclairer le passage, puis apporter un jugement critique", "Apporter un jugement, puis éclairer"], pourquoi: "Le tableau dit : éclairer… puis apporter un jugement critique." }
    ]
  },
  {
    id: "discuter", m: "c", partie: "comprehension", source: "II-2-b", titre: "Discuter ou critiquer",
    essentiel: "Discuter ou critiquer, c'est examiner une idée : le pour et le contre.",
    blocs: [
      { p: "**Discuter ou critiquer, c'est examiner une idée, une opinion, en étudiant le pour et le contre, ou en relevant ses aspects pertinents et ses limites.**" },
      { h: "Deux façons de faire" },
      { liste: ["étudier **le pour et le contre** : ce qui justifie l'idée, puis ce qui s'y oppose ;", "relever **les aspects pertinents et les limites** : ce qui est juste dans l'idée, puis ce qui l'est moins."] },
      { h: "« Critiquer » ne veut pas dire « dire du mal »" },
      { p: "Ici, critiquer, c'est juger avec équilibre : on reconnaît ce qui est juste avant de montrer les limites." },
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
    essentiel: "La question d'ouverture montre la portée et l'intérêt du document.",
    blocs: [
      { p: "**La question d'ouverture permet de conclure en montrant l'intérêt et l'apport du document, à travers sa portée et son intérêt.**" },
      { def: [["La portée du document", "L'impact des faits rapportés par le document **sur la suite de l'histoire**."], ["L'intérêt du document", "La **position** que le document nous permet de prendre dans le débat qu'il aborde."]] },
      { h: "Les formulations les plus fréquentes" },
      { def: [
        ["« Que penses-tu… ? », « Es-tu d'accord avec… ? », « Partages-tu l'opinion… ? »", "Tu prends position dans le débat, en justifiant ton avis."],
        ["« Quelles solutions… ? »", "Tu fais référence à **ton cours** et à **tes connaissances personnelles**."],
        ["« Quelle est la portée historique… ? »", "Tu relates **l'événement immédiat ou lointain** qui a résulté du fait évoqué."]
      ] },
      { h: "Comment rédiger la portée" },
      { p: "Pars du fait évoqué dans le document, puis dis ce qu'il a entraîné, tout de suite ou plus tard : « Cet événement a conduit à… », « À plus long terme, il a permis… ». Appuie-toi sur des faits précis de ton cours." },
      { valider: "Formules ajoutées." },
      { regle: "Portée : ce qui s'est passé après, à cause des faits. Intérêt : ta position dans le débat." },
      { valider: "« En justifiant ton avis » est un ajout." }
    ],
    quiz: [
      { q: "La portée du document, c'est :", choix: ["L'impact des faits rapportés sur la suite de l'histoire", "Le contexte", "La nature"], pourquoi: "C'est la définition du cours." },
      { q: "À « Quelle est la portée historique… ? », tu :", choix: ["Relates l'événement immédiat ou lointain résultant du fait évoqué", "Présentes l'auteur", "Recopies le texte"], pourquoi: "C'est la réponse attendue du tableau." },
      { q: "« Es-tu d'accord avec… ? » est une question :", choix: ["D'ouverture", "Introductive", "De compréhension"], pourquoi: "Ces formulations permettent de prendre position : question d'ouverture." }
    ]
  },
  {
    id: "tableau", m: "c", partie: "ouverture", source: "Tableau récapitulatif", titre: "Reconnaître le type de question",
    essentiel: "Chaque formulation de question appelle un type de réponse.",
    blocs: [
      { p: "**Pour savoir quoi répondre, repère d'abord le type de la question. Le tableau ci-dessous, repris du document du professeur, donne pour chaque formulation la réponse attendue.**" },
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
    essentiel: "Les principaux graphiques : courbe, histogramme, pyramide, diagrammes.",
    blocs: [
      { p: "**Les principaux graphiques à commenter sont la courbe d'évolution, l'histogramme, la pyramide des âges, le diagramme ombrothermique et le diagramme circulaire ou semi-circulaire.** Tu peux aussi avoir à commenter un tableau statistique ou une carte." },
      { def: [["La courbe d'évolution", "Une ligne qui montre comment une quantité change dans le temps."], ["L'histogramme", "Aussi appelé diagramme en bandes : des bandes dont la hauteur représente une quantité."], ["La pyramide des âges", "La répartition d'une population par âge et par sexe."], ["Le diagramme ombrothermique", "Les températures et les précipitations d'un lieu, mois par mois."], ["Le diagramme circulaire ou semi-circulaire", "Un cercle (ou un demi-cercle) partagé en parts, qui montre la répartition d'un ensemble."]] },
      { p: "Quel que soit le graphique, le commentaire se fait en deux étapes : la description, puis l'explication. Tu les verras dans les leçons suivantes, et tu peux t'entraîner dans Exercices › Graphiques et tableaux." },
      { valider: "Les définitions de chaque graphique sont des ajouts (le document ne fait que les nommer)." },
      { completer: "Une image de chaque graphique, tirée d'un manuel ou d'un sujet." }
    ],
    quiz: [
      { q: "Lequel n'est PAS un des principaux graphiques ?", choix: ["Le tableau de conjugaison", "La courbe d'évolution", "La pyramide des âges"], pourquoi: "Le cours cite courbe, histogramme, pyramide, diagramme ombrothermique, circulaire." },
      { q: "Quel autre nom porte l'histogramme ?", choix: ["Diagramme en bandes", "Courbe", "Pyramide"], pourquoi: "« Histogramme (diagramme en bande). »" },
      { q: "Le diagramme peut-il être circulaire ou semi-circulaire ?", choix: ["Oui", "Non"], pourquoi: "Le cours cite les deux." }
    ]
  },
  {
    id: "description", m: "c", partie: "graphiques", source: "II-3", titre: "Commenter un graphique (1) : décrire",
    essentiel: "Décrire un graphique : l'ampleur, la tendance générale, les ruptures.",
    blocs: [
      { p: "**Le commentaire d'un graphique se fait en deux étapes : la description, puis l'explication. La description montre l'ampleur du phénomène, la tendance générale et les différentes ruptures.**" },
      { etapes: [
        ["L'ampleur", "Le phénomène est-il important ou faible ? De combien les chiffres changent-ils ?"],
        ["La tendance générale", "Dans l'ensemble, dans quel sens va le phénomène : il augmente, il baisse, il reste stable ?"],
        ["Les ruptures", "À quels moments l'évolution change-t-elle nettement (une hausse brusque, une chute, un arrêt) ?"]
      ] },
      { h: "Décrire, ce n'est pas encore expliquer" },
      { p: "Dans la description, tu dis seulement **ce que tu vois** sur le graphique. Le « pourquoi » vient ensuite, dans l'explication." },
      { h: "Exemple" },
      { p: "Courbe de la population ivoirienne aux recensements de 1975 à 2021 (INS). **Ampleur** : la population passe d'environ 6,7 millions à environ 29,4 millions d'habitants, elle est multipliée par plus de 4. **Tendance générale** : une hausse continue, à chaque recensement. **Rupture** : il n'y a pas de chute, mais le rythme ralentit : le taux d'accroissement annuel moyen passe de 3,8 % (1975-1988) à 2,9 % (1998-2021)." },
      { valider: "Exemple sur les vrais chiffres de l'INS (RGPH)." },
      { regle: "Décrire : ampleur, tendance générale, ruptures." },
      { valider: "Les questions qui précisent chaque point sont des ajouts pour aider l'élève." }
    ],
    quiz: [
      { q: "Combien d'étapes compte le commentaire d'un graphique ?", choix: ["2", "1", "3"], pourquoi: "La description, puis l'explication." },
      { q: "Quelle étape vient en premier ?", choix: ["La description", "L'explication"], pourquoi: "Le cours commence par la description." },
      { q: "La description montre :", choix: ["L'ampleur, la tendance générale et les ruptures", "La biographie de l'auteur", "Le destinataire"], pourquoi: "C'est ce que dit le cours." }
    ]
  },
  {
    id: "ligne-total", m: "c", partie: "graphiques", source: "NB de II-3", titre: "Le tableau statistique : la ligne total",
    essentiel: "Dans un tableau statistique, la tendance générale se lit sur la ligne total.",
    blocs: [
      { p: "**Dans un tableau statistique, la tendance générale est donnée par la ligne totale.**" },
      { h: "Comment faire" },
      { p: "Un tableau contient souvent beaucoup de chiffres. Pour décrire la tendance générale, ne te perds pas dans le détail : **regarde d'abord la ligne total**. Elle montre l'évolution de l'ensemble. Les autres lignes servent ensuite à préciser ta description." },
      { regle: "Pour la tendance générale d'un tableau, regarde d'abord la ligne total." },
      { valider: "« Les autres lignes servent ensuite à préciser » est un ajout." }
    ],
    quiz: [
      { q: "Dans un tableau statistique, où lis-tu la tendance générale ?", choix: ["Sur la ligne totale", "Sur la première ligne", "Dans le titre"], pourquoi: "« La tendance générale indiquée par le tableau est donnée par la ligne totale. »" },
      { q: "La tendance générale fait partie :", choix: ["De la description", "De l'explication"], pourquoi: "La description montre la tendance générale." },
      { q: "La ligne totale aide à :", choix: ["Décrire la tendance générale", "Trouver l'auteur", "Dater le document"], pourquoi: "C'est le NB du cours." }
    ]
  },
  {
    id: "explication", m: "c", partie: "graphiques", source: "II-3", titre: "Commenter un graphique (2) : expliquer",
    essentiel: "Expliquer un graphique : dire pourquoi, par les événements.",
    blocs: [
      { p: "**L'explication est la deuxième étape du commentaire d'un graphique. Elle consiste à expliquer les phénomènes observés dans la description en fonction des événements historiques, géographiques, économiques…**" },
      { h: "Comment faire" },
      { p: "Reprends ce que tu as décrit (la tendance, les ruptures) et demande-toi **pourquoi**. Pourquoi la tendance va-t-elle dans ce sens ? Que s'est-il passé au moment d'une rupture ? Tes réponses viennent de ton cours." },
      { h: "Exemple" },
      { p: "Pour la croissance de la population ivoirienne, l'explication mobilise ton cours : par exemple la forte natalité, la baisse de la mortalité et l'arrivée de migrants venus des pays voisins. Chaque cause doit être reliée à ce que tu as décrit." },
      { valider: "Les causes citées sont des explications générales de géographie de la population : le professeur doit vérifier qu'elles correspondent au cours de la classe." },
      { regle: "D'abord ce que tu vois (description), ensuite pourquoi (explication)." },
      { valider: "« Comment faire » est un ajout. L'ordre description puis explication est-il obligatoire ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "L'explication s'appuie sur :", choix: ["Des événements historiques, géographiques, économiques…", "Ton goût personnel", "La couleur du graphique"], pourquoi: "C'est ce que dit le cours." },
      { q: "Qu'explique-t-on ?", choix: ["Les phénomènes observés dans la description", "La nature du document", "Le destinataire"], pourquoi: "On explique les différents phénomènes observés." },
      { q: "Dans quel ordre commente-t-on un graphique ?", choix: ["Description, puis explication", "Explication, puis description"], pourquoi: "Le cours place la description en premier." }
    ]
  },
  {
    id: "carte", m: "c", partie: "graphiques", source: "Titre de II-3", titre: "Le commentaire de carte",
    essentiel: "Lire la carte, puis décrire et expliquer ce qu'elle montre.",
    blocs: [
      { p: "**Commenter une carte, c'est d'abord la lire avec méthode, puis décrire ce qu'elle montre et l'expliquer, comme pour un graphique.**" },
      { h: "1. Lire la carte" },
      { etapes: [["Le titre", "Il dit ce que la carte représente, où et quand."], ["La légende", "Elle explique chaque couleur, chaque symbole, chaque figuré."], ["L'échelle", "Elle permet de mesurer les distances."], ["L'orientation et la source", "Où est le nord ? D'où viennent les informations, et de quelle date ?"]] },
      { h: "2. Décrire" },
      { p: "Dis ce que tu vois : où se trouve le phénomène, où il est fort, où il est faible, comment il est réparti dans l'espace. Appuie-toi sur la légende et nomme les lieux." },
      { h: "3. Expliquer" },
      { p: "Demande-toi pourquoi le phénomène est réparti ainsi : le relief, le climat, les villes, les routes, l'histoire… Tes réponses viennent de ton cours." },
      { piege: "Ne commence pas à commenter avant d'avoir lu la légende : c'est elle qui donne le sens de la carte." },
      { regle: "Titre, légende, échelle, orientation ; puis décrire ; puis expliquer." },
      { valider: "Le document du professeur ne détaille pas le commentaire de carte. Cette méthode suit la démarche habituelle de lecture d'une carte et la méthode du graphique du document (décrire, puis expliquer) : elle doit être validée par le professeur." },
      { completer: "Une vraie carte tirée d'un manuel ou d'un sujet, avec ses questions." }
    ],
    quiz: [
      { q: "Que lis-tu en premier sur une carte ?", choix: ["Le titre et la légende", "Les noms des villes au hasard", "Rien : je commente directement"], pourquoi: "Le titre dit ce que montre la carte, la légende donne le sens des couleurs et des symboles." },
      { q: "À quoi sert l'échelle ?", choix: ["À mesurer les distances", "À connaître la date de la carte", "À savoir qui a fait la carte"], pourquoi: "L'échelle relie une longueur sur la carte à une distance réelle." },
      { q: "Quel est le bon ordre du commentaire de carte ?", choix: ["Lire, décrire, expliquer", "Expliquer, lire, décrire", "Décrire, expliquer, lire"], pourquoi: "On lit d'abord la carte, puis on dit ce qu'on voit, puis on explique pourquoi." }
    ]
  },
  {
    id: "conseils", m: "c", partie: "conseils", source: "II-4", titre: "Les 8 conseils pour réussir",
    essentiel: "Huit conseils pour réussir le commentaire de document.",
    blocs: [
      { p: "**Pour réussir le commentaire de document, applique ces huit conseils, de la lecture du sujet jusqu'à la présentation de ta copie.**" },
      { h: "Avant de répondre" },
      { etapes: [
        ["Numérote le texte", "Tu pourras retrouver et citer facilement un passage."],
        ["Lis le texte attentivement, plusieurs fois, y compris les questions", "L'ordre des questions peut t'orienter dans ta lecture."],
        ["Souligne les mots importants", ""]
      ] },
      { h: "En répondant" },
      { etapes: [
        ["Réponds de préférence dans l'ordre", "L'enchaînement des questions suit une logique."],
        ["Sois précis et concis", "Explique les termes techniques et les allusions historiques ou géographiques."],
        ["Rédige entièrement tes réponses", "Avec des mots de liaison utiles."]
      ] },
      { h: "Sur ta copie" },
      { etapes: [
        ["Espace tes réponses de deux lignes", ""],
        ["Écris le numéro de chaque question avant d'y répondre", ""]
      ] },
      { h: "Deux erreurs qui coûtent des points" },
      { liste: ["Les réponses à tirets : rédige toujours des phrases complètes.", "La paraphrase : répéter le texte avec d'autres mots n'est pas expliquer. Apporte tes connaissances."] },
      { valider: "Ces deux conseils viennent de guides de méthodologie publiés en Côte d'Ivoire et au Niger." },
      { regle: "L'ordre des questions est un guide : il suit la logique du document." },
      { valider: "« Tu pourras retrouver et citer facilement un passage » est un ajout. « Numéroter le texte » : les lignes, les paragraphes, ou les deux ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "Pourquoi lire aussi les questions avant de répondre ?", choix: ["Leur ordre peut t'orienter", "Pour les recopier", "Ça ne sert à rien"], pourquoi: "« Y compris les questions (dont l'ordre peut orienter l'élève). »" },
      { q: "Combien de lignes laisses-tu entre deux réponses ?", choix: ["2", "1", "Aucune"], pourquoi: "« Espacer les réponses de deux lignes. »" },
      { q: "Vaut-il mieux répondre aux questions dans l'ordre ?", choix: ["Oui, leur enchaînement suit une logique", "Non, l'ordre n'a pas d'importance"], pourquoi: "« De préférence dans l'ordre car leur enchaînement dénote d'une logique. »" },
      { q: "Que fais-tu avant chaque réponse ?", choix: ["J'écris le numéro de la question", "Je recopie tout le texte", "Je saute une page"], pourquoi: "« Préciser les numéros des questions. »" }
    ]
  }
];
