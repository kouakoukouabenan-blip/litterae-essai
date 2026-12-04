import type { BaseName } from "../components/Icon";
import { METHODES, type Methode } from "./methodes";
import { prochaineAction } from "./suggestions";
import { prochaineActionCC } from "./suggestions-cc";
import { prochaineActionRS } from "./suggestions-rs";

/**
 * « Ta prochaine action » des AUTRES méthodes, montrée sous la carte de l'accueil :
 * l'élève voit où il en est partout, et découvre les méthodes qu'il n'a jamais ouvertes.
 * Une nouvelle méthode prête apparaît toute seule ; tant qu'elle n'a pas sa propre action ici, on l'invite à la découvrir.
 */
export interface ActionMethode { icone: BaseName; titre: string; detail: string; lien: string }

const ACTIONS: Record<string, () => ActionMethode | null> = {
  dissertation: () => {
    const a = prochaineAction();
    // La fiche offerte d'une série n'est pas propre à la dissertation : elle reste sur la carte principale.
    return a.cle === "recompense" ? { icone: "edit", lien: "#/entrainement", titre: "Traite un sujet type bac", detail: "Pas à pas dans l'atelier" } : a;
  },
  commentaire: prochaineActionCC,
  resume: prochaineActionRS
};

export function actionsAutresMethodes(active: string): { m: Methode; a: ActionMethode }[] {
  return METHODES.filter(m => m.prete && m.id !== active).map(m => {
    let a: ActionMethode | null = null;
    try { a = ACTIONS[m.id]?.() ?? null; } catch { a = null; }
    return { m, a: a ?? { icone: "lightbulb", lien: "#/accueil", titre: "Découvre cette méthode", detail: "" } };
  });
}
