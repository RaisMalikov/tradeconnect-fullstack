-- 1. Создаём безопасное представление профилей БЕЗ email и phone для публичной витрины
CREATE OR REPLACE VIEW public.public_profiles AS
SELECT
  id,
  full_name,
  trade,
  location,
  bio,
  avatar_url,
  role,
  company_name,
  nz_region,
  trade_categories,
  lbp_number,
  ewrb_number,
  is_verified,
  created_at
FROM public.profiles;

GRANT SELECT ON public.public_profiles TO anon, authenticated;

-- 2. Закрываем прямой доступ к таблице profiles (где лежат email и phone) для неавторизованных
DROP POLICY IF EXISTS "Anyone can view profiles" ON "public"."profiles";

CREATE POLICY "Authenticated users can view profiles" ON "public"."profiles"
  FOR SELECT
  TO "authenticated"
  USING (true);

-- 3. Добавляем недостающую связь (Foreign Key) для quotes.user_id -> profiles(id)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'quotes_user_id_fkey'
  ) THEN
    ALTER TABLE "public"."quotes"
      ADD CONSTRAINT "quotes_user_id_fkey"
      FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;
  END IF;
END $$;
