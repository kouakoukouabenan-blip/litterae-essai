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
    essentiel: "Un devoir rédigé où tu organises tes connaissances pour traiter un sujet.",
    blocs: [
      { p: "**La dissertation en histoire-géographie est un devoir rédigé dans lequel tu organises, avec méthode, tes connaissances sur un sujet donné.** On te pose un sujet ; tu dois y répondre par un texte construit, avec une introduction, un développement et une conclusion." },
      { h: "Ce n'est pas une récitation" },
      { p: "Dans une dissertation, il ne suffit pas d'écrire tout ce que tu sais sur un thème. Ce qu'on attend de toi, c'est de **choisir** les connaissances utiles, de les **mettre en ordre** et de les **relier** entre elles pour répondre au sujet. Deux élèves qui ont appris la même leçon peuvent donc avoir des notes très différentes : celui qui organise le mieux ses connaissances l'emporte." },
      { h: "Ce que la dissertation mesure" },
      { p: "Le correcteur évalue ta **capacité de réflexion** (est-ce que tu as compris ce que le sujet demande ?) et ta **capacité à construire ta pensée** (est-ce que tes idées s'enchaînent de façon logique, du début à la fin ?)." },
      { h: "Ce qu'il te faut pour la réussir" },
      { etapes: [
        ["Connaître parfaitement tes leçons", "Ce sont elles qui fournissent la matière de ta copie : sans connaissances, rien à organiser."],
        ["Avoir une solide culture générale", "Elle t'aide à situer le sujet et à élargir ta réflexion."],
        ["Maîtriser la technique de rédaction", "C'est la méthode que tu vas apprendre dans ce cours : comment introduire, développer et conclure."]
      ] },
      { h: "La dissertation et le commentaire de document" },
      { p: "À partir de la seconde, l'évaluation en histoire-géographie porte sur plusieurs exercices, dont la dissertation et le commentaire de document. Ce sont **deux exercices différents**, avec chacun sa démarche : la dissertation est un **exercice rédigé** à partir d'un sujet ; le commentaire de document est un **exercice dirigé** par des questions sur un document." },
      { h: "À quoi ressemble un sujet ?" },
      { p: "Un sujet de dissertation est souvent court : quelques mots, parfois une question. Par exemple : « La Côte d'Ivoire de 1944 à 1960 », ou « La coexistence pacifique : mythe ou réalité ? ». Derrière ces quelques mots se cache une question à laquelle tu dois répondre en une copie de plusieurs pages." },
      { p: "Dans tout ce cours, nous suivrons le même exemple, « La Côte d'Ivoire de 1944 à 1960 », pour te montrer chaque étape sur un vrai sujet." },
      { valider: "Les deux sujets cités viennent de sujets corrigés de Terminale publiés en Côte d'Ivoire. Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
      { regle: "La dissertation, c'est organiser avec méthode ses connaissances pour traiter un sujet. Savoir ses leçons ne suffit pas : il faut les organiser et bien les rédiger." }
    ],
    quiz: [
      { q: "La dissertation consiste à :", choix: ["Organiser avec méthode des connaissances sur un sujet", "Recopier sa leçon", "Répondre à des questions sur un document"], pourquoi: "C'est la définition du cours. Répondre à des questions sur un document, c'est le commentaire de document." },
      { q: "Que mesure la dissertation ?", choix: ["La capacité de réflexion et de construction de la pensée", "La vitesse d'écriture", "La beauté de l'écriture à la main"], pourquoi: "Le cours dit : elle mesure « la capacité de réflexion et de construction de la pensée »." },
      { q: "Lequel n'est PAS cité comme nécessaire pour réussir la dissertation ?", choix: ["Un dictionnaire", "La connaissance des leçons", "La culture générale", "La technique de rédaction"], pourquoi: "Le cours cite les leçons, la culture générale et la technique de rédaction." }
    ]
  },
  {
    id: "trois-parties", m: "d", partie: "structure", source: "I-1", titre: "Les trois grandes parties",
    essentiel: "Introduction, développement, conclusion : toujours dans cet ordre.",
    blocs: [
      { p: "**Toute dissertation comprend trois grandes parties : l'introduction, le développement et la conclusion.** Chacune a un rôle précis, et elles se suivent toujours dans cet ordre." },
      { h: "Le rôle de chaque partie" },
      { etapes: [
        ["L'introduction", "C'est le point de départ. Tu y présentes le sujet, tu poses la question à laquelle tu vas répondre (la problématique) et tu annonces ton plan."],
        ["Le développement", "On l'appelle aussi **le corps du devoir**. C'est la partie la plus longue : tu y démontres, en deux ou trois parties, ce que tu as annoncé."],
        ["La conclusion", "Tu fais le bilan de ta démonstration, tu réponds à la problématique et tu ouvres la réflexion."]
      ] },
      { h: "Pourquoi cet ordre ?" },
      { p: "L'introduction annonce ce que tu vas faire, le développement le fait, la conclusion dit ce que tu as montré. Le correcteur suit ainsi ton raisonnement sans se perdre." },
      { piege: "Une copie sans introduction ou sans conclusion n'est pas une dissertation complète, même si le développement est bon." },
      { h: "Quelle longueur pour chaque partie ?" },
      { p: "L'introduction et la conclusion sont courtes : une dizaine de lignes chacune. Le développement occupe l'essentiel de la copie, car c'est là que tu démontres." },
      { valider: "« Une dizaine de lignes » vient d'un guide de méthodologie publié en Côte d'Ivoire (Fomesoutra). À confirmer par le professeur." },
      { regle: "I – D – C : Introduction, Développement, Conclusion." },
      { valider: "Le moyen de retenir « I – D – C » et le paragraphe « Pourquoi cet ordre ? » sont des ajouts." }
    ],
    quiz: [
      { q: "Combien de grandes parties compte une dissertation ?", choix: ["3", "2", "4"], pourquoi: "Introduction, développement, conclusion." },
      { q: "Quel autre nom donne-t-on au développement ?", choix: ["Le corps du devoir", "Le plan", "La problématique"], pourquoi: "Le cours dit « le développement ou corps du devoir »." },
      { q: "Quel est le bon ordre ?", choix: ["Introduction, développement, conclusion", "Développement, introduction, conclusion", "Introduction, conclusion, développement"], pourquoi: "On présente, on démontre, puis on conclut." }
    ]
  },
  {
    id: "intro-presentation", m: "d", partie: "structure", source: "I-1-a", titre: "L'introduction (1) : présenter le sujet",
    essentiel: "Présenter le sujet, c'est le situer, puis montrer que tu l'as compris.",
    blocs: [
      { p: "**La présentation du sujet est la première partie de l'introduction. Elle consiste à situer le sujet dans le temps et/ou dans l'espace, puis à montrer que tu l'as compris.**" },
      { p: "L'introduction est le point de départ de ton argumentation. Elle comporte trois parties : la présentation du sujet, la problématique et l'annonce du plan. Cette leçon porte sur la première." },
      { h: "1. Situer le sujet" },
      { p: "Il s'agit de placer le sujet **dans le temps et/ou dans l'espace** :" },
      { liste: ["en **histoire**, cela revient à donner son **contexte historique** : dans quelle période, dans quelle situation se place le sujet ?", "en **géographie**, il faut insister sur le **cadre spatial** : de quel espace parle-t-on (un pays, une région, une ville, le monde) ?"] },
      { h: "2. Montrer que tu as compris le sujet" },
      { p: "Pour cela, tu précises :" },
      { liste: ["**le sens de certains termes du sujet** : les mots importants, que tu expliques ;", "**le choix des bornes chronologiques** : les dates de début et de fin du sujet, et pourquoi elles ont été choisies."] },
      { piege: "Ne commence pas par une phrase vague qui pourrait servir pour n'importe quel sujet. Ta présentation doit parler de CE sujet." },
      { h: "Exemple" },
      { p: "Sujet d'exemple : « La Côte d'Ivoire de 1944 à 1960 ». **Situer** : en 1944, la Côte d'Ivoire est une colonie française, qui fait partie de l'Afrique occidentale française (AOF). **Expliquer les bornes** : 1944 est l'année de la conférence de Brazzaville et de la création du Syndicat agricole africain ; 1960 est l'année de l'indépendance, proclamée le 7 août. **Ce que tu en déduis** : le sujet porte sur le chemin qui mène de la colonie à l'État indépendant." },
      { valider: "Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
      { regle: "Présenter le sujet : le situer (temps et/ou espace), puis montrer que tu l'as compris (sens des mots, bornes chronologiques)." },
      { valider: "Le « Piège à éviter » et l'explication « dates de début et de fin… et pourquoi » sont des ajouts." },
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
    essentiel: "Amener le sujet, c'est relier ta présentation à ta problématique.",
    blocs: [
      { p: "**Amener le sujet, c'est établir une relation entre la présentation du sujet et la problématique que tu vas poser.** Ta présentation ne doit pas être un bloc isolé : elle doit conduire naturellement à ta question." },
      { h: "Pourquoi c'est important" },
      { p: "Si la problématique arrive brusquement, sans lien avec ce qui précède, l'introduction paraît décousue. Quand la présentation l'amène, le correcteur comprend d'où vient ta question et pourquoi elle se pose." },
      { h: "Comment faire" },
      { p: "Termine ta présentation par une ou deux phrases qui font apparaître le problème : après avoir situé le sujet et expliqué ses termes, montre ce qui pose question. La problématique vient alors comme une suite logique." },
      { h: "Exemple" },
      { p: "Après avoir situé le sujet « La Côte d'Ivoire de 1944 à 1960 », tu peux écrire : « En seize ans, cette colonie devient donc un État indépendant. » Cette phrase fait apparaître le changement, et la question vient toute seule : comment ce passage s'est-il produit ?" },
      { valider: "Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
      { regle: "Ta présentation doit mener à ta problématique." },
      { valider: "Les paragraphes « Pourquoi c'est important » et « Comment faire » développent le NB du document." }
    ],
    quiz: [
      { q: "« Amener le sujet », c'est :", choix: ["Établir une relation entre la présentation et la problématique", "Recopier le sujet", "Annoncer les parties"], pourquoi: "C'est la définition donnée dans le NB du cours." },
      { q: "La présentation du sujet et la problématique doivent-elles être liées ?", choix: ["Oui, la présentation amène la problématique", "Non, ce sont deux blocs séparés"], pourquoi: "Le cours demande d'établir une relation entre elles." },
      { q: "Juste après la présentation du sujet, on trouve :", choix: ["La problématique", "La conclusion", "La première partie du développement"], pourquoi: "La problématique est la 2e partie de l'introduction." }
    ]
  },
  {
    id: "problematique", m: "d", partie: "structure", source: "I-1-a et I-3-b", titre: "L'introduction (3) : la problématique",
    essentiel: "La problématique est la question essentielle que pose le sujet.",
    blocs: [
      { p: "**La problématique est la question essentielle soulevée par le sujet.** C'est la deuxième partie de l'introduction, juste après la présentation du sujet." },
      { h: "La dégager" },
      { p: "Dégager la problématique, c'est **exposer le problème, la question contenue dans le sujet**. Un sujet n'est pas seulement un thème à raconter : il cache une question à laquelle tu dois répondre. Ton travail est de la trouver et de la formuler clairement." },
      { h: "Son rôle dans la dissertation" },
      { liste: ["dans l'**introduction**, tu la poses ;", "dans le **développement**, ton plan sert à y répondre ;", "dans la **conclusion**, tu apportes la **réponse**."] },
      { p: "La problématique est donc le fil de toute ta copie : chaque partie doit aider à y répondre." },
      { h: "Exemple" },
      { p: "Pour le sujet « La Côte d'Ivoire de 1944 à 1960 », une bonne problématique est : **« Comment la Côte d'Ivoire est-elle passée du statut de colonie à celui d'État indépendant entre 1944 et 1960 ? »** Elle reprend le cadre du sujet (le pays, les dates) et pose le vrai problème : un changement à expliquer." },
      { p: "À l'inverse, « Qu'est-ce que la Côte d'Ivoire ? » est une mauvaise problématique : trop vague, elle oublie les dates et ne pose aucun problème." },
      { h: "Une ou plusieurs questions ?" },
      { p: "La problématique est d'abord une question centrale. Certains guides acceptent de la préciser par une ou deux questions secondaires, à condition qu'elles se rapportent toutes à la même question centrale." },
      { valider: "Exemple et paragraphe « Une ou plusieurs questions ? » ajoutés d'après un guide de méthodologie publié en Côte d'Ivoire. Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
      { regle: "La problématique est LA question du sujet. Le développement y répond, la conclusion donne la réponse." },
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
    essentiel: "Annoncer le plan, c'est présenter les grandes idées de ton développement.",
    blocs: [
      { p: "**L'annonce du plan est la troisième et dernière partie de l'introduction. Elle présente les principales idées autour desquelles ton développement sera organisé.**" },
      { h: "Qu'est-ce que le plan ?" },
      { p: "Le plan montre **la démarche à suivre pour répondre à la problématique** : c'est le chemin que tu vas prendre, étape par étape." },
      { h: "Comment l'annoncer" },
      { p: "En une ou deux phrases, tu indiques les grandes parties de ton développement, dans l'ordre où tu vas les traiter. Le correcteur sait ainsi, avant même de lire la suite, comment tu vas répondre à la question." },
      { piege: "Les parties que tu annonces doivent être exactement celles que tu développes ensuite." },
      { h: "Exemple" },
      { p: "« Nous verrons d'abord comment naît une vie politique ivoirienne, de 1944 à 1950 ; puis comment la Côte d'Ivoire avance par des réformes, de 1951 à 1958 ; enfin comment elle accède à l'indépendance, de 1958 à 1960. »" },
      { p: "Remarque les mots qui marquent l'ordre : **d'abord, puis, enfin**. Ils montrent au correcteur que ton plan suit une démarche." },
      { valider: "Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
      { regle: "L'introduction : présentation du sujet, puis problématique, puis annonce du plan." },
      { valider: "« En une ou deux phrases » et le « Piège à éviter » sont des ajouts." }
    ],
    quiz: [
      { q: "À quoi sert le plan ?", choix: ["À montrer la démarche pour répondre à la problématique", "À décorer la copie", "À donner la date du sujet"], pourquoi: "Le plan montre la démarche à suivre pour répondre à la problématique." },
      { q: "Que contient l'annonce du plan ?", choix: ["Les principales idées du développement", "Tous les exemples", "La réponse finale"], pourquoi: "On annonce les principales idées autour desquelles le développement sera organisé." },
      { q: "Quel est le bon ordre de l'introduction ?", choix: ["Présentation du sujet, problématique, annonce du plan", "Problématique, annonce du plan, présentation du sujet", "Annonce du plan, présentation du sujet, problématique"], pourquoi: "C'est l'ordre donné par le cours." }
    ]
  },
  {
    id: "developpement", m: "d", partie: "structure", source: "I-1-b", titre: "Le développement : 2 ou 3 parties",
    essentiel: "Le développement compte 2 ou 3 parties, chacune bien construite.",
    blocs: [
      { p: "**Le développement, ou corps du devoir, est la partie où tu démontres. Il comporte deux parties au minimum et trois parties au maximum, organisées autour des idées principales de ton plan.**" },
      { h: "La construction d'une partie" },
      { p: "Chaque partie du développement suit la même construction :" },
      { etapes: [
        ["Une phrase introductive", "Elle annonce l'idée principale de la partie."],
        ["Des sous-parties", "Elles expliquent et développent l'idée contenue dans la phrase introductive."],
        ["Une transition", "Elle fait une **conclusion partielle** (ce que la partie a montré) et une **ouverture sur la partie suivante**."]
      ] },
      { h: "À quoi sert la transition ?" },
      { p: "La transition fait le pont entre deux parties : elle résume ce qui vient d'être montré, puis annonce ce qui va suivre. Grâce à elle, ta copie se lit comme un raisonnement continu, et non comme des morceaux séparés." },
      { h: "Exemple de transition" },
      { p: "Entre la première et la deuxième partie du sujet « La Côte d'Ivoire de 1944 à 1960 » : « Ainsi, de 1944 à 1950, une vie politique ivoirienne est née, mais cette période s'achève dans la répression. À partir de 1951, le RDA choisit une autre voie : collaborer avec la France pour obtenir des réformes. » La première phrase conclut la partie ; la seconde ouvre la suivante." },
      { valider: "Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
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
    essentiel: "Chaque sous-partie est rédigée en paragraphes argumentés.",
    blocs: [
      { p: "**Les sous-parties sont les morceaux qui composent chaque partie du développement. Chacune est présentée sous forme de paragraphes argumentés.**" },
      { h: "Leur rôle" },
      { p: "Les sous-parties servent à **expliquer l'idée** annoncée dans la phrase introductive de la partie. Si la phrase introductive dit « quoi », les sous-parties disent « comment » et « pourquoi »." },
      { h: "Un paragraphe argumenté" },
      { p: "C'est un paragraphe rédigé, avec des phrases complètes, qui avance une idée et la justifie par tes connaissances. Une sous-partie peut aborder **une seule idée ou plusieurs**." },
      { piege: "Une liste de dates ou de faits, sans phrases qui les expliquent, n'est pas un paragraphe argumenté." },
      { h: "Exemple de paragraphe argumenté" },
      { p: "« Après la Seconde Guerre mondiale, les Ivoiriens s'organisent pour défendre leurs droits. En 1944, des planteurs africains, autour de Félix Houphouët-Boigny, créent le Syndicat agricole africain. Élu député en 1945, Houphouët-Boigny obtient en avril 1946 le vote de la loi qui supprime le travail forcé dans les colonies. Ces premiers succès montrent qu'une vie politique ivoirienne est en train de naître. »" },
      { p: "Observe la construction : une **idée** (les Ivoiriens s'organisent), des **faits précis** qui la prouvent (dates, noms), puis une **phrase qui tire la leçon** et la relie au sujet." },
      { valider: "Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
      { regle: "Des paragraphes qui expliquent et argumentent, pas une liste." },
      { valider: "La définition du paragraphe argumenté et le « Piège à éviter » sont des ajouts." }
    ],
    quiz: [
      { q: "Sous quelle forme se présente une sous-partie ?", choix: ["Des paragraphes argumentés", "Un tableau", "Une liste de dates"], pourquoi: "Le cours dit « sous forme de paragraphes argumentés »." },
      { q: "Une sous-partie peut-elle aborder plusieurs idées ?", choix: ["Oui, une ou plusieurs", "Non, une seule"], pourquoi: "Elle « peut aborder une ou plusieurs idées »." },
      { q: "À quoi servent les sous-parties ?", choix: ["À expliquer l'idée de la phrase introductive", "À annoncer le plan", "À conclure le devoir"], pourquoi: "Elles permettent d'expliquer l'idée contenue dans la phrase introductive." }
    ]
  },
  {
    id: "conclusion", m: "d", partie: "structure", source: "I-1-c", titre: "La conclusion",
    essentiel: "La conclusion fait le bilan, répond à la problématique et ouvre la réflexion.",
    blocs: [
      { p: "**La conclusion est la dernière partie de la dissertation. Elle comprend trois éléments : le bilan, la réponse à la problématique et l'ouverture.**" },
      { etapes: [
        ["Le bilan", "Tu rappelles les points forts de ta démonstration : ce que chaque partie a montré, en quelques phrases."],
        ["La réponse à la problématique", "Tu réponds clairement à la question posée dans l'introduction. C'est le moment le plus important de la conclusion."],
        ["L'ouverture", "Tu élargis la réflexion, **en rapport avec la problématique**."]
      ] },
      { h: "Pourquoi c'est important" },
      { p: "La conclusion est la dernière chose que lit le correcteur. Elle doit montrer que tu n'as pas perdu de vue la question de départ, et que ta démonstration y a bien répondu." },
      { piege: "N'apporte pas de nouvelle idée dans le bilan, et ne choisis pas une ouverture sans lien avec le sujet." },
      { h: "Exemple" },
      { p: "« Entre 1944 et 1960, la Côte d'Ivoire est passée de la colonie à l'indépendance par étapes : naissance d'une vie politique, crise et répression, puis réformes négociées avec la France. Cette indépendance a donc été obtenue surtout par la négociation, sans guerre de libération. Le jeune État doit maintenant construire son économie et son unité : quels choix fera-t-il après 1960 ? »" },
      { p: "Repère les trois éléments : le **bilan** (les étapes), la **réponse** (par la négociation), l'**ouverture** (la question sur l'après-1960)." },
      { valider: "Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
      { regle: "Bilan, réponse, ouverture." },
      { valider: "Le paragraphe « Pourquoi c'est important » et le « Piège à éviter » sont des ajouts." },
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
    essentiel: "Une copie bien présentée sépare clairement ses parties.",
    blocs: [
      { p: "**Sur ta feuille de copie, tu sépares les parties de la dissertation en sautant des lignes : deux lignes entre les grandes parties, une ligne entre les parties du développement.**" },
      { h: "Concrètement" },
      { liste: ["**deux lignes** entre l'introduction et le développement, et entre le développement et la conclusion ;", "**une ligne** entre la première et la deuxième partie du développement (et entre la deuxième et la troisième)."] },
      { h: "Pourquoi" },
      { p: "D'un coup d'œil, le correcteur voit où commence et où finit chaque partie. Une copie **aérée**, dont les parties sont reliées par des **phrases de transition**, se lit et se corrige plus facilement." },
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
    essentiel: "Le plan dépend du sujet : il n'existe pas de plan passe-partout.",
    blocs: [
      { p: "**Le plan indique la démarche intellectuelle à suivre pour répondre au sujet. Il n'y a pas de plan standard ou passe-partout : le plan dépend toujours du sujet.**" },
      { h: "Pourquoi pas un plan unique ?" },
      { p: "Chaque sujet pose une question différente. Un sujet qui porte sur une évolution ne se traite pas comme un sujet qui demande de comparer. Choisir le bon plan, c'est déjà commencer à répondre." },
      { h: "Les plans que tu peux utiliser" },
      { def: [["Le plan dialectique", "Thèse, puis antithèse."], ["Le plan thématique (ou inventaire, ou tableau)", "Tes connaissances classées par thème, pour étudier en profondeur un fait ou une question."], ["Le plan chronologique (ou évolutif)", "Pour les sujets qui portent sur une évolution, un déroulement des faits."], ["Le plan comparatif", "Pour faire ressortir ressemblances, différences et contrastes."]] },
      { p: "Chacun de ces plans fait l'objet d'une leçon." },
      { h: "Un autre plan souvent utilisé" },
      { p: "Beaucoup de professeurs utilisent aussi le **plan trilogique** : les causes, les manifestations (comment le fait se déroule), puis les conséquences. Il convient bien aux sujets qui portent sur un événement : une crise, une guerre, une révolution." },
      { h: "Comment choisir, en pratique" },
      { liste: ["le sujet contient des dates de début et de fin, ou un mot comme « évolution » : pense au plan chronologique ;", "il oppose deux idées (« mythe ou réalité ? », « a-t-elle réussi ? ») : pense au plan dialectique ;", "il met deux réalités côte à côte (« comparez », « X et Y ») : pense au plan comparatif ;", "il demande d'étudier un fait sous ses différents aspects : pense au plan thématique."] },
      { valider: "Le plan trilogique ne figure pas dans le document du professeur ; il est présenté dans un guide de méthodologie publié en Côte d'Ivoire. La grille « Comment choisir » est un ajout." },
      { regle: "Lis bien le sujet avant de choisir ton plan : c'est le sujet qui décide." }
    ],
    quiz: [
      { q: "Existe-t-il un plan qui marche pour tous les sujets ?", choix: ["Non, le plan dépend du sujet", "Oui, le plan dialectique", "Oui, le plan chronologique"], pourquoi: "« Il n'y a pas de plan standard ou passe-partout. »" },
      { q: "Le choix du plan dépend :", choix: ["Du sujet", "Du professeur", "De la longueur de la copie"], pourquoi: "« Le plan reste fonction du sujet. »" },
      { q: "Lequel de ces plans n'est PAS dans le cours ?", choix: ["Alphabétique", "Dialectique", "Chronologique", "Comparatif"], pourquoi: "Le cours cite les plans dialectique, thématique, chronologique et comparatif." }
    ]
  },
  {
    id: "plan-dialectique", m: "d", partie: "plans", source: "I-2-a", titre: "Le plan dialectique",
    essentiel: "Le plan dialectique présente une thèse, puis s'y oppose.",
    blocs: [
      { p: "**Le plan dialectique est le plan thèse-antithèse : dans la première partie, tu développes la thèse de l'auteur ; dans la deuxième, tu t'opposes à cette thèse.**" },
      { etapes: [["1re partie : la thèse", "Tu exposes et tu développes la thèse de l'auteur, c'est-à-dire l'idée qu'il défend."], ["2e partie : l'antithèse", "Tu t'opposes à cette thèse : tu montres ses limites ou ce qui la contredit."]] },
      { h: "Quand l'utiliser ?" },
      { p: "Quand le sujet présente une affirmation, une thèse, que tu dois discuter." },
      { h: "Et la synthèse ?" },
      { p: "Dans de nombreux guides, le plan dialectique compte une troisième partie, la **synthèse** : après avoir montré la thèse et ses limites, tu proposes une position nuancée qui dépasse l'opposition. Demande à ton professeur s'il l'attend." },
      { h: "Exemple" },
      { p: "Sujet : « La coexistence pacifique : mythe ou réalité ? ». 1re partie : en quoi la coexistence pacifique est une réalité. 2e partie : en quoi elle reste un mythe, avec ses limites. Conclusion : une réponse nuancée." },
      { valider: "La synthèse et l'exemple de sujet viennent de guides et de sujets corrigés publiés en Côte d'Ivoire. À confirmer par le professeur." },
      { regle: "Thèse, puis antithèse." },
      { valider: "« Quand l'utiliser ? » est une déduction. Le document ne parle pas d'une 3e partie (synthèse) : faut-il en faire une ? (question posée au professeur)" }
    ],
    quiz: [
      { q: "Le plan dialectique s'appelle aussi :", choix: ["Le plan thèse-antithèse", "Le plan tableau", "Le plan évolutif"], pourquoi: "« Il s'agit du plan thèse-antithèse. »" },
      { q: "Dans la 2e partie d'un plan dialectique, tu :", choix: ["T'opposes à la thèse de l'auteur", "Développes la thèse de l'auteur", "Compares deux pays"], pourquoi: "La 2e partie s'oppose à la thèse : c'est l'antithèse." },
      { q: "Comment s'appelle la 2e partie du plan dialectique ?", choix: ["L'antithèse", "La synthèse", "Le bilan"], pourquoi: "Thèse, puis antithèse." }
    ]
  },
  {
    id: "plan-thematique", m: "d", partie: "plans", source: "I-2-b", titre: "Le plan thématique (ou inventaire)",
    essentiel: "Le plan thématique classe tes connaissances par thème.",
    blocs: [
      { p: "**Le plan thématique, aussi appelé plan inventaire ou plan tableau, permet d'étudier de manière approfondie un événement, un fait, une question. Tu y classes tes connaissances par thème.**" },
      { h: "Comment le construire" },
      { etapes: [
        ["Relever", "Note toutes les connaissances dont tu disposes sur le sujet."],
        ["Trier", "Garde celles qui servent vraiment à traiter le sujet."],
        ["Ordonner et classer", "Range-les par thème : chaque thème devient une partie de ton développement."]
      ] },
      { h: "Quand l'utiliser ?" },
      { p: "Quand le sujet te demande d'étudier un fait ou une question sous ses différents aspects." },
      { h: "Exemple" },
      { p: "Sujet : « La forêt dans l'économie de la Côte d'Ivoire ». Le sujet ne demande pas de raconter une évolution, mais d'étudier un fait sous plusieurs angles. Les parties peuvent être des thèmes : par exemple, ce que la forêt apporte à l'économie, puis les problèmes que pose son exploitation." },
      { valider: "Sujet cité dans un guide de méthodologie publié en Côte d'Ivoire ; le découpage en thèmes est une proposition à valider." },
      { regle: "Relever, trier, classer par thème." },
      { valider: "« Quand l'utiliser ? » est une déduction de la définition." }
    ],
    quiz: [
      { q: "Quels autres noms porte le plan thématique ?", choix: ["Plan inventaire et plan tableau", "Plan dialectique et plan évolutif", "Plan comparatif et plan chronologique"], pourquoi: "« Plan thématique ou inventaire… encore appelé plan tableau. »" },
      { q: "Quel est le bon ordre pour construire un plan thématique ?", choix: ["Relever, trier, classer par thème", "Classer, relever, trier", "Trier, classer, relever"], pourquoi: "Relever toutes les connaissances, trier, puis ordonner et classer par thème." },
      { q: "Le plan thématique sert à :", choix: ["Étudier en profondeur un événement, un fait, une question", "Suivre une évolution dans le temps", "S'opposer à la thèse d'un auteur"], pourquoi: "C'est son rôle d'après le cours." }
    ]
  },
  {
    id: "plan-chronologique", m: "d", partie: "plans", source: "I-2-c", titre: "Le plan chronologique (ou évolutif)",
    essentiel: "Le plan chronologique suit une évolution dans le temps.",
    blocs: [
      { p: "**Le plan chronologique, aussi appelé plan évolutif, s'applique à tous les sujets qui se rapportent à des évolutions, au déroulement chronologique des faits.**" },
      { h: "Comment il fonctionne" },
      { p: "Tu suis l'ordre du temps : chaque partie du développement correspond à une étape de l'évolution, de la plus ancienne à la plus récente. Le correcteur voit ainsi comment la situation a changé." },
      { h: "Comment reconnaître ces sujets" },
      { p: "Le sujet parle d'une évolution, d'un déroulement, d'une période avec un début et une fin." },
      { h: "Exemple" },
      { p: "Le sujet « La Côte d'Ivoire de 1944 à 1960 » appelle un plan chronologique : I. 1944-1950, la naissance d'une vie politique ; II. 1951-1958, le temps des réformes ; III. 1958-1960, de la Communauté à l'indépendance." },
      { piege: "Les périodes ne doivent pas forcément avoir la même durée. Coupe là où se produit un événement qui change la situation (ici : l'apaisement de 1951, puis la création de la République en 1958)." },
      { valider: "Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates. Le conseil sur les coupures vient d'un guide publié en Côte d'Ivoire." },
      { regle: "Le sujet parle d'une évolution, d'un déroulement : pense au plan chronologique." },
      { valider: "« Chaque partie correspond à une étape » et « Comment reconnaître ces sujets » sont des déductions." }
    ],
    quiz: [
      { q: "Le plan chronologique s'appelle aussi :", choix: ["Le plan évolutif", "Le plan tableau", "Le plan dialectique"], pourquoi: "« Le plan chronologique ou évolutif. »" },
      { q: "À quels sujets s'applique-t-il ?", choix: ["Aux sujets qui portent sur des évolutions, le déroulement des faits", "Aux sujets qui demandent de comparer", "Aux sujets qui demandent de s'opposer à un auteur"], pourquoi: "C'est ce que dit le cours." },
      { q: "Le plan chronologique suit :", choix: ["L'ordre dans lequel les faits se sont déroulés", "L'ordre alphabétique", "L'ordre d'importance des personnages"], pourquoi: "Il suit le déroulement chronologique des faits." }
    ]
  },
  {
    id: "plan-comparatif", m: "d", partie: "plans", source: "I-2-d", titre: "Le plan comparatif",
    essentiel: "Le plan comparatif fait ressortir ressemblances et différences.",
    blocs: [
      { p: "**Le plan comparatif fait ressortir les ressemblances (les points communs) et les différences (les points de divergence, d'opposition) entre deux réalités, et met en lumière les contrastes.**" },
      { h: "Ce que tu dois montrer" },
      { liste: ["les **ressemblances** : ce que les deux réalités ont en commun ;", "les **différences** : ce qui les distingue ou les oppose ;", "les **contrastes** : les différences les plus marquantes, que ton analyse met en lumière."] },
      { h: "Quand l'utiliser ?" },
      { p: "Quand le sujet te demande de comparer deux faits, deux espaces, deux périodes." },
      { h: "Exemple" },
      { p: "Sujet : « La décolonisation de l'Algérie et de la Côte d'Ivoire ». **Ressemblances** : deux colonies françaises qui deviennent indépendantes au début des années 1960. **Différences** : l'Algérie obtient son indépendance après une longue guerre, conclue par les accords d'Évian en 1962 ; la Côte d'Ivoire l'obtient en 1960, par la négociation." },
      { valider: "Sujet repris d'un sujet corrigé publié en Côte d'Ivoire. Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
      { regle: "Comparer : points communs, différences, contrastes." },
      { valider: "« Quand l'utiliser ? » est une déduction. Comment s'organisent les parties (une partie ressemblances, une partie différences ?) : question posée au professeur." }
    ],
    quiz: [
      { q: "Le plan comparatif fait ressortir :", choix: ["Les ressemblances et les différences", "La chronologie des faits", "La thèse de l'auteur"], pourquoi: "Ressemblances (points communs) et différences (divergences, oppositions)." },
      { q: "Les « points de divergence » sont :", choix: ["Des différences, des oppositions", "Des ressemblances", "Des dates"], pourquoi: "Le cours les range avec les différences." },
      { q: "Que met en lumière le plan comparatif ?", choix: ["Les contrastes", "La biographie de l'auteur", "Les bornes chronologiques"], pourquoi: "Il « met en lumière dans l'analyse les contrastes »." }
    ]
  },
  {
    id: "comprendre-sujet", m: "d", partie: "demarche", source: "I-3-a", titre: "Phase 1 : comprendre le sujet",
    essentiel: "Première phase : bien comprendre le sujet avant d'écrire.",
    blocs: [
      { p: "**Traiter une dissertation se fait en trois grandes phases : comprendre le sujet, l'analyser, puis rédiger. La première phase, la compréhension du sujet, se fait en quatre gestes : recopier, lire, souligner et expliquer les mots clés, reformuler.**" },
      { etapes: [
        ["Recopier le sujet au brouillon", "En le recopiant, tu le lis déjà une première fois avec attention."],
        ["Lire attentivement le sujet", "Lis-le plusieurs fois, lentement. Chaque mot compte."],
        ["Souligner les mots clés et les expliquer", "Un mot clé peut être un nom, une notion, une date, un mot simple… Souligne aussi les mots difficiles. Puis explique chacun d'eux."],
        ["Reformuler le sujet", "À partir de l'explication des mots clés, redis le sujet avec tes propres mots."]
      ] },
      { h: "Pourquoi c'est la première étape" },
      { p: "Un sujet mal compris donne une copie hors sujet, même avec de très bonnes connaissances. Quand tu arrives à reformuler le sujet, tu es sûr de l'avoir compris." },
      { h: "Trois pièges à éviter" },
      { etapes: [["Le hors-sujet", "Tu parles d'autre chose que ce que demande le sujet."], ["La mutilation", "Tu ne traites qu'une partie du sujet : une seule période, un seul aspect."], ["L'anachronisme", "Tu sors des dates du sujet, ou tu mélanges les époques."]] },
      { h: "Exemple" },
      { p: "« La forêt dans l'économie de la Côte d'Ivoire » : le sujet ne porte pas sur la forêt en général (ses arbres, ses animaux), mais sur son **rôle dans l'économie**. Le petit mot « dans » change tout. Lis chaque mot, même les plus courts." },
      { valider: "Les trois pièges et l'exemple viennent d'un guide de méthodologie publié en Côte d'Ivoire." },
      { regle: "Recopier, lire, souligner et expliquer, reformuler." },
      { valider: "Les explications de chaque geste et le paragraphe « Pourquoi c'est la première étape » sont des ajouts." }
    ],
    quiz: [
      { q: "Quelle est la première chose à faire ?", choix: ["Recopier le sujet au brouillon", "Rédiger l'introduction", "Chercher le plan"], pourquoi: "C'est la première étape de la compréhension du sujet." },
      { q: "Qu'est-ce qui peut être un mot clé ?", choix: ["Un nom, une notion, une date, un mot simple…", "Seulement les dates", "Seulement les noms propres"], pourquoi: "Le cours cite « nom, notion, date, mot simple… »." },
      { q: "À partir de quoi reformules-tu le sujet ?", choix: ["De l'explication des mots clés", "De la conclusion", "Du plan"], pourquoi: "« Reformuler le sujet à partir de l'explication des mots clés. »" }
    ]
  },
  {
    id: "analyser-sujet", m: "d", partie: "demarche", source: "I-3-b", titre: "Phase 2 : analyser le sujet",
    essentiel: "Deuxième phase : rassembler tes connaissances et construire le plan.",
    blocs: [
      { p: "**La deuxième phase, l'analyse du sujet, consiste à mobiliser tes connaissances, dégager la problématique, classer les connaissances utiles dans un plan détaillé, puis en déduire le plan.**" },
      { etapes: [
        ["Mobiliser tes connaissances", "Au brouillon, note tout ce que tu sais sur le sujet."],
        ["Dégager la problématique", "Expose le problème, la question contenue dans le sujet."],
        ["Retenir et classer", "Garde seulement les connaissances **en rapport avec le problème**, et classe-les par thème et sous-thème. C'est ton **plan détaillé**."],
        ["En déduire le plan", "Les grands thèmes de ton plan détaillé deviennent les parties de ton développement."]
      ] },
      { h: "Le plan détaillé" },
      { p: "C'est la pièce maîtresse de ton brouillon : c'est à partir de lui que tu rédigeras directement le développement sur ta copie." },
      { piege: "Ne garde pas une connaissance seulement parce que tu la connais bien : si elle ne sert pas à répondre au problème, elle n'a pas sa place." },
      { h: "Exemple de plan détaillé au brouillon" },
      { p: "Sujet « La Côte d'Ivoire de 1944 à 1960 » :" },
      { liste: ["I. 1944-1950 : la naissance d'une vie politique — a) le Syndicat agricole africain (1944) et l'élection d'Houphouët-Boigny (1945) ; b) la loi qui supprime le travail forcé (1946) et la création du RDA à Bamako (octobre 1946) ; c) la crise de 1949-1950 et la répression.", "II. 1951-1958 : le temps des réformes — a) l'apaisement de 1951 ; b) la loi-cadre de 1956 ; c) la Côte d'Ivoire devient une république membre de la Communauté (1958).", "III. 1958-1960 : vers l'indépendance — a) l'autonomie dans la Communauté ; b) la proclamation de l'indépendance le 7 août 1960."] },
      { p: "Au brouillon, des mots et des dates suffisent : tu rédigeras sur la copie." },
      { valider: "Exemple écrit pour Litterae. Les faits viennent de sources publiques (encyclopédie Larousse, manuels) : le professeur doit vérifier l'exemple et les dates." },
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
    essentiel: "Troisième phase : rédiger au brouillon, puis sur la copie.",
    blocs: [
      { p: "**La troisième phase est la rédaction : tu rédiges entièrement l'introduction et la conclusion au brouillon, puis le développement directement sur la copie, à partir du plan détaillé.**" },
      { etapes: [
        ["Au brouillon", "Rédige **entièrement** l'introduction et la conclusion. Ce sont les parties les plus délicates : elles méritent d'être soignées avant d'être recopiées."],
        ["Directement sur la copie", "Rédige le corps du devoir à partir de ton plan détaillé."],
        ["Avec soin", "Respecte les différentes articulations, relie-les par des **phrases de transition** et **aère** ton texte."]
      ] },
      { h: "Pourquoi ne pas tout rédiger au brouillon ?" },
      { p: "Rédiger tout le devoir deux fois prend trop de temps. Ton plan détaillé suffit pour écrire le développement directement au propre." },
      { h: "Gérer son temps" },
      { p: "Pour une épreuve de 1 h 45, un guide publié en Côte d'Ivoire propose : environ 15 minutes pour lire et choisir le sujet, 35 minutes pour le plan détaillé et la rédaction de l'introduction et de la conclusion au brouillon, 55 minutes pour rédiger sur la copie. Garde quelques minutes pour te relire." },
      { valider: "Durée de l'épreuve et répartition du temps à confirmer par le professeur (elles changent selon la classe et la série)." },
      { regle: "Au brouillon : introduction et conclusion. Directement sur la copie : le développement." },
      { valider: "Les deux justifications (« les parties les plus délicates », « trop de temps ») sont des ajouts." }
    ],
    quiz: [
      { q: "Que rédiges-tu entièrement au brouillon ?", choix: ["L'introduction et la conclusion", "Tout le devoir", "Rien"], pourquoi: "« Rédiger entièrement au brouillon l'introduction et la conclusion. »" },
      { q: "Le corps du devoir se rédige :", choix: ["Directement sur la copie, à partir du plan détaillé", "Entièrement au brouillon", "Sans plan"], pourquoi: "C'est ce que dit le cours." },
      { q: "Qu'est-ce qui relie les parties du devoir ?", choix: ["Des phrases de transition", "Des tirets", "Des titres soulignés"], pourquoi: "On relie les articulations par des phrases de transition." }
    ]
  }
];
