/*
# Allow status transitions on own diagnostics

1. Modified tables
- `diagnostics` — no schema change.
2. Security changes
- The UPDATE policy previously required status = 'pending' in WITH CHECK, which blocked
  marking a diagnostic as 'completed' or 'failed'. The new policy:
  - USING: the row must belong to the caller's session token AND still be 'pending'
    (a completed diagnostic becomes immutable).
  - WITH CHECK: the row must still belong to the caller's session token. Status may change
    to any of the allowed values (pending | generating | completed | failed).
- Adds a CHECK constraint on `status` to keep only known values.
3. Notes
- Idempotent: safe to re-run.
*/

DROP POLICY IF EXISTS "Update own pending diagnostics by session token" ON diagnostics;

CREATE POLICY "Update own pending diagnostics by session token"
ON diagnostics FOR UPDATE
TO anon, authenticated
USING (
  owner_token IS NOT NULL
  AND owner_token = current_setting('request.headers', true)::json->>'x-owner-token'
  AND status = 'pending'
)
WITH CHECK (
  owner_token IS NOT NULL
  AND owner_token = current_setting('request.headers', true)::json->>'x-owner-token'
  AND status IN ('pending', 'generating', 'completed', 'failed')
);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'diagnostics_status_check' AND conrelid = 'diagnostics'::regclass
  ) THEN
    ALTER TABLE diagnostics ADD CONSTRAINT diagnostics_status_check
    CHECK (status IN ('pending', 'generating', 'completed', 'failed'));
  END IF;
END $$;
