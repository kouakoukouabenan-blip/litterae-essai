import { useMemo, useRef, useState } from "preact/hooks";
import type { JSX } from "preact";
import { Page } from "../components/Page";
import { Icon } from "../components/Icon";
import { Segments } from "../components/SujetsOnglets";
import { NotFound } from "./NotFound";
import { useStored } from "../lib/storage";
import { BlocFormationVue } from "./Formation";
import type { BlocHG, QuestionHG } from "../data/hg-types";
import { FICHES_GRAPHIQUES, type FicheGraphique } from "../data/hg-graphiques-fiches";
import {
  ACCROISSEMENT, AGES_2021, CLIMAT_ABIDJAN, COUPE, GRANDS_AGES, MILIEU_2021, POINTS_COUPE, PYRAMIDE_10, QUESTIONS_CIRCULAIRE,
  QUESTIONS_CONSTRUIRE, QUESTIONS_COUPE, QUESTIONS_COURBE, QUESTIONS_HISTOGRAMME, QUESTIONS_OMBRO, QUESTIONS_PYRAMIDE, QUESTIONS_SEMI,
  QUESTIONS_TABLEAU, RECENSEMENTS, SOURCE_ACCROISSEMENT, SOURCE_AGES, SOURCE_CLIMAT, SOURCE_MILIEU, SOURCE_RECENSEMENTS, TABLEAU_SEXE, pct
} from "../data/hg-graphiques";

// L'atelier des graphiques (commentaire de document, site d'essai) : #/hgc/graphiques[/<id>?vue=comprendre|lire|construire].
// Chaque graphique : Comprendre (fiche), Lire (vrai graphique + questions), Construire (chantier pas à pas sur papier millimétré,
// avec règle et rapporteur virtuels : chaque geste est vérifié tout de suite).

export const GRAPHIQUES_HG = FICHES_GRAPHIQUES.map(f => ({ id: f.id, titre: f.nom, detail: f.court }));

const nombre = (n: number) => n.toLocaleString("fr-FR");
const dec = (n: number, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const millions = (n: number) => dec(n / 1e6);

/** Repère du graphique : 340 × 250 unités, marges pour les graduations. */
const W = 340, H = 250, G = 46, D = 12, HAUT = 14, BAS = 38;
interface Echelle { xMin: number; xMax: number; yMax: number }
const px = (e: Echelle, x: number) => G + ((x - e.xMin) / (e.xMax - e.xMin)) * (W - G - D);
const py = (e: Echelle, y: number) => H - BAS - (y / e.yMax) * (H - BAS - HAUT);
const vy = (e: Echelle, y: number) => ((H - BAS - y) / (H - BAS - HAUT)) * e.yMax;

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

/** Fond « papier millimétré » des chantiers. */
const Papier = () => (
  <>
    <defs>
      <pattern id="hg-mm" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" fill="none" class="hg-mm-fin" /></pattern>
      <pattern id="hg-cm" width="25" height="25" patternUnits="userSpaceOnUse"><rect width="25" height="25" fill="url(#hg-mm)" /><path d="M25 0H0V25" fill="none" class="hg-mm-gros" /></pattern>
    </defs>
    <rect width={W} height={H} class="hg-papier" /><rect width={W} height={H} fill="url(#hg-cm)" />
  </>
);

function Figure({ titre, source, children, aide }: { titre: string; source: string; children: JSX.Element | JSX.Element[]; aide?: string }) {
  return (
    <figure class="hg-graphique">
      <figcaption>{titre}</figcaption>
      {aide && <p class="small muted">{aide}</p>}
      {children}
      <p class="hg-source-graphique">Source : {source}</p>
    </figure>
  );
}

// ————— Données dessinées —————

const E_POP: Echelle = { xMin: 1970, xMax: 2025, yMax: 30e6 };
const ANNEES = [1970, 1980, 1990, 2000, 2010, 2020];
const PALIERS = [0, 5e6, 10e6, 15e6, 20e6, 25e6, 30e6];
const E_HISTO: Echelle = { xMin: 0, xMax: ACCROISSEMENT.length, yMax: 4 };
const E_OMBRO: Echelle = { xMin: 0, xMax: 12, yMax: 450 };
const COULEURS = ["#2F5D7C", "#8A5A2B", "#C9A227", "#5E7D3A"];

function TraceCourbe({ points }: { points: { x: number; y: number }[] }) {
  return <>
    <polyline points={points.map(p => `${px(E_POP, p.x)},${py(E_POP, p.y)}`).join(" ")} class="hg-courbe" />
    {points.map(p => <circle key={p.x} cx={px(E_POP, p.x)} cy={py(E_POP, p.y)} r={3.5} class="hg-point" />)}
  </>;
}

function CourbePopulation() {
  return (
    <Figure titre="Évolution de la population de la Côte d'Ivoire de 1975 à 2021" source={SOURCE_RECENSEMENTS}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Courbe : la population passe de 6,7 millions en 1975 à 29,4 millions en 2021">
        <Axes e={E_POP} xTicks={ANNEES} yTicks={PALIERS} xLabel="Années" yLabel="Millions d'habitants" yFmt={n => String(n / 1e6)} />
        <TraceCourbe points={RECENSEMENTS.map(r => ({ x: r.annee, y: r.pop }))} />
      </svg>
    </Figure>
  );
}

const largeurBande = (W - G - D) / ACCROISSEMENT.length;
function BandesHisto({ valeurs, courant }: { valeurs: (number | null)[]; courant?: number }) {
  return <>
    {ACCROISSEMENT.map((a, i) => {
      const v = valeurs[i];
      return (
        <g key={a.periode}>
          {courant === i && <rect x={G + i * largeurBande + 2} width={largeurBande - 4} y={HAUT} height={H - BAS - HAUT} class="hg-colonne-active" />}
          {v != null && <rect x={G + i * largeurBande + largeurBande * 0.2} width={largeurBande * 0.6} y={py(E_HISTO, v)} height={H - BAS - py(E_HISTO, v)} class="hg-bande" />}
          {v != null && <text x={G + i * largeurBande + largeurBande / 2} y={py(E_HISTO, v) - 5} text-anchor="middle" class="hg-valeur">{dec(v)} %</text>}
          <text x={G + i * largeurBande + largeurBande / 2} y={H - BAS + 15} text-anchor="middle">{a.periode}</text>
        </g>
      );
    })}
  </>;
}
function Histogramme() {
  return (
    <Figure titre="Taux d'accroissement annuel moyen de la population ivoirienne" source={SOURCE_ACCROISSEMENT}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Histogramme : 3,8 % puis 3,3 % puis 2,9 %">
        <Axes e={E_HISTO} xTicks={[]} yTicks={[0, 1, 2, 3, 4]} xLabel="Périodes entre deux recensements" yLabel="Taux (%)" />
        <BandesHisto valeurs={ACCROISSEMENT.map(a => a.taux)} />
      </svg>
    </Figure>
  );
}

/** Le tableau : l'élève touche d'abord la ligne qui donne la tendance générale. */
function Tableau() {
  const [touchee, setTouchee] = useState<number | null>(null);
  const T = TABLEAU_SEXE;
  return (
    <Figure titre={T.titre} source={T.source} aide="Touche la ligne qui donne la tendance générale.">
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
      <>{touchee !== null && <p class="quiz-correction" role="status"><strong>{T.lignes[touchee].total ? "Exact." : "Pas tout à fait."}</strong> Dans un tableau statistique, la tendance générale est donnée par la ligne totale.</p>}</>
    </Figure>
  );
}

/** Secteurs d'un cercle (demi = false) ou d'un demi-cercle. Les angles partent de midi (cercle) ou de la gauche (demi-cercle). */
const CX = W / 2;
const geo = (demi: boolean) => demi ? { cy: 185, r: 140, depart: -90, total: 180 } : { cy: 122, r: 100, depart: 0, total: 360 };
function pointA(demi: boolean, angle: number) {
  // angle en degrés depuis le départ (midi pour le cercle, la gauche pour le demi-cercle), sens des aiguilles d'une montre.
  const g = geo(demi);
  const base = (demi ? angle - 180 : angle - 90) * Math.PI / 180;
  return { x: CX + g.r * Math.cos(base), y: g.cy + g.r * Math.sin(base) };
}
function secteur(demi: boolean, de: number, a: number) {
  const g = geo(demi), p1 = pointA(demi, de), p2 = pointA(demi, a);
  return `M${CX},${g.cy} L${p1.x},${p1.y} A${g.r},${g.r} 0 ${a - de > 180 ? 1 : 0} 1 ${p2.x},${p2.y} Z`;
}
function Secteurs({ parts, demi, jusque }: { parts: { nom: string; part: number }[]; demi: boolean; jusque?: number }) {
  const g = geo(demi);
  const k = demi ? 1.8 : 3.6;
  let cumul = 0;
  const n = jusque ?? parts.length;
  return <>
    {demi
      ? <path d={`M${CX - g.r},${g.cy} A${g.r},${g.r} 0 0 1 ${CX + g.r},${g.cy} Z`} class="hg-cercle-vide" />
      : <circle cx={CX} cy={g.cy} r={g.r} class="hg-cercle-vide" />}
    {parts.slice(0, n).map((p, i) => {
      const de = cumul; cumul += p.part * k;
      const milieu = pointA(demi, (de + cumul) / 2);
      const lx = CX + (milieu.x - CX) * 0.62, ly = g.cy + (milieu.y - g.cy) * 0.62;
      return <g key={p.nom}>
        <path d={secteur(demi, de, Math.min(cumul, g.total - 0.001))} fill={COULEURS[i]} class="hg-secteur" />
        {p.part >= 8 && <text x={lx} y={ly + 4} text-anchor="middle" class="hg-secteur-texte">{dec(p.part)} %</text>}
      </g>;
    })}
    <circle cx={CX} cy={g.cy} r={2.5} class="hg-centre" />
  </>;
}
function Legende({ parts }: { parts: { nom: string; part: number }[] }) {
  return <ul class="hg-legende">{parts.map((p, i) => <li key={p.nom}><span class="hg-legende-carre" style={{ background: COULEURS[i] }} />{p.nom} : {dec(p.part)} %</li>)}</ul>;
}
function DiagrammeCirculaire() {
  return (
    <Figure titre="Population de la Côte d'Ivoire par grands groupes d'âge en 2021" source={`${SOURCE_AGES} Parts calculées à partir de ce tableau.`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Diagramme circulaire : moins de 15 ans 38,2 %, 15 à 64 ans 59,2 %, 65 ans et plus 2,6 %"><Secteurs parts={GRANDS_AGES} demi={false} /></svg>
      <Legende parts={GRANDS_AGES} />
    </Figure>
  );
}
function DiagrammeSemi() {
  return (
    <Figure titre="Population de la Côte d'Ivoire selon le milieu de résidence en 2021" source={SOURCE_MILIEU}>
      <svg viewBox={`0 0 ${W} 200`} role="img" aria-label="Diagramme semi-circulaire : urbain 52,5 %, rural 47,5 %"><Secteurs parts={MILIEU_2021} demi /></svg>
      <Legende parts={MILIEU_2021} />
    </Figure>
  );
}

/** Pyramide : hommes à gauche, femmes à droite. */
const PYR = { milieu: 40, bas: 26, haut: 8 };
function cadrePyramide(nb: number, max: number) {
  const demi = W / 2 - PYR.milieu / 2 - 8;
  const hRang = (H - PYR.bas - PYR.haut) / nb;
  return {
    hRang, demi,
    long: (v: number) => (v / max) * demi,
    yRang: (i: number) => H - PYR.bas - (i + 1) * hRang,
    val: (x: number) => {
      const d = x < CX ? CX - PYR.milieu / 2 - x : x - CX - PYR.milieu / 2;
      return Math.max(0, (d / demi) * max);
    }
  };
}
function Pyramide({ groupes, hommes, femmes, max, graduations, courant }: { groupes: string[]; hommes: (number | null)[]; femmes: (number | null)[]; max: number; graduations: number[]; courant?: { i: number; cote: "h" | "f" } }) {
  const c = cadrePyramide(groupes.length, max);
  const g0 = CX - PYR.milieu / 2, d0 = CX + PYR.milieu / 2;
  return <>
    {graduations.map(t => <g key={t}>
      <line x1={g0 - c.long(t)} x2={g0 - c.long(t)} y1={PYR.haut} y2={H - PYR.bas} class="hg-repere" />
      <line x1={d0 + c.long(t)} x2={d0 + c.long(t)} y1={PYR.haut} y2={H - PYR.bas} class="hg-repere" />
      <text x={g0 - c.long(t)} y={H - PYR.bas + 12} text-anchor="middle">{dec(t)}</text>
      <text x={d0 + c.long(t)} y={H - PYR.bas + 12} text-anchor="middle">{dec(t)}</text>
    </g>)}
    {courant && <rect x={courant.cote === "h" ? 8 : d0} width={c.demi} y={c.yRang(courant.i)} height={c.hRang} class="hg-colonne-active" />}
    {groupes.map((nom, i) => <g key={nom}>
      {hommes[i] != null && <rect x={g0 - c.long(hommes[i]!)} width={c.long(hommes[i]!)} y={c.yRang(i) + 1} height={c.hRang - 2} class="hg-barre-h" />}
      {femmes[i] != null && <rect x={d0} width={c.long(femmes[i]!)} y={c.yRang(i) + 1} height={c.hRang - 2} class="hg-barre-f" />}
      <text x={CX} y={c.yRang(i) + c.hRang / 2 + 3} text-anchor="middle" class="hg-age">{nom}</text>
    </g>)}
    <line x1={8} x2={W - 8} y1={H - PYR.bas} y2={H - PYR.bas} class="hg-axe" />
    <text x={12} y={H - 3} class="hg-legende-axe">Hommes (% de la population)</text>
    <text x={W - 12} y={H - 3} text-anchor="end" class="hg-legende-axe">Femmes (%)</text>
  </>;
}
function PyramideAges() {
  const h = AGES_2021.hommes.map(pct), f = AGES_2021.femmes.map(pct);
  return (
    <Figure titre="Pyramide des âges de la Côte d'Ivoire en 2021" source={`${SOURCE_AGES} Parts calculées à partir de ce tableau.`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pyramide des âges : base large, sommet étroit"><Pyramide groupes={AGES_2021.groupes} hommes={h} femmes={f} max={8} graduations={[2, 4, 6, 8]} /></svg>
    </Figure>
  );
}

/** Diagramme ombrothermique : bandes des pluies, courbe des températures, échelle P = 2T. */
const DO = 30;
const xO = (m: number) => G + (m / 12) * (W - G - DO);
const xMois = (i: number) => xO(i + 0.5);
function Ombro({ pluies, temps, courant, secs }: { pluies: (number | null)[]; temps: (number | null)[]; courant?: number; secs?: number[] }) {
  const l = (W - G - DO) / 12;
  const pts = temps.map((t, i) => t == null ? null : `${xMois(i)},${py(E_OMBRO, t * 2)}`).filter(Boolean).join(" ");
  return <>
    {[0, 100, 200, 300, 400].map(t => <g key={t}>
      <line x1={G} x2={W - DO} y1={py(E_OMBRO, t)} y2={py(E_OMBRO, t)} class="hg-repere" />
      <text x={G - 6} y={py(E_OMBRO, t) + 4} text-anchor="end">{t}</text>
    </g>)}
    {[0, 20, 40].map(t => <text key={t} x={W - DO + 4} y={py(E_OMBRO, t * 2) + 3} class="hg-temp-texte">{t}</text>)}
    {secs?.map(i => <rect key={`s${i}`} x={G + i * l} width={l} y={HAUT} height={H - BAS - HAUT} class="hg-mois-sec" />)}
    {courant != null && <rect x={G + courant * l + 1} width={l - 2} y={HAUT} height={H - BAS - HAUT} class="hg-colonne-active" />}
    {pluies.map((p, i) => p != null && <rect key={i} x={G + i * l + l * 0.12} width={l * 0.76} y={py(E_OMBRO, p)} height={H - BAS - py(E_OMBRO, p)} class="hg-pluie" />)}
    {pts && <polyline points={pts} class="hg-temp" />}
    {temps.map((t, i) => t != null && <circle key={i} cx={xMois(i)} cy={py(E_OMBRO, t * 2)} r={2.6} class="hg-temp-point" />)}
    <line x1={G} x2={W - DO} y1={H - BAS} y2={H - BAS} class="hg-axe" />
    <line x1={G} x2={G} y1={HAUT} y2={H - BAS} class="hg-axe" />
    <line x1={W - DO} x2={W - DO} y1={HAUT} y2={H - BAS} class="hg-axe" />
    {CLIMAT_ABIDJAN.mois.map((m, i) => <text key={i} x={xMois(i)} y={H - BAS + 14} text-anchor="middle">{m}</text>)}
    <text x={4} y={HAUT - 4} class="hg-legende-axe">Pluies (mm)</text>
    <text x={W - 2} y={HAUT - 4} text-anchor="end" class="hg-legende-axe hg-temp-texte">T (°C)</text>
  </>;
}
function DiagrammeOmbro() {
  return (
    <Figure titre="Diagramme ombrothermique d'Abidjan" source={SOURCE_CLIMAT}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Diagramme ombrothermique d'Abidjan : pluies maximales en juin et en octobre, températures entre 24,6 et 28,4 °C"><Ombro pluies={CLIMAT_ABIDJAN.p} temps={CLIMAT_ABIDJAN.t} /></svg>
      <ul class="hg-legende"><li><span class="hg-legende-carre hg-pluie-carre" />Précipitations (mm)</li><li><span class="hg-legende-trait" />Températures moyennes (°C)</li></ul>
    </Figure>
  );
}

/** Carte du relief d'exercice (imaginaire) et profil. */
const CM = 37.5, X0 = 20, YAB = 100;
const xCarte = (cm: number) => X0 + cm * CM;
function Carte({ marques, montrer }: { marques?: number[]; montrer?: boolean }) {
  const ellipses = COUPE.courbes.map(c => ({ ...c, cx: xCarte((c.gauche + c.droite) / 2), rx: ((c.droite - c.gauche) / 2) * CM }));
  return <>
    <rect width={W} height={200} class="hg-carte-fond" />
    {ellipses.map(e => <g key={e.alt}>
      <ellipse cx={e.cx} cy={YAB + 6} rx={e.rx} ry={e.rx * 0.62} class="hg-niveau" />
      <text x={e.cx} y={YAB + 6 - e.rx * 0.62 - 3} text-anchor="middle" class="hg-niveau-texte">{e.alt}</text>
    </g>)}
    <text x={xCarte(COUPE.sommet.x)} y={YAB + 2} text-anchor="middle" class="hg-sommet">▲ {COUPE.sommet.alt}</text>
    <line x1={xCarte(0)} x2={xCarte(COUPE.longueur)} y1={YAB} y2={YAB} class="hg-ligne-ab" />
    <text x={xCarte(0) - 2} y={YAB - 6} text-anchor="middle" class="hg-ab">A</text>
    <text x={xCarte(COUPE.longueur) + 2} y={YAB - 6} text-anchor="middle" class="hg-ab">B</text>
    {(montrer ? POINTS_COUPE.map(p => p.x) : marques ?? []).map((x, i) => <line key={i} x1={xCarte(x)} x2={xCarte(x)} y1={YAB - 6} y2={YAB + 6} class="hg-marque" />)}
    <g class="hg-nord"><path d={`M${W - 22},40 l6,-18 l6,18 l-6,-5 z`} /><text x={W - 16} y={52} text-anchor="middle">N</text></g>
    <line x1={20} x2={20 + CM * 2} y1={185} y2={185} class="hg-axe" />
    <text x={20} y={180} class="hg-legende-axe">0</text><text x={20 + CM * 2} y={180} text-anchor="middle" class="hg-legende-axe">1 km</text>
    <text x={W - 10} y={192} text-anchor="end" class="hg-legende-axe">Équidistance : 100 m · relief imaginaire</text>
  </>;
}
const E_COUPE: Echelle = { xMin: 0, xMax: 8, yMax: 600 };
const xProfil = (cm: number) => px(E_COUPE, cm);
function Profil({ alts, courant, lisse }: { alts: (number | null)[]; courant?: number; lisse?: boolean }) {
  const pts = POINTS_COUPE.map((p, i) => alts[i] == null ? null : { x: xProfil(p.x), y: py(E_COUPE, alts[i]!) });
  const tous = pts.every(Boolean) && lisse;
  let d = "";
  if (tous) {
    const P = [{ x: xProfil(0), y: py(E_COUPE, 60) }, ...pts.slice(0, 5), { x: xProfil(COUPE.sommet.x), y: py(E_COUPE, COUPE.sommet.alt) }, ...pts.slice(5), { x: xProfil(8), y: py(E_COUPE, 70) }] as { x: number; y: number }[];
    d = `M${P[0].x},${P[0].y}` + P.slice(1).map((p, i) => { const a = P[i]; const mx = (a.x + p.x) / 2; return ` C${mx},${a.y} ${mx},${p.y} ${p.x},${p.y}`; }).join("");
  }
  return <>
    <Axes e={E_COUPE} xTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8]} xTextes={[]} yTicks={[0, 100, 200, 300, 400, 500, 600]} xLabel="Distance sur la carte (cm)" yLabel="Altitude (m)" />
    {POINTS_COUPE.map((p, i) => <line key={`t${i}`} x1={xProfil(p.x)} x2={xProfil(p.x)} y1={H - BAS - 5} y2={H - BAS + 5} class="hg-marque" />)}
    {courant != null && <line x1={xProfil(POINTS_COUPE[courant].x)} x2={xProfil(POINTS_COUPE[courant].x)} y1={HAUT} y2={H - BAS} class="hg-vise" />}
    {tous && <path d={d} class="hg-relief" />}
    {pts.map((p, i) => p && <circle key={i} cx={p.x} cy={p.y} r={3.2} class="hg-point" />)}
    <text x={xProfil(0)} y={H - BAS + 16} text-anchor="middle" class="hg-ab">A</text>
    <text x={xProfil(8)} y={H - BAS + 16} text-anchor="middle" class="hg-ab">B</text>
  </>;
}
function CoupeLire() {
  return <>
    <Figure titre="Carte topographique d'exercice (1/50 000)" source="relief imaginaire, dessiné pour l'exercice.">
      <svg viewBox={`0 0 ${W} 200`} role="img" aria-label="Carte en courbes de niveau, de 100 à 500 mètres, avec la ligne AB"><Carte /></svg>
    </Figure>
    <Figure titre="Coupe topographique de A à B" source="construite à partir de la carte ci-dessus.">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Profil : pente douce côté A, pente forte côté B, sommet à 520 m"><Profil alts={POINTS_COUPE.map(p => p.alt)} lisse /></svg>
    </Figure>
  </>;
}

// ————— Briques du chantier —————

function Questions({ questions, cle, onFini }: { questions: QuestionHG[]; cle: string; onFini?: () => void }) {
  const [n, setN] = useState(0);
  const [choix, setChoix] = useState<number | null>(null);
  const [ordre] = useState(() => questions.map(q => q.choix.map((t, i) => ({ t, bon: i === 0 })).sort(() => Math.random() - 0.5)));
  if (n >= questions.length) return onFini ? null : (
    <div class="quiz-card quiz-fin" role="status"><p>Questions terminées.</p><button type="button" class="btn btn-secondary align-start" onClick={() => { setN(0); setChoix(null); }}>Recommencer</button></div>
  );
  const q = questions[n], c = ordre[n];
  const bon = choix !== null && c[choix].bon;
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
            <p><strong>{bon ? "Bonne réponse." : "Pas tout à fait."}</strong> {q.pourquoi}</p>
            <button type="button" class="btn btn-primary align-start" onClick={() => { if (n + 1 >= questions.length) onFini?.(); setN(n + 1); setChoix(null); }}>{n + 1 < questions.length ? "Question suivante" : onFini ? "Continuer" : "Terminer"}</button>
          </div>
        )}
      </div>
    </section>
  );
}

/** Calculs au brouillon : l'élève tape ses résultats, l'appli vérifie. */
function Calculs({ lignes, onFini }: { lignes: { label: string; aide: string; attendu: number; tol: number; unite: string }[]; onFini: () => void }) {
  const [vals, setVals] = useState<string[]>(lignes.map(() => ""));
  const [verif, setVerif] = useState(false);
  const lire = (s: string) => parseFloat(s.replace(",", ".").replace(/\s/g, ""));
  const juste = (i: number) => Math.abs(lire(vals[i]) - lignes[i].attendu) <= lignes[i].tol;
  const tout = lignes.every((_, i) => juste(i));
  return (
    <div class="hg-calculs">
      {lignes.map((l, i) => (
        <label key={l.label} class={`hg-calcul ${verif ? (juste(i) ? "is-ok" : "is-faux") : ""}`}>
          <span class="hg-calcul-label">{l.label}</span>
          <span class="meta">{l.aide}</span>
          <span class="hg-calcul-champ"><input type="text" inputMode="decimal" value={vals[i]} onInput={e => { const v = [...vals]; v[i] = (e.target as HTMLInputElement).value; setVals(v); setVerif(false); }} /><span>{l.unite}</span></span>
          {verif && !juste(i) && <span class="small hg-faux">Pas encore. Résultat attendu : environ {dec(l.attendu)} {l.unite}.</span>}
        </label>
      ))}
      {!verif || !tout
        ? <button type="button" class="btn btn-primary align-start" onClick={() => setVerif(true)}>Vérifier mes calculs</button>
        : <div class="quiz-correction" role="status"><p><strong>Tous tes calculs sont justes.</strong></p><button type="button" class="btn btn-primary align-start" onClick={onFini}>Continuer</button></div>}
    </div>
  );
}

/** Placer des valeurs une par une en touchant le papier. Chaque geste est vérifié tout de suite. */
function Placer({ items, valeurDe, tol, dessin, onFini, hauteur = H, unite }: {
  items: { consigne: string; attendu: number }[];
  valeurDe: (p: { x: number; y: number }, k: number) => number | string | null;
  tol: number;
  dessin: (vals: (number | null)[], courant: number | undefined) => JSX.Element;
  onFini: () => void;
  hauteur?: number;
  unite: string;
}) {
  const [vals, setVals] = useState<(number | null)[]>(items.map(() => null));
  const [erreur, setErreur] = useState<string | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const k = vals.findIndex(v => v == null);
  const fini = k === -1;
  function toucher(ev: MouseEvent) {
    if (fini || !svg.current) return;
    const m = svg.current.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    const v = valeurDe({ x: p.x, y: p.y }, k);
    if (v == null) return;
    if (typeof v === "string") { setErreur(v); return; }
    const attendu = items[k].attendu;
    if (Math.abs(v - attendu) <= tol) {
      const n = [...vals]; n[k] = attendu; setVals(n); setErreur(null);
    } else setErreur(`Tu as placé environ ${dec(v)} ${unite} : c'est ${v > attendu ? "trop" : "pas assez"}. Regarde bien l'échelle et recommence.`);
  }
  return (
    <>
      <p class="hg-consigne-point" role="status">{fini ? "Tout est placé." : <>À placer : <strong>{items[k].consigne}</strong></>}</p>
      <svg ref={svg} viewBox={`0 0 ${W} ${hauteur}`} class="hg-construire" onClick={toucher} role="img" aria-label="Papier millimétré : touche pour placer">
        <Papier />
        {dessin(vals, fini ? undefined : k)}
      </svg>
      {erreur && <p class="small hg-faux" role="alert">{erreur}</p>}
      <p class="small muted">{fini ? "" : `${k} sur ${items.length} placés. Tu peux toucher plusieurs fois : seul un bon geste est gardé.`}</p>
      {fini && <div class="quiz-correction" role="status"><p><strong>Bravo, tout est juste.</strong></p><button type="button" class="btn btn-primary align-start" onClick={onFini}>Continuer</button></div>}
    </>
  );
}

/** Le rapporteur : l'élève trace chaque rayon en touchant le bord du cercle. */
function Rapporteur({ parts, demi, onFini }: { parts: { nom: string; part: number }[]; demi: boolean; onFini: () => void }) {
  const g = geo(demi);
  const k = demi ? 1.8 : 3.6;
  const cumuls = parts.map((_, i) => parts.slice(0, i + 1).reduce((a, p) => a + p.part * k, 0));
  const [faits, setFaits] = useState(0);
  const [erreur, setErreur] = useState<string | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const hauteur = demi ? 200 : H;
  const depart = faits === 0 ? 0 : cumuls[faits - 1];
  const fini = faits >= parts.length - 1;
  function toucher(ev: MouseEvent) {
    if (fini || !svg.current) return;
    const m = svg.current.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    let a = Math.atan2(p.y - g.cy, p.x - CX) * 180 / Math.PI; // 0 = droite, sens horaire
    a = demi ? a + 180 : a + 90;
    a = ((a % 360) + 360) % 360;
    const mesure = Math.round(a - depart);
    const attendu = Math.round((cumuls[faits] - depart) * 10) / 10;
    if (Math.abs(a - cumuls[faits]) <= 3) { setFaits(faits + 1); setErreur(null); }
    else setErreur(`Ton rayon fait environ ${mesure < 0 ? mesure + 360 : mesure}° depuis le rayon précédent. Il en faut ${dec(attendu)}°. Recommence.`);
  }
  const graduer = Array.from({ length: 19 }, (_, i) => i * 10);
  const ap = (ang: number, r: number) => {
    const base = demi ? (ang - 180) * Math.PI / 180 : (ang - 90) * Math.PI / 180;
    return { x: CX + r * Math.cos(base), y: g.cy + r * Math.sin(base) };
  };
  const d0 = ap(depart, g.r);
  return (
    <>
      <p class="hg-consigne-point" role="status">{fini
        ? "Tous les secteurs sont tracés."
        : <>Secteur « {parts[faits].nom} » : <strong>{dec(parts[faits].part * k)}°</strong>. Le rapporteur est posé sur le dernier rayon : touche le bord du cercle à {dec(parts[faits].part * k)}°.</>}</p>
      <svg ref={svg} viewBox={`0 0 ${W} ${hauteur}`} class="hg-construire" onClick={toucher} role="img" aria-label="Cercle et rapporteur : touche le bord du cercle pour tracer le rayon">
        <Papier />
        <Secteurs parts={fini ? parts : parts} demi={demi} jusque={fini ? parts.length : faits} />
        <line x1={CX} y1={g.cy} x2={d0.x} y2={d0.y} class="hg-rayon" />
        {!fini && <g class="hg-rapporteur">
          {graduer.map(t => { const a = ap(depart + t, g.r + 2), b = ap(depart + t, g.r + (t % 30 === 0 ? 12 : 7)), c = ap(depart + t, g.r + 20); return <g key={t}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />{t % 30 === 0 && <text x={c.x} y={c.y + 3} text-anchor="middle">{t}</text>}</g>; })}
        </g>}
      </svg>
      {erreur && <p class="small hg-faux" role="alert">{erreur}</p>}
      {fini && <><Legende parts={parts} /><div class="quiz-correction" role="status"><p><strong>Bravo, tes angles sont justes.</strong> Le dernier secteur se ferme tout seul : il reste exactement {dec(parts[parts.length - 1].part * k)}°.</p><button type="button" class="btn btn-primary align-start" onClick={onFini}>Continuer</button></div></>}
    </>
  );
}

/** Courbe : l'élève place les points des recensements, à la bonne année et à la bonne hauteur. */
function PointsCourbe({ onFini }: { onFini: () => void }) {
  const items = RECENSEMENTS.map(r => ({ consigne: `${r.annee} : ${millions(r.pop)} millions d'habitants`, attendu: r.pop }));
  return (
    <Placer items={items} tol={1e6} unite="habitants" onFini={onFini}
      valeurDe={(p, k) => {
        const x = E_POP.xMin + ((p.x - G) / (W - G - D)) * (E_POP.xMax - E_POP.xMin);
        if (Math.abs(x - RECENSEMENTS[k].annee) > 1.5) return `Ton point est vers ${Math.round(x)} : il doit être à la verticale de ${RECENSEMENTS[k].annee}. Les lignes verticales vont de 5 ans en 5 ans.`;
        return Math.round(vy(E_POP, p.y) / 5e5) * 5e5;
      }}
      dessin={vals => <>
        <Axes e={E_POP} xTicks={[1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025]} yTicks={PALIERS} xTextes={ANNEES} xLabel="Années" yLabel="Millions d'habitants" yFmt={n => String(n / 1e6)} />
        <TraceCourbe points={RECENSEMENTS.flatMap((r, i) => vals[i] != null ? [{ x: r.annee, y: r.pop }] : [])} />
      </>} />
  );
}

// ————— Les chantiers —————

interface EtapeChantier { titre: string; consigne: string; rendu: (fini: () => void) => JSX.Element }

function Chantier({ id, etapes }: { id: string; etapes: EtapeChantier[] }) {
  const [k, setK] = useState(0);
  const [essai, setEssai] = useState(0);
  const [termines, setTermines] = useStored<string[]>("hgc-chantiers-finis", []);
  if (k >= etapes.length) return (
    <div class="quiz-card quiz-fin hg-chantier-fin" role="status">
      <p class="hg-chantier-titre">Chantier terminé</p>
      <p>Tu as construit ce graphique pas à pas. Sur ta copie, n'oublie jamais : un titre, les unités, la légende et la source.</p>
      <button type="button" class="btn btn-secondary align-start" onClick={() => { setK(0); setEssai(essai + 1); }}>Recommencer</button>
    </div>
  );
  const e = etapes[k];
  const suivant = () => { if (k + 1 >= etapes.length && !termines.includes(id)) setTermines([...termines, id]); setK(k + 1); };
  return (
    <section class="hg-chantier" key={`${essai}-${k}`}>
      <div class="hg-chantier-progres" aria-hidden="true">{etapes.map((_, i) => <span key={i} class={i < k ? "fait" : i === k ? "courant" : ""} />)}</div>
      <p class="eyebrow">Étape {k + 1} sur {etapes.length}</p>
      <h2 class="hg-chantier-titre">{e.titre}</h2>
      <p class="hg-chantier-consigne">{e.consigne}</p>
      {e.rendu(suivant)}
    </section>
  );
}

const habiller = (titre: string, faux: string[], pourquoi: string): QuestionHG[] => [
  { q: "Quel titre écris-tu au-dessus de ton graphique ?", choix: [titre, ...faux], pourquoi },
  { q: "Qu'écris-tu sous le graphique ?", choix: ["La source des chiffres", "Ton prénom", "Rien"], pourquoi: "La source dit d'où viennent les chiffres : sans elle, on ne peut pas les vérifier." }
];

function chantierDe(id: string): EtapeChantier[] {
  switch (id) {
    case "tableau": return [
      { titre: "Calculer des parts", consigne: "À partir du tableau de la population par sexe, calcule au brouillon, puis tape tes résultats (arrondis au dixième).", rendu: f => <>
        <table class="hg-tableau hg-tableau-petit"><thead><tr><th scope="col">Sexe</th><th scope="col">2014</th><th scope="col">2021</th></tr></thead><tbody>{TABLEAU_SEXE.lignes.map(l => <tr key={l.nom}><th scope="row">{l.nom}</th>{l.valeurs.map((v, i) => <td key={i}>{nombre(v)}</td>)}</tr>)}</tbody></table>
        <Calculs onFini={f} lignes={[
          { label: "Part des femmes en 2021", aide: "femmes ÷ total × 100", attendu: 47.8, tol: 0.15, unite: "%" },
          { label: "Part des hommes en 2014", aide: "hommes ÷ total × 100", attendu: 51.6, tol: 0.15, unite: "%" }
        ]} /></> },
      { titre: "Calculer un taux de variation", consigne: "De combien la population a-t-elle augmenté entre 2014 et 2021 ?", rendu: f => <Calculs onFini={f} lignes={[
        { label: "Hausse en nombre d'habitants", aide: "29 389 150 − 22 671 331", attendu: 6717819, tol: 1, unite: "habitants" },
        { label: "Taux de variation 2014-2021", aide: "(arrivée − départ) ÷ départ × 100", attendu: 29.6, tol: 0.15, unite: "%" }
      ]} /> },
      { titre: "Choisir le bon graphique", consigne: "Pour transformer ces chiffres en dessin, quel graphique choisis-tu ?", rendu: f => <Questions cle="t3" onFini={f} questions={[
        { q: "Pour montrer l'évolution de la population à chaque recensement de 1975 à 2021 :", choix: ["Une courbe d'évolution", "Un diagramme circulaire", "Une pyramide des âges"], pourquoi: "Des chiffres qui suivent des années : c'est une évolution, donc une courbe." },
        { q: "Pour montrer comment la population de 2021 se partage entre hommes et femmes :", choix: ["Un diagramme circulaire ou semi-circulaire", "Une courbe", "Un diagramme ombrothermique"], pourquoi: "Des parts d'un total, à une date : un diagramme circulaire ou semi-circulaire." }
      ]} /> }
    ];
    case "courbe": return [
      { titre: "Préparer le repère", consigne: "Trois questions avant de tracer.", rendu: f => <Questions cle="c1" questions={QUESTIONS_CONSTRUIRE} onFini={f} /> },
      { titre: "Placer les points", consigne: "Touche le papier à la verticale de l'année et à la bonne hauteur. Les lignes verticales vont de 5 ans en 5 ans ; les lignes horizontales, de 5 millions en 5 millions.", rendu: f => <PointsCourbe onFini={f} /> },
      { titre: "Habiller la courbe", consigne: "Un graphique sans titre ni source ne vaut rien.", rendu: f => <Questions cle="c3" onFini={f} questions={habiller("Évolution de la population de la Côte d'Ivoire de 1975 à 2021", ["Ma courbe", "Les recensements"], "Le titre dit quoi (la population), où (la Côte d'Ivoire) et quand (1975-2021).")} /> }
    ];
    case "histogramme": return [
      { titre: "Choisir l'échelle", consigne: "Les valeurs sont 3,8 %, 3,3 % et 2,9 %.", rendu: f => <Questions cle="h1" onFini={f} questions={[
        { q: "Quelle échelle verticale choisis-tu ?", choix: ["De 0 à 4 %, 1 % par grand carreau", "De 2,9 à 3,8 %", "De 0 à 100 %"], pourquoi: "On part de 0, et l'axe va un peu au-delà de la plus grande valeur (3,8 %). Partir de 2,9 exagérerait les différences ; aller jusqu'à 100 les écraserait." },
        { q: "Les bandes doivent avoir :", choix: ["La même largeur", "Une largeur selon leur valeur", "N'importe quelle largeur"], pourquoi: "Dans un histogramme, seule la hauteur compte." }
      ]} /> },
      { titre: "Dresser les bandes", consigne: "Touche le papier à la hauteur de chaque valeur, dans la colonne surlignée. Chaque ligne de l'échelle = 1 %.", rendu: f => <Placer unite="%" tol={0.12} onFini={f}
        items={ACCROISSEMENT.map(a => ({ consigne: `${a.periode} : ${dec(a.taux)} %`, attendu: a.taux }))}
        valeurDe={p => Math.round(vy(E_HISTO, p.y) * 10) / 10}
        dessin={(v, c) => <><Axes e={E_HISTO} xTicks={[]} yTicks={[0, 1, 2, 3, 4]} xLabel="Périodes" yLabel="Taux (%)" /><BandesHisto valeurs={v} courant={c} /></>} /> },
      { titre: "Habiller l'histogramme", consigne: "Le titre et la source.", rendu: f => <Questions cle="h3" onFini={f} questions={habiller("Taux d'accroissement annuel moyen de la population ivoirienne entre les recensements", ["La croissance", "Mes bandes"], "Le titre dit ce que mesure la hauteur des bandes, et où.")} /> }
    ];
    case "circulaire": return [
      { titre: "Calculer les angles", consigne: "Angle = pourcentage × 3,6. Calcule au brouillon et tape tes résultats (au dixième).", rendu: f => <Calculs onFini={f} lignes={GRANDS_AGES.map(g => ({ label: `${g.nom} : ${dec(g.part)} %`, aide: `${dec(g.part)} × 3,6`, attendu: Math.round(g.part * 36) / 10, tol: 0.3, unite: "°" }))} /> },
      { titre: "Tracer au rapporteur", consigne: "Le premier rayon part de midi. Le rapporteur se pose à chaque fois sur le dernier rayon tracé.", rendu: f => <Rapporteur parts={GRANDS_AGES} demi={false} onFini={f} /> },
      { titre: "Légender", consigne: "Une couleur par secteur, une légende, un titre, la source.", rendu: f => <Questions cle="ci3" onFini={f} questions={habiller("Population de la Côte d'Ivoire par grands groupes d'âge en 2021", ["Le cercle des âges", "Les jeunes"], "Le titre dit quel total est partagé, où et quand.")} /> }
    ];
    case "semi-circulaire": return [
      { titre: "Calculer les angles", consigne: "Sur un demi-cercle, angle = pourcentage × 1,8.", rendu: f => <Calculs onFini={f} lignes={MILIEU_2021.map(g => ({ label: `${g.nom} : ${dec(g.part)} %`, aide: `${dec(g.part)} × 1,8`, attendu: Math.round(g.part * 18) / 10, tol: 0.3, unite: "°" }))} /> },
      { titre: "Tracer au rapporteur", consigne: "Le premier secteur part du rayon de gauche.", rendu: f => <Rapporteur parts={MILIEU_2021} demi onFini={f} /> },
      { titre: "Légender", consigne: "Une couleur par secteur, une légende, un titre, la source.", rendu: f => <Questions cle="se3" onFini={f} questions={habiller("Population de la Côte d'Ivoire selon le milieu de résidence en 2021", ["Villes", "Le demi-cercle"], "Le titre dit quel total est partagé (la population), selon quoi (le milieu), où et quand.")} /> }
    ];
    case "pyramide": {
      const c = cadrePyramide(PYRAMIDE_10.length, 15);
      const items = [
        ...PYRAMIDE_10.map(g => ({ consigne: `Hommes ${g.nom} ans : ${dec(g.hommes)} %`, attendu: g.hommes })),
        ...PYRAMIDE_10.map(g => ({ consigne: `Femmes ${g.nom} ans : ${dec(g.femmes)} %`, attendu: g.femmes }))
      ];
      return [
        { titre: "Préparer le cadre", consigne: "Avant de dessiner, les règles de la pyramide.", rendu: f => <Questions cle="p1" onFini={f} questions={[
          { q: "De quel côté places-tu les hommes ?", choix: ["À gauche", "À droite", "En haut"], pourquoi: "Par convention : hommes à gauche, femmes à droite." },
          { q: "Où sont les plus jeunes ?", choix: ["En bas", "En haut", "Au milieu"], pourquoi: "Les âges montent de bas en haut : 0-9 ans en bas." },
          { q: "Les deux côtés ont-ils la même échelle ?", choix: ["Oui, obligatoirement", "Non"], pourquoi: "Sinon on ne pourrait pas comparer hommes et femmes." }
        ]} /> },
        { titre: "Dessiner les barres", consigne: "Groupes de 10 ans, en % de la population totale. Touche le papier pour donner la longueur de la barre surlignée : d'abord les hommes (à gauche), puis les femmes (à droite).", rendu: f => <Placer unite="%" tol={0.45} onFini={f} items={items}
          valeurDe={p => Math.round(c.val(p.x) * 10) / 10}
          dessin={(v, k) => <Pyramide groupes={PYRAMIDE_10.map(g => g.nom)} hommes={v.slice(0, 8)} femmes={v.slice(8)} max={15} graduations={[5, 10, 15]} courant={k == null ? undefined : { i: k % 8, cote: k < 8 ? "h" : "f" }} />} /> },
        { titre: "Lire ta pyramide", consigne: "Ta pyramide est finie. Que montre-t-elle ?", rendu: f => <Questions cle="p3" onFini={f} questions={[QUESTIONS_PYRAMIDE[0], QUESTIONS_PYRAMIDE[1], habiller("Pyramide des âges de la Côte d'Ivoire en 2021", [], "")[1]]} /> }
      ];
    }
    case "ombrothermique": {
      const C = CLIMAT_ABIDJAN;
      return [
        { titre: "Régler les deux échelles", consigne: "La règle d'or du diagramme ombrothermique.", rendu: f => <Questions cle="o1" onFini={f} questions={[
          { q: "En face de 20 mm de pluie, quelle température écris-tu ?", choix: ["10 °C", "20 °C", "40 °C"], pourquoi: "L'échelle des pluies est le double de celle des températures : P = 2T." },
          { q: "Donc, en face de 60 mm, tu écris :", choix: ["30 °C", "60 °C", "120 °C"], pourquoi: "60 ÷ 2 = 30." }
        ]} /> },
        { titre: "Les bandes des pluies", consigne: "Un mois après l'autre : touche le papier à la hauteur des précipitations, dans la colonne surlignée. Chaque ligne de l'échelle = 100 mm.", rendu: f => <Placer unite="mm" tol={14} onFini={f}
          items={C.p.map((p, i) => ({ consigne: `${C.noms[i]} : ${dec(p)} mm`, attendu: p }))}
          valeurDe={p => Math.round(vy(E_OMBRO, p.y))}
          dessin={(v, k) => <Ombro pluies={v} temps={C.t.map(() => null)} courant={k} />} /> },
        { titre: "La courbe des températures", consigne: "Place la température de chaque mois, en lisant l'échelle de droite (en rouge).", rendu: f => <Placer unite="°C" tol={1.2} onFini={f}
          items={C.t.map((t, i) => ({ consigne: `${C.noms[i]} : ${dec(t)} °C`, attendu: t }))}
          valeurDe={p => Math.round(vy(E_OMBRO, p.y) / 2 * 2) / 2}
          dessin={(v, k) => <Ombro pluies={C.p} temps={v} courant={k} />} /> },
        { titre: "Repérer les mois secs", consigne: "Un mois est sec quand la bande des pluies passe sous la courbe des températures (P < 2T).", rendu: f => <MoisSecs onFini={f} /> }
      ];
    }
    case "coupe": return [
      { titre: "La bande de papier", consigne: "Sur la carte, touche la ligne AB à chaque endroit où elle coupe une courbe de niveau. Il y en a 10.", rendu: f => <Croisements onFini={f} /> },
      { titre: "Placer les altitudes", consigne: "Chaque trait de la bande est reporté sur l'axe. Touche le papier à la bonne altitude au-dessus du trait surligné. Chaque ligne de l'échelle = 100 m.", rendu: f => <Placer unite="m" tol={30} onFini={f}
        items={POINTS_COUPE.map((p, i) => ({ consigne: `trait ${i + 1} : courbe de ${p.alt} m`, attendu: p.alt }))}
        valeurDe={p => Math.round(vy(E_COUPE, p.y) / 10) * 10}
        dessin={(v, k) => <Profil alts={v} courant={k} />} /> },
      { titre: "Relier et lire", consigne: "L'appli relie tes points par une ligne souple, comme tu le ferais à main levée.", rendu: f => <>
        <svg viewBox={`0 0 ${W} ${H}`} class="hg-construire" role="img" aria-label="Ta coupe terminée"><Papier /><Profil alts={POINTS_COUPE.map(p => p.alt)} lisse /></svg>
        <Questions cle="co3" onFini={f} questions={QUESTIONS_COUPE.slice(1, 2)} /></> }
    ];
    default: return [];
  }
}

function MoisSecs({ onFini }: { onFini: () => void }) {
  const C = CLIMAT_ABIDJAN;
  const secs = C.p.map((p, i) => p < 2 * C.t[i] ? i : -1).filter(i => i >= 0);
  const [choix, setChoix] = useState<number[]>([]);
  const [verif, setVerif] = useState(false);
  const juste = secs.length === choix.length && secs.every(i => choix.includes(i));
  return <>
    <svg viewBox={`0 0 ${W} ${H}`} class="hg-construire" role="img" aria-label="Ton diagramme ombrothermique"><Papier /><Ombro pluies={C.p} temps={C.t} secs={verif && juste ? secs : choix} /></svg>
    <div class="hg-mois-choix" role="group" aria-label="Mois secs">
      {C.noms.map((n, i) => <button key={n} type="button" class={`chip ${choix.includes(i) ? "is-on" : ""}`} aria-pressed={choix.includes(i)} onClick={() => { setChoix(choix.includes(i) ? choix.filter(x => x !== i) : [...choix, i]); setVerif(false); }}>{n}</button>)}
    </div>
    {!verif || !juste
      ? <>{verif && <p class="small hg-faux" role="alert">Pas encore. Compare chaque bande avec le point rouge du même mois : P &lt; 2T ?</p>}<button type="button" class="btn btn-primary align-start" onClick={() => setVerif(true)}>Vérifier</button></>
      : <div class="quiz-correction" role="status"><p><strong>Exact : janvier, février et août sont secs.</strong> Abidjan a donc deux saisons sèches (une grande en décembre-février, une petite en août) et deux saisons des pluies.</p><button type="button" class="btn btn-primary align-start" onClick={onFini}>Continuer</button></div>}
  </>;
}

function Croisements({ onFini }: { onFini: () => void }) {
  const [trouves, setTrouves] = useState<number[]>([]);
  const [rate, setRate] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const cibles = POINTS_COUPE.map(p => p.x);
  const fini = trouves.length === cibles.length;
  function toucher(ev: MouseEvent) {
    if (fini || !svg.current) return;
    const m = svg.current.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    if (Math.abs(p.y - YAB) > 22) return;
    const cm = (p.x - X0) / CM;
    const i = cibles.findIndex((x, k) => !trouves.includes(k) && Math.abs(x - cm) <= 0.18);
    if (i >= 0) setTrouves([...trouves, i]); else setRate(rate + 1);
  }
  return <>
    <svg ref={svg} viewBox={`0 0 ${W} 200`} class="hg-construire" onClick={toucher} role="img" aria-label="Carte : touche la ligne AB sur chaque courbe de niveau"><Carte marques={trouves.map(i => cibles[i])} /></svg>
    <p class="small muted">{trouves.length} croisement{trouves.length > 1 ? "s" : ""} sur {cibles.length}.</p>
    {rate >= 3 && !fini && <button type="button" class="link-strong" onClick={() => setTrouves(cibles.map((_, i) => i))}>Montre-moi les croisements</button>}
    {fini && <div class="quiz-correction" role="status"><p><strong>Ta bande de papier est prête :</strong> 10 traits, de 100 m à 500 m en montant, puis de 500 m à 100 m en descendant.</p><button type="button" class="btn btn-primary align-start" onClick={onFini}>Continuer</button></div>}
  </>;
}

// ————— Pages —————

const LIRE: Record<string, { graphique: () => JSX.Element; questions: QuestionHG[] }> = {
  tableau: { graphique: Tableau, questions: QUESTIONS_TABLEAU },
  courbe: { graphique: CourbePopulation, questions: QUESTIONS_COURBE },
  histogramme: { graphique: Histogramme, questions: QUESTIONS_HISTOGRAMME },
  circulaire: { graphique: DiagrammeCirculaire, questions: QUESTIONS_CIRCULAIRE },
  "semi-circulaire": { graphique: DiagrammeSemi, questions: QUESTIONS_SEMI },
  pyramide: { graphique: PyramideAges, questions: QUESTIONS_PYRAMIDE },
  ombrothermique: { graphique: DiagrammeOmbro, questions: QUESTIONS_OMBRO },
  coupe: { graphique: CoupeLire, questions: QUESTIONS_COUPE }
};

const NoteBloc = ({ b }: { b: BlocHG }) => "valider" in b
  ? <aside class="hg-note hg-valider"><p class="callout-label">À faire valider</p><p>{b.valider}</p></aside>
  : "completer" in b ? <aside class="hg-note hg-completer"><p class="callout-label">À compléter par le professeur</p><p>{b.completer}</p></aside>
  : <BlocFormationVue b={b} />;

const EXPLICATION = <aside class="hg-note hg-completer"><p class="callout-label">À compléter par le professeur</p><p>L'explication attendue de ces chiffres dans le cours de la classe (les faits historiques, géographiques, économiques qui les expliquent).</p></aside>;

/** Petite vignette dessinée de chaque graphique, pour la liste. */
function Vignette({ id }: { id: string }) {
  const s = { width: 44, height: 32 };
  const t = "hg-vignette";
  switch (id) {
    case "tableau": return <svg viewBox="0 0 44 32" style={s} class={t}><rect x="2" y="3" width="40" height="26" rx="2" /><path d="M2 11H42M2 19H42M16 3V29M29 3V29" /></svg>;
    case "courbe": return <svg viewBox="0 0 44 32" style={s} class={t}><path d="M4 4V28H41" /><path d="M6 25 L15 20 L23 17 L32 10 L39 5" class="v-trait" /></svg>;
    case "histogramme": return <svg viewBox="0 0 44 32" style={s} class={t}><path d="M4 4V28H41" /><rect x="9" y="9" width="7" height="19" class="v-plein" /><rect x="20" y="14" width="7" height="14" class="v-plein" /><rect x="31" y="18" width="7" height="10" class="v-plein" /></svg>;
    case "circulaire": return <svg viewBox="0 0 44 32" style={s} class={t}><circle cx="22" cy="16" r="13" /><path d="M22 16V3A13 13 0 0 1 30 26Z" class="v-plein" /></svg>;
    case "semi-circulaire": return <svg viewBox="0 0 44 32" style={s} class={t}><path d="M5 26A17 17 0 0 1 39 26Z" /><path d="M22 26L5 26A17 17 0 0 1 24 9Z" class="v-plein" /></svg>;
    case "pyramide": return <svg viewBox="0 0 44 32" style={s} class={t}>{[0, 1, 2, 3, 4].map(i => <g key={i}><rect x={21 - (16 - i * 3.5)} y={25 - i * 5.5} width={16 - i * 3.5} height="4.5" class="v-plein" /><rect x="23" y={25 - i * 5.5} width={15 - i * 3.3} height="4.5" class="v-plein2" /></g>)}</svg>;
    case "ombrothermique": return <svg viewBox="0 0 44 32" style={s} class={t}><path d="M4 4V28H41" />{[4, 6, 10, 16, 22, 14, 5, 8, 18, 15, 7].map((h, i) => <rect key={i} x={6 + i * 3.2} y={28 - h} width="2.4" height={h} class="v-plein" />)}<path d="M7 19 Q22 21 38 19" class="v-trait2" /></svg>;
    case "coupe": return <svg viewBox="0 0 44 32" style={s} class={t}><path d="M3 28H41" /><path d="M3 26 C12 25 16 14 26 6 C30 6 33 20 41 26" class="v-trait" /></svg>;
    default: return null;
  }
}

function ListeGraphiques() {
  const [finis] = useStored<string[]>("hgc-chantiers-finis", []);
  return (
    <Page title="Graphiques" back="#/hgc/exercices">
      <header class="page-header">
        <p class="eyebrow">Commentaire de document</p>
        <h1 class="page-title">L'atelier des graphiques</h1>
        <p class="lede">Pour chaque graphique : le comprendre, le lire, puis le construire toi-même sur papier millimétré, avec la règle et le rapporteur.</p>
      </header>
      <ol class="list hg-liste-graphiques">
        {FICHES_GRAPHIQUES.map(f => (
          <li key={f.id}>
            <a class="row" href={`#/hgc/graphiques/${f.id}`}>
              <Vignette id={f.id} />
              <span class="row-body"><span class="row-title">{f.nom}</span><span class="meta">{f.usage}{finis.includes(f.id) ? " · construit" : ""}</span></span>
              <Icon name="chevron_right" />
            </a>
          </li>
        ))}
      </ol>
      <p class="hg-source">Tous les chiffres sont réels (recensements de l'INS, normales climatiques d'Abidjan), avec leur source sous chaque graphique. Seul le relief de la coupe est imaginaire.</p>
    </Page>
  );
}

export function GraphiqueHG({ id, vue }: { id?: string; vue?: string | null }) {
  return id ? <FicheGraphiqueVue id={id} vue={vue} key={id} /> : <ListeGraphiques />;
}

function FicheGraphiqueVue({ id, vue }: { id: string; vue?: string | null }) {
  const ancien = id === "construire";
  const fiche: FicheGraphique | undefined = FICHES_GRAPHIQUES.find(f => f.id === (ancien ? "courbe" : id));
  const etapes = useMemo(() => fiche ? chantierDe(fiche.id) : [], [fiche?.id]);
  if (!fiche) return <NotFound what="Ce graphique n'existe pas." back="#/hgc/graphiques" />;
  const v = ancien ? "construire" : vue === "lire" || vue === "construire" ? vue : "comprendre";
  const lire = LIRE[fiche.id];
  const base = `#/hgc/graphiques/${fiche.id}`;
  return (
    <Page title="Graphiques" back="#/hgc/graphiques">
      <header class="page-header">
        <p class="eyebrow">L'atelier des graphiques</p>
        <h1 class="page-title">{fiche.nom}</h1>
        <p class="lede">{fiche.court}.</p>
      </header>
      <Segments groupe="hgc-graphique" label="Étapes" items={[
        { label: "Comprendre", href: base, actif: v === "comprendre" },
        { label: "Lire", href: `${base}?vue=lire`, actif: v === "lire" },
        { label: "Construire", href: `${base}?vue=construire`, actif: v === "construire" }
      ]} />
      {v === "comprendre" && <div class="lecon-corps">
        {fiche.comprendre.map((b, i) => <NoteBloc key={i} b={b} />)}
        <a class="btn btn-primary hg-atelier-lien" href={`${base}?vue=lire`}>Lire un vrai graphique</a>
      </div>}
      {v === "lire" && <>
        <lire.graphique />
        {lire.questions.length > 0 && <Questions questions={lire.questions} cle={fiche.id} />}
        {fiche.id !== "coupe" && EXPLICATION}
        <a class="btn btn-secondary hg-atelier-lien" href={`${base}?vue=construire`}>Le construire moi-même</a>
      </>}
      {v === "construire" && <>
        <details class="hg-pas-a-pas" open={false}>
          <summary>La méthode pas à pas, à lire d'abord</summary>
          <div class="lecon-corps">{fiche.construire.map((b, i) => <NoteBloc key={i} b={b} />)}</div>
        </details>
        <Chantier id={fiche.id} etapes={etapes} key={fiche.id} />
      </>}
    </Page>
  );
}
