import { Sparkles, Mail } from 'lucide-react';
import type { Route } from '@/types';

export default function Footer({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return (
    <footer className="border-t border-navy-100 bg-navy-950 text-navy-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <Sparkles className="h-5 w-5 text-sky2-300" />
            </span>
            <span className="font-display text-lg font-bold text-white">
              Diagnost<span className="text-plum-400">'IA</span>
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy-300">
            Le diagnostic qui révèle les opportunités de l’intelligence artificielle pour votre entreprise,
            à partir de votre activité et de vos enjeux réels.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-1 font-semibold text-white">Navigation</span>
          <button className="text-left text-navy-300 transition hover:text-white" onClick={() => onNavigate({ name: 'home' })}>
            Accueil
          </button>
          <button className="text-left text-navy-300 transition hover:text-white" onClick={() => onNavigate({ name: 'quiz' })}>
            Mon diagnostic
          </button>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-1 font-semibold text-white">Contact</span>
          <span className="flex items-center gap-2 text-navy-300">
            <Mail className="h-4 w-4" />
            contact@diagnostia.fr
          </span>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-navy-400">
        © {new Date().getFullYear()} Diagnost'IA - Tous droits réservés
      </div>
    </footer>
  );
}
