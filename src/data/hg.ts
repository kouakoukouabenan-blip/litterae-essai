import type { EtapeAtelierHG, ExerciceHG, QuestionHG } from "./hg-types";

// Exercices de méthode, atelier guidé et outils de l'histoire-géographie (site d'essai).
// Aucun fait historique ou géographique : uniquement la méthode du document du professeur.

/** Question à classer : la bonne case d'abord, puis les autres. */
const ranger = (q: string, bonne: string, cases: string[], pourquoi: string): QuestionHG =>
  ({ q, choix: [bonne, ...cases.filter(c => c !== bonne)], pourquoi });
const vf = (q: string, vrai: boolean, pourquoi: string): QuestionHG =>
  ({ q, choix: vrai ? ["Vrai", "Faux"] : ["Faux", "Vrai"], pourquoi });

const IDC = ["Introduction", "Développement", "Conclusion"];
const FAMILLES = ["Question introductive", "Question de compréhension", "Question d'ouverture"];

export const EXERCICES_HG: ExerciceHG[] = [
  {
    id: "ranger-parties", m: "d", titre: "Range dans la bonne partie", consigne: "Dans quelle partie de la dissertation trouve-t-on cet élément ?",
    questions: [
      ranger("La problématique", "Introduction", IDC, "La problématique est la 2e partie de l'introduction."),
      ranger("Le bilan", "Conclusion", IDC, "La conclusion commence par le bilan."),
      ranger("La phrase introductive d'une partie", "Développement", IDC, "Chaque partie du développement commence par une phrase introductive."),
      ranger("L'annonce du plan", "Introduction", IDC, "C'est la 3e partie de l'introduction."),
      ranger("L'ouverture ou élargissement de la réflexion", "Conclusion", IDC, "C'est le dernier élément de la conclusion."),
      ranger("La transition", "Développement", IDC, "Chaque partie du développement se termine par une transition."),
      ranger("La présentation du sujet", "Introduction", IDC, "C'est la 1re partie de l'introduction."),
      ranger("La réponse à la problématique", "Conclusion", IDC, "La conclusion répond à la problématique posée dans l'introduction."),
      ranger("Les paragraphes argumentés", "Développement", IDC, "Les sous-parties du développement sont des paragraphes argumentés.")
    ]
  },
  {
    id: "ordre", m: "d", titre: "Remets dans l'ordre", consigne: "Choisis le bon ordre.",
    questions: [
      { q: "Les 3 parties de l'introduction", choix: ["Présentation du sujet, problématique, annonce du plan", "Problématique, présentation du sujet, annonce du plan", "Annonce du plan, problématique, présentation du sujet"], pourquoi: "C'est l'ordre du cours (I-1-a)." },
      { q: "Les 3 éléments de la conclusion", choix: ["Bilan, réponse à la problématique, ouverture", "Ouverture, bilan, réponse à la problématique", "Réponse à la problématique, ouverture, bilan"], pourquoi: "C'est l'ordre du cours (I-1-c)." },
      { q: "Une partie du développement", choix: ["Phrase introductive, sous-parties, transition", "Transition, sous-parties, phrase introductive", "Sous-parties, phrase introductive, transition"], pourquoi: "C'est l'ordre du cours (I-1-b)." },
      { q: "Les 3 phases de la démarche", choix: ["Comprendre, analyser, rédiger", "Rédiger, comprendre, analyser", "Analyser, rédiger, comprendre"], pourquoi: "C'est l'ordre du cours (I-3)." },
      { q: "La phase de compréhension", choix: ["Recopier, lire, souligner et expliquer les mots clés, reformuler", "Reformuler, recopier, lire, souligner", "Lire, reformuler, souligner, recopier"], pourquoi: "C'est l'ordre du cours (I-3-a)." },
      { q: "La phase d'analyse", choix: ["Mobiliser les connaissances, dégager la problématique, classer (plan détaillé), en déduire le plan", "En déduire le plan, mobiliser, classer, problématique", "Classer, problématique, mobiliser, plan"], pourquoi: "C'est l'ordre du cours (I-3-b)." },
      { q: "Le plan thématique", choix: ["Relever, trier, classer par thème", "Trier, relever, classer", "Classer, trier, relever"], pourquoi: "C'est l'ordre du cours (I-2-b)." }
    ]
  },
  {
    id: "associer-plans", m: "d", titre: "Quel plan ?", consigne: "Quel plan correspond à cette description ?",
    questions: [
      ranger("Tu développes la thèse de l'auteur, puis tu t'y opposes.", "Dialectique", ["Dialectique", "Thématique", "Chronologique", "Comparatif"], "Thèse, puis antithèse : plan dialectique."),
      ranger("Tu relèves tes connaissances, tu les tries, puis tu les classes par thème.", "Thématique", ["Dialectique", "Thématique", "Chronologique", "Comparatif"], "Relever, trier, classer : plan thématique (inventaire, tableau)."),
      ranger("Le sujet porte sur une évolution, un déroulement des faits dans le temps.", "Chronologique", ["Dialectique", "Thématique", "Chronologique", "Comparatif"], "Évolutions et déroulement des faits : plan chronologique (évolutif)."),
      ranger("Tu fais ressortir les points communs, les différences et les contrastes.", "Comparatif", ["Dialectique", "Thématique", "Chronologique", "Comparatif"], "Ressemblances et différences : plan comparatif.")
    ]
  },
  {
    id: "vrai-faux-d", m: "d", titre: "Vrai ou faux : la dissertation", consigne: "Cette phrase est-elle vraie ou fausse ?",
    questions: [
      vf("Le développement peut avoir quatre parties.", false, "Trois parties au maximum."),
      vf("On rédige entièrement le développement au brouillon.", false, "Au brouillon : l'introduction et la conclusion. Le développement se rédige directement sur la copie."),
      vf("En géographie, pour présenter le sujet, on insiste sur le cadre spatial.", true, "C'est ce que dit le cours."),
      vf("Il existe un plan passe-partout.", false, "Le plan reste fonction du sujet."),
      vf("On saute deux lignes entre l'introduction et le développement.", true, "Deux lignes entre les grandes parties."),
      vf("La transition est une conclusion partielle suivie d'une ouverture sur la partie suivante.", true, "C'est sa définition."),
      vf("L'ouverture de la conclusion peut porter sur n'importe quel sujet.", false, "Elle est en rapport avec la problématique."),
      vf("Expliquer les mots clés sert à reformuler le sujet.", true, "On reformule à partir de l'explication des mots clés."),
      vf("Le plan dialectique est aussi appelé plan tableau.", false, "Le plan tableau, c'est le plan thématique."),
      vf("Une sous-partie peut aborder plusieurs idées.", true, "Une ou plusieurs idées.")
    ]
  },
  {
    id: "erreur", m: "d", titre: "Trouve l'erreur", consigne: "Qu'est-ce qui ne respecte pas la méthode ?",
    questions: [
      { q: "« Mon introduction présente le sujet et annonce le plan. »", choix: ["Il manque la problématique", "Il manque la conclusion", "Rien, c'est complet"], pourquoi: "L'introduction a 3 parties : présentation, problématique, annonce du plan." },
      { q: "« Ma conclusion fait le bilan et ouvre la réflexion. »", choix: ["Il manque la réponse à la problématique", "Il manque l'annonce du plan", "Rien, c'est complet"], pourquoi: "Bilan, réponse à la problématique, ouverture." },
      { q: "« Mon développement a une seule grande partie. »", choix: ["Il faut deux parties minimum", "Il faut cinq parties", "Rien, c'est bien"], pourquoi: "Deux parties minimum, trois maximum." },
      { q: "« Je passe de la partie 1 à la partie 2 sans transition. »", choix: ["Chaque partie doit se terminer par une transition", "Il faut sauter trois lignes", "Rien, c'est bien"], pourquoi: "Chaque partie : phrase introductive, sous-parties, transition." },
      { q: "« Je n'ai pas expliqué les mots clés, j'ai tout de suite cherché le plan. »", choix: ["Il faut d'abord expliquer les mots clés et reformuler le sujet", "Il faut d'abord écrire la conclusion", "Rien, c'est bien"], pourquoi: "La compréhension du sujet vient avant l'analyse." }
    ]
  },
  {
    id: "quel-plan-sujet", m: "d", titre: "Quel plan pour ce type de sujet ?", consigne: "Le sujet demande… Quel plan conviendrait ?",
    valider: "Descriptions tirées des définitions du cours. De vrais sujets d'examen, fournis par le professeur, les remplaceront.",
    questions: [
      ranger("…de suivre l'évolution d'un fait dans le temps.", "Chronologique", ["Dialectique", "Thématique", "Chronologique", "Comparatif"], "Évolution : plan chronologique."),
      ranger("…de comparer deux faits, deux espaces ou deux périodes.", "Comparatif", ["Dialectique", "Thématique", "Chronologique", "Comparatif"], "Comparer : plan comparatif."),
      ranger("…d'étudier en profondeur un événement, un fait, une question.", "Thématique", ["Dialectique", "Thématique", "Chronologique", "Comparatif"], "Étude approfondie : plan thématique."),
      ranger("…de discuter la thèse d'un auteur.", "Dialectique", ["Dialectique", "Thématique", "Chronologique", "Comparatif"], "Thèse de l'auteur : plan dialectique.")
    ]
  },
  {
    id: "element", m: "c", titre: "Quel élément de la présentation ?", consigne: "Cette phrase donne quel élément de la présentation ?",
    valider: "Les débuts de phrases sont des modèles proposés ; ils ne figurent pas dans le document.",
    questions: [
      ranger("« Ce document est un discours. »", "La nature", ["La nature", "L'origine", "Le destinataire", "L'idée générale"], "Discours, lettre, article… : c'est la nature."),
      ranger("« Ce texte est extrait de l'ouvrage… »", "L'origine", ["La nature", "L'origine", "La date", "L'auteur"], "L'ouvrage d'où vient le texte : l'origine (la source)."),
      ranger("« Il s'adresse aux… »", "Le destinataire", ["Le destinataire", "L'auteur", "Le contexte historique", "La nature"], "À qui est destiné le document : le destinataire."),
      ranger("« Le texte est paru en… »", "La date", ["La date", "L'origine", "L'idée générale", "La nature"], "La date de parution."),
      ranger("« Né en…, il était… et a joué un rôle dans… »", "L'auteur", ["L'auteur", "Le destinataire", "Le contexte historique", "La nature"], "Naissance, fonction, rôle dans l'histoire : l'auteur."),
      ranger("« Ce texte s'inscrit dans une période marquée par… »", "Le contexte historique", ["Le contexte historique", "L'idée générale", "La date", "L'origine"], "Les circonstances : le contexte historique."),
      ranger("« Dans ce texte, l'auteur parle de… »", "L'idée générale", ["L'idée générale", "Le contexte historique", "La nature", "Le destinataire"], "Ce dont parle le texte : l'idée générale.")
    ]
  },
  {
    id: "famille", m: "c", titre: "Range la question dans sa famille", consigne: "De quel type est cette question ?",
    questions: [
      ...["Dégagez l'idée générale", "Donnez la nature du document", "Situez le contexte historique", "Présentez le document"].map(q => ranger(`« ${q} »`, FAMILLES[0], FAMILLES, "Tableau récapitulatif : question introductive.")),
      ...["Relevez dans le texte…", "Expliquez…", "Commentez…"].map(q => ranger(`« ${q} »`, FAMILLES[1], FAMILLES, "Tableau récapitulatif : question de compréhension.")),
      ...["Quelles solutions… ?", "Quelle est la portée historique… ?", "Que penses-tu… ?", "Es-tu d'accord avec… ?", "Partages-tu l'opinion… ?"].map(q => ranger(`« ${q} »`, FAMILLES[2], FAMILLES, "Question d'ouverture (II-2-c et tableau récapitulatif)."))
    ]
  },
  {
    id: "consigne-reponse", m: "c", titre: "Que faut-il répondre ?", consigne: "Quelle est la réponse attendue pour cette consigne ?",
    questions: [
      { q: "« Dégagez l'idée générale »", choix: ["Dire ce dont parle le texte", "Raconter la vie de l'auteur", "Recopier le titre"], pourquoi: "Tableau récapitulatif." },
      { q: "« Donnez la nature du document »", choix: ["À partir de la source et du style, dire s'il s'agit d'un discours, d'une lettre…", "Donner la date", "Dire si on est d'accord"], pourquoi: "Tableau récapitulatif." },
      { q: "« Situez le contexte historique »", choix: ["Évoquer l'ambiance générale et les événements dont découle le fait étudié", "Dire ce qui s'est passé après", "Donner la nature"], pourquoi: "Tableau récapitulatif." },
      { q: "« Présentez le document »", choix: ["Parler de l'auteur, de la nature, de l'origine, du contexte et de l'idée générale, dans un discours cohérent et soudé", "Faire une liste à tirets", "Donner seulement la date"], pourquoi: "Tableau récapitulatif." },
      { q: "« Relevez dans le texte… »", choix: ["Dire l'essentiel de l'idée de l'auteur sans recopier toute une partie du texte", "Recopier tout le paragraphe", "Donner son avis"], pourquoi: "Tableau récapitulatif." },
      { q: "« Expliquez, Commentez… »", choix: ["Éclairer des expressions ou passages, puis apporter un jugement critique", "Recopier le passage", "Donner la nature"], pourquoi: "Tableau récapitulatif." },
      { q: "« Quelles solutions… ? »", choix: ["Faire référence à son cours et à ses connaissances personnelles", "Recopier le texte", "Présenter l'auteur"], pourquoi: "Tableau récapitulatif." },
      { q: "« Quelle est la portée historique… ? »", choix: ["Relater l'événement immédiat ou lointain résultant du fait évoqué", "Évoquer les événements dont découle le fait", "Donner l'idée générale"], pourquoi: "Tableau récapitulatif." }
    ]
  },
  {
    id: "expliquer-commenter", m: "c", titre: "Expliquer, commenter ou discuter ?", consigne: "Que fait cet élève ?",
    questions: [
      ranger("« Je fais comprendre le passage en faisant ressortir les non-dits et en prouvant ce que dit l'auteur. »", "Il explique", ["Il explique", "Il commente", "Il discute"], "Non-dits et preuves : expliquer."),
      ranger("« J'explique le passage puis je relève, par un jugement raisonné, les limites des propos de l'auteur. »", "Il commente", ["Il explique", "Il commente", "Il discute"], "Expliquer + jugement sur les limites : commenter."),
      ranger("« J'examine l'opinion en étudiant le pour et le contre. »", "Il discute", ["Il explique", "Il commente", "Il discute"], "Pour et contre : discuter."),
      ranger("« Je relève les aspects pertinents et les limites d'une idée. »", "Il discute", ["Il explique", "Il commente", "Il discute"], "Aspects pertinents et limites d'une idée : discuter ou critiquer.")
    ]
  },
  {
    id: "contexte-portee", m: "c", titre: "Contexte ou portée ?", consigne: "Cela relève du contexte ou de la portée ?",
    questions: [
      ranger("Les événements dont découle le fait étudié.", "Le contexte", ["Le contexte", "La portée"], "Ce qui mène au fait : le contexte."),
      ranger("L'impact des faits rapportés sur la suite de l'histoire.", "La portée", ["Le contexte", "La portée"], "Ce qui suit le fait : la portée."),
      ranger("L'ambiance générale qui a prévalu à l'existence du fait.", "Le contexte", ["Le contexte", "La portée"], "C'est la réponse attendue pour le contexte."),
      ranger("L'événement immédiat ou lointain résultant du fait évoqué.", "La portée", ["Le contexte", "La portée"], "C'est la réponse attendue pour la portée historique.")
    ]
  },
  {
    id: "decrire-expliquer", m: "c", titre: "Décrire ou expliquer ?", consigne: "Pour un graphique : cette phrase décrit ou explique ?",
    valider: "Phrases-modèles sans chiffres ni faits réels. Le professeur pourra fournir de vrais graphiques.",
    questions: [
      ranger("« La production augmente sur toute la période. »", "Description", ["Description", "Explication"], "C'est la tendance générale : description."),
      ranger("« On observe une forte baisse à un moment précis. »", "Description", ["Description", "Explication"], "C'est une rupture : description."),
      ranger("« Cette baisse s'explique par un événement économique. »", "Explication", ["Description", "Explication"], "On explique par un événement : explication."),
      ranger("« Je regarde la ligne totale du tableau. »", "Description", ["Description", "Explication"], "La ligne totale donne la tendance générale : description.")
    ]
  },
  {
    id: "vrai-faux-c", m: "c", titre: "Vrai ou faux : le commentaire", consigne: "Cette phrase est-elle vraie ou fausse ?",
    questions: [
      vf("Pour « Relevez dans le texte… », je recopie le paragraphe entier.", false, "On dit l'essentiel sans recopier toute une partie du texte."),
      vf("La question introductive peut ne porter que sur la nature du document.", true, "Elle peut porter sur un ou plusieurs éléments."),
      vf("Je présente l'auteur en racontant toute sa vie.", false, "Brièvement, seulement ce qui aide à comprendre les faits."),
      vf("La date peut être celle des événements ou celle de la parution.", true, "Le cours donne les deux."),
      vf("« Es-tu d'accord avec… ? » est une question de compréhension.", false, "C'est une question d'ouverture."),
      vf("J'espace mes réponses de deux lignes.", true, "C'est un des conseils du cours."),
      vf("Le diagramme ombrothermique fait partie des principaux graphiques.", true, "Le cours le cite.")
    ]
  }
];

/** Atelier guidé : l'élève traite un vrai sujet, écran par écran. Ce qu'il écrit reste sur son téléphone. */
export const ATELIER_HGD: EtapeAtelierHG[] = [
  { phase: "Comprendre le sujet", titre: "Recopie le sujet", consigne: "Recopie le sujet exactement, comme au brouillon.", champs: ["Le sujet"] },
  { phase: "Comprendre le sujet", titre: "Les mots clés", consigne: "Lis attentivement le sujet. Note les mots clés (nom, notion, date, mot simple…) et les mots difficiles, puis explique chacun.", champs: ["Mots clés et leur explication"] },
  { phase: "Comprendre le sujet", titre: "Reformule le sujet", consigne: "Redis le sujet avec tes mots, à partir de l'explication des mots clés.", champs: ["Le sujet reformulé"] },
  { phase: "Analyser le sujet", titre: "Ce que tu sais", consigne: "Note tout ce que tu sais sur le sujet, en vrac.", champs: ["Mes connaissances"] },
  { phase: "Analyser le sujet", titre: "La problématique", consigne: "Écris la question essentielle soulevée par le sujet.", champs: ["Ma problématique"] },
  { phase: "Analyser le sujet", titre: "Le plan détaillé", consigne: "Garde seulement les connaissances en rapport avec le problème, et classe-les par thème et sous-thème.", rappel: ["Dialectique : thèse, puis antithèse.", "Thématique : relever, trier, classer par thème.", "Chronologique : une évolution dans le temps.", "Comparatif : ressemblances, différences, contrastes."], champs: ["Type de plan choisi", "Partie 1 et ses sous-parties", "Partie 2 et ses sous-parties", "Partie 3 (si besoin)"] },
  { phase: "Rédiger", titre: "L'introduction", consigne: "Rédige entièrement ton introduction au brouillon.", rappel: ["Situe le sujet dans le temps et/ou l'espace ; précise le sens des mots et les bornes chronologiques.", "Amène le sujet : ta présentation conduit à la problématique."], champs: ["Présentation du sujet", "Problématique", "Annonce du plan"] },
  { phase: "Rédiger", titre: "La conclusion", consigne: "Rédige entièrement ta conclusion au brouillon.", champs: ["Bilan", "Réponse à la problématique", "Ouverture"] },
  { phase: "Rédiger", titre: "Le développement, sur ta copie", consigne: "Rédige le développement directement sur ta copie, à partir du plan détaillé.", rappel: ["Chaque partie : phrase introductive, sous-parties en paragraphes argumentés, transition.", "Saute 2 lignes entre l'introduction, le développement et la conclusion, 1 ligne entre les parties du développement.", "Aère ton texte et relie les parties par des phrases de transition."], champs: [] }
];

export const ATELIER_HGC: EtapeAtelierHG[] = [
  { phase: "Lire", titre: "Lis tout, plusieurs fois", consigne: "Lis le document attentivement, plusieurs fois, et toutes les questions : leur ordre peut t'orienter. Numérote le texte et souligne les mots importants.", champs: [] },
  { phase: "Lire", titre: "Le type de chaque question", consigne: "Pour chaque question, note si elle est introductive, de compréhension ou d'ouverture.", rappel: ["Introductive : présenter le document.", "Compréhension : relever, expliquer, commenter, discuter.", "Ouverture : portée, intérêt, ton avis."], champs: ["Mes questions et leur type"] },
  { phase: "Répondre", titre: "La question introductive", consigne: "Donne seulement les éléments demandés : nature, origine, destinataire, date, auteur, contexte historique, idée générale.", rappel: ["« Présentez le document » : un discours cohérent et soudé, pas une liste.", "L'auteur : brièvement, ce qui aide à comprendre les faits."], champs: ["Ma réponse"] },
  { phase: "Répondre", titre: "Les questions de compréhension", consigne: "Réponds dans l'ordre, avec précision et concision. Explique les termes techniques et les allusions historiques ou géographiques.", rappel: ["Relever : l'essentiel, sans recopier toute une partie du texte.", "Expliquer : les non-dits et les preuves.", "Commenter : expliquer, puis un jugement raisonné sur les limites.", "Discuter : le pour et le contre."], champs: ["Question 2", "Question 3", "Question 4"] },
  { phase: "Répondre", titre: "La question d'ouverture", consigne: "Montre l'intérêt et l'apport du document.", rappel: ["Portée : l'impact des faits sur la suite de l'histoire.", "Intérêt : la position que le document permet de prendre.", "« Quelles solutions… ? » : ton cours et tes connaissances personnelles."], champs: ["Ma réponse"] },
  { phase: "Si c'est un graphique", titre: "Graphique ou tableau", consigne: "D'abord la description, ensuite l'explication.", rappel: ["Description : l'ampleur, la tendance générale, les ruptures. Pour un tableau, la tendance générale est sur la ligne totale.", "Explication : par des événements historiques, géographiques, économiques…"], champs: ["Description", "Explication"] },
  { phase: "Relire", titre: "Relis ta copie", consigne: "Vérifie ta copie avant de la rendre.", rappel: ["Les réponses sont dans l'ordre et numérotées.", "Elles sont rédigées entièrement, avec des mots de liaison.", "Deux lignes entre chaque réponse."], champs: [] }
];

/** Outils : fiches mémo, vérification de la copie, erreurs fréquentes, glossaire. */
export const FICHES_HG: Record<"d" | "c", { titre: string; lignes: [string, string][] }[]> = {
  d: [{
    titre: "La dissertation en une page",
    lignes: [
      ["Définition", "Exercice rédigé : organiser avec méthode des connaissances sur un sujet."],
      ["Introduction", "Présentation du sujet (et l'amener), problématique, annonce du plan."],
      ["Développement", "2 ou 3 parties ; chacune : phrase introductive, sous-parties en paragraphes argumentés, transition."],
      ["Conclusion", "Bilan, réponse à la problématique, ouverture."],
      ["Plans", "Dialectique, thématique, chronologique, comparatif. Pas de plan passe-partout."],
      ["Démarche", "Comprendre (recopier, lire, mots clés, reformuler), analyser (connaissances, problématique, plan détaillé, plan), rédiger."],
      ["Copie", "2 lignes entre les grandes parties, 1 ligne entre les parties du développement."]
    ]
  }],
  c: [{
    titre: "Le commentaire de document en une page",
    lignes: [
      ["Définition", "Exercice dirigé : exploiter un document pour l'expliquer ou l'éclairer."],
      ["Question introductive", "Nature, origine, destinataire, date, auteur, contexte historique, idée générale (un ou plusieurs)."],
      ["Compréhension", "Relever, expliquer, commenter, discuter."],
      ["Ouverture", "Portée (l'impact sur la suite de l'histoire) et intérêt (la position dans le débat)."],
      ["Graphiques", "Description (ampleur, tendance, ruptures ; ligne totale), puis explication."]
    ]
  }, {
    titre: "Les 8 conseils",
    lignes: [
      ["1", "Numéroter le texte."], ["2", "Lire plusieurs fois, questions comprises."], ["3", "Souligner les mots importants."],
      ["4", "Répondre dans l'ordre."], ["5", "Être précis et concis, expliquer les termes techniques et les allusions."],
      ["6", "Rédiger entièrement, avec des mots de liaison."], ["7", "Espacer les réponses de deux lignes."], ["8", "Écrire le numéro de la question avant la réponse."]
    ]
  }]
};

export const VERIFIER_HG: Record<"d" | "c", string[]> = {
  d: [
    "Mon introduction présente le sujet (temps et/ou espace ; sens des mots ; bornes chronologiques).",
    "Ma présentation amène la problématique.",
    "J'ai écrit la problématique.",
    "J'ai annoncé mon plan.",
    "Mon développement a 2 ou 3 parties.",
    "Chaque partie a une phrase introductive, des sous-parties argumentées et une transition.",
    "Ma conclusion contient le bilan, la réponse à la problématique et une ouverture en rapport avec elle.",
    "J'ai sauté 2 lignes entre les grandes parties et 1 ligne entre les parties du développement.",
    "Mon texte est aéré et soigné."
  ],
  c: [
    "J'ai répondu aux questions dans l'ordre.",
    "J'ai écrit le numéro de chaque question avant la réponse.",
    "Pour la question introductive, j'ai donné exactement les éléments demandés.",
    "Je n'ai pas recopié de longs passages du texte.",
    "J'ai expliqué les termes techniques et les allusions historiques ou géographiques.",
    "Mes réponses sont rédigées entièrement, avec des mots de liaison.",
    "J'ai sauté 2 lignes entre les réponses.",
    "Pour un graphique ou un tableau : j'ai décrit, puis expliqué."
  ]
};

/** Erreurs fréquentes : déduites des règles du cours, à faire valider par le professeur. */
export const ERREURS_HG: Record<"d" | "c", [string, string][]> = {
  d: [
    ["Oublier la problématique", "L'introduction a 3 parties, dont la problématique."],
    ["Une présentation sans lien avec la problématique", "Il faut amener le sujet."],
    ["Un développement en 1 ou en 4 parties", "2 minimum, 3 maximum."],
    ["Passer d'une partie à l'autre sans transition", "Chaque partie se termine par une transition."],
    ["Une conclusion sans réponse à la problématique", "La conclusion répond à la problématique."],
    ["Une ouverture sans rapport avec le sujet", "L'ouverture est en rapport avec la problématique."],
    ["Toujours le même plan", "Le plan dépend du sujet."],
    ["Tout rédiger au brouillon", "Au brouillon : l'introduction et la conclusion seulement."],
    ["Une copie serrée", "2 lignes, 1 ligne ; un texte aéré."]
  ],
  c: [
    ["« Relevez » : recopier tout un paragraphe", "Dire l'essentiel sans recopier toute une partie."],
    ["Raconter toute la vie de l'auteur", "Brièvement, ce qui aide à comprendre les faits."],
    ["Confondre contexte et portée", "Contexte : avant. Portée : après."],
    ["Commenter sans jugement", "Commenter = expliquer + jugement raisonné."],
    ["Répondre dans le désordre, sans numéros", "Dans l'ordre, le numéro avant chaque réponse."],
    ["Graphique : expliquer sans décrire", "D'abord la description, ensuite l'explication."]
  ]
};

export const GLOSSAIRE_HG: [string, string][] = [
  ["Amener le sujet", "Établir une relation entre la présentation du sujet et la problématique."],
  ["Annonce du plan", "Présentation des principales idées autour desquelles le développement est organisé."],
  ["Antithèse", "2e partie du plan dialectique : s'opposer à la thèse de l'auteur."],
  ["Bilan", "Rappel des points forts de la démonstration, dans la conclusion."],
  ["Commentaire de document", "Exercice dirigé : exploiter un document pour l'expliquer ou l'éclairer."],
  ["Commenter", "Expliquer un passage, puis relever par un jugement raisonné les limites des propos de l'auteur."],
  ["Contexte historique", "Les circonstances à la suite desquelles on est arrivé à l'événement du document."],
  ["Corps du devoir", "Autre nom du développement."],
  ["Description", "1re étape du commentaire de graphique : ampleur, tendance générale, ruptures."],
  ["Discuter, critiquer", "Examiner une idée : le pour et le contre, ou ses aspects pertinents et ses limites."],
  ["Dissertation", "Exercice rédigé : organiser avec méthode des connaissances sur un sujet donné."],
  ["Expliquer", "Faire comprendre un passage : faire ressortir les non-dits et prouver les affirmations de l'auteur."],
  ["Idée générale", "L'idée maîtresse du document."],
  ["Intérêt du document", "La position que le document permet de prendre dans le débat qu'il aborde."],
  ["Nature du document", "Sa catégorie : discours, récit, article de journal, lettre, carte, photo, série statistique…"],
  ["Origine", "La source : l'ouvrage dont le texte est extrait."],
  ["Ouverture", "Élargissement de la réflexion en rapport avec la problématique."],
  ["Plan détaillé", "Les connaissances retenues, classées par thème et sous-thème."],
  ["Portée du document", "L'impact des faits rapportés sur la suite de l'histoire."],
  ["Problématique", "La question essentielle soulevée par le sujet."],
  ["Transition", "Conclusion partielle et ouverture sur la partie suivante."]
];
