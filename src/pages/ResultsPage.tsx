import { useState, useEffect } from 'react';
import { LoaderCircle, Clock, BrainCircuit, ClipboardList, FileQuestion, ArrowRight } from 'lucide-react';
import type { DiagnosticAnswers, Route } from '@/types';
import {
  getDiagnostic,
  generateDiagnostic,
  isPersistenceConfigured,
  isValidDiagnosticId,
} from '@/lib/supabase';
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
  const [record, setRecord] = useState<Awaited<ReturnType<typeof getDiagnostic>>>(null);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const isLocal = diagnosticId === 'local';
  const canLoad = !isLocal && isValidDiagnosticId(diagnosticId) && isPersistenceConfigured;

  useEffect(() => {
    let cancelled = false;

    const delay = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));

    async function load() {
      if (!canLoad) {
        setLoading(false);
        return;
      }

      try {
        let current = await getDiagnostic(diagnosticId);

        if (cancelled) return;

        if (!current) {
          setLoadError("Ce diagnostic n'existe pas ou n'est plus accessible.");
          return;
        }

        setRecord(current);
        setAnswers(current.answers);

        // Lancer la génération uniquement si elle n'a pas encore commencé
        if (current.status === 'pending') {
          try {
            await generateDiagnostic(diagnosticId);
          } catch (error) {
            if (!cancelled) {
              setGenerationError(
                error instanceof Error ? error.message : 'Erreur lors de la génération.'
              );
            }
          }

          current = await getDiagnostic(diagnosticId);

          if (cancelled || !current) return;

          setRecord(current);
        }

        // Si la génération était déjà en cours lors du chargement,
        // attendre son résultat sans relancer un deuxième appel.
        if (current.status === 'generating') {
          for (let i = 0; i < 60; i++) {
            await delay(2000);

            if (cancelled) return;

            const updated = await getDiagnostic(diagnosticId);

            if (!updated) break;

            current = updated;
            setRecord(updated);

            if (updated.status !== 'generating') break;
          }
        }

        if (current.status === 'failed' && !cancelled) {
          setGenerationError('La génération a échoué. Nous pourrons ajouter une fonction de nouvelle tentative.');
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) {
          setLoadError('Impossible de charger ce diagnostic pour le moment.');
        }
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
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                loading
                  ? 'bg-amber-50 text-amber-800'
                  : generationError || loadError
                    ? 'bg-red-50 text-red-800'
                    : 'bg-emerald-50 text-emerald-800'
              }`}>
                {loading ? (
                  <Clock className="h-3.5 w-3.5" />
                ) : generationError || loadError ? (
                  <FileQuestion className="h-3.5 w-3.5" />
                ) : (
                  <BrainCircuit className="h-3.5 w-3.5" />
                )}
                {loading
                  ? 'Analyse en cours'
                  : generationError || loadError
                    ? 'Analyse interrompue'
                    : 'Diagnostic terminé'}
              </span>

              <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                Votre diagnostic IA
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-navy-500 sm:text-base">
                {loading
                  ? 'Vos réponses sont en cours d’analyse. Vos recommandations personnalisées seront bientôt disponibles.'
                  : generationError || loadError
                    ? 'Une erreur est survenue lors de l’analyse de vos réponses. Vous pouvez réessayer ultérieurement.'
                    : 'Vos réponses ont été analysées. Découvrez les opportunités d’utilisation de l’intelligence artificielle identifiées pour votre entreprise.'}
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

        {/* Diagnostic généré par IA */}
        {loading && (
          <section className="card mt-8 flex items-center gap-3 p-6">
            <LoaderCircle className="h-5 w-5 animate-spin text-sky2-600" />
            <p className="text-sm text-navy-600">
              Votre diagnostic IA est en cours de génération…
            </p>
          </section>
        )}

        {!loading && generationError && (
          <section className="card mt-8 border border-red-200 p-6">
            <h2 className="font-display text-lg font-bold text-red-800">
              La génération du diagnostic a échoué
            </h2>
            <p className="mt-2 text-sm text-red-700">{generationError}</p>
          </section>
        )}

        {!loading && !generationError && record?.status === 'completed' && record.result && (
          <section className="mt-8 space-y-6">
            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <BrainCircuit className="h-5 w-5 text-sky2-600" />
                <h2 className="font-display text-xl font-bold">
                  Votre analyse personnalisée
                </h2>
              </div>
              <p className="mt-4 leading-relaxed text-navy-700">
                {record.result.summary}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold">
                Les opportunités identifiées
              </h2>
              <p className="mt-1 text-sm text-navy-500">
                Voici les pistes d’utilisation de l’IA les plus pertinentes pour votre entreprise.
              </p>

              <div className="mt-4 space-y-4">
                {record.result.opportunities.map((opportunity, index) => (
                  <article key={index} className="card p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-sky2-700">
                        {opportunity.department}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-sky2-50 px-3 py-1 text-xs font-semibold text-sky2-700">
                          Priorité : {opportunity.priority}
                        </span>
                        <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-600">
                          Difficulté : {opportunity.difficulty}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold">
                      {opportunity.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-600">
                      {opportunity.description}
                    </p>

                    <div className="mt-5 rounded-xl bg-emerald-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                        Bénéfice attendu
                      </p>
                      <p className="mt-1 text-sm text-emerald-900">
                        {opportunity.benefit}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-navy-100 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-navy-400">
                        Points de vigilance
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-navy-600">
                        {opportunity.risks}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {!loading && !generationError && record?.status !== 'completed' && (
          <section className="card mt-8 p-6 text-sm text-navy-600">
            Le diagnostic n'est pas encore disponible. Son statut actuel est : {record?.status ?? 'inconnu'}.
          </section>
        )}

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
