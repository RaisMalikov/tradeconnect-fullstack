UPDATE public.jobs
SET user_id = client_id
WHERE user_id IS NULL AND client_id IS NOT NULL;

UPDATE public.jobs
SET trade_type = trade_required
WHERE trade_type IS NULL AND trade_required IS NOT NULL;

ALTER TABLE public.jobs
  DROP CONSTRAINT IF EXISTS jobs_client_id_fkey,
  DROP COLUMN IF EXISTS client_id,
  DROP COLUMN IF EXISTS trade_required;
