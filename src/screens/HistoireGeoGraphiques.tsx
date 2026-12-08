import { useRef, useState } from "preact/hooks";
import { Page } from "../components/Page";
import { Icon } from "../components/Icon";
import { NotFound } from "./NotFound";
import { useStored } from "../lib/storage";
import type { QuestionHG } from "../data/hg-types";
import {
  ACCROISSEMENT, QUESTIONS_CONSTRUIRE, QUESTIONS_COURBE, QUESTIONS_HISTOGRAMME, QUESTIONS_TABLEAU,
  RECENSEMENTS, SOURCE_ACCROISSEMENT, SOURCE_RECENSEMENTS, TABLEAU_SEXE
} from "../data/hg-graphiques";

// Graphiques et tableaux (commentaire de document, site d'essai) : #/hgc/graphiques/<tableau|courbe|histogramme|construire>.
// Les graphiques sont dessinés par l'appli à partir de vrais chiffres officiels.

export const GRAPHIQUES_HG = [
  { id: "tableau", titre: "Lire un tableau statistique", detail: "La ligne total, la tendance, l'ampleur" },
  { id: "courbe", titre: "Lire une courbe d'évolution", detail: "Tendance générale, ampleur, ruptures" },
  { id: "histogramme", titre: "Lire un histogramme", detail: "Comparer des bandes" },
  { id: "construire", titre: "Construire une courbe", detail: "Place toi-même les points" }
];

const nombre = (n: number) => n.toLocaleString("fr-FR");
const millions = (n: number) => (n / 1e6).toLocaleString("fr-FR", { maximumFractionDigits: 1 });

/** Repère du graphique : 340 × 250 unités, marges pour les graduations. */
const W = 340, H = 250, G = 46, D = 12, HAUT = 14, BAS = 38;
interface Echelle { xMin: number; xMax: number; yMax: number }
const px = (e: Echelle, x: number) => G + ((x - e.xMin) / (e.xMax - e.xMin)) * (W - G - D);
const py = (e: Echelle, y: number) => H - BAS - (y / e.yMax) * (H - BAS - HAUT);

function Axes({ e, xTicks, yTicks, xLabel, yLabel, yFmt = String, grille, xTextes = xTicks }: { e: Echelle; xTicks: number[]; yTicks: number[]; xLabel: string; yLabel: string; yFmt?: (n: number) => string; grille?: boolean; xTextes?: number[] }) {
  return (
    <g class="hg-axes">
      {yTicks.map(t => <g key={`y${t}`}><line x1={G} x2={W - D} y1={py(e, t)} y2={py(e, t)} class={grille ? "hg-grille" : "hg-repere"} /><text x={G - 6} y={py(e, t) + 4} text-anchor="end">{yFmt(t)}</text></g>)}
      {grille && xTicks.map(t => <line key={`gx${t}`} x1={px(e, t)} x2={px(e, t)} y1={HAUT} y2={H - BAS} class="hg-grille" />)}
      <line x1={G} x2={W - D} y1={H - BAS} y2={H - BAS} class="hg-axe" />
      <line x1={G} x2={G} y1={HAUT} y2={H - BAS} class="hg-axe" />
      {xTextes.map(t => <text key={`x${t}`} x={px(e, t)} y={H - BAS + 15} text-anchor="middle">{t}</text>)}
      <text x={(G + W - D) / 2} y={H - 4} text-anchor="middle" class="hg-legende-axe">{xLabel}</text>
      <text x={4} y={HAUT - 4} class="hg-legende-axe">{yLabel}</text>
    </g>
  );
}

const E_POP: Echelle = { xMin: 1970, xMax: 2025, yMax: 30e6 };
const ANNEES = [1970, 1980, 1990, 2000, 2010, 2020];
const PALIERS = [0, 5e6, 10e6, 15e6, 20e6, 25e6, 30e6];

function CourbePopulation() {
  const pts = RECENSEMENTS.map(r => `${px(E_POP, r.annee)},${py(E_POP, r.pop)}`).join(" ");
  return (
    <figure class="hg-graphique">
      <figcaption>Évolution de la population de la Côte d'Ivoire de 1975 à 2021</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Courbe : la population passe de 6,7 millions en 1975 à 29,4 millions en 2021">
        <Axes e={E_POP} xTicks={ANNEES} yTicks={PALIERS} xLabel="Années" yLabel="Millions d'habitants" yFmt={n => String(n / 1e6)} />
        <polyline points={pts} class="hg-courbe" />
        {RECENSEMENTS.map(r => <circle key={r.annee} cx={px(E_POP, r.annee)} cy={py(E_POP, r.pop)} r={3.5} class="hg-point" />)}
      </svg>
      <p class="hg-source-graphique">Source : {SOURCE_RECENSEMENTS}</p>
    </figure>
  );
}

function Histogramme() {
  const e: Echelle = { xMin: 0, xMax: ACCROISSEMENT.length, yMax: 4 };
  const l = (W - G - D) / ACCROISSEMENT.length;
  return (
    <figure class="hg-graphique">
      <figcaption>Taux d'accroissement annuel moyen de la population ivoirienne</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Histogramme : 3,8 % puis 3,3 % puis 2,9 %">
        <Axes e={e} xTicks={[]} yTicks={[0, 1, 2, 3, 4]} xLabel="Périodes entre deux recensements" yLabel="Taux (%)" />
        {ACCROISSEMENT.map((a, i) => (
          <g key={a.periode}>
            <rect x={G + i * l + l * 0.2} width={l * 0.6} y={py(e, a.taux)} height={H - BAS - py(e, a.taux)} class="hg-bande" />
            <text x={G + i * l + l / 2} y={py(e, a.taux) - 5} text-anchor="middle" class="hg-valeur">{a.taux.toLocaleString("fr-FR")} %</text>
            <text x={G + i * l + l / 2} y={H - BAS + 15} text-anchor="middle">{a.periode}</text>
          </g>
        ))}
      </svg>
      <p class="hg-source-graphique">Source : {SOURCE_ACCROISSEMENT}</p>
    </figure>
  );
}

/** Le tableau : l'élève touche d'abord la ligne qui donne la tendance générale. */
function Tableau() {
  const [touchee, setTouchee] = useState<number | null>(null);
  const T = TABLEAU_SEXE;
  return (
    <figure class="hg-graphique">
      <figcaption>{T.titre}</figcaption>
      <p class="small muted">Touche la ligne qui donne la tendance générale.</p>
      <table class="hg-tableau">
        <thead><tr><th scope="col">Sexe</th>{T.colonnes.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {T.lignes.map((l, i) => (
            <tr key={l.nom} class={touchee === i ? (l.total ? "is-ok" : "is-faux") : ""} onClick={() => setTouchee(i)} tabIndex={0} onKeyDown={e => e.key === "Enter" && setTouchee(i)}>
              <th scope="row">{l.nom}</th>{l.valeurs.map((v, k) => <td key={k}>{nombre(v)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {touchee !== null && <p class="quiz-correction" role="status"><strong>{T.lignes[touchee].total ? "Exact." : "Pas tout à fait."}</strong> Dans un tableau statistique, la tendance générale est donnée par la ligne totale.</p>}
      <p class="hg-source-graphique">Source : {T.source}</p>
    </figure>
  );
}

/** Construire la courbe : l'élève place chaque point en touchant le quadrillage, puis l'appli vérifie. */
function Construire() {
  const [pts, setPts] = useStored<{ x: number; y: number }[]>("hgc-construire", []);
  const [verifie, setVerifie] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const k = pts.length;
  const fini = k >= RECENSEMENTS.length;
  const juste = (p: { x: number; y: number }, i: number) => Math.abs(p.x - RECENSEMENTS[i].annee) <= 1 && Math.abs(p.y - RECENSEMENTS[i].pop) <= 1e6;
  function toucher(ev: MouseEvent) {
    if (fini || !svg.current) return;
    const m = svg.current.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    const x = Math.round(E_POP.xMin + ((p.x - G) / (W - G - D)) * (E_POP.xMax - E_POP.xMin));
    // Le point s'accroche au demi-million le plus proche.
    const y = Math.round((((H - BAS - p.y) / (H - BAS - HAUT)) * E_POP.yMax) / 5e5) * 5e5;
    if (x < E_POP.xMin || x > E_POP.xMax || y < 0 || y > E_POP.yMax) return;
    setPts([...pts, { x, y }]);
    setVerifie(false);
  }
  const nbJustes = pts.filter(juste).length;
  return (
    <>
      <figure class="hg-graphique">
        <figcaption>À toi : place les points du tableau</figcaption>
        <table class="hg-tableau hg-tableau-petit">
          <thead><tr><th scope="col">Année</th><th scope="col">Habitants</th></tr></thead>
          <tbody>{RECENSEMENTS.map((r, i) => <tr key={r.annee} class={i === k ? "is-courant" : i < k ? "is-fait" : ""}><th scope="row">{r.annee}</th><td>{nombre(r.pop)}</td></tr>)}</tbody>
        </table>
        <p class="hg-consigne-point" role="status">
          {fini ? "Tous les points sont placés." : <>Touche le quadrillage pour placer le point de <strong>{RECENSEMENTS[k].annee}</strong> ({millions(RECENSEMENTS[k].pop)} millions).</>}
        </p>
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} class="hg-construire" onClick={toucher} role="img" aria-label="Quadrillage pour placer les points">
          <Axes e={E_POP} xTicks={[1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025]} yTicks={PALIERS} xTextes={ANNEES} xLabel="Années" yLabel="Millions d'habitants" yFmt={n => String(n / 1e6)} grille />
          {verifie && nbJustes === RECENSEMENTS.length && <polyline points={pts.map(p => `${px(E_POP, p.x)},${py(E_POP, p.y)}`).join(" ")} class="hg-courbe" />}
          {verifie && pts.map((p, i) => !juste(p, i) && <circle key={`v${i}`} cx={px(E_POP, RECENSEMENTS[i].annee)} cy={py(E_POP, RECENSEMENTS[i].pop)} r={4} class="hg-point-attendu" />)}
          {pts.map((p, i) => <circle key={i} cx={px(E_POP, p.x)} cy={py(E_POP, p.y)} r={4.5} class={verifie ? (juste(p, i) ? "hg-point" : "hg-point-faux") : "hg-point"} />)}
        </svg>
        <p class="small muted">Chaque petit carreau vaut 5 ans en largeur et 5 millions en hauteur.</p>
      </figure>
      <div class="hg-construire-actions">
        {k > 0 && <button type="button" class="btn btn-secondary" onClick={() => { setPts(pts.slice(0, -1)); setVerifie(false); }}><Icon name="undo" size={18} />Retirer le dernier point</button>}
        {fini && !verifie && <button type="button" class="btn btn-primary" onClick={() => setVerifie(true)}>Vérifier</button>}
      </div>
      {verifie && (
        <div class="quiz-correction" role="status">
          {nbJustes === RECENSEMENTS.length
            ? <p><strong>Bravo, tes {nbJustes} points sont justes.</strong> L'appli les a reliés : voici ta courbe. Il reste à lui donner un titre, à écrire les unités des axes et la source.</p>
            : <p><strong>{nbJustes} point{nbJustes > 1 ? "s" : ""} juste{nbJustes > 1 ? "s" : ""} sur {RECENSEMENTS.length}.</strong> Les cercles vides montrent où devaient aller les points faux. Retire les derniers points et recommence.</p>}
          {nbJustes === RECENSEMENTS.length && <button type="button" class="link-strong" onClick={() => { setPts([]); setVerifie(false); }}>Recommencer</button>}
        </div>
      )}
    </>
  );
}

function Questions({ questions, cle }: { questions: QuestionHG[]; cle: string }) {
  const [n, setN] = useState(0);
  const [choix, setChoix] = useState<number | null>(null);
  const [ordre] = useState(() => questions.map(q => q.choix.map((t, i) => ({ t, bon: i === 0 })).sort(() => Math.random() - 0.5)));
  if (n >= questions.length) return (
    <div class="quiz-card quiz-fin" role="status"><p>Questions terminées.</p><button type="button" class="btn btn-secondary align-start" onClick={() => { setN(0); setChoix(null); }}>Recommencer</button></div>
  );
  const q = questions[n], c = ordre[n];
  return (
    <section class="quiz" aria-label="Questions" key={cle}>
      <div class="quiz-card">
        <p class="small muted">Question {n + 1} sur {questions.length}</p>
        <p class="quiz-q">{q.q}</p>
        <ul class="quiz-choix">
          {c.map((x, i) => {
            const etat = choix === null ? "" : x.bon ? "ok" : i === choix ? "faux" : "";
            return <li key={x.t}><button type="button" class={`quiz-option ${etat}`} disabled={choix !== null} onClick={() => setChoix(i)}><span>{x.t}</span>{etat === "ok" && <Icon name="check" size={20} />}{etat === "faux" && <Icon name="close" size={20} />}</button></li>;
          })}
        </ul>
        {choix !== null && (
          <div class="quiz-correction" role="status">
            <p><strong>{c[choix].bon ? "Bonne réponse." : "Pas tout à fait."}</strong> {q.pourquoi}</p>
            <button type="button" class="btn btn-primary align-start" onClick={() => { setN(n + 1); setChoix(null); }}>{n + 1 < questions.length ? "Question suivante" : "Terminer"}</button>
          </div>
        )}
      </div>
    </section>
  );
}

const AVALIDER = <aside class="hg-note hg-valider"><p class="callout-label">À faire valider</p><p>Les règles de construction (axes, échelle, titre, source) ne sont pas dans le document du professeur.</p></aside>;
const EXPLICATION = <aside class="hg-note hg-completer"><p class="callout-label">À compléter par le professeur</p><p>L'explication attendue de ces chiffres (les événements historiques, géographiques, économiques qui les expliquent).</p></aside>;

export function GraphiqueHG({ id }: { id: string }) {
  const g = GRAPHIQUES_HG.find(x => x.id === id);
  if (!g) return <NotFound what="Cet exercice n'existe pas." back="#/hgc/exercices" />;
  return (
    <Page title="Graphiques" back="#/hgc/exercices">
      <header class="page-header">
        <p class="eyebrow">Graphiques et tableaux</p>
        <h1 class="page-title">{g.titre}</h1>
      </header>
      {id === "tableau" && <><Tableau /><Questions questions={QUESTIONS_TABLEAU} cle="tableau" />{EXPLICATION}</>}
      {id === "courbe" && <><CourbePopulation /><Questions questions={QUESTIONS_COURBE} cle="courbe" />{EXPLICATION}</>}
      {id === "histogramme" && <><Histogramme /><Questions questions={QUESTIONS_HISTOGRAMME} cle="histogramme" />{EXPLICATION}</>}
      {id === "construire" && <><p class="lede">D'abord trois questions pour préparer ton repère, puis tu places les points.</p><Questions questions={QUESTIONS_CONSTRUIRE} cle="construire" />{AVALIDER}<Construire /></>}
    </Page>
  );
}
