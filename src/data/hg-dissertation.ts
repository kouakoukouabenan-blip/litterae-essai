import type { LeconHG } from "./hg-types";

// La dissertation en histoire-géographie : 18 leçons tirées de la partie I du document du professeur.

export const PARTIES_HGD = [
  { id: "structure", titre: "La structure de la dissertation" },
  { id: "plans", titre: "Les plans" },
  { id: "demarche", titre: "La démarche en trois phases" }
];

export const LECONS_HGD: LeconHG[] = [
  {
    id: "definition", m: "d", partie: "structure", source: "Introduction et I", titre: "Qu'est-ce qu'une dissertation en histoire-géographie ?",
    essentiel: "Organiser ce que tu sais pour répondre à une question.",
    blocs: [
      { p: "À partir de la seconde, on t'évalue en histoire-géographie surtout de deux façons : **la dissertation** et **le commentaire de document**. Chacune a sa propre démarche : on ne les traite pas de la même manière." },
      { p: "Dans une dissertation, on ne te demande pas de réciter ta leçon. On te demande d'**organiser tes connaissances avec méthode** pour traiter un sujet. Le correcteur regarde surtout ta **capacité à réfléchir** et à **construire ta pensée**." },
      { h: "Trois choses pour la réussir" },
      { liste: ["**bien connaître tes leçons** : c'est la matière de ta copie ;", "avoir **une bonne culture générale** ;", "**savoir rédiger** : présenter tes idées dans un ordre clair."] },
      { regle: "Connaître ses leçons ne suffit pas : il faut aussi les organiser et bien les rédiger." }
    ],
    quiz: [
      { q: "La dissertation consiste à :", choix: ["Organiser avec méthode des connaissances sur un sujet", "Recopier sa leçon", "Répondre à des questions sur un document"], pourquoi: "C'est la définition du cours. Répondre à des questions sur un document, c'est le commentaire de document." },
      { q: "Que mesure la dissertation ?", choix: ["La capacité de réflexion et de construction de la pensée", "La vitesse d'écriture", "La beauté de l'écriture à la main"], pourquoi: "Le cours dit : elle mesure « la capacité de réflexion et de construction de la pensée »." },
      { q: "Lequel n'est PAS cité comme nécessaire pour réussir la dissertation ?", choix: ["Un dictionnaire", "La connaissance des leçons", "La culture générale", "La technique de rédaction"], pourquoi: "Le cours cite les leçons, la culture générale et la technique de rédaction." }
    ]
  },
  {
    id: "trois-parties", m: "d", partie: "structure", source: "I-1", titre: "Les trois grandes parties",
    essentiel: "Introduction, développement, conclusion.",
    blocs: [
      { p: "Toute dissertation se construit en **trois grandes parties**, toujours dans le même ordre :" },
      { etapes: [["L'introduction", "Tu présentes le sujet et la question à laquelle tu vas répondre."], ["Le développement", "On l'appelle aussi **le corps du devoir** : c'est là que tu démontres."], ["La conclusion", "Tu fais le point et tu réponds à la question posée."]] },
      { regle: "I – D – C : Introduction, Développement, Conclusion." },
      { valider: "Le moyen de retenir « I – D – C » est un ajout." }
    ],
    quiz: [
      { q: "Combien de grandes parties compte une dissertation ?", choix: ["3", "2", "4"], pourquoi: "Introduction, développement, conclusion." },
      { q: "Quel autre nom donne-t-on au développement ?", choix: ["Le corps du devoir", "Le plan", "La problématique"], pourquoi: "Le cours dit « le développement ou corps du devoir »." },
      { q: "Quel est le bon ordre ?", choix: ["Introduction, développement, conclusion", "Développement, introduction, conclusion", "Introduction, conclusion, développement"], pourquoi: "On présente, on démontre, puis on conclut." }
    ]
  },
  {
    id: "intro-presentation", m: "d", partie: "structure", source: "I-1-a", titre: "L'introduction (1) : présenter le sujet",
    essentiel: "Situer le sujet, puis montrer que tu l'as compris.",
    blocs: [
      { p: "L'introduction est **le point de départ de ta réflexion**. Elle se fait en **trois temps** : tu présentes le sujet, tu poses la problématique, puis tu annonces ton plan. Commençons par la présentation." },
      { h: "D'abord, situe le sujet" },
      { p: "Place le sujet **dans le temps et/ou dans l'espace**. En **histoire**, cela veut dire donner son **contexte historique**. En **géographie**, mets surtout en avant le **cadre spatial** : de quel espace parle-t-on ?" },
      { h: "Ensuite, montre que tu l'as compris" },
      { p: "Explique **le sens des mots importants** du sujet, et précise **les bornes chronologiques** : les dates de début et de fin que tu as retenues, et pourquoi." },
      { regle: "Situer le sujet (temps et/ou espace), puis montrer que tu l'as compris (sens des mots, bornes chronologiques)." },
      { valider: "« Les dates de début et de fin que tu as retenues, et pourquoi » explique « le choix des bornes chronologiques »." },
      { completer: "Un exemple de présentation du sujet rédigée, sur un vrai sujet." }
    ],
    quiz: [
      { q: "En histoire, « situer le sujet » revient surtout à :", choix: ["Donner son contexte historique", "Décrire un paysage", "Annoncer le plan"], pourquoi: "En histoire, situer le sujet, c'est donner son contexte historique." },
      { q: "En géographie, sur quoi insistes-tu pour situer le sujet ?", choix: ["Le cadre spatial", "La date de naissance des auteurs", "La conclusion"], pourquoi: "En géographie, il faut insister sur le cadre spatial." },
      { q: "Pour montrer que tu as compris le sujet, tu précises :", choix: ["Le sens de certains termes et le choix des bornes chronologiques", "Ton avis personnel", "Le nombre de pages de ta copie"], pourquoi: "Le cours demande le sens de certains termes et le choix des bornes chronologiques." }
    ]
  },
  {
    id: "amener", m: "d", partie: "structure", source: "NB de I-1-a", titre: "L'introduction (2) : amener le sujet",
    essentiel: "Ta présentation doit conduire tout naturellement à ta question.",
    blocs: [
      { p: "Ta présentation ne doit pas rester isolée. Elle doit **préparer la problématique** que tu poses juste après : c'est ce qu'on appelle **amener le sujet**." },
      { p: "Concrètement, la fin de ta présentation fait le lien avec ta question. Le correcteur doit sentir que la problématique arrive naturellement, et non par surprise." },
      { regle: "Amener le sujet, c'est relier la présentation à la problématique." }
    ],
    quiz: [
      { q: "« Amener le sujet », c'est :", choix: ["Établir une relation entre la présentation et la problématique", "Recopier le sujet", "Annoncer les parties"], pourquoi: "C'est la définition donnée dans le NB du cours." },
      { q: "La présentation du sujet et la problématique doivent-elles être liées ?", choix: ["Oui, la présentation amène la problématique", "Non, ce sont deux blocs séparés"], pourquoi: "Le cours demande d'établir une relation entre elles." },
      { q: "Juste après la présentation du sujet, on trouve :", choix: ["La problématique", "La conclusion", "La première partie du développement"], pourquoi: "La problématique est la 2e partie de l'introduction." }
    ]
  },
  {
    id: "problematique", m: "d", partie: "structure", source: "I-1-a et I-3-b", titre: "L'introduction (3) : la problématique",
    essentiel: "La question essentielle que pose le sujet.",
    blocs: [
      { p: "Après la présentation vient **la problématique**. C'est **la question essentielle que soulève le sujet** : le problème qu'il te demande de résoudre." },
      { p: "Pour la trouver, demande-toi : « Au fond, quel est le problème posé ici ? » Toute ta dissertation sert à y répondre, et ta conclusion donnera **la réponse**." },
      { regle: "La problématique est LA question du sujet. La conclusion y répond." },
      { valider: "Faut-il l'écrire sous forme de question ? Une ou plusieurs questions ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "La problématique est :", choix: ["La question essentielle soulevée par le sujet", "Un résumé de la leçon", "La liste des parties"], pourquoi: "C'est la définition du cours." },
      { q: "Dans l'introduction, la problématique est la :", choix: ["2e partie", "1re partie", "3e partie"], pourquoi: "Présentation du sujet, problématique, annonce du plan." },
      { q: "Où répond-on à la problématique ?", choix: ["Dans la conclusion", "Dans l'introduction", "Nulle part"], pourquoi: "La conclusion contient « la réponse à la problématique posée dans l'introduction »." }
    ]
  },
  {
    id: "annonce-plan", m: "d", partie: "structure", source: "I-1-a", titre: "L'introduction (4) : l'annonce du plan",
    essentiel: "Dire au correcteur par où tu vas passer.",
    blocs: [
      { p: "L'introduction se termine par **l'annonce du plan**. Le plan, c'est **le chemin que tu vas suivre pour répondre à la problématique**." },
      { p: "Annoncer le plan, c'est donner en quelques mots **les grandes idées** de ton développement. Ainsi, le correcteur sait d'avance où tu l'emmènes." },
      { regle: "L'introduction : présentation du sujet, puis problématique, puis annonce du plan." }
    ],
    quiz: [
      { q: "À quoi sert le plan ?", choix: ["À montrer la démarche pour répondre à la problématique", "À décorer la copie", "À donner la date du sujet"], pourquoi: "Le plan montre la démarche à suivre pour répondre à la problématique." },
      { q: "Que contient l'annonce du plan ?", choix: ["Les principales idées du développement", "Tous les exemples", "La réponse finale"], pourquoi: "On annonce les principales idées autour desquelles le développement sera organisé." },
      { q: "Quel est le bon ordre de l'introduction ?", choix: ["Présentation du sujet, problématique, annonce du plan", "Problématique, annonce du plan, présentation du sujet", "Annonce du plan, présentation du sujet, problématique"], pourquoi: "C'est l'ordre donné par le cours." }
    ]
  },
  {
    id: "developpement", m: "d", partie: "structure", source: "I-1-b", titre: "Le développement : 2 ou 3 parties",
    essentiel: "Deux ou trois parties, chacune bien construite.",
    blocs: [
      { p: "Le développement, ou **corps du devoir**, compte **deux ou trois parties**, jamais moins, jamais plus. Chacune correspond à une **grande idée de ton plan**." },
      { h: "Chaque partie se construit ainsi" },
      { etapes: [
        ["Une phrase introductive", "Elle annonce l'idée de la partie."],
        ["Des sous-parties", "Elles expliquent et développent cette idée."],
        ["Une transition", "Elle **résume ce que tu viens de montrer** (conclusion partielle) et **annonce la partie suivante**."]
      ] },
      { regle: "Chaque partie : phrase introductive, sous-parties, transition." },
      { completer: "Un exemple de transition rédigée." }
    ],
    quiz: [
      { q: "Combien de parties peut compter le développement ?", choix: ["2 ou 3", "1 ou 2", "3 à 5"], pourquoi: "« Deux parties minimum ou trois parties maximum »." },
      { q: "Par quoi commence chaque partie du développement ?", choix: ["Une phrase introductive", "Une conclusion", "Une date"], pourquoi: "Chaque partie comporte d'abord une phrase introductive." },
      { q: "La transition contient :", choix: ["Une conclusion partielle et une ouverture sur la partie suivante", "La problématique recopiée", "Le plan de toute la dissertation"], pourquoi: "C'est la définition de la transition dans le cours." }
    ]
  },
  {
    id: "sous-parties", m: "d", partie: "structure", source: "I-1-b", titre: "Les sous-parties : des paragraphes argumentés",
    essentiel: "Chaque sous-partie est un vrai paragraphe qui explique.",
    blocs: [
      { p: "Les sous-parties servent à **expliquer l'idée** annoncée dans la phrase introductive. Chacune est rédigée sous forme de **paragraphes argumentés** : des phrases complètes qui expliquent et justifient." },
      { p: "Une sous-partie peut développer **une seule idée ou plusieurs**." },
      { regle: "Des paragraphes qui expliquent et argumentent, pas une liste." },
      { valider: "« Pas une liste » est une déduction de « paragraphes argumentés »." }
    ],
    quiz: [
      { q: "Sous quelle forme se présente une sous-partie ?", choix: ["Des paragraphes argumentés", "Un tableau", "Une liste de dates"], pourquoi: "Le cours dit « sous forme de paragraphes argumentés »." },
      { q: "Une sous-partie peut-elle aborder plusieurs idées ?", choix: ["Oui, une ou plusieurs", "Non, une seule"], pourquoi: "Elle « peut aborder une ou plusieurs idées »." },
      { q: "À quoi servent les sous-parties ?", choix: ["À expliquer l'idée de la phrase introductive", "À annoncer le plan", "À conclure le devoir"], pourquoi: "Elles permettent d'expliquer l'idée contenue dans la phrase introductive." }
    ]
  },
  {
    id: "conclusion", m: "d", partie: "structure", source: "I-1-c", titre: "La conclusion",
    essentiel: "Faire le point, répondre, puis élargir.",
    blocs: [
      { p: "La conclusion referme ta dissertation en **trois temps** :" },
      { etapes: [
        ["Le bilan", "Tu rappelles les points forts de ta démonstration."],
        ["La réponse", "Tu réponds clairement à la problématique posée dans l'introduction."],
        ["L'ouverture", "Tu élargis la réflexion, **toujours en lien avec la problématique**."]
      ] },
      { regle: "Bilan, réponse, ouverture." },
      { completer: "Un exemple de conclusion rédigée." }
    ],
    quiz: [
      { q: "Le bilan, c'est :", choix: ["Le rappel des points forts de la démonstration", "Une nouvelle idée", "La problématique"], pourquoi: "C'est la définition du bilan dans le cours." },
      { q: "L'ouverture doit être :", choix: ["En rapport avec la problématique", "Sans lien avec le sujet", "Une question sur l'auteur"], pourquoi: "Le cours dit « en rapport avec la problématique »." },
      { q: "Quel est le bon ordre de la conclusion ?", choix: ["Bilan, réponse à la problématique, ouverture", "Ouverture, bilan, réponse", "Réponse, ouverture, bilan"], pourquoi: "C'est l'ordre du cours." }
    ]
  },
  {
    id: "copie", m: "d", partie: "structure", source: "NB de I-1-c et I-3-c", titre: "Présenter sa copie",
    essentiel: "Une copie aérée se lit mieux.",
    blocs: [
      { p: "Sur ta feuille, le correcteur doit voir d'un coup d'œil où commence et où finit chaque partie. Pour cela :" },
      { liste: ["**saute deux lignes** entre l'introduction, le développement et la conclusion ;", "**saute une ligne** entre les parties du développement."] },
      { p: "Relie tes parties par des **phrases de transition** et garde un texte **aéré**." },
      { regle: "2 lignes entre les grandes parties ; 1 ligne entre les parties du développement." }
    ],
    quiz: [
      { q: "Combien de lignes sautes-tu entre l'introduction et le développement ?", choix: ["2", "1", "3"], pourquoi: "Deux lignes entre les différentes parties de la dissertation." },
      { q: "Combien de lignes entre deux parties du développement ?", choix: ["1", "2", "Aucune"], pourquoi: "Une ligne entre les parties du développement." },
      { q: "La copie doit être :", choix: ["Aérée", "Serrée pour gagner de la place", "Écrite sans paragraphes"], pourquoi: "Le cours demande de rédiger « en aérant le texte »." }
    ]
  },
  {
    id: "choisir-plan", m: "d", partie: "plans", source: "I-2", titre: "Choisir son plan",
    essentiel: "Pas de plan passe-partout : c'est le sujet qui décide.",
    blocs: [
      { p: "Le plan, c'est **le chemin de ta réflexion** pour répondre au sujet. Il n'existe **pas de plan qui marche pour tous les sujets** : c'est toujours **le sujet qui décide**." },
      { h: "Quatre plans possibles" },
      { def: [["Dialectique", "Thèse, puis antithèse."], ["Thématique (inventaire)", "Tes connaissances classées par thème."], ["Chronologique (évolutif)", "Une évolution suivie dans le temps."], ["Comparatif", "Ressemblances et différences."]] },
      { regle: "Lis bien le sujet avant de choisir ton plan." }
    ],
    quiz: [
      { q: "Existe-t-il un plan qui marche pour tous les sujets ?", choix: ["Non, le plan dépend du sujet", "Oui, le plan dialectique", "Oui, le plan chronologique"], pourquoi: "« Il n'y a pas de plan standard ou passe-partout. »" },
      { q: "Le choix du plan dépend :", choix: ["Du sujet", "Du professeur", "De la longueur de la copie"], pourquoi: "« Le plan reste fonction du sujet. »" },
      { q: "Lequel de ces plans n'est PAS dans le cours ?", choix: ["Alphabétique", "Dialectique", "Chronologique", "Comparatif"], pourquoi: "Le cours cite les plans dialectique, thématique, chronologique et comparatif." }
    ]
  },
  {
    id: "plan-dialectique", m: "d", partie: "plans", source: "I-2-a", titre: "Le plan dialectique",
    essentiel: "Présenter une thèse, puis s'y opposer.",
    blocs: [
      { p: "Le plan dialectique, c'est le plan **thèse-antithèse**. Il avance en deux temps :" },
      { etapes: [["1re partie : la thèse", "Tu développes **la thèse de l'auteur**."], ["2e partie : l'antithèse", "Tu **t'opposes** à cette thèse."]] },
      { regle: "Thèse, puis antithèse." },
      { valider: "Le document ne parle pas d'une 3e partie (synthèse). Faut-il en faire une ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "Le plan dialectique s'appelle aussi :", choix: ["Le plan thèse-antithèse", "Le plan tableau", "Le plan évolutif"], pourquoi: "« Il s'agit du plan thèse-antithèse. »" },
      { q: "Dans la 2e partie d'un plan dialectique, tu :", choix: ["T'opposes à la thèse de l'auteur", "Développes la thèse de l'auteur", "Compares deux pays"], pourquoi: "La 2e partie s'oppose à la thèse : c'est l'antithèse." },
      { q: "Comment s'appelle la 2e partie du plan dialectique ?", choix: ["L'antithèse", "La synthèse", "Le bilan"], pourquoi: "Thèse, puis antithèse." }
    ]
  },
  {
    id: "plan-thematique", m: "d", partie: "plans", source: "I-2-b", titre: "Le plan thématique (ou inventaire)",
    essentiel: "Étudier un sujet en profondeur, thème par thème.",
    blocs: [
      { p: "On l'appelle aussi **plan inventaire** ou **plan tableau**. Il sert à **étudier en profondeur** un événement, un fait ou une question." },
      { h: "Comment le construire" },
      { etapes: [["Relève", "Note tout ce que tu sais sur le sujet."], ["Trie", "Garde ce qui sert vraiment."], ["Classe", "Range tes connaissances par thème."]] },
      { regle: "Relever, trier, classer par thème." }
    ],
    quiz: [
      { q: "Quels autres noms porte le plan thématique ?", choix: ["Plan inventaire et plan tableau", "Plan dialectique et plan évolutif", "Plan comparatif et plan chronologique"], pourquoi: "« Plan thématique ou inventaire… encore appelé plan tableau. »" },
      { q: "Quel est le bon ordre pour construire un plan thématique ?", choix: ["Relever, trier, classer par thème", "Classer, relever, trier", "Trier, classer, relever"], pourquoi: "Relever toutes les connaissances, trier, puis ordonner et classer par thème." },
      { q: "Le plan thématique sert à :", choix: ["Étudier en profondeur un événement, un fait, une question", "Suivre une évolution dans le temps", "S'opposer à la thèse d'un auteur"], pourquoi: "C'est son rôle d'après le cours." }
    ]
  },
  {
    id: "plan-chronologique", m: "d", partie: "plans", source: "I-2-c", titre: "Le plan chronologique (ou évolutif)",
    essentiel: "Suivre une évolution dans le temps.",
    blocs: [
      { p: "Quand le sujet porte sur **une évolution** ou sur **le déroulement des faits dans le temps**, pense au plan chronologique, qu'on appelle aussi **plan évolutif**." },
      { p: "Tu suis alors l'ordre dans lequel les faits se sont succédé." },
      { regle: "Le sujet parle d'une évolution, d'un déroulement : pense au plan chronologique." }
    ],
    quiz: [
      { q: "Le plan chronologique s'appelle aussi :", choix: ["Le plan évolutif", "Le plan tableau", "Le plan dialectique"], pourquoi: "« Le plan chronologique ou évolutif. »" },
      { q: "À quels sujets s'applique-t-il ?", choix: ["Aux sujets qui portent sur des évolutions, le déroulement des faits", "Aux sujets qui demandent de comparer", "Aux sujets qui demandent de s'opposer à un auteur"], pourquoi: "C'est ce que dit le cours." },
      { q: "Le plan chronologique suit :", choix: ["L'ordre dans lequel les faits se sont déroulés", "L'ordre alphabétique", "L'ordre d'importance des personnages"], pourquoi: "Il suit le déroulement chronologique des faits." }
    ]
  },
  {
    id: "plan-comparatif", m: "d", partie: "plans", source: "I-2-d", titre: "Le plan comparatif",
    essentiel: "Mettre en regard ressemblances et différences.",
    blocs: [
      { p: "Le plan comparatif met deux réalités face à face. Il fait ressortir :" },
      { liste: ["les **ressemblances**, c'est-à-dire les points communs ;", "les **différences**, c'est-à-dire les points où elles divergent ou s'opposent."] },
      { p: "Ton analyse doit ainsi faire apparaître **les contrastes**." },
      { regle: "Comparer : points communs, différences, contrastes." },
      { valider: "Comment s'organisent les parties (une partie ressemblances, une partie différences ?) : question posée au professeur." }
    ],
    quiz: [
      { q: "Le plan comparatif fait ressortir :", choix: ["Les ressemblances et les différences", "La chronologie des faits", "La thèse de l'auteur"], pourquoi: "Ressemblances (points communs) et différences (divergences, oppositions)." },
      { q: "Les « points de divergence » sont :", choix: ["Des différences, des oppositions", "Des ressemblances", "Des dates"], pourquoi: "Le cours les range avec les différences." },
      { q: "Que met en lumière le plan comparatif ?", choix: ["Les contrastes", "La biographie de l'auteur", "Les bornes chronologiques"], pourquoi: "Il « met en lumière dans l'analyse les contrastes »." }
    ]
  },
  {
    id: "comprendre-sujet", m: "d", partie: "demarche", source: "I-3-a", titre: "Phase 1 : comprendre le sujet",
    essentiel: "Bien lire le sujet avant d'écrire quoi que ce soit.",
    blocs: [
      { p: "Pour traiter une dissertation, tu passes par **trois phases** : comprendre le sujet, l'analyser, puis rédiger. Tout commence par la compréhension, car un sujet mal compris mène droit au hors-sujet." },
      { h: "Phase 1 : comprendre le sujet" },
      { etapes: [
        ["Recopie le sujet", "Au brouillon, mot pour mot."],
        ["Lis-le attentivement", "Sans te précipiter."],
        ["Souligne les mots clés", "Noms, notions, dates, mots simples ou difficiles. Puis **explique** chacun."],
        ["Reformule le sujet", "Redis-le avec tes mots, à partir de ces explications."]
      ] },
      { regle: "Recopier, lire, souligner et expliquer, reformuler." }
    ],
    quiz: [
      { q: "Quelle est la première chose à faire ?", choix: ["Recopier le sujet au brouillon", "Rédiger l'introduction", "Chercher le plan"], pourquoi: "C'est la première étape de la compréhension du sujet." },
      { q: "Qu'est-ce qui peut être un mot clé ?", choix: ["Un nom, une notion, une date, un mot simple…", "Seulement les dates", "Seulement les noms propres"], pourquoi: "Le cours cite « nom, notion, date, mot simple… »." },
      { q: "À partir de quoi reformules-tu le sujet ?", choix: ["De l'explication des mots clés", "De la conclusion", "Du plan"], pourquoi: "« Reformuler le sujet à partir de l'explication des mots clés. »" }
    ]
  },
  {
    id: "analyser-sujet", m: "d", partie: "demarche", source: "I-3-b", titre: "Phase 2 : analyser le sujet",
    essentiel: "Rassembler tes connaissances, trouver la question, bâtir le plan.",
    blocs: [
      { p: "Une fois le sujet compris, tu passes à l'analyse :" },
      { etapes: [
        ["Rassemble tes connaissances", "Note tout ce que tu sais sur le sujet."],
        ["Dégage la problématique", "Formule le problème, la question que pose le sujet."],
        ["Fais le tri", "Garde seulement les connaissances **utiles pour répondre**, et classe-les par thème et sous-thème : c'est ton **plan détaillé**."],
        ["Déduis-en ton plan", "Les grandes parties de ton développement apparaissent."]
      ] },
      { regle: "Tu ne gardes que les connaissances qui servent à répondre au problème." }
    ],
    quiz: [
      { q: "Le plan détaillé, c'est :", choix: ["Les connaissances retenues, classées par thème et sous-thème", "La conclusion", "Le sujet recopié"], pourquoi: "C'est ce que le cours appelle plan détaillé." },
      { q: "Garde-t-on toutes ses connaissances, même sans rapport avec le problème ?", choix: ["Non, seulement celles en rapport avec le problème", "Oui, toutes"], pourquoi: "« Retenir les connaissances en rapport avec le problème. »" },
      { q: "Quel est le bon ordre de l'analyse ?", choix: ["Mobiliser, dégager la problématique, classer, en déduire le plan", "Classer, mobiliser, en déduire le plan, dégager la problématique", "Dégager le plan, mobiliser, classer, problématique"], pourquoi: "C'est l'ordre du cours." }
    ]
  },
  {
    id: "rediger", m: "d", partie: "demarche", source: "I-3-c", titre: "Phase 3 : rédiger",
    essentiel: "Brouillon pour l'introduction et la conclusion, copie directe pour le reste.",
    blocs: [
      { p: "Vient enfin la rédaction. Pour gagner du temps sans perdre en qualité :" },
      { etapes: [
        ["Au brouillon", "Rédige **en entier** l'introduction et la conclusion."],
        ["Directement sur la copie", "Rédige le développement à partir de ton plan détaillé."],
        ["Avec soin", "Respecte l'ordre de tes parties, relie-les par des **transitions** et **aère** ton texte."]
      ] },
      { regle: "Au brouillon : introduction et conclusion. Directement sur la copie : le développement." }
    ],
    quiz: [
      { q: "Que rédiges-tu entièrement au brouillon ?", choix: ["L'introduction et la conclusion", "Tout le devoir", "Rien"], pourquoi: "« Rédiger entièrement au brouillon l'introduction et la conclusion. »" },
      { q: "Le corps du devoir se rédige :", choix: ["Directement sur la copie, à partir du plan détaillé", "Entièrement au brouillon", "Sans plan"], pourquoi: "C'est ce que dit le cours." },
      { q: "Qu'est-ce qui relie les parties du devoir ?", choix: ["Des phrases de transition", "Des tirets", "Des titres soulignés"], pourquoi: "On relie les articulations par des phrases de transition." }
    ]
  }
];
