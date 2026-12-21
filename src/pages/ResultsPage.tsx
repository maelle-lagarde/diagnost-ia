import { useState, useEffect } from 'react';
import { LoaderCircle, Clock, BrainCircuit, ClipboardList, FileQuestion, ArrowRight } from 'lucide-react';
import type { DiagnosticAnswers, Route } from '@/types';
import { getDiagnostic, isPersistenceConfigured, isValidDiagnosticId } from '@/lib/supabase';
import { SECTORS, COMPANY_SIZES, GOALS, DIFFICULTIES, REPETITIVE_TASKS, DEPARTMENTS } from '@/data/quiz';
import type { Option } from '@/data/quiz';

interface ResultsPageProps {
  diagnosticId: string;
  onNavigate: (route: Route) => void;
}

const OPTION_SETS: Record<string, Option[]> = {
  sector: SECTORS,
  companySize: COMPANY_SIZES,
  departments: DEPARTMENTS,
  repetitiveTasks: REPETITIVE_TASKS,
  difficulties: DIFFICULTIES,
  goals: GOALS,
};

function labelFor(key: string, value: string): string {
  return OPTION_SETS[key]?.find((o) => o.value === value)?.label ?? value;
}

function isMultiKey(key: string): boolean {
  return ['departments', 'repetitiveTasks', 'difficulties', 'goals'].includes(key);
}

export default function ResultsPage({ diagnosticId, onNavigate }: ResultsPageProps) {
  const [answers, setAnswers] = useState<DiagnosticAnswers | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const isLocal = diagnosticId === 'local';
  const canLoad = !isLocal && isValidDiagnosticId(diagnosticId) && isPersistenceConfigured;

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!canLoad) {
        setLoading(false);
        return;
      }
      try {
        const record = await getDiagnostic(diagnosticId);
        if (cancelled) return;
        if (record) {
          setAnswers(record.answers);
        } else {
          setLoadError("Ce diagnostic n'existe pas ou n'est plus accessible.");
        }
      } catch {
        if (!cancelled) setLoadError("Impossible de charger ce diagnostic pour le moment.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [diagnosticId, canLoad]);

  const summaryRows: { label: string; values: string[] }[] = answers
    ? [
        { label: 'Secteur d’activité', values: [labelFor('sector', answers.sector)] },
        { label: 'Taille de l’entreprise', values: [labelFor('companySize', answers.companySize)] },
        { label: 'Services et fonctions', values: answers.departments.map((v) => labelFor('departments', v)) },
        { label: 'Tâches répétitives', values: answers.repetitiveTasks.map((v) => labelFor('repetitiveTasks', v)) },
        { label: 'Difficultés rencontrées', values: answers.difficulties.map((v) => labelFor('difficulties', v)) },
        { label: 'Objectifs', values: answers.goals.map((v) => labelFor('goals', v)) },
      ].filter((r) => r.values.length > 0)
    : [];

  return (
    <div className="bg-navy-50/50">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Header */}
        <div className="card p-6 sm:p-10">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky2-50">
              {loading ? (
                <LoaderCircle className="h-7 w-7 animate-spin text-sky2-600" />
              ) : (
                <BrainCircuit className="h-7 w-7 text-sky2-600" />
              )}
            </span>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                <Clock className="h-3.5 w-3.5" />
                Diagnostic en préparation
              </span>
              <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Votre diagnostic IA</h1>
              <p className="mt-2 text-sm leading-relaxed text-navy-500 sm:text-base">
                Vos réponses ont bien été enregistrées. Le diagnostic sera généré par notre moteur d’analyse une fois
                l’intelligence artificielle connectée à l’application. Cette page affichera alors automatiquement vos
                cas d’usage personnalisés — aucun résultat n’est inventé en attendant.
              </p>
            </div>
          </div>
        </div>

        {/* Answers recap */}
        <section className="mt-8">
          <h2 className="font-display text-lg font-bold">Récapitulatif de vos réponses</h2>

          {loading && (
            <div className="card mt-4 flex items-center gap-3 p-6 text-sm text-navy-500">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Chargement de vos réponses…
            </div>
          )}

          {loadError && (
            <div className="card mt-4 flex items-start gap-3 p-6 text-sm text-red-800">
              <FileQuestion className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p>{loadError}</p>
                <button
                  onClick={() => onNavigate({ name: 'quiz' })}
                  className="mt-2 font-semibold text-navy-800 underline underline-offset-2 hover:no-underline"
                >
                  Refaire le questionnaire
                </button>
              </div>
            </div>
          )}

          {!loading && !loadError && summaryRows.length > 0 && (
            <div className="card mt-4 divide-y divide-navy-100">
              {summaryRows.map((row) => (
                <div key={row.label} className="px-6 py-4">
                  <span className="text-xs font-semibold uppercase tracking-wide text-navy-400">{row.label}</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {row.values.map((v) => (
                      <span key={v} className="rounded-lg bg-navy-50 px-3 py-1 text-sm text-navy-800">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              {answers?.freeText && (
                <div className="px-6 py-4">
                  <span className="text-xs font-semibold uppercase tracking-wide text-navy-400">Contexte transmis</span>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-navy-700">{answers.freeText}</p>
                </div>
              )}
            </div>
          )}

          {!loading && !loadError && summaryRows.length === 0 && (
            <div className="card mt-4 p-6 text-sm text-navy-500">
              Nous n’avons pas retrouvé le détail de vos réponses dans cette session. Vous pouvez les ressaisir à tout
              moment.
            </div>
          )}
        </section>

        {/* Placeholder du diagnostic IA */}
        <section className="mt-8 rounded-2xl border-2 border-dashed border-navy-200 bg-white/60 p-8 text-center sm:p-10">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-plum-50">
            <BrainCircuit className="h-6 w-6 text-plum-600" />
          </span>
          <h2 className="mt-4 font-display text-xl font-bold">Espace réservé au diagnostic généré par IA</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-500">
            Les cas d’usage identifiés, leur pertinence et leurs bénéfices s’afficheront ici dès que la connexion à
            l’API d’intelligence artificielle sera activée.
          </p>
        </section>

        {/* CTA vers plan d'action */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button onClick={() => onNavigate({ name: 'quiz' })} className="btn-secondary">
            <ClipboardList className="h-4 w-4" />
            Modifier mes réponses
          </button>
          <button onClick={() => onNavigate({ name: 'action-plan', diagnosticId })} className="btn-primary">
            Voir le plan d’action
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
