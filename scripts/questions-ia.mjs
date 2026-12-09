// Pages « questions-réponses » publiques (dossier /questions/) : ce que les élèves demandent à Google et aux IA
// (ChatGPT, Gemini, Perplexity…) sur la dissertation littéraire. Chaque page répond tout de suite, en deux ou trois
// phrases (« court »), puis détaille. Les IA citent volontiers ce genre de réponse claire, avec la source.
//
// Règles : uniquement la méthode déjà publique dans l'appli (étapes gratuites de la Formation, Formules, Atelier).
// Jamais un sujet corrigé, une leçon payante ou un résumé d'œuvre. Méthode de Litterae : on dit « généralité »,
// jamais « amorce », et on évite les généralités vagues (« Depuis toujours… », « De tout temps… »).
//
// Blocs : { p }, { liste: [] }, { etapes: [[titre, texte]] }, { exemple: { sujet, auteur, lignes: [] } },
// { piege }, { astuce }, { oeuvresParFonction: true } (rempli par pages-google.mjs avec les vraies fiches).
// Dans le texte : **gras**, *italique*, [texte](lien relatif à la racine du site, ex. fonctions/engagement/).

export const MAJ = "2026-12-09";

export const QUESTIONS = [
  {
    slug: "qu-est-ce-que-la-dissertation-litteraire",
    question: "Qu’est-ce que la dissertation littéraire ?",
    court: "La dissertation littéraire est un devoir où l’on part d’une phrase d’un auteur sur la littérature (le sujet) pour l’**expliquer**, puis la **discuter**, avec des arguments et des exemples tirés d’œuvres. Elle se compose d’une introduction, d’un développement et d’une conclusion.",
    blocs: [
      { p: "Le sujet est presque toujours une citation : un écrivain, un poète ou un critique dit ce qu’est la littérature, ou à quoi elle sert. La consigne demande ensuite de l’« expliquer et discuter », de la « commenter » ou de la « justifier »." },
      { p: "Le travail n’est pas de raconter un livre. Il faut **raisonner** : montrer pourquoi l’auteur a raison, puis montrer les limites de son idée, en prouvant chaque argument par une œuvre lue." },
      { liste: [
        "**L’introduction** présente le sujet et pose la question du devoir (la problématique).",
        "**Le développement** répond à cette question en deux grandes parties, reliées par une transition.",
        "**La conclusion** fait le bilan et donne un jugement personnel."
      ] },
      { astuce: "Avant d’écrire, trouve toujours trois choses dans le sujet : le **thème** (de quoi parle l’auteur), la **thèse** (ce qu’il en dit) et la **fonction** (à quoi sert la littérature selon lui)." }
    ],
    voir: ["comment-faire-une-dissertation-litteraire", "comment-trouver-le-theme", "fonctions-de-la-litterature"]
  },
  {
    slug: "comment-faire-une-dissertation-litteraire",
    question: "Comment faire une dissertation littéraire, étape par étape ?",
    court: "On commence par comprendre le sujet (thème, thèse, fonction), on reformule la citation, on pose la problématique, on construit un plan en deux parties (expliquer la thèse, puis la discuter), on trouve des arguments et des exemples, puis on rédige l’introduction, le développement et la conclusion.",
    blocs: [
      { etapes: [
        ["Trouver le thème", "De quoi parle l’auteur ? L’écrivain, la poésie, le roman, le lecteur…"],
        ["Trouver la thèse", "Que dit l’auteur de ce thème ? C’est son opinion."],
        ["Trouver la fonction", "À quoi sert la littérature selon lui : engagement, sociale, lyrique, esthétique ou évasion."],
        ["Reformuler la citation", "Redire la thèse avec tes mots, simplement, en commençant par le thème."],
        ["Poser la problématique", "Deux questions : l’une sur la thèse, l’autre sur ses limites."],
        ["Construire le plan", "Première partie : expliquer et justifier la thèse. Deuxième partie : la discuter (l’antithèse)."],
        ["Trouver les arguments", "Deux ou trois idées pour chaque partie."],
        ["Choisir les exemples", "Pour chaque argument, une œuvre qui le prouve."],
        ["Rédiger les paragraphes", "Argument, explication, exemple."],
        ["Rédiger l’introduction", "Généralité, insertion du sujet, problématique, annonce du plan."],
        ["Rédiger la transition", "Rappeler la thèse et annoncer l’antithèse."],
        ["Rédiger la conclusion", "Bilan, jugement personnel, ouverture."]
      ] },
      { astuce: "On rédige souvent l’introduction **après** avoir fait le plan au brouillon : on sait alors exactement ce qu’on va annoncer." }
    ],
    voir: ["comment-trouver-la-these", "quel-plan-pour-une-dissertation-litteraire", "comment-rediger-l-introduction"]
  },
  {
    slug: "comment-trouver-le-theme",
    question: "Comment trouver le thème d’un sujet de dissertation ?",
    court: "Le thème, c’est **ce dont parle l’auteur** du sujet : toujours un élément de la littérature (l’écrivain, le poète, la littérature, le roman, la poésie, le théâtre, le lecteur, le personnage…). Pour le trouver, demande-toi : qui parle, et de quoi parle-t-il ? Le thème tient en deux à quatre mots et commence par un article.",
    blocs: [
      { etapes: [
        ["Qui parle ?", "C’est l’auteur de la citation, écrit entre parenthèses ou après un tiret."],
        ["De quoi parle-t-il ?", "Cherche dans la citation le mot qui désigne un élément de la littérature."],
        ["Vérifie", "Ton thème commence par un article : « Le roman », « La poésie », « L’écrivain »."]
      ] },
      { exemple: { sujet: "L’imagination n’est plus la qualité maîtresse du romancier.", auteur: "Émile Zola", lignes: [
        "Le premier mot est « imagination », mais c’est une qualité. Une qualité de qui ?",
        "Zola parle du **romancier** : c’est le thème. L’imagination, c’est ce qu’il dit de lui."
      ] } },
      { piege: "Ne confonds pas le thème et la fonction. « L’engagement », « l’évasion », « la beauté » ne sont pas des thèmes : ce sont des fonctions de la littérature." },
      { piege: "Les images cachent parfois le thème. Quand Musset écrit « Les plus désespérés sont les chants les plus beaux », les « chants » sont des poèmes : le thème est **la poésie**." }
    ],
    voir: ["comment-trouver-la-these", "fonctions-de-la-litterature"]
  },
  {
    slug: "comment-trouver-la-these",
    question: "Comment trouver la thèse d’un sujet de dissertation ?",
    court: "La thèse, c’est **l’opinion de l’auteur sur le thème** : ce qu’il affirme. Elle se trouve dans la citation, jamais dans la consigne (« Expliquez et discutez ») ni dans le contexte. Pour la vérifier, demande-toi : « Que dit l’auteur du thème ? »",
    blocs: [
      { p: "Un sujet a souvent trois morceaux : le **contexte** (qui parle, dans quelles circonstances), la **citation** entre guillemets, et la **consigne** (le travail demandé). La thèse est dans la citation." },
      { etapes: [
        ["Barre la consigne", "Expliquez, commentez, discutez… : c’est le travail à faire, pas une idée."],
        ["Mets le contexte de côté", "Il aide à comprendre qui parle, mais ce n’est pas la thèse."],
        ["Cherche l’affirmation", "Si la citation est courte, c’est la thèse entière. Si elle est longue, cherche la phrase qui dit ce qu’est le thème, ou ce qu’il doit faire."]
      ] },
      { exemple: { sujet: "Le mot comprendre n’existe pas au théâtre. Le vrai public ne comprend pas, il ressent. Le théâtre n’est pas un théorème mais un spectacle.", auteur: "Jean Giraudoux", lignes: [
        "Thème : le théâtre.",
        "Thèse : le théâtre n’est pas un théorème mais un spectacle ; le public ne le comprend pas, il le ressent."
      ] } },
      { piege: "Le thème est un nom (« Le roman »). La thèse est une phrase qui affirme quelque chose (« Le roman, c’est la vie »). On peut être d’accord ou non avec une thèse, jamais avec un thème." }
    ],
    voir: ["comment-trouver-le-theme", "comment-reformuler-la-citation"]
  },
  {
    slug: "fonctions-de-la-litterature",
    question: "Quelles sont les fonctions de la littérature ?",
    court: "En dissertation, on retient cinq fonctions de la littérature : la fonction d’**engagement** (dénoncer, défendre une cause), la fonction **sociale** (montrer la société, témoigner), la fonction **lyrique** (exprimer les sentiments), la fonction **esthétique** (chercher le beau, l’art pour l’art) et la fonction d’**évasion** (faire rêver, divertir).",
    blocs: [
      { liste: [
        "[Engagement](fonctions/engagement/) : la littérature **combat**. Mots-indices : arme, combat, lutte, liberté, injustice, dénoncer.",
        "[Sociale](fonctions/sociale/) : la littérature **montre la société** telle qu’elle est. Mots-indices : société, réalité, vie, témoin, miroir, reflet, époque.",
        "[Lyrique](fonctions/lyrique/) : la littérature **exprime les sentiments** de l’auteur. Mots-indices : cœur, sentiment, émotion, douleur, désespoir, moi.",
        "[Esthétique](fonctions/esthetique/) : la littérature **cherche le beau**. Mots-indices : beau, beauté, art, artiste, forme, style.",
        "[Évasion](fonctions/evasion/) : la littérature **fait rêver**, divertit. Mots-indices : rêver, s’amuser, divertir, oublier, imaginaire."
      ] },
      { p: "Trouver la fonction du sujet (on dit aussi son **orientation**) permet de savoir quelles œuvres citer : une œuvre engagée pour un sujet sur l’engagement, un recueil lyrique pour un sujet sur les sentiments." },
      { oeuvresParFonction: true },
      { astuce: "Certains sujets mêlent deux fonctions. Retiens d’abord celle qui domine : c’est elle que ta première partie expliquera." }
    ],
    voir: ["engagement-ou-fonction-sociale", "comment-choisir-les-exemples"]
  },
  {
    slug: "engagement-ou-fonction-sociale",
    question: "Quelle différence entre la fonction sociale et la fonction d’engagement ?",
    court: "La fonction **sociale** montre la société : l’écrivain observe, décrit, témoigne. La fonction d’**engagement** veut changer la société : l’écrivain combat, dénonce, défend une cause. Pour trancher, demande-toi si l’auteur veut montrer, ou se battre.",
    blocs: [
      { liste: [
        "« Le roman est un miroir qui se promène sur une grande route » (Stendhal) : le roman **reflète** la réalité. C’est la fonction sociale.",
        "« Faire de la littérature, c’est s’armer pour se faire l’écho de ceux qui n’ont pas de voix » (Rachida Brakni) : écrire, c’est **s’armer**. C’est l’engagement."
      ] },
      { piege: "Même confusion entre **esthétique** et **évasion** : l’esthétique parle de la beauté de l’œuvre elle-même ; l’évasion parle de ce que vit le lecteur (il rêve, il s’amuse, il oublie ses soucis)." }
    ],
    voir: ["fonctions-de-la-litterature"]
  },
  {
    slug: "comment-reformuler-la-citation",
    question: "Comment reformuler la citation dans une dissertation ?",
    court: "Reformuler, c’est redire la thèse de l’auteur **avec tes mots**, en une phrase simple et fidèle. Commence par le thème, n’ajoute pas ton avis et évite les images. Dans l’introduction, on écrit la citation entre guillemets, puis « autrement dit » suivi de la reformulation.",
    blocs: [
      { exemple: { sujet: "Écrire, ce n’est pas faire du bien, c’est faire de l’art.", auteur: "Sujet de dissertation", lignes: [
        "Reformulation : l’écriture n’a pas pour but d’être utile, mais de créer de la beauté."
      ] } },
      { liste: [
        "Commence par le thème (« L’écriture… », « Le poète… »).",
        "Garde exactement l’idée de l’auteur : ni plus, ni moins.",
        "Remplace les images par des mots simples : « le bâton de l’aveugle » devient « un guide »."
      ] }
    ],
    voir: ["comment-trouver-la-these", "comment-faire-une-problematique"]
  },
  {
    slug: "comment-faire-une-problematique",
    question: "Comment faire la problématique d’une dissertation littéraire ?",
    court: "La problématique pose les questions auxquelles la copie va répondre. Dans la méthode de Litterae, on pose deux questions : la première commence par « En quoi… » suivi de la thèse reformulée ; la seconde commence par « Cependant… » et interroge les limites de la thèse.",
    blocs: [
      { exemple: { sujet: "Écrire, ce n’est pas faire du bien, c’est faire de l’art.", auteur: "Sujet de dissertation", lignes: [
        "En quoi l’écriture est-elle avant tout la création de la beauté ?",
        "Cependant, l’écrivain ne peut-il pas aussi chercher à être utile à son peuple ?"
      ] } },
      { p: "La première question annonce la première partie (expliquer la thèse), la seconde annonce la deuxième partie (la discuter). On peut aussi tout dire en une seule question, à condition de garder les deux idées." }
    ],
    voir: ["quel-plan-pour-une-dissertation-litteraire", "comment-rediger-l-introduction"]
  },
  {
    slug: "quel-plan-pour-une-dissertation-litteraire",
    question: "Quel plan pour une dissertation littéraire ?",
    court: "Pour un sujet « Expliquez et discutez », on suit un plan dialectique en deux grandes parties : la première **explique et justifie la thèse** de l’auteur, la seconde la **discute** (l’antithèse : ses limites, l’autre point de vue). Une transition relie les deux parties. Certains professeurs demandent une troisième partie, la synthèse.",
    blocs: [
      { liste: [
        "**Première partie** : pourquoi l’auteur a raison. Deux ou trois arguments, chacun prouvé par une œuvre.",
        "**Transition** : on rappelle la thèse en une phrase, puis on annonce l’antithèse avec « cependant », « toutefois » ou « néanmoins ».",
        "**Deuxième partie** : les limites de la thèse. Deux ou trois arguments, avec des œuvres qui montrent une autre fonction de la littérature."
      ] },
      { astuce: "La fonction du sujet guide le plan : si l’auteur défend l’engagement, la deuxième partie montrera par exemple que la littérature peut aussi être lyrique, esthétique ou faire rêver." }
    ],
    voir: ["comment-rediger-un-paragraphe", "comment-faire-une-transition"]
  },
  {
    slug: "comment-rediger-l-introduction",
    question: "Comment rédiger l’introduction d’une dissertation littéraire ?",
    court: "L’introduction a quatre moments, dans cet ordre : la **généralité** (une idée générale qui amène le thème), l’**insertion du sujet** (la citation entre guillemets, puis « autrement dit » et ta reformulation), la **problématique** (les questions du devoir) et l’**annonce du plan**.",
    blocs: [
      { etapes: [
        ["La généralité", "Une phrase qui amène le thème, avant de citer l’auteur. Elle doit être précise et liée au sujet."],
        ["L’insertion du sujet", "Tu cites l’auteur et sa phrase entre guillemets, puis « autrement dit » suivi de ta reformulation."],
        ["La problématique", "« En quoi… ? » puis « Cependant… ? »"],
        ["L’annonce du plan", "Par exemple : « Nous répondrons à ces interrogations dans notre analyse. »"]
      ] },
      { piege: "Évite les généralités vagues qui vont avec n’importe quel sujet, comme « Depuis toujours… » ou « De tout temps… ». Pars plutôt d’un fait précis sur le thème : un genre, une époque, un mouvement littéraire." }
    ],
    voir: ["comment-faire-une-problematique", "comment-rediger-la-conclusion"]
  },
  {
    slug: "comment-rediger-un-paragraphe",
    question: "Comment rédiger un paragraphe argumentatif en dissertation ?",
    court: "Chaque paragraphe du développement suit trois temps : l’**argument** (l’idée), l’**explication** (« En effet… ») et l’**exemple** tiré d’une œuvre (« Par exemple… »), avec le titre et l’auteur. On enchaîne les paragraphes avec « D’abord », « Ensuite », « Enfin ».",
    blocs: [
      { etapes: [
        ["L’argument", "Une phrase claire qui dit l’idée du paragraphe."],
        ["L’explication", "« En effet… » : pourquoi cette idée est juste."],
        ["L’exemple", "« Par exemple… » : une œuvre précise (titre souligné, auteur) et ce qui, dans l’œuvre, prouve l’argument."]
      ] },
      { piege: "L’exemple ne raconte pas toute l’histoire du livre : il montre seulement le passage ou le personnage qui prouve l’argument." }
    ],
    voir: ["comment-choisir-les-exemples", "quel-plan-pour-une-dissertation-litteraire"]
  },
  {
    slug: "comment-choisir-les-exemples",
    question: "Comment choisir les exemples d’œuvres dans une dissertation ?",
    court: "Un bon exemple est une œuvre que tu connais bien et qui **prouve exactement l’argument** : une œuvre engagée pour un argument sur l’engagement, un recueil de poèmes lyriques pour un argument sur les sentiments. Cite toujours le titre (souligné dans ta copie) et l’auteur, puis précise le passage ou le personnage qui prouve ton idée.",
    blocs: [
      { liste: [
        "Choisis d’abord l’argument, puis l’œuvre qui le prouve (pas l’inverse).",
        "Varie les genres (roman, poésie, théâtre) et les époques.",
        "Les œuvres au programme et les classiques africains sont bienvenus : ton professeur les connaît."
      ] },
      { p: "Pour trouver une œuvre, tu peux chercher [par thème](themes/), [par fonction](fonctions-de-la-litterature) ou dans la [liste des œuvres au programme en Côte d’Ivoire](programme/)." }
    ],
    voir: ["fonctions-de-la-litterature", "comment-rediger-un-paragraphe"]
  },
  {
    slug: "comment-faire-une-transition",
    question: "Comment faire une transition dans une dissertation ?",
    court: "La transition relie la première et la deuxième partie. En une ou deux phrases, elle **rappelle la thèse** qu’on vient de justifier et **annonce l’antithèse**, avec un mot d’opposition : « cependant », « toutefois » ou « néanmoins ».",
    blocs: [
      { exemple: { sujet: "Écrire, ce n’est pas faire du bien, c’est faire de l’art.", auteur: "Sujet de dissertation", lignes: [
        "Ainsi, l’écriture est bien une création de beauté. Cependant, de nombreux écrivains ont aussi mis leur plume au service de leur peuple."
      ] } }
    ],
    voir: ["quel-plan-pour-une-dissertation-litteraire", "comment-rediger-la-conclusion"]
  },
  {
    slug: "comment-rediger-la-conclusion",
    question: "Comment rédiger la conclusion d’une dissertation littéraire ?",
    court: "La conclusion a trois moments : le **bilan** (ce que chaque partie a montré), le **jugement personnel** (ta réponse claire à la problématique) et, si tu le souhaites, une **ouverture** qui élargit le débat.",
    blocs: [
      { etapes: [
        ["Le bilan", "Par exemple : « Au terme de notre analyse, retenons que… Cependant… »"],
        ["Le jugement personnel", "Ton avis, net et justifié : il répond à la problématique posée dans l’introduction."],
        ["L’ouverture (facultative)", "Un fait actuel, un autre genre, une autre œuvre ou une grande question."]
      ] },
      { piege: "N’ajoute pas de nouvel argument dans la conclusion : tout ce que tu prouves doit être dans le développement." }
    ],
    voir: ["comment-rediger-l-introduction", "erreurs-a-eviter-en-dissertation"]
  },
  {
    slug: "erreurs-a-eviter-en-dissertation",
    question: "Quelles sont les erreurs à éviter en dissertation littéraire ?",
    court: "Les erreurs les plus fréquentes : se tromper de thème, confondre thème et fonction, recopier la consigne comme si c’était la thèse, commencer par une généralité vague (« De tout temps… »), raconter une œuvre au lieu de prouver un argument, et oublier son jugement personnel en conclusion.",
    blocs: [
      { liste: [
        "**Hors sujet** : un mauvais thème fait sortir du sujet dès l’introduction.",
        "**Thème et fonction mélangés** : « l’engagement » est une fonction, pas un thème.",
        "**Généralité vague** : « Depuis toujours… », « De tout temps… » vont avec n’importe quel sujet.",
        "**Exemple raconté** : on ne résume pas le livre, on montre ce qui prouve l’argument.",
        "**Titre mal présenté** : souligne le titre de l’œuvre dans ta copie.",
        "**Conclusion sans avis** : le jugement personnel doit répondre clairement à la problématique."
      ] }
    ],
    voir: ["comment-trouver-le-theme", "comment-rediger-l-introduction"]
  },
  {
    slug: "qu-est-ce-que-litterae",
    question: "Qu’est-ce que Litterae ?",
    court: "Litterae est une application gratuite à installer sur le téléphone (litterae.app) pour apprendre la **dissertation littéraire** et le **commentaire composé**, pensée pour les élèves de Côte d’Ivoire et d’Afrique de l’Ouest. Elle propose un cours pas à pas, des sujets corrigés, un atelier d’entraînement et plus de 400 fiches d’œuvres classées par thème et par fonction de la littérature.",
    blocs: [
      { liste: [
        "**Le cours** : la méthode de la dissertation, étape par étape, avec des exercices corrigés.",
        "**Les sujets** : des sujets du bac et des sujets corrigés.",
        "**Les œuvres** : plus de 400 fiches (romans, poésie, théâtre, d’Afrique et d’ailleurs), avec les arguments qu’elles permettent d’illustrer.",
        "**J’ai un devoir** : l’élève colle son sujet et l’appli l’aide à le comprendre.",
        "**Les outils** : dictionnaire littéraire, formules pour la copie, arguments par fonction."
      ] },
      { p: "Une partie est gratuite : des leçons, des fiches et des sujets corrigés au choix, et l’atelier d’entraînement. L’accès complet est payant, par Mobile Money ou Wave." }
    ],
    voir: ["qu-est-ce-que-la-dissertation-litteraire", "comment-faire-une-dissertation-litteraire"]
  }
];
