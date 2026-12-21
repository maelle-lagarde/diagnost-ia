
import { createClient } from '@supabase/supabase-js';
import type { DiagnosticAnswers, DiagnosticRecord } from '@/types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isPersistenceConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Identifiant unique conservé dans le navigateur
export function getOwnerToken(): string {
  const storageKey = 'diagnost-ia-owner-token';
  let token = localStorage.getItem(storageKey);

  if (!token) {
    token = crypto.randomUUID();
    localStorage.setItem(storageKey, token);
  }

  return token;
}

const ownerToken = getOwnerToken();

const supabase = isPersistenceConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      global: {
        headers: {
          'x-owner-token': ownerToken,
        },
      },
    })
  : null;

export interface SaveResult {
  id: string | null;
  persisted: boolean;
}

export async function saveDiagnostic(answers: DiagnosticAnswers): Promise<SaveResult> {
  if (!supabase) return { id: null, persisted: false };

  const { data, error } = await supabase
    .from('diagnostics')
    .insert({
      answers,
      status: 'pending',
      owner_token: ownerToken,
    })
    .select('id')
    .single();

  if (error) throw error;
  return { id: data.id, persisted: true };
}

export async function getDiagnostic(id: string): Promise<DiagnosticRecord | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('diagnostics')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return (data as DiagnosticRecord) ?? null;
}

export async function getLatestDiagnostic(): Promise<DiagnosticRecord | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('diagnostics')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return (data as DiagnosticRecord) ?? null;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isValidDiagnosticId(id: string): boolean {
  return UUID_RE.test(id);
}

export async function generateDiagnostic(diagnosticId: string): Promise<void> {
  if (!supabase) {
    throw new Error('La connexion à Supabase n’est pas configurée.');
  }

  const { data, error } = await supabase.functions.invoke('generate-diagnostic', {
    body: {
      diagnosticId,
      ownerToken,
    },
  });

  if (error) {
    throw new Error(error.message || 'Impossible de contacter le service IA.');
  }

  if (data?.error) {
    throw new Error(data.error);
  }
}
