import { read } from "./storage";
import { LECONS_HGD } from "../data/hg-dissertation";
import { LECONS_HGC } from "../data/hg-commentaire";
import { EXERCICES_HG } from "../data/hg";
import type { MethodeHG } from "../data/hg-types";

/** « Ta prochaine action » pour l'histoire-géo : la prochaine leçon à lire, puis les exercices. */
export function prochaineActionHG(m: MethodeHG) {
  const racine = m === "d" ? "hgd" : "hgc";
  const lecons = m === "d" ? LECONS_HGD : LECONS_HGC;
  const lues = read<string[]>(`${racine}-lecons-lues`, []);
  const l = lecons.find(x => !lues.includes(x.id));
  if (!l) return { icone: "edit" as const, titre: "Entraîne-toi", detail: `${EXERCICES_HG.filter(e => e.m === m).length} exercices de méthode corrigés`, lien: `#/${racine}/exercices` };
  return { icone: "menu_book" as const, titre: `Leçon ${lecons.indexOf(l) + 1} : ${l.titre}`, detail: l.essentiel, lien: `#/${racine}/cours/${l.id}` };
}
