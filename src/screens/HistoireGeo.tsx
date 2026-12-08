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
import { BlocFormationVue, FORMATION_HGC, FORMATION_HGD, FormationScreen } from "./Formation";
import type { BlocHG, EtapeAtelierHG, ExerciceHG, LeconHG, MethodeHG, QuestionHG } from "../data/hg-types";
import { LECONS_HGD, PARTIES_HGD } from "../data/hg-dissertation";
import { LECONS_HGC, PARTIES_HGC } from "../data/hg-commentaire";
import { GRAPHIQUES_HG, GraphiqueHG, Vignette } from "./HistoireGeoGraphiques";
import { LECONS_PAR_ETAPE } from "../data/hg-formation";
import { SEUIL } from "../lib/formation";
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

/** Les notes destinées au professeur (à valider, à compléter) restent dans le document Word : l'appli ne les montre pas. */
const BlocHGVue = ({ b }: { b: BlocHG }) => "valider" in b || "completer" in b ? null : <BlocFormationVue b={b} />;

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

/** Accueil : trois temps, dans l'ordre (Apprendre, S'entraîner, Traiter un sujet ou un document). */
function AccueilHG({ m }: { m: MethodeHG }) {
  const X = M[m];
  const [f] = X.formation.prog.use();
  const etapes = X.formation.etapes;
  const reussies = etapes.filter(e => f.etapes[e.id]?.reussie).length;
  const prochaine = etapes.find(e => !f.etapes[e.id]?.reussie);
  const [atelier] = useStored<Record<string, string>>(`${X.racine}-atelier`, {});
  const commence = Object.values(atelier).some(v => v.trim());
  const temps = [
    { href: reussies > 0 && prochaine ? `#/${X.racine}/formation/${prochaine.id}` : `#/${X.racine}/cours`, titre: "Apprendre",
      detail: reussies === 0 ? `La méthode en ${etapes.length} étapes : la leçon, puis des questions` : prochaine ? `Étape ${prochaine.num} : ${prochaine.titre}` : "Toutes les étapes sont réussies",
      progres: reussies > 0 ? reussies / etapes.length : null },
    { href: `#/${X.racine}/exercices`, titre: "S'entraîner", detail: m === "c" ? "Exercices, graphiques à construire, carte" : "Exercices de méthode corrigés", progres: null },
    { href: `#/${X.racine}/atelier`, titre: m === "c" ? (commence ? "Reprendre le document" : "Traiter un document") : (commence ? "Reprendre le sujet" : "Traiter un sujet"), detail: "Comme le jour de l'épreuve, guidé pas à pas", progres: null }
  ];
  return (
    <Page>
      <header class="home-header">
        <p class="eyebrow">Histoire-géographie</p>
        <h1 class="home-title">{X.nom}</h1>
      </header>
      <ProchaineActionMethode />
      <p class="hg-temps-titre">Trois temps, dans l'ordre</p>
      <ol class="hg-temps">
        {temps.map((t, i) => (
          <li key={t.titre}>
            <a class="hg-temps-carte" href={t.href}>
              <span class="hg-temps-num" aria-hidden="true">{i + 1}</span>
              <span class="hg-temps-corps">
                <span class="hg-temps-nom">{t.titre}</span>
                <span class="meta">{t.detail}</span>
                {t.progres != null && <span class="progress-bar" aria-hidden="true"><span style={{ width: `${t.progres * 100}%` }} /></span>}
              </span>
              <Icon name="chevron_right" />
            </a>
          </li>
        ))}
      </ol>
      <p class="hg-temps-outils">Fiches mémo, erreurs fréquentes et mots de la méthode : <a href={`#/${X.racine}/outils`}>Outils</a>.</p>
      <Annonces />
      <InstallBanner />
    </Page>
  );
}

/** Les groupes d'étapes de la page Apprendre. Commentaire : par type de document. */
const GROUPES: Record<MethodeHG, { titre: string; detail?: string; etapes: string[]; lecons?: string[]; lien?: { href: string; label: string } }[]> = {
  d: [
    { titre: "Comprendre le sujet", etapes: ["exercice", "comprendre", "problematique"] },
    { titre: "Construire le plan", etapes: ["plans", "plan-detaille"] },
    { titre: "Rédiger", etapes: ["introduction", "developpement", "conclusion", "rediger"] },
    { titre: "Le jour de l'épreuve", etapes: ["epreuve"] }
  ],
  c: [
    { titre: "Les questions du sujet", detail: "Valables pour tous les documents : un texte, un graphique, une carte.", etapes: ["exercice", "presentation-1", "presentation-2", "presenter", "relever-expliquer", "commenter-discuter", "ouverture"] },
    { titre: "Un graphique ou un tableau", etapes: ["graphiques"], lien: { href: "#/hgc/exercices?type=graphiques", label: "Construire les 8 graphiques" } },
    { titre: "Une carte", etapes: [], lecons: ["carte"], lien: { href: "#/hgc/graphiques/coupe", label: "La coupe topographique" } },
    { titre: "Le jour de l'épreuve", etapes: ["copie", "epreuve"] }
  ]
};

/** Apprendre : le cours et la formation ne font qu'un. Chaque étape = ses leçons, puis ses questions. */
function ApprendreHG({ m }: { m: MethodeHG }) {
  const X = M[m];
  const [f] = X.formation.prog.use();
  const [lues] = useLues(m);
  const etapes = X.formation.etapes;
  const reussies = etapes.filter(e => f.etapes[e.id]?.reussie).length;
  const lecon = (id: string) => X.lecons.find(l => l.id === id);
  const LienLecon = ({ id }: { id: string }) => {
    const l = lecon(id);
    if (!l) return null;
    return <li><a class={`hg-lecon-lien ${lues.includes(id) ? "lue" : ""}`} href={`#/${X.racine}/cours/${id}`}>{lues.includes(id) && <Icon name="check" size={14} />}{l.titre}</a></li>;
  };
  return (
    <Page>
      <header class="page-header">
        <h1 class="page-title">Apprendre</h1>
        <p class="lede">{etapes.length} étapes. Chaque étape : ses leçons, puis des questions. L'étape suivante s'ouvre à {SEUIL} %.</p>
        {reussies > 0 && <p class="meta">{reussies} sur {etapes.length} réussies · {f.points} points</p>}
      </header>
      {GROUPES[m].map(g => (
        <section key={g.titre} class="hg-groupe">
          <h2 class="hg-groupe-titre">{g.titre}</h2>
          {g.detail && <p class="small muted hg-groupe-detail">{g.detail}</p>}
          <ol class="hg-etapes">
            {g.etapes.map(id => {
              const e = etapes.find(x => x.id === id);
              if (!e) return null;
              const i = etapes.indexOf(e);
              const etat = f.etapes[id];
              const libre = i === 0 || !!f.etapes[etapes[i - 1].id]?.reussie;
              const courante = libre && !etat?.reussie;
              const ls = LECONS_PAR_ETAPE[m][id] ?? [];
              return (
                <li key={id} class={`hg-etape ${courante ? "courante" : ""} ${libre ? "" : "fermee"}`}>
                  <a class="hg-etape-tete" href={libre ? `#/${X.racine}/formation/${id}` : undefined} aria-disabled={!libre}>
                    <span class={`hg-etape-num ${etat?.reussie ? "fait" : ""}`} aria-hidden="true">{etat?.reussie ? <Icon name="check" size={16} /> : e.num}</span>
                    <span class="hg-temps-corps">
                      <span class="hg-etape-nom">{e.titre}</span>
                      <span class="meta">{etat?.reussie ? `Réussie · ${etat.maitrise} %` : libre ? (etat ? `Ton score : ${etat.maitrise} %, il faut ${SEUIL} %` : e.court) : `S'ouvre quand l'étape ${e.num - 1} est réussie`}</span>
                    </span>
                    {libre && <Icon name="chevron_right" />}
                  </a>
                  {ls.length > 0 && <ul class="hg-lecons" aria-label={`Leçons de l'étape ${e.num}`}>{ls.map(l => <LienLecon key={l} id={l} />)}</ul>}
                </li>
              );
            })}
          </ol>
          {g.lecons && <ul class="hg-lecons hg-lecons-seules">{g.lecons.map(l => <LienLecon key={l} id={l} />)}</ul>}
          {g.lien && <a class="link-strong hg-groupe-lien" href={g.lien.href}>{g.lien.label}<Icon name="arrow_forward" size={18} /></a>}
        </section>
      ))}
    </Page>
  );
}

function LeconHGVue({ m, id }: { m: MethodeHG; id: string }) {
  const X = M[m];
  const i = X.lecons.findIndex(l => l.id === id);
  const [lues, setLues] = useLues(m);
  useEffect(() => { window.scrollTo(0, 0); if (i > -1 && !lues.includes(id)) setLues([...lues, id]); }, [id]);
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
        {l.quiz.length > 0 && <Serie cle={`${X.racine}:${l.id}`} questions={l.quiz} titre="Vérifie ce que tu as retenu" />}
        <nav class="pager" aria-label="Leçons">
          {prev ? <a class="pager-link" href={`#/${X.racine}/cours/${prev.id}`}><span class="meta">Précédente</span>{prev.titre}</a> : <span />}
          {next ? <a class="pager-link pager-next" href={`#/${X.racine}/cours/${next.id}`}><span class="meta">Suivante</span>{next.titre}</a> : <span />}
        </nav>
      </article>
    </Page>
  );
}

/** S'entraîner : exercices corrigés, graphiques à construire, carte ; le commentaire est rangé par type de document. */
function EntrainerHG({ m, type }: { m: MethodeHG; type: string | null }) {
  const X = M[m];
  const [meilleurs] = useStored<Record<string, number>>("hg-meilleurs", {});
  const t = m === "c" && (type === "graphiques" || type === "carte") ? type : "questions";
  const Atelier = () => (
    <a class="row hg-atelier-lien" href={`#/${X.racine}/atelier`}>
      <span class="step-num" aria-hidden="true"><Icon name="history_edu" size={18} /></span>
      <span class="row-body"><span class="row-title">{m === "d" ? "Traiter un sujet en entier" : "Traiter un document en entier"}</span><span class="meta">Guidé écran par écran, comme le jour de l'épreuve</span></span>
      <Icon name="chevron_right" />
    </a>
  );
  const Graphique = ({ id }: { id: string }) => {
    const g = GRAPHIQUES_HG.find(x => x.id === id)!;
    return <li><a class="row" href={`#/hgc/graphiques/${g.id}`}><Vignette id={g.id} /><span class="row-body"><span class="row-title">{g.titre}</span><span class="meta">{g.detail}</span></span><Icon name="chevron_right" /></a></li>;
  };
  return (
    <Page>
      {m === "c" && <Segments groupe="hgc-entrainer" label="Type de document" items={[
        { label: "Questions", href: "#/hgc/exercices", actif: t === "questions" },
        { label: "Graphiques", href: "#/hgc/exercices?type=graphiques", actif: t === "graphiques" },
        { label: "Carte", href: "#/hgc/exercices?type=carte", actif: t === "carte" }
      ]} />}
      <header class="page-header">
        <h1 class="page-title">{t === "graphiques" ? "Graphiques et tableaux" : t === "carte" ? "La carte" : "S'entraîner"}</h1>
        <p class="lede">{t === "graphiques" ? "Les comprendre, les lire, puis les construire toi-même sur papier millimétré." : t === "carte" ? "Lire une carte et construire une coupe topographique." : "Corrigés tout de suite. Les questions changent d'ordre à chaque essai."}</p>
      </header>
      {t === "questions" && <>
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
        <Atelier />
      </>}
      {t === "graphiques" && <ol class="list hg-liste-graphiques">{GRAPHIQUES_HG.filter(g => g.id !== "coupe").map(g => <Graphique key={g.id} id={g.id} />)}</ol>}
      {t === "carte" && <>
        <ol class="list hg-liste-graphiques"><Graphique id="coupe" /></ol>
        <a class="row hg-atelier-lien" href="#/hgc/cours/carte">
          <span class="step-num" aria-hidden="true"><Icon name="menu_book" size={18} /></span>
          <span class="row-body"><span class="row-title">La leçon : le commentaire de carte</span><span class="meta">Titre, légende, échelle ; décrire, puis expliquer</span></span>
          <Icon name="chevron_right" />
        </a>
      </>}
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
    case "cours": return id ? <LeconHGVue m={m} id={id} /> : <ApprendreHG m={m} />;
    case "exercices": return id ? <ExerciceHGVue m={m} id={id} /> : <EntrainerHG m={m} type={params.get("type")} />;
    case "atelier": return <AtelierHG m={m} params={params} />;
    case "graphiques": return <GraphiqueHG id={id} vue={params.get("vue")} />;
    case "outils": return <OutilsHG m={m} vue={params.get("vue") ?? "fiches"} />;
    case "formation": return !id ? <ApprendreHG m={m} /> : <FormationScreen path={path.slice(1)} params={params} programme={formation} />;
    default: return <AccueilHG m={m} />;
  }
}

/** Accueil quand l'élève a choisi une méthode d'histoire-géographie. */
export function AccueilHistoireGeo({ id }: { id: string }) {
  return <AccueilHG m={id === "hg-commentaire" ? "c" : "d"} />;
}
