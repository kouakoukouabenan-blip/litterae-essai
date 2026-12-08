import type { BlocHG, QuestionHG } from "./hg-types";

// L'atelier des graphiques (commentaire de document, site d'essai) : pour chaque graphique,
// Comprendre (ce que c'est, comment le lire), Lire (un vrai graphique + questions) et Construire (pas à pas).
// Le document du professeur nomme ces graphiques et donne la méthode « décrire puis expliquer » ;
// les règles de construction sont les règles habituelles des manuels : elles restent à faire valider.

export interface FicheGraphique {
  id: string;
  nom: string;
  /** Une ligne sous le titre. */
  court: string;
  /** Pour quoi on l'utilise. */
  usage: string;
  comprendre: BlocHG[];
  /** Explication écrite de la construction, étape par étape (onglet Construire, avant l'exercice). */
  construire: BlocHG[];
  questions: QuestionHG[];
}

const VALIDER_REGLES: BlocHG = { valider: "Ces règles de construction sont les règles habituelles des manuels d'histoire-géographie ; elles ne figurent pas dans le document du professeur et doivent être validées." };

export const FICHES_GRAPHIQUES: FicheGraphique[] = [
  {
    id: "tableau", nom: "Le tableau statistique", court: "Des chiffres rangés en lignes et en colonnes", usage: "Présenter des chiffres précis",
    comprendre: [
      { p: "**Un tableau statistique range des chiffres en lignes et en colonnes.** Il ne dessine rien : c'est à toi de faire parler les chiffres." },
      { h: "Comment le lire" },
      { etapes: [
        ["Le titre", "De quoi parle le tableau, où et quand ?"],
        ["Les unités", "Des habitants, des tonnes, des milliards de francs CFA, des % ? Une erreur d'unité fausse tout le commentaire."],
        ["La ligne total", "C'est elle qui donne la tendance générale (règle du document du professeur)."],
        ["Les autres lignes", "Elles précisent : quelle ligne augmente le plus, laquelle baisse ?"],
        ["La source", "Qui a produit ces chiffres, et quand ?"]
      ] },
      { h: "Deux calculs qui font la différence" },
      { def: [
        ["La part (en %)", "partie ÷ total × 100. Exemple : en 2021, 14 044 160 femmes ÷ 29 389 150 habitants × 100 ≈ 47,8 %."],
        ["Le taux de variation (en %)", "(valeur d'arrivée − valeur de départ) ÷ valeur de départ × 100. Exemple : de 2014 à 2021, (29 389 150 − 22 671 331) ÷ 22 671 331 × 100 ≈ 29,6 % de hausse."]
      ] },
      { piege: "Ne recopie pas tout le tableau dans ta copie. Choisis les chiffres qui prouvent ce que tu dis, et arrondis-les (« environ 29,4 millions »)." },
      { valider: "Les deux calculs et le conseil d'arrondir sont des ajouts." }
    ],
    construire: [
      { p: "**On ne te demande pas de construire un tableau, mais souvent de le transformer en graphique** : une courbe si les chiffres suivent des années, un histogramme pour comparer des quantités, un diagramme circulaire pour des parts d'un total." },
      { p: "Avant de dessiner, fais les calculs utiles au brouillon (parts, taux de variation). Entraîne-toi ci-dessous." },
      VALIDER_REGLES
    ],
    questions: []
  },
  {
    id: "courbe", nom: "La courbe d'évolution", court: "Une ligne qui suit une quantité dans le temps", usage: "Montrer une évolution dans le temps",
    comprendre: [
      { p: "**La courbe d'évolution montre comment une quantité change au fil du temps.** Les années sont sur l'axe horizontal, la quantité sur l'axe vertical ; chaque point est une valeur, et la ligne relie les points." },
      { h: "Comment la lire" },
      { etapes: [
        ["Le titre et les axes", "Que mesure-t-on, en quelle unité, sur quelle période ?"],
        ["La tendance générale", "Du premier au dernier point : hausse, baisse, stabilité ?"],
        ["L'ampleur", "De combien la valeur change-t-elle ? Multipliée par 2, par 4 ?"],
        ["Les ruptures", "Les moments où la pente change nettement : la courbe monte plus vite, ralentit, chute."]
      ] },
      { piege: "Une courbe plus raide ne veut pas dire une valeur plus grande, mais un changement plus rapide." }
    ],
    construire: [
      { p: "**Pour construire une courbe, tu traces deux axes, tu choisis une échelle, tu places chaque point, puis tu les relies et tu habilles le graphique.**" },
      { etapes: [
        ["Tracer les axes", "Un axe horizontal pour le temps (les années), un axe vertical pour la quantité. Écris l'unité au bout de chaque axe."],
        ["Choisir l'échelle du temps", "Une échelle régulière : par exemple 1 cm pour 5 ans. Les années doivent être espacées selon leur vrai écart, même si les dates du tableau ne sont pas régulières (1975, 1988, 1998…)."],
        ["Choisir l'échelle des quantités", "Regarde la plus grande valeur et choisis une échelle qui tient sur ta feuille : par exemple 1 cm pour 5 millions d'habitants si la plus grande valeur est 29,4 millions. Commence à 0."],
        ["Placer les points", "Pour chaque ligne du tableau : monte à la verticale de l'année jusqu'à la hauteur de la valeur, et marque un point."],
        ["Relier les points", "À la règle, d'un point au suivant, sans dépasser le premier ni le dernier."],
        ["Habiller", "Un titre (quoi, où, quand), la source sous le graphique, et une légende s'il y a plusieurs courbes."]
      ] },
      { regle: "Axes, échelles, points, relier, titre et source." },
      VALIDER_REGLES
    ],
    questions: []
  },
  {
    id: "histogramme", nom: "L'histogramme", court: "Des bandes dont la hauteur montre une quantité", usage: "Comparer des quantités",
    comprendre: [
      { p: "**L'histogramme, ou diagramme en bandes, représente chaque quantité par une bande dont la hauteur est proportionnelle à la valeur.** Il sert à comparer : quelle bande est la plus haute, la plus basse ?" },
      { h: "Comment le lire" },
      { etapes: [
        ["Le titre et l'axe vertical", "Que représente la hauteur d'une bande, et en quelle unité ?"],
        ["La plus haute et la plus basse", "Repère les extrêmes et donne leurs valeurs."],
        ["La tendance", "Si les bandes suivent le temps, les hauteurs montent-elles ou descendent-elles ?"]
      ] },
      { piege: "Dans un histogramme, seule la hauteur compte. Toutes les bandes ont la même largeur." }
    ],
    construire: [
      { p: "**Pour construire un histogramme, tu traces les axes, tu choisis une échelle verticale, puis tu dresses une bande de même largeur pour chaque valeur.**" },
      { etapes: [
        ["Tracer les axes", "Les catégories (ou les périodes) sur l'axe horizontal, les valeurs sur l'axe vertical, à partir de 0."],
        ["Choisir l'échelle", "Par exemple 1 cm pour 1 % : la bande la plus haute doit tenir sur la feuille."],
        ["Dessiner les bandes", "Toutes de la même largeur, séparées par le même espace. La hauteur de chaque bande correspond à sa valeur."],
        ["Écrire les valeurs", "Tu peux écrire la valeur au-dessus de chaque bande."],
        ["Habiller", "Titre, unité de l'axe vertical, nom des catégories, source."]
      ] },
      VALIDER_REGLES
    ],
    questions: []
  },
  {
    id: "circulaire", nom: "Le diagramme circulaire", court: "Un cercle partagé en parts d'un total", usage: "Montrer comment un total se répartit",
    comprendre: [
      { p: "**Le diagramme circulaire partage un cercle en secteurs : chaque secteur est une part d'un total.** Le cercle entier vaut 100 %, c'est-à-dire 360 degrés." },
      { h: "Comment le lire" },
      { etapes: [
        ["Le titre", "Quel total est partagé ? (la population, la production, les exportations…)"],
        ["La légende", "À quoi correspond chaque couleur ?"],
        ["Le plus grand secteur", "C'est la part dominante : donne son pourcentage."],
        ["Les petits secteurs", "Ils comptent aussi : une petite part peut être un fait important."]
      ] },
      { piege: "Un diagramme circulaire montre des parts, pas une évolution. Pour comparer deux années, il faut deux cercles." }
    ],
    construire: [
      { p: "**Pour construire un diagramme circulaire, tu transformes chaque pourcentage en degrés (× 3,6), puis tu traces les secteurs au rapporteur.**" },
      { etapes: [
        ["Vérifier le total", "Les pourcentages doivent faire 100 %."],
        ["Calculer les angles", "Angle = pourcentage × 3,6 (car 360 ÷ 100 = 3,6). Exemple : 38,2 % × 3,6 ≈ 137,5°. Vérifie que la somme des angles fait 360°."],
        ["Tracer le cercle", "Au compas, avec un rayon de 3 à 4 cm. Marque le centre."],
        ["Tracer un premier rayon", "Du centre vers le haut (vers « midi »)."],
        ["Mesurer chaque angle au rapporteur", "Pose le centre du rapporteur sur le centre du cercle, le zéro sur le rayon, marque l'angle et trace le rayon suivant. Recommence à partir de ce nouveau rayon."],
        ["Colorier et légender", "Une couleur par secteur, une légende, un titre et la source."]
      ] },
      { regle: "Angle = % × 3,6. Le cercle entier = 360°." },
      VALIDER_REGLES
    ],
    questions: []
  },
  {
    id: "semi-circulaire", nom: "Le diagramme semi-circulaire", court: "Un demi-cercle partagé en parts", usage: "Montrer une répartition, sur un demi-cercle",
    comprendre: [
      { p: "**Le diagramme semi-circulaire fonctionne comme le diagramme circulaire, mais sur un demi-cercle.** Le demi-cercle entier vaut 100 %, c'est-à-dire 180 degrés." },
      { p: "On le lit de la même façon : le titre, la légende, la part la plus grande, les petites parts." },
      { piege: "Ne multiplie pas par 3,6 : sur un demi-cercle, c'est × 1,8." }
    ],
    construire: [
      { p: "**Pour construire un diagramme semi-circulaire, tu transformes chaque pourcentage en degrés (× 1,8), puis tu traces les secteurs au rapporteur sur un demi-cercle.**" },
      { etapes: [
        ["Calculer les angles", "Angle = pourcentage × 1,8 (car 180 ÷ 100 = 1,8). La somme doit faire 180°."],
        ["Tracer le demi-cercle", "Au compas, avec son diamètre horizontal. Marque le centre."],
        ["Partir de la gauche", "Le premier secteur commence sur le rayon de gauche."],
        ["Mesurer chaque angle au rapporteur", "Le centre du rapporteur sur le centre du demi-cercle, puis un angle après l'autre."],
        ["Colorier et légender", "Une couleur par secteur, une légende, un titre et la source."]
      ] },
      { regle: "Angle = % × 1,8. Le demi-cercle = 180°." },
      VALIDER_REGLES
    ],
    questions: []
  },
  {
    id: "pyramide", nom: "La pyramide des âges", court: "La population par âge et par sexe", usage: "Montrer la structure d'une population",
    comprendre: [
      { p: "**La pyramide des âges représente une population selon l'âge et le sexe.** Les hommes sont à gauche, les femmes à droite ; les plus jeunes en bas, les plus âgés en haut. Chaque barre horizontale est un groupe d'âge." },
      { h: "Comment la lire" },
      { etapes: [
        ["La forme générale", "Une base large et un sommet étroit : une population jeune. Une forme plus droite (en « cloche ») : une population qui vieillit."],
        ["La base", "Elle montre les naissances récentes : beaucoup d'enfants veut dire une forte natalité."],
        ["Le sommet", "Peu de personnes âgées : l'espérance de vie est encore limitée, ou la population a été très jeune."],
        ["Les creux et les bosses", "Une barre plus courte que ses voisines signale un événement (guerre, épidémie, départs) ; une barre plus longue, des arrivées ou une hausse des naissances."],
        ["Hommes et femmes", "Compare les deux côtés groupe par groupe."]
      ] },
      { piege: "Lis l'unité : la pyramide peut être en effectifs (nombre de personnes) ou en % de la population totale." }
    ],
    construire: [
      { p: "**Pour construire une pyramide des âges, tu traces un axe vertical des âges au milieu, puis, pour chaque groupe d'âge, une barre horizontale vers la gauche pour les hommes et vers la droite pour les femmes.**" },
      { etapes: [
        ["Calculer les parts", "Si le tableau donne des effectifs, calcule la part de chaque groupe : effectif ÷ population totale × 100."],
        ["Tracer l'axe des âges", "Un axe vertical au milieu de la feuille, avec les groupes d'âge de bas en haut (0-4, 5-9…). Toutes les barres auront la même épaisseur."],
        ["Tracer l'axe horizontal", "En bas, de chaque côté du milieu, avec la même échelle à gauche et à droite : par exemple 1 cm pour 2 %."],
        ["Dessiner les barres des hommes", "À gauche, chaque barre a la longueur de la part du groupe."],
        ["Dessiner les barres des femmes", "À droite, de la même façon."],
        ["Habiller", "« Hommes » à gauche, « Femmes » à droite, le titre (quel pays, quelle année), l'unité et la source."]
      ] },
      { p: "Dans l'exercice, pour ne pas y passer une heure, nous avons regroupé les âges par 10 ans. Au devoir, les groupes sont souvent de 5 ans." },
      VALIDER_REGLES
    ],
    questions: []
  },
  {
    id: "ombrothermique", nom: "Le diagramme ombrothermique", court: "Les pluies et les températures d'un lieu, mois par mois", usage: "Décrire un climat",
    comprendre: [
      { p: "**Le diagramme ombrothermique montre le climat d'un lieu : les précipitations de chaque mois en bandes, les températures moyennes en courbe.** Il permet de repérer les saisons sèches et les saisons des pluies." },
      { h: "Comment le lire" },
      { etapes: [
        ["Le lieu et les axes", "Les mois en bas ; les précipitations (mm) sur un axe, les températures (°C) sur l'autre."],
        ["Les températures", "Sont-elles élevées toute l'année ? Quel est l'écart entre le mois le plus chaud et le plus frais (l'amplitude thermique) ?"],
        ["Les pluies", "Quel est le mois le plus pluvieux ? Combien de saisons des pluies ?"],
        ["Les mois secs", "Un mois est sec quand ses précipitations (en mm) sont inférieures au double de sa température (en °C) : P < 2T. Sur le diagramme, la bande passe sous la courbe."]
      ] },
      { piege: "Le diagramme ne marche que si l'échelle des pluies est le double de celle des températures (10 °C en face de 20 mm). Sinon, la règle P < 2T ne se voit plus." }
    ],
    construire: [
      { p: "**Pour construire un diagramme ombrothermique, tu traces deux axes verticaux dont les échelles respectent P = 2T, puis les bandes des pluies et la courbe des températures.**" },
      { etapes: [
        ["Tracer l'axe des mois", "12 cases de même largeur, de janvier à décembre."],
        ["Tracer l'axe des pluies", "À gauche (ou à droite), en mm : par exemple 1 cm pour 50 mm, jusqu'au mois le plus pluvieux."],
        ["Tracer l'axe des températures", "De l'autre côté, avec une échelle deux fois plus petite en chiffres : en face de 20 mm, écris 10 °C ; en face de 100 mm, 50 °C."],
        ["Dessiner les bandes des pluies", "Une bande par mois, en bleu, de la hauteur des précipitations."],
        ["Placer les températures", "Un point au milieu de chaque mois, à la hauteur de la température, puis relie-les en rouge."],
        ["Repérer les mois secs", "Là où la bande bleue est sous la courbe rouge. Habille : nom du lieu, légende, source."]
      ] },
      { regle: "Échelle : 10 °C en face de 20 mm (P = 2T). Mois sec si P < 2T." },
      VALIDER_REGLES
    ],
    questions: []
  },
  {
    id: "coupe", nom: "La coupe topographique", court: "Le relief vu de profil, à partir d'une carte", usage: "Montrer la forme du relief",
    comprendre: [
      { p: "**La coupe topographique dessine le relief de profil, le long d'une ligne tracée sur une carte (de A à B).** Elle se construit à partir des courbes de niveau." },
      { def: [
        ["Courbe de niveau", "Une ligne qui relie tous les points de même altitude."],
        ["Équidistance", "L'écart d'altitude entre deux courbes voisines (ici 100 m)."],
        ["Pente", "Courbes serrées : pente forte. Courbes écartées : pente douce."]
      ] },
      { h: "Comment la lire" },
      { p: "Repère le point le plus haut et le plus bas, la forme du relief (colline, plateau, vallée) et les pentes : où la ligne monte-t-elle vite, où monte-t-elle doucement ?" }
    ],
    construire: [
      { p: "**Pour construire une coupe, tu reportes, sur une bande de papier, chaque endroit où la ligne AB coupe une courbe de niveau, puis tu places ces points à leur altitude sur un graphique et tu les relies.**" },
      { etapes: [
        ["Poser une bande de papier sur AB", "Marque A et B, puis un trait à chaque courbe de niveau coupée, avec son altitude."],
        ["Tracer le cadre", "Un axe horizontal de la longueur de AB (même échelle que la carte), un axe vertical des altitudes : par exemple 1 cm pour 100 m."],
        ["Reporter les traits", "Pose la bande sur l'axe horizontal et reporte chaque trait."],
        ["Placer les points", "Au-dessus de chaque trait, à la hauteur de son altitude."],
        ["Relier en arrondissant", "Relie les points par une ligne souple : le relief n'a pas d'angles. Au sommet, ne dépasse pas l'altitude indiquée."],
        ["Habiller", "A et B aux extrémités, les deux échelles, un titre, l'orientation (ouest-est…)."]
      ] },
      { p: "Le relief de l'exercice est **imaginaire** : il sert seulement à apprendre la méthode." },
      VALIDER_REGLES
    ],
    questions: []
  }
];
