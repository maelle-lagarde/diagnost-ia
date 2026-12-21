import { ArrowRight, ClipboardList, ShieldCheck, BrainCircuit, Clock, LineChart, MessagesSquare } from 'lucide-react';
import type { Route } from '@/types';

interface HomePageProps {
  onNavigate: (route: Route) => void;
}

const STEPS = [
  {
    icon: ClipboardList,
    title: '1. Répondez au questionnaire',
    text: 'Six questions simples sur votre activité, vos équipes et vos points de friction. Moins de 3 minutes.',
  },
  {
    icon: BrainCircuit,
    title: '2. Recevez votre diagnostic',
    text: 'Une analyse des cas d’usage de l’IA les plus pertinents pour votre situation, expliquée simplement.',
  },
  {
    icon: LineChart,
    title: '3. Suivez votre plan d’action',
    text: 'Des actions priorisées pour démarrer concrètement, sans bouleverser votre organisation.',
  },
];

const BENEFITS = [
  {
    icon: Clock,
    title: 'Pensé pour les dirigeants',
    text: 'Un vocabulaire clair, zéro jargon technique : vous comprenez immédiatement les enjeux.',
  },
  {
    icon: ShieldCheck,
    title: 'Ciblé et réaliste',
    text: 'Des cas d’usage adaptés à votre secteur et à votre taille, pas des promesses génériques.',
  },
  {
    icon: MessagesSquare,
    title: 'Base de discussion',
    text: 'Un support concret pour échanger avec vos équipes, vos partenaires ou vos prestataires.',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(600px 300px at 15% 20%, rgba(59,153,246,0.35), transparent 70%), radial-gradient(500px 280px at 85% 80%, rgba(127,75,219,0.35), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-sky2-200">
              Diagnostic gratuit - moins de 3 minutes
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold text-white sm:text-5xl sm:leading-[1.15]">
              Découvrez ce que l’IA peut vraiment apporter à <span className="text-sky2-300">votre entreprise</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-navy-200">
              Diagnost'IA analyse votre activité, vos tâches chronophages et vos objectifs pour identifier les
              opportunités d’intelligence artificielle les plus pertinentes — puis vous propose un plan d’action
              priorisé pour passer à l’acte.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => onNavigate({ name: 'quiz' })} className="btn-primary bg-white !text-navy-950 hover:bg-sky2-100">
                Démarrer mon diagnostic
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => document.getElementById('comment-ca-marche')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary border-white/20 !bg-transparent !text-white hover:!bg-white/10"
              >
                Comment ça marche
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="comment-ca-marche" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-plum-600">Comment ça marche</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Trois étapes, un cap clair</h2>
          <p className="mt-4 text-navy-500">
            Un parcours guidé, pensé pour les dirigeants et responsables d’entreprise qui veulent passer des idées
            reçues à des décisions concrètes.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.title} className="card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lift">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky2-50">
                <step.icon className="h-5 w-5 text-sky2-600" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pourquoi */}
      <section className="border-y border-navy-100 bg-navy-50/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-plum-600">Pourquoi Diagnost'IA</span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Un diagnostic utile, pas un gadget</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.title} className="card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-plum-50">
                  <b.icon className="h-5 w-5 text-plum-600" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              background:
                'radial-gradient(500px 260px at 20% 100%, rgba(59,153,246,0.4), transparent 70%), radial-gradient(500px 260px at 80% 0%, rgba(127,75,219,0.4), transparent 70%)',
            }}
          />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Prêt à identifier vos premières opportunités IA ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-navy-200">
              Six questions suffisent pour obtenir un premier éclairage sur ce que l’IA peut concrètement améliorer
              dans votre organisation.
            </p>
            <button onClick={() => onNavigate({ name: 'quiz' })} className="btn-primary mt-8 bg-white !text-navy-950 hover:bg-sky2-100">
              Démarrer mon diagnostic
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
