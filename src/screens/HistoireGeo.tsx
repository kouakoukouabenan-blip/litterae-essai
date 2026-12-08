import { useEffect, useMemo, useState } from "preact/hooks";
import { Page } from "../components/Page";
import { Icon } from "../components/Icon";
import { Texte } from "../components/Texte";
import { Annonces } from "../components/Annonces";
import { InstallBanner } from "../components/Install";
import { ProchaineActionMethode } from "../components/Suggestions";
import { Segments } from "../components/SujetsOnglets";
import { useStored } from "../lib/storage";
import { useMethode } from "../lib/methodes";
import { marquer } from "../lib/progres";
import { NotFound } from "./NotFound";
import { BlocFormationVue, FORMATION_HGC, FORMATION_HGD, FormationScreen, TuileFormation } from "./Formation";
import type { BlocHG, EtapeAtelierHG, ExerciceHG, LeconHG, MethodeHG, QuestionHG } from "../data/hg-types";
import { LECONS_HGD, PARTIES_HGD } from "../data/hg-dissertation";
import { LECONS_HGC, PARTIES_HGC } from "../data/hg-commentaire";
import { GRAPHIQUES_HG, GraphiqueHG } from "./HistoireGeoGraphiques";
import { ATELIER_HGC, ATELIER_HGD, ERREURS_HG, EXERCICES_HG, FICHES_HG, GLOSSAIRE_HG, VERIFIER_HG } from "../data/hg";

// Histoire-géographie (site d'essai) : deux méthodes, la dissertation (#/hgd/…) et le commentaire de document (#/hgc/…).
// Adresses : …/cours[/id], …/exercices[/id], …/atelier, …/outils?vue=fiches|verifier|erreurs|glossaire, …/formation.
// Tout le contenu vient du document d'un professeur d'histoire-géographie ; il attend sa validation.

const M = {
  d: { racine: "hgd", methode: "hg-dissertation", nom: "La dissertation", eyebrow: "Histoire-géo · La dissertation", lecons: LECONS_HGD, parties: PARTIES_HGD, atelier: ATELIER_HGD, formation: FORMATION_HGD },
  c: { racine: "hgc", methode: "hg-commentaire", nom: "Le commentaire de document", eyebrow: "Histoire-géo · Le commentaire de document", lecons: LECONS_HGC, parties: PARTIES_HGC, atelier: ATELIER_HGC, formation: FORMATION_HGC }
} as const;

const exercicesDe = (m: MethodeHG) => EXERCICES_HG.filter(e => e.m === m);
const useLues = (m: MethodeHG) => useStored<string[]>(`${M[m].racine}-lecons-lues`, []);

/** Note discrète sur ce qui attend le professeur. */
function NoteProf({ b }: { b: { valider: string } | { completer: string } }) {
  return "valider" in b
    ? <aside class="hg-note hg-valider"><p class="callout-label">À faire valider</p><p>{b.valider}</p></aside>
    : <aside class="hg-note hg-completer"><p class="callout-label">À compléter par le professeur</p><p>{b.completer}</p></aside>;
}
const BlocHGVue = ({ b }: { b: BlocHG }) => "valider" in b || "completer" in b ? <NoteProf b={b} /> : <BlocFormationVue b={b} />;

function melanger<T>(liste: T[]): T[] {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Série de questions à choix, corrigées tout de suite (la première proposition est la bonne ; l'ordre est mélangé). */
function Serie({ cle, questions, titre, consigne, melangerQuestions }: { cle: string; questions: QuestionHG[]; titre: string; consigne?: string; melangerQuestions?: boolean }) {
  const tirer = () => (melangerQuestions ? melanger(questions) : questions).map(q => ({ q, choix: melanger(q.choix.map((t, i) => ({ t, bon: i === 0 }))) }));
  const [serie, setSerie] = useState(tirer);
  const [n, setN] = useState(0);
  const [choix, setChoix] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [meilleurs, setMeilleurs] = useStored<Record<string, number>>("hg-meilleurs", {});
  useEffect(() => { setSerie(tirer()); setN(0); setChoix(null); setScore(0); }, [cle]);
  const t = serie[n];
  const fini = n >= serie.length;
  function repondre(i: number) {
    if (choix !== null) return;
    setChoix(i);
    if (t.choix[i].bon) setScore(score + 1);
    marquer(`quiz:hg:${cle}`);
  }
  function suivante() {
    if (n + 1 >= serie.length && score > (meilleurs[cle] ?? -1)) setMeilleurs({ ...meilleurs, [cle]: score });
    setN(n + 1); setChoix(null);
  }
  return (
    <section class="quiz" aria-label={titre}>
      <p class="eyebrow">{serie.length} questions</p>
      <h2 class="section-title">{titre}</h2>
      {consigne && !fini && <p class="lede">{consigne}</p>}
      {fini ? (
        <div class="quiz-card quiz-fin" role="status">
          <p class="quiz-score">{score} / {serie.length}</p>
          <p>{score === serie.length ? "Parfait." : score >= serie.length / 2 ? "Bien. Relis les points manqués, puis recommence." : "Relis la leçon, puis recommence."}</p>
          <button type="button" class="btn btn-secondary align-start" onClick={() => { setSerie(tirer()); setN(0); setChoix(null); setScore(0); }}>Recommencer</button>
        </div>
      ) : (
        <div class="quiz-card">
          <p class="small muted">Question {n + 1} sur {serie.length}</p>
          {t.q.sujet && <blockquote class="citation">{t.q.sujet}</blockquote>}
          <p class="quiz-q"><Texte text={t.q.q} /></p>
          <ul class="quiz-choix">
            {t.choix.map((c, i) => {
              const etat = choix === null ? "" : c.bon ? "ok" : i === choix ? "faux" : "";
              return (
                <li key={c.t}>
                  <button type="button" class={`quiz-option ${etat}`} disabled={choix !== null} aria-pressed={choix === i} onClick={() => repondre(i)}>
                    <span>{c.t}</span>
                    {etat === "ok" && <Icon name="check" size={20} />}
                    {etat === "faux" && <Icon name="close" size={20} />}
                  </button>
                </li>
              );
            })}
          </ul>
          {choix !== null && (
            <div class="quiz-correction" role="status">
              <p><strong>{t.choix[choix].bon ? "Bonne réponse." : "Pas tout à fait."}</strong> {t.q.pourquoi}</p>
              <button type="button" class="btn btn-primary align-start" onClick={suivante}>{n + 1 < serie.length ? "Question suivante" : "Voir mon score"}</button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function AccueilHG({ m }: { m: MethodeHG }) {
  const X = M[m];
  const [lues] = useLues(m);
  const suivante = X.lecons.find(l => !lues.includes(l.id));
  const nbLues = X.lecons.filter(l => lues.includes(l.id)).length;
  const [atelier] = useStored<Record<string, string>>(`${X.racine}-atelier`, {});
  const commence = Object.values(atelier).some(v => v.trim());
  return (
    <Page>
      <header class="home-header">
        <p class="eyebrow">{X.eyebrow}</p>
        <h1 class="home-title">Que veux-tu faire ?</h1>
      </header>
      <ProchaineActionMethode />
      <nav class="choix" aria-label="Que veux-tu faire ?">
        <a class="choix-carte choix-methode" href={suivante && nbLues > 0 ? `#/${X.racine}/cours/${suivante.id}` : `#/${X.racine}/cours`}>
          <Icon name="menu_book" size={24} />
          <span class="choix-titre">{nbLues === 0 ? "Apprendre la méthode" : suivante ? "Continuer la méthode" : "Revoir la méthode"}</span>
          <span class="choix-detail">{nbLues === 0 ? `${X.lecons.length} leçons courtes` : suivante ? `Leçon ${X.lecons.indexOf(suivante) + 1} à lire` : "Tout est lu"}</span>
          {nbLues > 0 && <span class="progress-bar" aria-hidden="true"><span style={{ width: `${(nbLues / X.lecons.length) * 100}%` }} /></span>}
        </a>
        <a class="choix-carte choix-entrainer" href={`#/${X.racine}/exercices`}>
          <Icon name="edit" size={24} />
          <span class="choix-titre">Exercices</span>
          <span class="choix-detail">{exercicesDe(m).length} exercices corrigés</span>
        </a>
        <a class="choix-carte choix-corriges" href={`#/${X.racine}/atelier`}>
          <Icon name="history_edu" size={24} />
          <span class="choix-titre">{commence ? "Reprendre l'atelier" : "L'atelier"}</span>
          <span class="choix-detail">{m === "d" ? "Traite un sujet, guidé pas à pas" : "Traite un document, guidé pas à pas"}</span>
        </a>
        <a class="choix-carte choix-outils" href={`#/${X.racine}/outils`}>
          <Icon name="inventory_2" size={24} />
          <span class="choix-titre">Outils</span>
          <span class="choix-detail">Fiches mémo, vérifier sa copie</span>
        </a>
      </nav>
      {m === "c" && <a class="choix-carte hg-tuile-graphiques" href="#/hgc/graphiques">
        <Icon name="bar_chart" size={24} />
        <span class="choix-titre">L'atelier des graphiques</span>
        <span class="choix-detail">Courbe, histogramme, diagrammes, pyramide, climat, coupe : les lire et les construire pas à pas</span>
      </a>}
      <TuileFormation programme={X.formation} />
      <p class="hg-avertissement"><Icon name="info" size={18} />Contenu préparé à partir de la méthode d'un professeur d'histoire-géographie, en cours de validation.</p>
      <Annonces />
      <InstallBanner />
    </Page>
  );
}

function CoursHG({ m }: { m: MethodeHG }) {
  const X = M[m];
  const [lues] = useLues(m);
  return (
    <Page>
      <header class="page-header">
        <h1 class="page-title">{X.nom}</h1>
        <p class="lede">En histoire-géographie. {X.lecons.length} leçons courtes, chacune avec son quiz.</p>
      </header>
      {X.parties.map((partie, k) => (
        <section key={partie.id} class="rs-partie">
          <h2 class="rs-partie-titre"><span class="rs-partie-num">{k + 1}</span>{partie.titre}</h2>
          <ol class="list" aria-label={partie.titre}>
            {X.lecons.filter(l => l.partie === partie.id).map(l => {
              const i = X.lecons.indexOf(l), lue = lues.includes(l.id);
              return (
                <li key={l.id}>
                  <a class="row" href={`#/${X.racine}/cours/${l.id}`}>
                    <span class={`step-num ${lue ? "done" : ""}`} aria-hidden="true">{lue ? <Icon name="check" size={18} /> : i + 1}</span>
                    <span class="row-body"><span class="row-title">{l.titre}</span><span class="meta">{l.essentiel}</span></span>
                    <Icon name="chevron_right" />
                  </a>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </Page>
  );
}

function LeconHGVue({ m, id }: { m: MethodeHG; id: string }) {
  const X = M[m];
  const i = X.lecons.findIndex(l => l.id === id);
  const [lues, setLues] = useLues(m);
  useEffect(() => { if (i > -1 && !lues.includes(id)) setLues([...lues, id]); }, [id]);
  if (i < 0) return <NotFound what="Cette leçon n'existe pas." back={`#/${X.racine}/cours`} />;
  const l: LeconHG = X.lecons[i], prev = X.lecons[i - 1], next = X.lecons[i + 1];
  return (
    <Page title={`Leçon ${i + 1}`} back={`#/${X.racine}/cours`}>
      <article class="reading">
        <header class="page-header">
          <p class="eyebrow">{X.parties.find(p => p.id === l.partie)?.titre} · Leçon {i + 1}</p>
          <h1 class="page-title">{l.titre}</h1>
          <p class="lede">{l.essentiel}</p>
        </header>
        <div class="prose formation-prose">{l.blocs.map((b, k) => <BlocHGVue key={k} b={b} />)}</div>
        <p class="hg-source">D'après le document du professeur : {l.source}</p>
        {l.quiz.length > 0 && <Serie cle={`${X.racine}:${l.id}`} questions={l.quiz} titre="Vérifie ce que tu as retenu" />}
        <nav class="pager" aria-label="Leçons">
          {prev ? <a class="pager-link" href={`#/${X.racine}/cours/${prev.id}`}><span class="meta">Précédente</span>{prev.titre}</a> : <span />}
          {next ? <a class="pager-link pager-next" href={`#/${X.racine}/cours/${next.id}`}><span class="meta">Suivante</span>{next.titre}</a> : <span />}
        </nav>
      </article>
    </Page>
  );
}

function ExercicesHG({ m }: { m: MethodeHG }) {
  const X = M[m];
  const [meilleurs] = useStored<Record<string, number>>("hg-meilleurs", {});
  return (
    <Page>
      <header class="page-header">
        <h1 class="page-title">Exercices de méthode</h1>
        <p class="lede">Corrigés tout de suite. Les questions changent d'ordre à chaque essai.</p>
      </header>
      {m === "c" && <>
        <h2 class="section-title">L'atelier des graphiques</h2>
        <p class="small muted">Comprendre, lire et construire pas à pas les 8 graphiques du commentaire.</p>
        <ol class="list">
          {GRAPHIQUES_HG.map(g => (
            <li key={g.id}>
              <a class="row" href={`#/hgc/graphiques/${g.id}`}>
                <span class="step-num" aria-hidden="true"><Icon name="bar_chart" size={18} /></span>
                <span class="row-body"><span class="row-title">{g.titre}</span><span class="meta">{g.detail}</span></span>
                <Icon name="chevron_right" />
              </a>
            </li>
          ))}
        </ol>
      </>}
      {m === "c" && <h2 class="section-title hg-titre-section">Questions de méthode</h2>}
      <ol class="list">
        {exercicesDe(m).map((e, k) => {
          const best = meilleurs[`${X.racine}:ex:${e.id}`];
          return (
            <li key={e.id}>
              <a class="row" href={`#/${X.racine}/exercices/${e.id}`}>
                <span class={`step-num ${best === e.questions.length ? "done" : ""}`} aria-hidden="true">{best === e.questions.length ? <Icon name="check" size={18} /> : k + 1}</span>
                <span class="row-body"><span class="row-title">{e.titre}</span><span class="meta">{e.questions.length} questions{best != null ? ` · meilleur score ${best}/${e.questions.length}` : ""}</span></span>
                <Icon name="chevron_right" />
              </a>
            </li>
          );
        })}
      </ol>
      <a class="row hg-atelier-lien" href={`#/${X.racine}/atelier`}>
        <span class="step-num" aria-hidden="true"><Icon name="history_edu" size={18} /></span>
        <span class="row-body"><span class="row-title">L'atelier</span><span class="meta">{m === "d" ? "Traite un vrai sujet, guidé écran par écran" : "Traite un vrai document, guidé écran par écran"}</span></span>
        <Icon name="chevron_right" />
      </a>
      <aside class="hg-note hg-completer"><p class="callout-label">À compléter par le professeur</p><p>{m === "d" ? "Des sujets de dissertation corrigés et des sujets d'entraînement." : "Des documents corrigés (textes, graphiques, tableaux, cartes) avec leurs questions."}</p></aside>
    </Page>
  );
}

function ExerciceHGVue({ m, id }: { m: MethodeHG; id: string }) {
  const X = M[m];
  const e: ExerciceHG | undefined = exercicesDe(m).find(x => x.id === id);
  if (!e) return <NotFound what="Cet exercice n'existe pas." back={`#/${X.racine}/exercices`} />;
  return (
    <Page title="Exercice" back={`#/${X.racine}/exercices`}>
      <header class="page-header">
        <p class="eyebrow">Exercice de méthode</p>
        <h1 class="page-title">{e.titre}</h1>
      </header>
      {e.valider && <NoteProf b={{ valider: e.valider }} />}
      <Serie cle={`${X.racine}:ex:${e.id}`} questions={e.questions} titre="À toi" consigne={e.consigne} melangerQuestions />
    </Page>
  );
}

/** L'atelier : un écran par étape, ce que l'élève écrit reste sur son téléphone ; à la fin, tout est rassemblé. */
function AtelierHG({ m, params }: { m: MethodeHG; params: URLSearchParams }) {
  const X = M[m];
  const etapes: EtapeAtelierHG[] = X.atelier;
  const [reponses, setReponses] = useStored<Record<string, string>>(`${X.racine}-atelier`, {});
  const vue = params.get("vue");
  const k = Math.min(Math.max(0, Number(params.get("e") ?? 0) || 0), etapes.length - 1);
  useEffect(() => { window.scrollTo(0, 0); }, [k, vue]);
  const champ = (i: number, j: number) => `${i}:${j}`;
  if (vue === "copie") return (
    <Page title="Ma copie" back={`#/${X.racine}/atelier?e=${etapes.length - 1}`}>
      <header class="page-header"><h1 class="page-title">Tout mon travail</h1><p class="lede">Recopie-le au propre sur ta feuille.</p></header>
      {etapes.map((e, i) => e.champs.length > 0 && (
        <section key={i} class="hg-copie-bloc">
          <h2 class="section-title">{e.titre}</h2>
          {e.champs.map((c, j) => <div key={c}><p class="meta">{c}</p><p class="hg-copie-texte">{reponses[champ(i, j)]?.trim() || <span class="muted">Pas encore écrit</span>}</p></div>)}
        </section>
      ))}
      <Effacer onEffacer={() => setReponses({})} />
    </Page>
  );
  const e = etapes[k];
  return (
    <Page title="Atelier" back={`#/${X.racine}`}>
      <header class="page-header">
        <p class="eyebrow">{e.phase} · Étape {k + 1} sur {etapes.length}</p>
        <h1 class="page-title">{e.titre}</h1>
        <span class="progress-bar" aria-hidden="true"><span style={{ width: `${((k + 1) / etapes.length) * 100}%` }} /></span>
      </header>
      <p class="lede">{e.consigne}</p>
      {e.rappel && <aside class="callout"><p class="callout-label">Rappel du cours</p><ul class="bullets">{e.rappel.map(r => <li key={r}>{r}</li>)}</ul></aside>}
      {e.champs.map((c, j) => (
        <label key={c} class="formation-defi-champ">
          <span class="formation-question">{c}</span>
          <textarea class="textarea" rows={e.champs.length > 1 ? 3 : 6} value={reponses[champ(k, j)] ?? ""} placeholder="Écris ici. Ton travail reste sur ton téléphone."
            onInput={ev => setReponses({ ...reponses, [champ(k, j)]: (ev.target as HTMLTextAreaElement).value })} />
        </label>
      ))}
      <nav class="pager" aria-label="Étapes de l'atelier">
        {k > 0 ? <a class="pager-link" href={`#/${X.racine}/atelier?e=${k - 1}`}><span class="meta">Précédente</span>{etapes[k - 1].titre}</a> : <span />}
        {k + 1 < etapes.length
          ? <a class="pager-link pager-next" href={`#/${X.racine}/atelier?e=${k + 1}`}><span class="meta">Suivante</span>{etapes[k + 1].titre}</a>
          : <a class="pager-link pager-next" href={`#/${X.racine}/atelier?vue=copie`}><span class="meta">Terminé</span>Voir tout mon travail</a>}
      </nav>
    </Page>
  );
}
/** Effacer l'atelier : un second appui confirme. */
function Effacer({ onEffacer }: { onEffacer: () => void }) {
  const [sur, setSur] = useState(false);
  return sur
    ? <p class="hg-effacer">Tout effacer ? <button type="button" class="link-strong" onClick={() => { onEffacer(); setSur(false); }}>Oui, effacer</button> <button type="button" class="link-strong" onClick={() => setSur(false)}>Non</button></p>
    : <button type="button" class="btn btn-secondary align-start" onClick={() => setSur(true)}>Tout effacer et recommencer</button>;
}

function OutilsHG({ m, vue }: { m: MethodeHG; vue: string }) {
  const X = M[m];
  const [coches, setCoches] = useStored<number[]>(`${X.racine}-verifier`, []);
  const items = [
    { id: "fiches", label: "Fiches" }, { id: "verifier", label: "Ma copie" }, { id: "erreurs", label: "Erreurs" }, { id: "glossaire", label: "Mots" }
  ];
  const v = items.some(i => i.id === vue) ? vue : "fiches";
  return (
    <Page>
      <Segments groupe={`${X.racine}-outils`} label="Outils" items={items.map(i => ({ label: i.label, href: `#/${X.racine}/outils?vue=${i.id}`, actif: v === i.id }))} />
      <header class="page-header">
        <h1 class="page-title">{v === "fiches" ? "Fiches mémo" : v === "verifier" ? "Avant de rendre ta copie" : v === "erreurs" ? "Erreurs fréquentes" : "Les mots de la méthode"}</h1>
        <p class="lede">{v === "fiches" ? "Toute la méthode, à relire avant l'épreuve." : v === "verifier" ? "Coche chaque point en relisant ta copie." : v === "erreurs" ? "Ce qu'il faut éviter, et ce que dit la méthode." : "Les définitions du cours."}</p>
      </header>
      {v === "fiches" && FICHES_HG[m].map(f => (
        <details key={f.titre} class="cc-plie rs-outil" open>
          <summary>{f.titre}</summary>
          <dl class="def">{f.lignes.map(([t, d]) => [<dt key={t}>{t}</dt>, <dd key={t + "d"}>{d}</dd>])}</dl>
        </details>
      ))}
      {v === "verifier" && <>
        <fieldset class="formation-grille">
          <legend>{coches.length} sur {VERIFIER_HG[m].length}</legend>
          {VERIFIER_HG[m].map((g, i) => (
            <label key={g} class="formation-grille-ligne">
              <input type="checkbox" checked={coches.includes(i)} onChange={ev => setCoches((ev.target as HTMLInputElement).checked ? [...coches, i] : coches.filter(x => x !== i))} />
              <span>{g}</span>
            </label>
          ))}
        </fieldset>
        {coches.length > 0 && <button type="button" class="link-strong" onClick={() => setCoches([])}>Tout décocher pour une nouvelle copie</button>}
      </>}
      {v === "erreurs" && <>
        <NoteProf b={{ valider: "Cette liste est déduite des règles du cours ; le professeur peut l'ajuster." }} />
        <dl class="def">{ERREURS_HG[m].map(([t, d]) => [<dt key={t}>{t}</dt>, <dd key={t + "d"}>{d}</dd>])}</dl>
      </>}
      {v === "glossaire" && <dl class="def">{GLOSSAIRE_HG.map(([t, d]) => [<dt key={t}>{t}</dt>, <dd key={t + "d"}>{d}</dd>])}</dl>}
    </Page>
  );
}

/** Toutes les pages de l'histoire-géographie, selon l'adresse #/hgd/… ou #/hgc/… */
export function HistoireGeoScreen({ path, params }: { path: string[]; params: URLSearchParams }) {
  const [racine, partie, id] = path;
  const m: MethodeHG = racine === "hgc" ? "c" : "d";
  const [methode, choisir] = useMethode();
  useEffect(() => {
    // Une page ouverte depuis un lien : l'appli passe dans la bonne méthode.
    if (methode.id !== M[m].methode) choisir(M[m].methode);
  }, [racine]);
  const formation = useMemo(() => M[m].formation, [m]);
  switch (partie) {
    case "cours": return id ? <LeconHGVue m={m} id={id} /> : <CoursHG m={m} />;
    case "exercices": return id ? <ExerciceHGVue m={m} id={id} /> : <ExercicesHG m={m} />;
    case "atelier": return <AtelierHG m={m} params={params} />;
    case "graphiques": return <GraphiqueHG id={id} vue={params.get("vue")} />;
    case "outils": return <OutilsHG m={m} vue={params.get("vue") ?? "fiches"} />;
    case "formation": return <FormationScreen path={path.slice(1)} params={params} programme={formation} />;
    default: return <AccueilHG m={m} />;
  }
}

/** Accueil quand l'élève a choisi une méthode d'histoire-géographie. */
export function AccueilHistoireGeo({ id }: { id: string }) {
  return <AccueilHG m={id === "hg-commentaire" ? "c" : "d"} />;
}
