import type { BlocFormation, EtapeFormation, QuestionFormation } from "./formation";
import type { LeconHG, MethodeHG } from "./hg-types";
import { LECONS_HGD } from "./hg-dissertation";
import { LECONS_HGC } from "./hg-commentaire";
import { EXERCICES_HG } from "./hg";

// Formations de l'histoire-géographie : chaque étape reprend une ou plusieurs leçons (Comprendre),
// leurs quiz et des exercices de méthode (S'entraîner), puis un petit défi rédigé sur un sujet du cours de l'élève.
// Pas d'exemples : ils viendront des sujets corrigés fournis par le professeur.

interface DefEtape {
  id: string; titre: string; court: string;
  lecons: string[];
  /** Exercices : identifiant, et numéros des questions (toutes si absent). */
  ex?: [string, number[]?][];
  defi: { consigne: string; grille: string[] };
  bilan: { appris: string; importance: string };
}

const SUJET_CLASSE = "Prends un sujet de dissertation donné en classe ou dans ton manuel.";
const DOC_CLASSE = "Prends un document étudié en classe ou dans ton manuel, avec ses questions.";

function construire(m: MethodeHG, defs: DefEtape[]): EtapeFormation[] {
  const lecons = m === "d" ? LECONS_HGD : LECONS_HGC;
  return defs.map((d, i) => {
    const ls = d.lecons.map(id => lecons.find(l => l.id === id)).filter(Boolean) as LeconHG[];
    const explication: BlocFormation[] = ls.flatMap(l => [
      ...(ls.length > 1 ? [{ h: l.titre }] : []),
      ...l.blocs.filter((b): b is BlocFormation => !("valider" in b) && !("completer" in b))
    ]);
    const questions: QuestionFormation[] = [
      ...ls.flatMap(l => l.quiz.map(q => ({ ...q, indice: q.indice ?? `Relis la leçon « ${l.titre} ».` }))),
      ...(d.ex ?? []).flatMap(([id, nums]) => {
        const e = EXERCICES_HG.find(x => x.id === id && x.m === m);
        if (!e) return [];
        const qs = nums ? nums.map(n => e.questions[n]).filter(Boolean) : e.questions;
        // Une phrase à classer devient le « sujet » de la question, et la consigne de l'exercice sa question.
        return qs.map(q => q.choix.length <= 4 && q.choix.every(c => c.length < 40) && !q.q.endsWith("?") && !q.q.endsWith(":")
          ? { ...q, sujet: q.q, q: e.consigne, indice: q.indice ?? e.consigne }
          : { ...q, indice: q.indice ?? e.consigne });
      })
    ];
    return {
      id: d.id, num: i + 1, titre: d.titre, court: d.court, gratuite: true,
      contenu: { explication, exemples: [], questions, defi: { consigne: d.defi.consigne, sujets: [], grille: d.defi.grille, textes: [{ texte: m === "d" ? SUJET_CLASSE : DOC_CLASSE, source: "Défi de méthode" }] }, bilan: d.bilan }
    };
  });
}

const DEFS_D: DefEtape[] = [
  { id: "exercice", titre: "Connaître l'exercice", court: "Ce qu'est la dissertation et ses trois parties", lecons: ["definition", "trois-parties"], ex: [["ranger-parties"]],
    defi: { consigne: "Écris en deux ou trois phrases ce qu'est une dissertation, ce qu'elle mesure, et ses trois grandes parties.", grille: ["J'ai dit que c'est un exercice rédigé qui organise des connaissances", "J'ai cité les trois grandes parties dans l'ordre"] },
    bilan: { appris: "La dissertation organise avec méthode tes connaissances, en trois parties : introduction, développement, conclusion.", importance: "Tout le reste de la méthode s'accroche à ces trois parties." } },
  { id: "comprendre", titre: "Comprendre le sujet", court: "Mots clés et reformulation", lecons: ["comprendre-sujet"], ex: [["ordre", [3, 4]], ["vrai-faux-d", [7]], ["erreur", [4]]],
    defi: { consigne: `${SUJET_CLASSE} Note ses mots clés, explique-les, puis reformule le sujet.`, grille: ["J'ai souligné les noms, notions, dates et mots difficiles", "J'ai expliqué chaque mot clé", "Ma reformulation part de ces explications"] },
    bilan: { appris: "Tu recopies, lis, soulignes et expliques les mots clés, puis tu reformules le sujet.", importance: "Un sujet mal compris donne une copie hors sujet, même avec de bonnes connaissances." } },
  { id: "problematique", titre: "La problématique", court: "La question essentielle du sujet", lecons: ["problematique", "amener"], ex: [["erreur", [0, 1]]],
    defi: { consigne: `${SUJET_CLASSE} Écris sa problématique : la question essentielle qu'il soulève.`, grille: ["Ma problématique est la question essentielle du sujet", "Ma conclusion pourra y répondre"] },
    bilan: { appris: "La problématique est la question essentielle soulevée par le sujet ; la présentation l'amène et la conclusion y répond.", importance: "C'est le fil de toute ta dissertation." } },
  { id: "plans", titre: "Choisir le plan", court: "Dialectique, thématique, chronologique, comparatif", lecons: ["choisir-plan", "plan-dialectique", "plan-thematique", "plan-chronologique", "plan-comparatif"], ex: [["associer-plans"], ["quel-plan-sujet"], ["ordre", [6]], ["vrai-faux-d", [3, 8]]],
    defi: { consigne: `${SUJET_CLASSE} Dis quel plan tu choisis et explique pourquoi en une ou deux phrases.`, grille: ["J'ai nommé un des quatre plans du cours", "J'ai justifié mon choix à partir du sujet"] },
    bilan: { appris: "Quatre plans possibles, et aucun plan passe-partout : le plan dépend du sujet.", importance: "Le bon plan rend ta démonstration claire pour le correcteur." } },
  { id: "plan-detaille", titre: "Le plan détaillé", court: "Trier et classer ses connaissances", lecons: ["analyser-sujet"], ex: [["ordre", [5]]],
    defi: { consigne: `${SUJET_CLASSE} Fais son plan détaillé : les parties, et sous chacune les connaissances classées par sous-thème.`, grille: ["Je n'ai gardé que les connaissances en rapport avec le problème", "Elles sont classées par thème et sous-thème", "J'ai 2 ou 3 parties"] },
    bilan: { appris: "Tu mobilises tes connaissances, gardes celles qui servent au problème et les classes par thème et sous-thème.", importance: "Le développement se rédige directement à partir de ce plan détaillé." } },
  { id: "introduction", titre: "Rédiger l'introduction", court: "Présentation, problématique, annonce du plan", lecons: ["intro-presentation", "annonce-plan"], ex: [["ordre", [0]], ["vrai-faux-d", [2]]],
    defi: { consigne: `${SUJET_CLASSE} Rédige son introduction complète.`, grille: ["J'ai situé le sujet dans le temps et/ou l'espace", "J'ai précisé le sens des mots et les bornes chronologiques", "Ma présentation amène la problématique", "J'ai annoncé le plan"] },
    bilan: { appris: "L'introduction présente le sujet, pose la problématique et annonce le plan.", importance: "C'est la première chose que lit le correcteur." } },
  { id: "developpement", titre: "Rédiger le développement", court: "Phrase introductive, sous-parties, transition", lecons: ["developpement", "sous-parties"], ex: [["ordre", [2]], ["erreur", [2, 3]], ["vrai-faux-d", [0, 5, 9]]],
    defi: { consigne: `${SUJET_CLASSE} Rédige une partie de son développement : la phrase introductive, une sous-partie et la transition.`, grille: ["Ma phrase introductive annonce l'idée de la partie", "Ma sous-partie est un paragraphe argumenté", "Ma transition conclut la partie et ouvre la suivante"] },
    bilan: { appris: "Chaque partie a une phrase introductive, des sous-parties en paragraphes argumentés et une transition.", importance: "C'est le cœur de ta démonstration." } },
  { id: "conclusion", titre: "Rédiger la conclusion", court: "Bilan, réponse, ouverture", lecons: ["conclusion"], ex: [["ordre", [1]], ["erreur", [1]], ["vrai-faux-d", [6]]],
    defi: { consigne: `${SUJET_CLASSE} Rédige sa conclusion.`, grille: ["J'ai fait le bilan", "J'ai répondu à la problématique", "Mon ouverture est en rapport avec la problématique"] },
    bilan: { appris: "La conclusion fait le bilan, répond à la problématique et ouvre la réflexion.", importance: "C'est la dernière impression que garde le correcteur." } },
  { id: "rediger", titre: "Rédiger et présenter la copie", court: "Brouillon, copie, lignes sautées", lecons: ["rediger", "copie"], ex: [["vrai-faux-d", [1, 4]]],
    defi: { consigne: "Écris ce que tu rédiges au brouillon, ce que tu rédiges directement sur la copie, et combien de lignes tu sautes où.", grille: ["Introduction et conclusion au brouillon", "Développement directement sur la copie", "2 lignes entre les grandes parties, 1 entre les parties du développement"] },
    bilan: { appris: "Au brouillon : introduction et conclusion. Sur la copie : le développement, aéré, avec des transitions.", importance: "Une copie claire et aérée se lit et se corrige mieux." } },
  { id: "epreuve", titre: "L'épreuve complète", court: "Toute la méthode, d'un bout à l'autre", lecons: [], ex: [["vrai-faux-d"], ["erreur"], ["ordre", [3]]],
    defi: { consigne: `${SUJET_CLASSE} Traite-le en entier : compréhension, analyse, introduction, développement, conclusion.`, grille: ["J'ai suivi les trois phases", "Mon introduction et ma conclusion sont complètes", "Mon développement a 2 ou 3 parties avec transitions", "J'ai sauté les lignes demandées"] },
    bilan: { appris: "Tu sais traiter une dissertation d'histoire-géographie du sujet à la conclusion.", importance: "C'est exactement ce qu'on te demandera le jour de l'examen." } }
];
export const ETAPES_HGD = construire("d", DEFS_D);


const DEFS_C: DefEtape[] = [
  { id: "exercice", titre: "Connaître l'exercice", court: "Un exercice dirigé, trois types de questions", lecons: ["definition", "trois-questions"], ex: [["famille", [0, 4, 8]]],
    defi: { consigne: "Écris ce qu'est le commentaire de document et nomme les trois types de questions avec leur rôle.", grille: ["J'ai dit que c'est un exercice dirigé", "J'ai nommé les trois types de questions", "J'ai donné le rôle de chacune"] },
    bilan: { appris: "Le commentaire exploite un document grâce à trois types de questions : introductive, de compréhension, d'ouverture.", importance: "Reconnaître le type de question, c'est savoir quoi répondre." } },
  { id: "presentation-1", titre: "Nature, origine, destinataire, date", court: "Les premiers éléments de la présentation", lecons: ["sept-elements", "nature", "origine", "destinataire-date"], ex: [["element", [0, 1, 2, 3]], ["vrai-faux-c", [1, 3]]],
    defi: { consigne: `${DOC_CLASSE} Donne sa nature, son origine, son destinataire et sa date.`, grille: ["J'ai trouvé la nature avec la source et le style", "J'ai donné l'origine (la source)", "J'ai précisé de quelle date il s'agit"] },
    bilan: { appris: "Tu sais donner la nature, l'origine, le destinataire et la date d'un document.", importance: "Ce sont des points faciles à gagner à la question introductive." } },
  { id: "presentation-2", titre: "Auteur, contexte, idée générale", court: "La suite de la présentation", lecons: ["auteur", "contexte", "idee-generale"], ex: [["element", [4, 5, 6]], ["contexte-portee", [0, 2]], ["vrai-faux-c", [2]]],
    defi: { consigne: `${DOC_CLASSE} Présente brièvement son auteur, situe le contexte historique et dégage l'idée générale.`, grille: ["Mon auteur est présenté brièvement, avec ce qui aide à comprendre", "Mon contexte dit ce qui a mené au fait étudié", "Mon idée générale dit ce dont parle le document"] },
    bilan: { appris: "L'auteur brièvement, le contexte (ce qui mène au fait) et l'idée générale (ce dont parle le document).", importance: "Ces trois éléments montrent que tu as compris le document." } },
  { id: "presenter", titre: "Présenter le document", court: "Un discours cohérent et soudé", lecons: ["presenter"], ex: [["consigne-reponse", [0, 1, 2, 3]]],
    defi: { consigne: `${DOC_CLASSE} Rédige sa présentation en un seul paragraphe suivi.`, grille: ["J'ai parlé de l'auteur, de la nature, de l'origine, du contexte et de l'idée générale", "C'est un paragraphe suivi, pas une liste"] },
    bilan: { appris: "« Présentez le document » demande tous les éléments dans un paragraphe suivi.", importance: "C'est souvent la première question du sujet." } },
  { id: "relever-expliquer", titre: "Relever et expliquer", court: "L'essentiel, les non-dits, les preuves", lecons: ["relever", "expliquer"], ex: [["consigne-reponse", [4]], ["expliquer-commenter", [0]], ["vrai-faux-c", [0]]],
    defi: { consigne: `${DOC_CLASSE} Réponds à une question « Relevez… » ou « Expliquez… ».`, grille: ["Je n'ai pas recopié toute une partie du texte", "J'ai fait ressortir les non-dits", "J'ai apporté des preuves"] },
    bilan: { appris: "Relever, c'est dire l'essentiel ; expliquer, c'est faire ressortir les non-dits et prouver.", importance: "Ce sont les questions les plus fréquentes du commentaire." } },
  { id: "commenter-discuter", titre: "Commenter et discuter", court: "Le jugement raisonné, le pour et le contre", lecons: ["commenter", "discuter"], ex: [["expliquer-commenter", [1, 2, 3]], ["consigne-reponse", [5]]],
    defi: { consigne: `${DOC_CLASSE} Commente un passage : explique-le, puis relève les limites des propos de l'auteur.`, grille: ["J'ai d'abord expliqué", "J'ai donné un jugement raisonné sur les limites"] },
    bilan: { appris: "Commenter, c'est expliquer puis juger les limites ; discuter, c'est peser le pour et le contre.", importance: "Ces questions évaluent ton sens critique." } },
  { id: "ouverture", titre: "La question d'ouverture", court: "Portée et intérêt du document", lecons: ["portee-interet", "tableau"], ex: [["famille"], ["consigne-reponse", [6, 7]], ["contexte-portee", [1, 3]], ["vrai-faux-c", [4]]],
    defi: { consigne: `${DOC_CLASSE} Réponds à sa question d'ouverture (portée, solutions, ou ton avis).`, grille: ["J'ai reconnu une question d'ouverture", "J'ai montré la portée ou l'intérêt du document", "Je me suis appuyé sur mon cours et mes connaissances"] },
    bilan: { appris: "La portée, c'est l'impact sur la suite de l'histoire ; l'intérêt, c'est la position que le document permet de prendre.", importance: "La question d'ouverture conclut ton commentaire." } },
  { id: "graphiques", titre: "Graphiques et tableaux", court: "Décrire, puis expliquer", lecons: ["graphiques", "description", "ligne-total", "explication"], ex: [["decrire-expliquer"], ["vrai-faux-c", [6]]],
    defi: { consigne: "Prends un graphique ou un tableau de ton manuel. Décris-le (ampleur, tendance générale, ruptures), puis explique-le.", grille: ["J'ai décrit avant d'expliquer", "J'ai donné la tendance générale (ligne totale pour un tableau)", "J'ai relevé les ruptures"] },
    bilan: { appris: "Un graphique se commente en deux temps : la description, puis l'explication.", importance: "Les graphiques reviennent souvent, surtout en géographie." } },
  { id: "copie", titre: "Réussir sa copie", court: "Les 8 conseils", lecons: ["conseils"], ex: [["vrai-faux-c", [5]]],
    defi: { consigne: "Sans regarder la leçon, écris les 8 conseils pour réussir le commentaire de document.", grille: ["J'en ai retrouvé au moins 6", "J'ai pensé à l'ordre des questions"] },
    bilan: { appris: "Numéroter, lire, souligner, répondre dans l'ordre, être précis, rédiger, espacer, numéroter les réponses.", importance: "Une copie bien présentée met le correcteur de ton côté." } },
  { id: "epreuve", titre: "L'épreuve complète", court: "Un document, toutes ses questions", lecons: [], ex: [["famille", [1, 5, 10]], ["vrai-faux-c"], ["contexte-portee"], ["expliquer-commenter"]],
    defi: { consigne: `${DOC_CLASSE} Réponds à toutes les questions, dans l'ordre.`, grille: ["Mes réponses sont dans l'ordre et numérotées", "Elles sont rédigées entièrement", "J'ai sauté deux lignes entre les réponses"] },
    bilan: { appris: "Tu sais traiter un commentaire de document de la première à la dernière question.", importance: "C'est exactement ce qu'on te demandera le jour de l'examen." } }
];
export const ETAPES_HGC = construire("c", DEFS_C);


/** Les leçons de chaque étape, pour la page Apprendre (une leçon reste lisible seule depuis son étape). */
export const LECONS_PAR_ETAPE: Record<MethodeHG, Record<string, string[]>> = {
  d: Object.fromEntries(DEFS_D.map(d => [d.id, d.lecons])),
  c: Object.fromEntries(DEFS_C.map(d => [d.id, d.lecons]))
};
