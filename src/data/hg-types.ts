import type { BlocFormation } from "./formation";

// Histoire-Géographie : contenu préparé à partir du document « La méthodologie de l'évaluation » d'un professeur
// d'histoire-géographie (décembre 2026). Rien n'est inventé : chaque leçon renvoie à la partie du document.
// Les ajouts sont marqués { valider } et les contenus que seul le professeur peut fournir { completer }.
// SITE D'ESSAI SEULEMENT, en attendant la validation du professeur.

export type BlocHG = BlocFormation | { valider: string } | { completer: string };

/** Question à choix : la première proposition est la bonne (l'ordre est mélangé à l'écran). */
export interface QuestionHG { q: string; choix: string[]; pourquoi: string; indice?: string; sujet?: string }

export type MethodeHG = "d" | "c";

export interface LeconHG {
  id: string;
  m: MethodeHG;
  partie: string;
  titre: string;
  /** Une ligne : l'essentiel de la leçon. */
  essentiel: string;
  /** Partie du document du professeur d'où vient la leçon (« I-1-a »). */
  source: string;
  blocs: BlocHG[];
  quiz: QuestionHG[];
}

export interface ExerciceHG { id: string; m: MethodeHG; titre: string; consigne: string; valider?: string; questions: QuestionHG[] }

export interface EtapeAtelierHG { phase: string; titre: string; consigne: string; rappel?: string[]; champs: string[] }
