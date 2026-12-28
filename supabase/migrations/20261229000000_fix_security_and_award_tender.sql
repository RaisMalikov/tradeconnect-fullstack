-- 1. Исправляем политики безопасности (RLS) для таблицы quotes
DROP POLICY IF EXISTS "Allow public read access" ON "public"."quotes";
DROP POLICY IF EXISTS "Allow authenticated inserts" ON "public"."quotes";
DROP POLICY IF EXISTS "Users can insert their own quotes" ON "public"."quotes";
DROP POLICY IF EXISTS "Users can view their own quotes" ON "public"."quotes";

CREATE POLICY "Users can view own quotes or quotes on their jobs" ON "public"."quotes"
  FOR SELECT
  TO "authenticated"
  USING (
    (auth.uid() = user_id) OR
    (EXISTS (
      SELECT 1 FROM public.jobs
      WHERE jobs.id = quotes.job_id AND jobs.user_id = auth.uid()
    ))
  );

CREATE POLICY "Authenticated users can insert own quotes" ON "public"."quotes"
  FOR INSERT
  TO "authenticated"
  WITH CHECK (auth.uid() = user_id);

-- 2. Убираем дублирующиеся политики в applications и profiles
DROP POLICY IF EXISTS "Users can insert their own applications" ON "public"."applications";
DROP POLICY IF EXISTS "Users can view their own applications" ON "public"."applications";
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON "public"."profiles";

-- 3. Чиним функцию award_tender (под таблицу jobs + проверка владельца)
REVOKE EXECUTE ON FUNCTION "public"."award_tender"(uuid, uuid) FROM PUBLIC, "anon";
GRANT EXECUTE ON FUNCTION "public"."award_tender"(uuid, uuid) TO "authenticated", "service_role";

CREATE OR REPLACE FUNCTION public.award_tender (
  p_tender_id uuid,
  p_quote_id  uuid
)
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  AS $function$
DECLARE
  v_job_status TEXT;
  v_job_owner_id UUID;
  v_quote_job_id UUID;
BEGIN
  SELECT status, user_id
  INTO v_job_status, v_job_owner_id
  FROM public.jobs
  WHERE id = p_tender_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Job with ID % not found', p_tender_id;
  END IF;

  IF v_job_owner_id <> auth.uid() THEN
    RAISE EXCEPTION 'Only the job owner can award this job';
  END IF;

  IF v_job_status NOT IN ('open', 'active', 'pending') THEN
    RAISE EXCEPTION 'Job is not in an active state for awarding (current status: %)', v_job_status;
  END IF;

  SELECT job_id
  INTO v_quote_job_id
  FROM public.quotes
  WHERE id = p_quote_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Quote with ID % not found', p_quote_id;
  END IF;

  IF v_quote_job_id <> p_tender_id THEN
    RAISE EXCEPTION 'Quote does not belong to this job';
  END IF;

  UPDATE public.jobs
  SET status = 'awarded'
  WHERE id = p_tender_id;

  UPDATE public.quotes
  SET status = 'accepted'
  WHERE id = p_quote_id;

  UPDATE public.quotes
  SET status = 'rejected'
  WHERE job_id = p_tender_id
    AND id <> p_quote_id;
END;
$function$;
