export interface DiagnosticAnswers {
  sector: string;
  companySize: string;
  departments: string[];
  repetitiveTasks: string[];
  difficulties: string[];
  goals: string[];
  freeText?: string;
}

export interface DiagnosticOpportunity {
  title: string;
  department: string;
  description: string;
  benefit: string;
  difficulty: string;
  priority: string;
  risks: string;
}

export interface DiagnosticResult {
  summary: string;
  opportunities: DiagnosticOpportunity[];
}

export interface ActionPlanPhase {
  title: string;
  timeline: string;
  actions: string[];
}

export interface DiagnosticActionPlan {
  phases: ActionPlanPhase[];
}

export type DiagnosticStatus = 'pending' | 'generating' | 'completed' | 'failed';

export interface DiagnosticRecord {
  id: string;
  answers: DiagnosticAnswers;
  status: DiagnosticStatus;
  result: DiagnosticResult | null;
  action_plan: DiagnosticActionPlan | null;
  created_at: string;
  updated_at: string;
}

export type Route =
  | { name: 'home' }
  | { name: 'quiz' }
  | { name: 'results'; diagnosticId: string }
  | { name: 'action-plan'; diagnosticId: string };
