import { useEffect, useState } from 'react';
import { getLatestDiagnostic } from '@/lib/supabase';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import QuizPage from '@/pages/QuizPage';
import ResultsPage from '@/pages/ResultsPage';
import ActionPlanPage from '@/pages/ActionPlanPage';
import type { Route } from '@/types';

function readHashRoute(): Route {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('resultats/')) {
    return { name: 'results', diagnosticId: hash.slice('resultats/'.length) };
  }
  if (hash.startsWith('plan-action/')) {
    return { name: 'action-plan', diagnosticId: hash.slice('plan-action/'.length) };
  }
  if (hash === 'questionnaire') return { name: 'quiz' };
  return { name: 'home' };
}

function routeToHash(route: Route): string {
  switch (route.name) {
    case 'quiz':
      return '#questionnaire';
    case 'results':
      return `#resultats/${route.diagnosticId}`;
    case 'action-plan':
      return `#plan-action/${route.diagnosticId}`;
    default:
      return '';
  }
}

function App() {
  const [route, setRoute] = useState<Route>(() => readHashRoute());

  useEffect(() => {
    const onHashChange = () => setRoute(readHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openMyDiagnostic = async () => {
    try {
      const record = await getLatestDiagnostic();

      if (record) {
        navigate({ name: 'results', diagnosticId: record.id });
      } else {
        navigate({ name: 'quiz' });
      }
    } catch (error) {
      console.error('Erreur lors du chargement du diagnostic :', error);
      window.alert('Impossible de retrouver votre diagnostic. Veuillez réessayer.');
    }
  };

  const navigate = (next: Route) => {
    window.location.hash = routeToHash(next);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        route={route}
        onNavigate={navigate}
        onOpenDiagnostic={openMyDiagnostic}
      />
      <main className="flex-1">
        {route.name === 'home' && <HomePage onNavigate={navigate} />}
        {route.name === 'quiz' && <QuizPage onNavigate={navigate} />}
        {route.name === 'results' && <ResultsPage diagnosticId={route.diagnosticId} onNavigate={navigate} />}
        {route.name === 'action-plan' && (
          <ActionPlanPage diagnosticId={route.diagnosticId} onNavigate={navigate} />
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
