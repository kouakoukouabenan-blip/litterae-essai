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
