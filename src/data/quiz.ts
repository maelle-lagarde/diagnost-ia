export interface Option {
  value: string;
  label: string;
  description?: string;
}

export interface QuizStep {
  id: keyof import('@/types').DiagnosticAnswers | 'freeText';
  title: string;
  subtitle: string;
  type: 'single' | 'multiple' | 'textarea';
  required: boolean;
  options?: Option[];
  placeholder?: string;
}

export const SECTORS: Option[] = [
  { value: 'commerce', label: 'Commerce & distribution', description: 'Retail, e-commerce, grande consommation' },
  { value: 'industrie', label: 'Industrie & production', description: 'Manufacture, agroalimentaire, énergie' },
  { value: 'services', label: 'Services aux entreprises', description: 'Conseil, IT, marketing, RH' },
  { value: 'sante', label: 'Santé & social', description: 'Établissements de santé, médico-social' },
  { value: 'btp', label: 'BTP & immobilier', description: 'Construction, promotion, gestion locative' },
  { value: 'finance', label: 'Finance & assurance', description: 'Banque, assurance, gestion de patrimoine' },
  { value: 'transport', label: 'Transport & logistique', description: 'Fret, livraison, supply chain' },
  { value: 'tourisme', label: 'Tourisme, culture & restauration', description: 'Hôtellerie, loisirs, CHR' },
  { value: 'education', label: 'Éducation & formation', description: 'Écoles, organismes de formation' },
  { value: 'public', label: 'Secteur public & associations', description: 'Collectivités, administrations, ONG' },
  { value: 'agriculture', label: 'Agriculture & agroalimentaire', description: 'Exploitations, transformation alimentaire' },
  { value: 'autre', label: 'Autre secteur', description: 'Dites-nous en plus à la fin du questionnaire' },
];

export const COMPANY_SIZES: Option[] = [
  { value: 'micro', label: '1 à 9 salariés', description: 'Micro-entreprise, TPE' },
  { value: 'tpe', label: '10 à 49 salariés', description: 'TPE avec premiers services structurés' },
  { value: 'pme', label: '50 à 249 salariés', description: 'PME avec organisation établie' },
  { value: 'eti', label: '250 à 4 999 salariés', description: 'ETI, plusieurs sites ou filiales' },
  { value: 'ge', label: 'Plus de 5 000 salariés', description: 'Grand compte, groupe international' },
];

export const DEPARTMENTS: Option[] = [
  { value: 'direction', label: 'Direction générale', description: 'Pilotage, stratégie, finance' },
  { value: 'commercial', label: 'Commercial & marketing', description: 'Ventes, acquisition, communication' },
  { value: 'support_client', label: 'Service client & support', description: 'Relation client, SAV, hotline' },
  { value: 'operations', label: 'Opérations & production', description: 'Fabrication, logistique, chantiers' },
  { value: 'rh', label: 'Ressources humaines', description: 'Recrutement, paie, formation' },
  { value: 'finance', label: 'Finance & comptabilité', description: 'Comptabilité, facturation, contrôle' },
  { value: 'it', label: 'IT & digital', description: 'Systèmes d’information, développement' },
  { value: 'juridique', label: 'Juridique & achats', description: 'Contrats, fournisseurs, conformité' },
];

export const REPETITIVE_TASKS: Option[] = [
  { value: 'saisie', label: 'Saisie et ressaisie de données', description: 'Transférer des informations entre outils' },
  { value: 'emails', label: 'Gestion des emails et demandes', description: 'Trier, répondre, relancer' },
  { value: 'reporting', label: 'Rapports et tableaux de bord', description: 'Consolider des chiffres régulièrement' },
  { value: 'documents', label: 'Rédaction de documents', description: 'Devis, courriers, comptes rendus, propositions' },
  { value: 'planning', label: 'Planification et ordonnancement', description: 'Organiser équipes, tournées, ressources' },
  { value: 'facturation', label: 'Facturation et relances', description: 'Émettre, vérifier, relancer les impayés' },
  { value: 'recherche', label: 'Veille et recherche d’informations', description: 'Surveiller marché, concurrents, réglementation' },
  { value: 'qualite', label: 'Contrôles qualité et vérifications', description: 'Inspecter, vérifier la conformité' },
  { value: 'support', label: 'Support et assistance niveau 1', description: 'Répondre aux questions récurrentes' },
  { value: 'aucune', label: 'Aucune en particulier', description: 'Nous n’identifions pas de tâche répétitive' },
];

export const DIFFICULTIES: Option[] = [
  { value: 'recrutement', label: 'Difficultés à recruter ou retenir', description: 'Pénurie de candidats, turnover' },
  { value: 'charge', label: 'Surcharge de travail', description: 'Équipes sous pression, erreurs liées à la charge' },
  { value: 'delais', label: 'Délais trop longs', description: 'Réponses clients lentes, cycles de production lents' },
  { value: 'qualite', label: 'Qualité irrégulière', description: 'Erreurs, reprises, réclamations clients' },
  { value: 'visibilite', label: 'Manque de visibilité', description: 'Indicateurs dispersés, décisions à l’aveugle' },
  { value: 'couts', label: 'Coûts qui augmentent', description: 'Charges, achats, coûts de production' },
  { value: 'conformite', label: 'Conformité & réglementation', description: 'Obligations qui se multiplient, contrôles' },
  { value: 'concurrence', label: 'Pression concurrentielle', description: 'Marges sous tension, nouveaux entrants' },
  { value: 'data', label: 'Données dispersées', description: 'Information répartie dans des outils non connectés' },
  { value: 'innovation', label: 'Manque de temps pour innover', description: 'Le quotidien laisse peu de place aux projets' },
];

export const GOALS: Option[] = [
  { value: 'temps', label: 'Gagner du temps', description: 'Réduire les tâches manuelles et chronophages' },
  { value: 'productivite', label: 'Augmenter la productivité', description: 'Faire plus avec les mêmes effectifs' },
  { value: 'qualite', label: 'Améliorer la qualité', description: 'Moins d’erreurs, plus de régularité' },
  { value: 'automatisation', label: 'Automatiser des processus', description: 'Faire exécuter des tâches par des outils' },
  { value: 'client', label: 'Mieux servir les clients', description: 'Réponses plus rapides, expérience soignée' },
  { value: 'decision', label: 'Décider plus vite', description: 'Indicateurs fiables et disponibles en continu' },
  { value: 'croissance', label: 'Soutenir la croissance', description: 'Absorber plus d’activité sans dégrader le service' },
  { value: 'couts', label: 'Réduire les coûts', description: 'Optimiser les charges de fonctionnement' },
];

export const QUIZ_STEPS: QuizStep[] = [
  {
    id: 'sector',
    title: 'Quel est le secteur d’activité de votre entreprise ?',
    subtitle: 'Cela nous aide à cibler les usages de l’IA déjà éprouvés dans votre domaine.',
    type: 'single',
    required: true,
    options: SECTORS,
  },
  {
    id: 'companySize',
    title: 'Quelle est la taille de votre entreprise ?',
    subtitle: 'Les solutions pertinentes ne sont pas les mêmes selon l’effectif.',
    type: 'single',
    required: true,
    options: COMPANY_SIZES,
  },
  {
    id: 'departments',
    title: 'Quels sont vos principaux services et fonctions ?',
    subtitle: 'Sélectionnez tous les services concernés, vous pouvez en choisir plusieurs.',
    type: 'multiple',
    required: true,
    options: DEPARTMENTS,
  },
  {
    id: 'repetitiveTasks',
    title: 'Quelles tâches répétitives ou chronophages observez-vous ?',
    subtitle: 'Sélectionnez les tâches qui mobilisent le plus vos équipes.',
    type: 'multiple',
    required: true,
    options: REPETITIVE_TASKS,
  },
  {
    id: 'difficulties',
    title: 'Quelles sont vos principales difficultés ?',
    subtitle: 'Les points de friction que vous rencontrez aujourd’hui.',
    type: 'multiple',
    required: true,
    options: DIFFICULTIES,
  },
  {
    id: 'goals',
    title: 'Quels objectifs recherchez-vous ?',
    subtitle: 'Ce que vous voulez améliorer en priorité.',
    type: 'multiple',
    required: true,
    options: GOALS,
  },
  {
    id: 'freeText',
    title: 'Un contexte particulier à nous transmettre ?',
    subtitle: 'Facultatif — décrivez votre activité, vos outils ou un problème précis.',
    type: 'textarea',
    required: false,
    placeholder:
      'Ex. : nous fabriquons des pièces sur mesure et passons beaucoup de temps à chiffrer les demandes clients…',
  },
];

export const TOTAL_STEPS = QUIZ_STEPS.length;
