import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, LoaderCircle, AlertTriangle, Save } from 'lucide-react';
import { QUIZ_STEPS, TOTAL_STEPS } from '@/data/quiz';
import type { DiagnosticAnswers, Route } from '@/types';
import { saveDiagnostic } from '@/lib/supabase';

interface QuizPageProps {
  onNavigate: (route: Route) => void;
}

const EMPTY_ANSWERS: DiagnosticAnswers = {
  sector: '',
  companySize: '',
  departments: [],
  repetitiveTasks: [],
  difficulties: [],
  goals: [],
  freeText: '',
};

function isStepComplete(stepIndex: number, answers: DiagnosticAnswers): boolean {
  const step = QUIZ_STEPS[stepIndex];
  if (!step.required) return true;
  if (step.type === 'single') return Boolean(answers[step.id as 'sector']);
  if (step.type === 'multiple') {
    const v = answers[step.id as 'departments'];
    return Array.isArray(v) && v.length > 0;
  }
  return true;
}

export default function QuizPage({ onNavigate }: QuizPageProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswers>(EMPTY_ANSWERS);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const step = QUIZ_STEPS[stepIndex];
  const progress = useMemo(() => Math.round((stepIndex / TOTAL_STEPS) * 100), [stepIndex]);
  const canContinue = isStepComplete(stepIndex, answers);
  const isLast = stepIndex === TOTAL_STEPS - 1;

  const setSingle = (value: string) => {
    setAnswers((a) => ({ ...a, [step.id]: value }));
  };

  const toggleMultiple = (value: string) => {
    setAnswers((a) => {
      const current = a[step.id as 'departments'] as string[];
      return {
        ...a,
        [step.id]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
      };
    });
  };

  const goNext = async () => {
    if (!canContinue || submitting) return;
    if (isLast) {
      setSubmitting(true);
      setSubmitError(null);
      try {
        const { id, persisted } = await saveDiagnostic(answers);
        setSavedId(id);
        if (persisted) {
          onNavigate({ name: 'results', diagnosticId: id! });
          return;
        }
        onNavigate({ name: 'results', diagnosticId: 'local' });
      } catch {
        setSubmitError(
          "Impossible d'enregistrer vos réponses pour le moment. Vous pouvez réessayer ou consulter la page de résultats."
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }
    setStepIndex((i) => Math.min(i + 1, TOTAL_STEPS - 1));
  };

  const goBack = () => setStepIndex((i) => Math.max(i - 1, 0));

  const goToResultsAnyway = () => onNavigate({ name: 'results', diagnosticId: savedId ?? 'local' });

  return (
    <div className="bg-navy-50/50">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium text-navy-800">
              Étape {stepIndex + 1} sur {TOTAL_STEPS}
            </span>
            <span className="text-navy-500">{progress}% complété</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-navy-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky2-500 to-plum-500 transition-all duration-300"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
        </div>

        <div className="card p-6 sm:p-10">
          <h1 className="font-display text-2xl font-bold sm:text-3xl">{step.title}</h1>
          <p className="mt-2 text-sm text-navy-500 sm:text-base">{step.subtitle}</p>

          <div className="mt-8">
            {step.type === 'single' && (
              <div className="grid gap-3 sm:grid-cols-2">
                {step.options?.map((opt) => {
                  const checked = answers[step.id as 'sector'] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setSingle(opt.value)}
                      className={`choice-card ${checked ? 'choice-card-checked' : ''}`}
                      aria-pressed={checked}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                          checked ? 'border-plum-500 bg-plum-500' : 'border-navy-300'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 text-white" />}
                      </span>
                      <span>
                        <span className="choice-title block">{opt.label}</span>
                        {opt.description && <span className="choice-desc block">{opt.description}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {step.type === 'multiple' && (
              <div className="grid gap-3 sm:grid-cols-2">
                {step.options?.map((opt) => {
                  const checked = (answers[step.id as 'departments'] as string[]).includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      onClick={() => toggleMultiple(opt.value)}
                      className={`choice-card ${checked ? 'choice-card-checked' : ''}`}
                      aria-pressed={checked}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${
                          checked ? 'border-plum-500 bg-plum-500' : 'border-navy-300'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 text-white" />}
                      </span>
                      <span>
                        <span className="choice-title block">{opt.label}</span>
                        {opt.description && <span className="choice-desc block">{opt.description}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {step.type === 'textarea' && (
              <textarea
                value={answers.freeText ?? ''}
                onChange={(e) => setAnswers((a) => ({ ...a, freeText: e.target.value }))}
                placeholder={step.placeholder}
                rows={6}
                className="field-input resize-y"
              />
            )}
          </div>

          {submitError && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="flex-1">
                <span>{submitError}</span>
                <button
                  onClick={goToResultsAnyway}
                  className="mt-2 block font-semibold text-red-900 underline underline-offset-2 hover:no-underline"
                >
                  Consulter la page de résultats
                </button>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-navy-100 pt-6">
            <button
              onClick={goBack}
              disabled={stepIndex === 0 || submitting}
              className="btn-secondary !shadow-none"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour
            </button>
            <button onClick={goNext} disabled={!canContinue || submitting} className="btn-primary min-w-44">
              {submitting ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Enregistrement…
                </>
              ) : isLast ? (
                <>
                  <Save className="h-4 w-4" />
                  Valider mes réponses
                </>
              ) : (
                <>
                  Continuer
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-navy-400">
          Vos réponses servent uniquement à personnaliser votre diagnostic.
        </p>
      </div>
    </div>
  );
}
