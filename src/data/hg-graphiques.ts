import type { QuestionHG } from "./hg-types";

// Graphiques et tableaux de l'histoire-géographie (site d'essai). Uniquement de vrais chiffres officiels, source citée.
// Les règles de construction (échelle, titre, source) ne sont pas dans le document du professeur : elles sont à faire valider.

/** Recensements généraux de la population (RGPH) de Côte d'Ivoire : population totale. */
export const RECENSEMENTS = [
  { annee: 1975, pop: 6_709_600 },
  { annee: 1988, pop: 10_815_694 },
  { annee: 1998, pop: 15_366_672 },
  { annee: 2014, pop: 22_671_331 },
  { annee: 2021, pop: 29_389_150 }
];
export const SOURCE_RECENSEMENTS = "Institut national de la statistique (INS), recensements généraux de la population de 1975, 1988, 1998, 2014 et 2021.";

/** Population par sexe aux deux derniers recensements. */
export const TABLEAU_SEXE = {
  titre: "Population de la Côte d'Ivoire selon le sexe",
  colonnes: ["2014", "2021"],
  lignes: [
    { nom: "Hommes", valeurs: [11_708_244, 15_344_990] },
    { nom: "Femmes", valeurs: [10_963_087, 14_044_160] },
    { nom: "Total", valeurs: [22_671_331, 29_389_150], total: true }
  ],
  source: "INS, RGPH 2014 et RGPH 2021 (résultats définitifs)."
};

/** Taux d'accroissement annuel moyen de la population entre deux recensements (en %). */
export const ACCROISSEMENT = [
  { periode: "1975-1988", taux: 3.8 },
  { periode: "1988-1998", taux: 3.3 },
  { periode: "1998-2021", taux: 2.9 }
];
export const SOURCE_ACCROISSEMENT = "INS, RGPH 2021 (résultats définitifs).";

export const QUESTIONS_TABLEAU: QuestionHG[] = [
  { q: "Dans ce tableau, quelle ligne donne la tendance générale ?", choix: ["La ligne Total", "La ligne Hommes", "La ligne Femmes"], pourquoi: "Dans un tableau statistique, la tendance générale est donnée par la ligne totale." },
  { q: "Quelle est la tendance générale entre 2014 et 2021 ?", choix: ["La population augmente", "La population baisse", "La population ne change pas"], pourquoi: "Le total passe d'environ 22,7 millions à environ 29,4 millions d'habitants." },
  { q: "Quelle est l'ampleur de cette hausse ?", choix: ["Environ 6,7 millions d'habitants de plus en 7 ans", "Environ 700 habitants de plus", "La population a doublé"], pourquoi: "29 389 150 − 22 671 331 = 6 717 819, soit environ 6,7 millions." },
  { q: "Que montrent les lignes Hommes et Femmes ?", choix: ["Les deux augmentent, et les hommes restent un peu plus nombreux", "Les femmes sont plus nombreuses", "Le nombre de femmes baisse"], pourquoi: "En 2021 : 15,3 millions d'hommes et 14,0 millions de femmes ; les deux lignes augmentent." }
];

export const QUESTIONS_COURBE: QuestionHG[] = [
  { q: "Quelle est la tendance générale de la courbe ?", choix: ["Une hausse continue de la population", "Une baisse continue", "Une hausse puis une baisse"], pourquoi: "À chaque recensement, la population est plus nombreuse que la fois précédente." },
  { q: "Quelle est l'ampleur du phénomène entre 1975 et 2021 ?", choix: ["La population est multipliée par plus de 4", "La population augmente de 10 %", "La population est divisée par 2"], pourquoi: "On passe de 6,7 millions à 29,4 millions : 29,4 ÷ 6,7 ≈ 4,4." },
  { q: "Voit-on une rupture sur cette courbe ?", choix: ["Non : la courbe monte à chaque recensement, sans chute", "Oui : une forte baisse en 1998", "Oui : la population s'arrête de croître en 2014"], pourquoi: "Une rupture, c'est un moment où l'évolution change nettement. Ici, la population augmente toujours." },
  { q: "Dans un commentaire, que fais-tu après cette description ?", choix: ["L'explication, par des événements historiques, géographiques, économiques…", "Rien : la description suffit", "Je recopie les chiffres du tableau"], pourquoi: "Le commentaire d'un graphique se fait en deux étapes : la description, puis l'explication." }
];

export const QUESTIONS_HISTOGRAMME: QuestionHG[] = [
  { q: "Que représente chaque bande de cet histogramme ?", choix: ["Le taux d'accroissement annuel moyen sur une période", "Le nombre d'habitants", "Le nombre de recensements"], pourquoi: "Lis toujours le titre et l'axe vertical : ici, un taux en %." },
  { q: "Quelle est la tendance générale ?", choix: ["Le taux baisse d'une période à l'autre", "Le taux augmente", "Le taux reste le même"], pourquoi: "3,8 %, puis 3,3 %, puis 2,9 %." },
  { q: "Si on compare avec la courbe de la population, que peut-on dire ?", choix: ["La population augmente toujours, mais de moins en moins vite", "La population baisse", "Les deux graphiques se contredisent"], pourquoi: "Le nombre d'habitants monte (courbe), mais le rythme de la hausse ralentit (histogramme)." }
];

/** Construction : les règles sont à faire valider par le professeur. */
export const QUESTIONS_CONSTRUIRE: QuestionHG[] = [
  { q: "Sur quel axe places-tu les années ?", choix: ["L'axe horizontal", "L'axe vertical"], pourquoi: "Le temps se place sur l'axe horizontal ; les quantités (ici le nombre d'habitants) sur l'axe vertical." },
  { q: "Les années 1975, 1988, 1998, 2014 et 2021 : comment les places-tu sur l'axe ?", choix: ["En respectant les écarts : 1 cm pour 5 ans, par exemple", "À égale distance les unes des autres", "Dans le désordre"], pourquoi: "Les recensements ne sont pas espacés régulièrement (13 ans, 10 ans, 16 ans, 7 ans). Pour que la courbe soit juste, l'échelle doit respecter ces écarts." },
  { q: "Que dois-tu toujours écrire autour de ta courbe ?", choix: ["Un titre, les unités des axes et la source", "Seulement ton nom", "Rien, la courbe suffit"], pourquoi: "Sans titre, sans unités et sans source, on ne sait pas ce que montre la courbe." }
];

// ————— Autres graphiques (ajoutés le 8 décembre 2026). Toujours de vrais chiffres, source citée. —————

/** RGPH 2021 : population par groupe d'âge de 5 ans et par sexe (effectifs). Âge non déclaré exclu. */
export const AGES_2021 = {
  groupes: ["0-4", "5-9", "10-14", "15-19", "20-24", "25-29", "30-34", "35-39", "40-44", "45-49", "50-54", "55-59", "60-64", "65-69", "70-74", "75-79", "80 et +"],
  hommes: [1_906_918, 2_046_712, 1_874_880, 1_698_488, 1_527_341, 1_209_371, 1_163_625, 1_033_936, 865_312, 609_354, 458_662, 308_261, 252_433, 162_331, 103_482, 54_911, 30_402 + 12_545 + 5_885 + 2_842 + 4_164],
  femmes: [1_789_383, 1_909_238, 1_698_142, 1_529_343, 1_470_418, 1_239_670, 1_148_477, 913_966, 665_742, 440_056, 360_814, 267_244, 222_897, 141_412, 100_911, 59_487, 39_502 + 17_461 + 9_391 + 3_831 + 5_903]
};
export const SOURCE_AGES = "INS, RGPH 2021, repris par l'Annuaire démographique des Nations unies (population par âge et par sexe au recensement du 8 novembre 2021).";
const SOMME = (t: number[]) => t.reduce((a, b) => a + b, 0);
export const TOTAL_AGES = SOMME(AGES_2021.hommes) + SOMME(AGES_2021.femmes);
/** Part de chaque groupe (en % de la population totale), arrondie au dixième. */
export const pct = (n: number) => Math.round((n / TOTAL_AGES) * 1000) / 10;

/** Pyramide simplifiée pour la construction : groupes de 10 ans (calculés à partir du tableau ci-dessus). */
export const PYRAMIDE_10 = (() => {
  const g = ["0-9", "10-19", "20-29", "30-39", "40-49", "50-59", "60-69", "70 et +"];
  const somme = (t: number[], i: number) => i === 7 ? t.slice(14).reduce((a, b) => a + b, 0) : t[2 * i] + t[2 * i + 1];
  return g.map((nom, i) => ({ nom, hommes: pct(somme(AGES_2021.hommes, i)), femmes: pct(somme(AGES_2021.femmes, i)) }));
})();

/** Grands groupes d'âge (diagramme circulaire), calculés à partir du RGPH 2021. */
export const GRANDS_AGES = (() => {
  const tous = AGES_2021.hommes.map((h, i) => h + AGES_2021.femmes[i]);
  const jeunes = SOMME(tous.slice(0, 3)), vieux = SOMME(tous.slice(13));
  const adultes = TOTAL_AGES - jeunes - vieux;
  return [
    { nom: "Moins de 15 ans", part: pct(jeunes) },
    { nom: "15 à 64 ans", part: pct(adultes) },
    { nom: "65 ans et plus", part: pct(vieux) }
  ];
})();

/** Milieu de résidence (diagramme semi-circulaire). */
export const MILIEU_2021 = [
  { nom: "Urbain", part: 52.5, effectif: 15_428_957 },
  { nom: "Rural", part: 47.5, effectif: 13_960_193 }
];
export const SOURCE_MILIEU = "INS, RGPH 2021, résultats globaux définitifs.";

/** Normales climatiques d'Abidjan (station de l'aéroport, 5°15' N). Températures moyennes en °C, précipitations en mm. */
export const CLIMAT_ABIDJAN = {
  mois: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  noms: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  t: [27.3, 28.1, 28.4, 28.4, 27.9, 26.5, 25.4, 24.6, 25.3, 26.6, 27.7, 27.7],
  p: [28.8, 36.8, 82.6, 159.4, 266.0, 411.5, 159.9, 45.0, 73.6, 216.6, 188.7, 81.2]
};
export const SOURCE_CLIMAT = "Normales climatiques de la station d'Abidjan (OMM 65578), publiées par l'Agence météorologique du Japon (JMA) à partir des données de l'Organisation météorologique mondiale.";

/** Relief d'exercice, IMAGINAIRE : il sert seulement à apprendre la coupe topographique. Distances en cm sur la carte. */
export const COUPE = {
  echelle: "1/50 000 (1 cm sur la carte = 500 m sur le terrain)",
  longueur: 8,
  sommet: { x: 5.1, alt: 520 },
  courbes: [
    { alt: 100, gauche: 0.4, droite: 7.6 },
    { alt: 200, gauche: 1.4, droite: 7.2 },
    { alt: 300, gauche: 2.5, droite: 6.7 },
    { alt: 400, gauche: 3.6, droite: 6.2 },
    { alt: 500, gauche: 4.5, droite: 5.7 }
  ]
};
/** Points du profil, de A vers B. */
export const POINTS_COUPE = [...COUPE.courbes.map(c => ({ x: c.gauche, alt: c.alt })), ...[...COUPE.courbes].reverse().map(c => ({ x: c.droite, alt: c.alt }))];

export const QUESTIONS_CIRCULAIRE: QuestionHG[] = [
  { q: "Quel est le plus grand secteur ?", choix: ["Les 15 à 64 ans, environ 59 %", "Les moins de 15 ans", "Les 65 ans et plus"], pourquoi: "Le secteur des 15 à 64 ans occupe plus de la moitié du cercle : 59,2 %." },
  { q: "Que montre la part des moins de 15 ans (38,2 %) ?", choix: ["Une population très jeune : près de 4 habitants sur 10 ont moins de 15 ans", "Une population âgée", "Une population qui baisse"], pourquoi: "38,2 %, c'est presque 4 personnes sur 10 : c'est le signe d'une population jeune." },
  { q: "Quel angle correspond aux 65 ans et plus (2,6 %) ?", choix: ["Environ 9°", "Environ 26°", "Environ 2,6°"], pourquoi: "2,6 × 3,6 ≈ 9,4°." }
];
export const QUESTIONS_SEMI: QuestionHG[] = [
  { q: "Que montre ce diagramme ?", choix: ["Un peu plus de la moitié des habitants vivent en ville", "La majorité vit à la campagne", "La population urbaine baisse"], pourquoi: "52,5 % urbain contre 47,5 % rural en 2021." },
  { q: "Quel angle mesure le secteur « Urbain » ?", choix: ["94,5°", "189°", "52,5°"], pourquoi: "Sur un demi-cercle : 52,5 × 1,8 = 94,5°." },
  { q: "Ce diagramme permet-il de dire si les villes grandissent ?", choix: ["Non : il montre une seule année ; il faudrait comparer plusieurs dates", "Oui, très clairement"], pourquoi: "Un diagramme circulaire ou semi-circulaire montre une répartition à une date, pas une évolution." }
];
export const QUESTIONS_PYRAMIDE: QuestionHG[] = [
  { q: "Quelle est la forme générale de la pyramide ?", choix: ["Une base large et un sommet étroit", "Une forme de cloche, presque droite", "Un sommet plus large que la base"], pourquoi: "Les barres les plus longues sont en bas : les jeunes sont les plus nombreux." },
  { q: "Que montre cette forme ?", choix: ["Une population jeune, avec une forte natalité", "Une population vieillissante", "Une population qui ne fait plus d'enfants"], pourquoi: "Une base large signifie beaucoup d'enfants, donc une natalité élevée." },
  { q: "Entre 35 et 49 ans, que remarques-tu en comparant les deux côtés ?", choix: ["Les barres des hommes sont nettement plus longues que celles des femmes", "Les femmes sont plus nombreuses", "Il n'y a aucune différence"], pourquoi: "Par exemple, 40-44 ans : 865 312 hommes contre 665 742 femmes. L'explication (par exemple des migrations de travail) se cherche dans le cours." },
  { q: "Que montre le sommet très étroit ?", choix: ["Peu de personnes âgées", "Beaucoup de personnes âgées", "Une erreur du recensement"], pourquoi: "Les 65 ans et plus ne font qu'environ 2,6 % de la population." }
];
export const QUESTIONS_OMBRO: QuestionHG[] = [
  { q: "Combien de saisons des pluies vois-tu à Abidjan ?", choix: ["Deux : une grande vers juin, une petite vers octobre", "Une seule", "Aucune"], pourquoi: "Les bandes montent jusqu'en juin (411,5 mm), baissent, puis remontent en octobre (216,6 mm)." },
  { q: "Quel est le mois le plus pluvieux ?", choix: ["Juin, avec 411,5 mm", "Octobre", "Janvier"], pourquoi: "C'est la bande la plus haute." },
  { q: "Les températures sont-elles très variables ?", choix: ["Non : entre 24,6 °C et 28,4 °C, elles restent élevées toute l'année", "Oui : il fait froid en août", "Oui : plus de 20 °C d'écart"], pourquoi: "L'amplitude thermique est faible : 28,4 − 24,6 = 3,8 °C." },
  { q: "Août est-il un mois sec ?", choix: ["Oui : 45 mm, c'est moins que 2 × 24,6 = 49,2", "Non : il pleut toute l'année", "On ne peut pas le savoir"], pourquoi: "Un mois est sec quand P < 2T. En août, la bande passe sous la courbe : c'est la petite saison sèche." }
];
export const QUESTIONS_COUPE: QuestionHG[] = [
  { q: "Quelle est l'altitude du sommet ?", choix: ["520 m", "500 m", "100 m"], pourquoi: "Le sommet est marqué sur la carte : 520 m. Il dépasse la dernière courbe (500 m)." },
  { q: "De quel côté la pente est-elle la plus forte ?", choix: ["Du côté de B, à l'est : les courbes sont serrées", "Du côté de A, à l'ouest", "Les deux pentes sont pareilles"], pourquoi: "Côté B, les courbes sont espacées d'environ 0,5 cm ; côté A, d'environ 1 cm. Courbes serrées = pente forte." },
  { q: "Quelle est l'équidistance des courbes ?", choix: ["100 m", "50 m", "500 m"], pourquoi: "Les courbes vont de 100 en 100 : 100, 200, 300, 400, 500 m." }
];
