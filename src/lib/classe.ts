import { read, write } from "./storage";
import { METHODES, type Methode } from "./methodes";

/**
 * La classe de l'élève (Seconde, Première, Terminale) et ce qu'il travaille en ce moment en classe.
 * Demande d'Atikan, 2026-12-16 : une expérience adaptée au niveau, dans une seule appli.
 * Source : progression officielle DPFC 2026-2027 du second cycle (expression écrite).
 * Les lycées ne suivent pas la progression semaine par semaine : l'appli devine seulement à partir du mois,
 * et l'élève confirme ou corrige d'un toucher.
 */
export type Classe = "seconde" | "premiere" | "terminale" | "autre";
export const CLASSES: { id: Exclude<Classe, "autre">; nom: string }[] = [
  { id: "seconde", nom: "Seconde" },
  { id: "premiere", nom: "Première" },
  { id: "terminale", nom: "Terminale" }
];
export const nomClasse = (c: Classe | null) => CLASSES.find(x => x.id === c)?.nom ?? "";

/** Méthodes de français travaillées dans chaque classe, dans l'ordre de l'année. */
const METHODES_CLASSE: Record<Exclude<Classe, "autre">, string[]> = {
  seconde: ["resume", "commentaire"],
  premiere: ["commentaire", "resume", "dissertation"],
  terminale: ["dissertation", "commentaire", "resume"]
};

/** Ce qui se fait en général selon le mois (1 = janvier). */
function devinerSelonMois(c: Classe, mois: number): string | null {
  if (c === "seconde") return mois >= 9 ? "resume" : "commentaire";
  if (c === "premiere") return mois >= 9 && mois <= 11 ? "commentaire" : mois === 12 || mois <= 3 ? "resume" : "dissertation";
  if (c === "terminale") return mois === 9 || mois === 10 ? "dissertation" : mois >= 11 || mois === 1 ? "commentaire" : "resume";
  return null;
}

/** Année scolaire : 2026 pour 2026-2027 (la rentrée est en septembre). */
const anneeScolaire = (d = new Date()) => d.getMonth() + 1 >= 9 ? d.getFullYear() : d.getFullYear() - 1;

// Clés du téléphone.
const CLASSE = "classe";                 // Classe | absent
const EN_CLASSE = "en-classe";           // { id, devine } : méthode travaillée en classe + ce que l'appli devinait alors
const ANNEE = "classe-annee";            // année scolaire où la classe a été choisie ou confirmée
const PLUS_TARD = "classe-plus-tard";    // date (ms) avant laquelle on ne redemande pas la classe

interface EnClasse { id: string; devine: string | null }

export const classe = () => read<Classe | null>(CLASSE, null);
const pretes = () => METHODES.filter(m => m.prete && m.matiere === "francais");

/** Méthode que l'appli devine pour aujourd'hui (seulement parmi les méthodes prêtes). */
export function methodeDevinee(c: Classe | null = classe()): string | null {
  const id = c ? devinerSelonMois(c, new Date().getMonth() + 1) : null;
  return id && pretes().some(m => m.id === id) ? id : null;
}

/** Les méthodes de français de la classe, dans l'ordre de l'année ; toutes si la classe n'est pas connue. */
export function methodesDeLaClasse(c: Classe | null = classe()): Methode[] {
  const ids = c && c !== "autre" ? METHODES_CLASSE[c] : null;
  const p = pretes();
  return ids ? ids.map(id => p.find(m => m.id === id)).filter((m): m is Methode => !!m) : p;
}

/** Une méthode que la classe ne travaille pas encore (la dissertation en Seconde) : « En Première ». */
export function plusTard(m: Methode, c: Classe | null = classe()): string | null {
  if (c === "seconde" && m.id === "dissertation") return "En Première";
  return null;
}

/** Toutes les méthodes prêtes d'une matière, celles de la classe d'abord (ce qui se fait en classe en tête). */
export function ordonner(liste: Methode[]): Methode[] {
  const c = classe();
  if (!c || c === "autre") return liste;
  const enCours = enClasse();
  const rang = (m: Methode) => {
    if (m.id === enCours) return -1;
    const i = METHODES_CLASSE[c].indexOf(m.id);
    return i < 0 ? 50 : i;
  };
  return [...liste].sort((a, b) => rang(a) - rang(b));
}

/** Ce que l'élève a dit travailler en classe en ce moment. */
export const enClasse = () => read<EnClasse | null>(EN_CLASSE, null)?.id ?? null;

export function choisirClasse(c: Classe) {
  write(CLASSE, c);
  write(ANNEE, anneeScolaire());
  window.dispatchEvent(new Event("classe-change"));
}

export function choisirEnClasse(id: string) {
  write<EnClasse>(EN_CLASSE, { id, devine: methodeDevinee() });
  window.dispatchEvent(new Event("classe-change"));
}

/** Quelle question poser sur l'accueil (une seule à la fois, la plus importante d'abord). */
export type Question =
  | { type: "classe" }
  | { type: "rentree"; suivante: Exclude<Classe, "autre"> | "bac" }
  | { type: "trimestre"; devine: string };

export function questionDuMoment(): Question | null {
  const c = classe();
  if (!c) return Date.now() < read<number>(PLUS_TARD, 0) ? null : { type: "classe" };
  if (c === "autre") return null;
  // Nouvelle année scolaire : en septembre et octobre, on propose de passer en classe supérieure.
  const mois = new Date().getMonth() + 1;
  if (anneeScolaire() > read<number>(ANNEE, anneeScolaire()) && (mois === 9 || mois === 10)) {
    return { type: "rentree", suivante: c === "seconde" ? "premiere" : c === "premiere" ? "terminale" : "bac" };
  }
  // Le trimestre a changé : ce que l'appli devine n'est plus ce qu'elle devinait quand l'élève a répondu.
  const ec = read<EnClasse | null>(EN_CLASSE, null);
  const devine = methodeDevinee(c);
  if (ec && devine && ec.devine !== devine && ec.id !== devine) return { type: "trimestre", devine };
  if (ec && devine && ec.devine !== devine) write<EnClasse>(EN_CLASSE, { ...ec, devine });
  return null;
}

export function classePlusTard() {
  write(PLUS_TARD, Date.now() + 7 * 24 * 3600 * 1000);
  window.dispatchEvent(new Event("classe-change"));
}

/** Rentrée : l'élève passe dans la classe suivante, ou garde la même ; on ne redemande plus cette année. */
export function confirmerRentree(nouvelle: Classe) {
  choisirClasse(nouvelle);
  const devine = methodeDevinee(nouvelle);
  if (devine) choisirEnClasse(devine);
}

/** Changement de trimestre : « Non, toujours … » garde la méthode et retient la nouvelle supposition. */
export function garderEnClasse() {
  const ec = read<EnClasse | null>(EN_CLASSE, null);
  if (ec) write<EnClasse>(EN_CLASSE, { ...ec, devine: methodeDevinee() });
  window.dispatchEvent(new Event("classe-change"));
}

/** Nom de méthode avec article, pour les phrases (« le résumé »). */
export const AVEC_ARTICLE_COURT: Record<string, string> = {
  dissertation: "la dissertation",
  commentaire: "le commentaire composé",
  resume: "le résumé de texte"
};
