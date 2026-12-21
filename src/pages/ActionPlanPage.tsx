import { useState, useEffect } from 'react';
import {
  LoaderCircle,
  Route as RouteIcon,
  CalendarClock,
  ListChecks,
  FileQuestion,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import type { DiagnosticAnswers, DiagnosticActionPlan, Route } from '@/types';
import { getDiagnostic, isPersistenceConfigured, isValidDiagnosticId } from '@/lib/supabase';

interface ActionPlanPageProps {
  diagnosticId: string;
  onNavigate: (route: Route) => void;
}

export default function ActionPlanPage({ diagnosticId, onNavigate }: ActionPlanPageProps) {
  const [answers, setAnswers] = useState<DiagnosticAnswers | null>(null);
  const [actionPlan, setActionPlan] = useState<DiagnosticActionPlan | null>(null);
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
          setActionPlan(record.action_plan);
        } else {
          setLoadError("Ce diagnostic n'existe pas ou n'est plus accessible.");
        }
      } catch {
        if (!cancelled) setLoadError('Impossible de charger ce diagnostic pour le moment.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [diagnosticId, canLoad]);

  return (
    <div className="bg-navy-50/50">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <button
          onClick={() => onNavigate({ name: 'results', diagnosticId })}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-navy-500 transition hover:text-navy-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au diagnostic
        </button>

        <div className="card p-6 sm:p-10">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            actionPlan
              ? 'bg-emerald-50 text-emerald-800'
              : 'bg-amber-50 text-amber-800'
          }`}>
            <CalendarClock className="h-3.5 w-3.5" />
            {actionPlan ? 'Plan d’action généré' : 'Plan d’action indisponible'}
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Votre plan d’action priorisé</h1>
          <p className="mt-2 text-sm leading-relaxed text-navy-500 sm:text-base">
            {actionPlan
              ? 'Voici les étapes recommandées pour déployer progressivement les solutions d’intelligence artificielle dans votre entreprise.'
              : 'Votre feuille de route apparaîtra ici dès que les données du plan d’action seront disponibles.'}
          </p>
        </div>

        {/* Plan d'action généré par IA */}
          {!loading && !loadError && actionPlan && (
            <section className="mt-8">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                <ListChecks className="h-5 w-5 text-plum-600" />
                Votre feuille de route
              </h2>
              <p className="mt-1 text-sm text-navy-500">
                Les étapes recommandées pour intégrer progressivement l'IA dans votre entreprise.
              </p>

              <div className="mt-6 space-y-5">
                {actionPlan.phases.map((phase, index) => (
                  <article key={index} className="card p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-sm font-semibold text-plum-600">
                      <CalendarClock className="h-4 w-4" />
                      {phase.timeline}
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                      {phase.title}
                    </h3>

                    <ul className="mt-4 space-y-3">
                      {phase.actions.map((action, actionIndex) => (
                        <li key={actionIndex} className="flex items-start gap-3 text-sm leading-relaxed text-navy-700">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-plum-500" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {!loading && !loadError && !actionPlan && (
            <section className="card mt-8 p-6">
              <h2 className="font-display text-lg font-bold">Plan d'action indisponible</h2>
              <p className="mt-2 text-sm text-navy-600">
                Aucun plan d'action n'a été enregistré pour ce diagnostic.
              </p>
            </section>
          )}


        {/* Ancrage au diagnostic */}
        {loading && (
          <div className="card mt-8 flex items-center gap-3 p-6 text-sm text-navy-500">
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Chargement de votre diagnostic…
          </div>
        )}

        {loadError && (
          <div className="card mt-8 flex items-start gap-3 p-6 text-sm text-red-800">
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

        {!loading && !loadError && answers && (
          <div className="card mt-8 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Sparkles className="h-5 w-5 text-sky2-600" />
              Ce que le plan retiendra de votre situation
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-navy-700">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum-500" />
                Vos objectifs et les tâches chronophages identifiées serviront à classer les actions par priorité.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum-500" />
                Votre secteur et votre taille détermineront l’horizon de mise en œuvre recommandé.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum-500" />
                Vos difficultés principales orienteront le premier cas d’usage pilote proposé.
              </li>
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button onClick={() => onNavigate({ name: 'results', diagnosticId })} className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            Revenir au diagnostic
          </button>
        </div>
      </div>
    </div>
  );
}
