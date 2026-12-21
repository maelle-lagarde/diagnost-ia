/*
# Create diagnostics table

1. New Tables
- `diagnostics`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `answers` (jsonb, not null) - raw questionnaire answers, keyed by step id
  - `status` (text, not null, default 'pending') - pending | generating | completed | failed
  - `result` (jsonb, nullable) - future AI-generated diagnostic, stored when available
  - `action_plan` (jsonb, nullable) - future AI-generated prioritized action plan
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())
2. Security
- Enable RLS on `diagnostics`.
- Grant SELECT, INSERT, UPDATE to `anon` and `authenticated` (no-auth app for now).
- Policies TO anon, authenticated: insert any, update rows that are still pending (status = 'pending'),
  read rows that are pending or completed (no delete: diagnostics are kept).
*/

CREATE TABLE IF NOT EXISTS diagnostics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  answers jsonb NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  result jsonb,
  action_plan jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE diagnostics ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON diagnostics TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can insert a diagnostic" ON diagnostics;
CREATE POLICY "Anyone can insert a diagnostic"
ON diagnostics FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can read pending or completed diagnostics" ON diagnostics;
CREATE POLICY "Anyone can read pending or completed diagnostics"
ON diagnostics FOR SELECT
TO anon, authenticated
USING (status IN ('pending', 'completed'));

DROP POLICY IF EXISTS "Anyone can update pending diagnostics" ON diagnostics;
CREATE POLICY "Anyone can update pending diagnostics"
ON diagnostics FOR UPDATE
TO anon, authenticated
USING (status = 'pending')
WITH CHECK (status = 'pending');
