import { useState } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import type { Route } from '@/types';

interface HeaderProps {
  route: Route;
  onNavigate: (route: Route) => void;
  onOpenDiagnostic: () => void;
}

export default function Header({ route, onNavigate, onOpenDiagnostic }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { label: string; route: Route; active: boolean }[] = [
    { label: 'Accueil', route: { name: 'home' }, active: route.name === 'home' },
    {
      label: 'Mon diagnostic',
      route: { name: 'quiz' },
      active: route.name === 'quiz',
    },
  ];

  const go = (r: Route) => {
    setMenuOpen(false);
    onNavigate(r);
  };

  const openMyDiagnostic = () => {
    setMenuOpen(false);
    onOpenDiagnostic();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          onClick={() => go({ name: 'home' })}
          className="flex items-center gap-2 focus:outline-none"
          aria-label="Diagnost'IA — accueil"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-950">
            <Sparkles className="h-5 w-5 text-sky2-300" />
          </span>
          <span className="font-display text-lg font-bold text-navy-950">
            Diagnost<span className="text-plum-600">'IA</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => (item.label === 'Mon diagnostic' ? openMyDiagnostic() : go(item.route))}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                item.active ? 'bg-navy-50 text-navy-900' : 'text-navy-500 hover:bg-navy-50 hover:text-navy-800'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button onClick={() => go({ name: 'quiz' })} className="btn-primary ml-3 !px-5 !py-2.5">
            Démarrer mon diagnostic
          </button>
        </nav>

        <button
          className="rounded-lg p-2 text-navy-700 hover:bg-navy-50 md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-navy-100 bg-white px-4 pb-4 pt-2 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => (item.label === 'Mon diagnostic' ? openMyDiagnostic() : go(item.route))}
              className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-medium ${
                item.active ? 'bg-navy-50 text-navy-900' : 'text-navy-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button onClick={() => go({ name: 'quiz' })} className="btn-primary mt-2 w-full">
            Démarrer mon diagnostic
          </button>
        </nav>
      )}
    </header>
  );
}
