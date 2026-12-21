export interface DiagnosticAnswers {
  sector: string;
  companySize: string;
  departments: string[];
  repetitiveTasks: string[];
  difficulties: string[];
  goals: string[];
  freeText?: string;
}

export type DiagnosticStatus = 'pending' | 'generating' | 'completed' | 'failed';

export interface DiagnosticRecord {
  id: string;
  answers: DiagnosticAnswers;
  status: DiagnosticStatus;
  result: unknown | null;
  action_plan: unknown | null;
  created_at: string;
  updated_at: string;
}

export type Route =
  | { name: 'home' }
  | { name: 'quiz' }
  | { name: 'results'; diagnosticId: string }
  | { name: 'action-plan'; diagnosticId: string };
