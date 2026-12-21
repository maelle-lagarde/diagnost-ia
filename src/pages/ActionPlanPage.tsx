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
import type { DiagnosticAnswers, Route } from '@/types';
import { getDiagnostic, isPersistenceConfigured, isValidDiagnosticId } from '@/lib/supabase';

interface ActionPlanPageProps {
  diagnosticId: string;
  onNavigate: (route: Route) => void;
}

const PREVIEW_PHASES = [
  {
    horizon: 'Aperçu — Phase 1',
    title: 'Gains rapides (0 à 3 mois)',
    text: 'Exemple d’aperçu : actions simples à fort impact immédiat, avec les outils déjà en place.',
  },
  {
    horizon: 'Aperçu — Phase 2',
    title: 'Structuration (3 à 6 mois)',
    text: 'Exemple d’aperçu : mise en place d’un cas d’usage pilote, mesure des résultats, ajustements.',
  },
  {
    horizon: 'Aperçu — Phase 3',
    title: 'Déploiement (6 à 12 mois)',
    text: 'Exemple d’aperçu : extension aux autres services, formation des équipes, industrialisation.',
  },
];

export default function ActionPlanPage({ diagnosticId, onNavigate }: ActionPlanPageProps) {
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
            <CalendarClock className="h-3.5 w-3.5" />
            Plan d’action en préparation
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Votre plan d’action priorisé</h1>
          <p className="mt-2 text-sm leading-relaxed text-navy-500 sm:text-base">
            Ce plan sera construit à partir de votre diagnostic : les actions seront classées par priorité, avec un
            horizon de mise en œuvre et le service concerné. Il s’affichera automatiquement dès que le diagnostic IA
            sera généré — aucune action fictive n’est présentée comme un résultat réel.
          </p>
        </div>

        {/* Structure du futur plan */}
        <section className="mt-8">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold">
            <ListChecks className="h-5 w-5 text-plum-600" />
            Structure du plan que vous recevrez
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {PREVIEW_PHASES.map((phase, i) => (
              <div
                key={phase.title}
                className="relative rounded-2xl border-2 border-dashed border-navy-200 bg-white/60 p-6"
              >
                <span className="absolute -top-3 left-6 rounded-full bg-plum-600 px-3 py-0.5 text-xs font-semibold text-white">
                  {phase.horizon}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-navy-900">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{phase.text}</p>
                {i < PREVIEW_PHASES.length - 1 && (
                  <RouteIcon className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-navy-300 md:block" />
                )}
              </div>
            ))}
          </div>
        </section>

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
