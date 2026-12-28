SET local check_function_bodies = off;

CREATE TABLE "public"."applications" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "job_id"     uuid                     NOT NULL,
  "user_id"    uuid                     NOT NULL,
  "message"    text,
  "created_at" timestamp with time zone DEFAULT now(),
  "status"     text                     DEFAULT 'pending'::text,
  CONSTRAINT "applications_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."applications"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."invitations" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "job_id"     uuid                     NOT NULL,
  "tradie_id"  uuid                     NOT NULL,
  "client_id"  uuid                     NOT NULL,
  "message"    text,
  "status"     text                     DEFAULT 'pending'::text,
  "created_at" timestamp with time zone DEFAULT now(),
  CONSTRAINT "invitations_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."invitations"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."job_files" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "job_id"     uuid                     NOT NULL,
  "user_id"    uuid                     NOT NULL,
  "file_name"  text                     NOT NULL,
  "file_path"  text                     NOT NULL,
  "file_type"  text,
  "file_size"  integer,
  "public_url" text,
  "created_at" timestamp with time zone DEFAULT now(),
  CONSTRAINT "job_files_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."job_files"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."jobs" (
  "id"                 uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "user_id"            uuid                     NOT NULL,
  "title"              text                     NOT NULL,
  "description"        text,
  "trade_required"     text,
  "location"           text,
  "budget"             text,
  "created_at"         timestamp with time zone DEFAULT now(),
  "client_id"          uuid,
  "trade_type"         text,
  "nz_region"          text,
  "suburb"             text,
  "site_safe_required" boolean                  DEFAULT false,
  "project_size"       text,
  "timeline"           text,
  "status"             text                     DEFAULT 'active'::text,
  "image_url"          text,
  "attachments"        jsonb                    DEFAULT '[]'::jsonb,
  CONSTRAINT "jobs_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."jobs"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."profile_files" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "user_id"    uuid                     NOT NULL,
  "file_name"  text                     NOT NULL,
  "file_path"  text                     NOT NULL,
  "file_type"  text,
  "file_size"  integer,
  "public_url" text,
  "created_at" timestamp with time zone DEFAULT now(),
  CONSTRAINT "profile_files_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."profile_files"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."profiles" (
  "id"               uuid                     NOT NULL,
  "full_name"        text,
  "trade"            text,
  "location"         text,
  "phone"            text,
  "bio"              text,
  "created_at"       timestamp with time zone DEFAULT now(),
  "updated_at"       timestamp with time zone DEFAULT now(),
  "email"            text,
  "avatar_url"       text,
  "role"             text,
  "company_name"     text,
  "nz_region"        text,
  "trade_categories" text,
  "lbp_number"       text,
  "ewrb_number"      text,
  "is_verified"      boolean                  DEFAULT false,
  CONSTRAINT "profiles_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."profiles"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."quotes" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "created_at" timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  "job_id"     uuid                     NOT NULL,
  "user_id"    uuid                     NOT NULL,
  "price"      text                     NOT NULL,
  "message"    text                     NOT NULL,
  "status"     text                     DEFAULT 'pending'::text,
  CONSTRAINT "quotes_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."quotes"
  ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.award_tender (
  p_tender_id uuid,
  p_quote_id  uuid
)
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  AS $function$ DECLARE v_tender_status TEXT; v_tender_client_id UUID; v_quote_tender_id UUID; BEGIN SELECT status, client_id INTO v_tender_status, v_tender_client_id FROM public.tenders WHERE id = p_tender_id FOR UPDATE;


IF NOT FOUND THEN

    RAISE EXCEPTION 'Tender with ID % not found', p_tender_id;

END IF;

IF v_tender_status NOT IN ('open', 'active', 'pending') THEN

    RAISE EXCEPTION 'Tender is not in an active state for awarding (current status: %)', v_tender_status;

END IF;

SELECT tender_id 

INTO v_quote_tender_id

FROM public.quotes

WHERE id = p_quote_id

FOR UPDATE;

IF NOT FOUND THEN

    RAISE EXCEPTION 'Quote with ID % not found', p_quote_id;

END IF;

IF v_quote_tender_id <> p_tender_id THEN

    RAISE EXCEPTION 'Quote does not belong to this tender';

END IF;

UPDATE public.tenders

SET status = 'awarded',

    updated_at = NOW()

WHERE id = p_tender_id;

UPDATE public.quotes

SET status = 'accepted',

    updated_at = NOW()

WHERE id = p_quote_id;

UPDATE public.quotes

SET status = 'rejected',

    updated_at = NOW()

WHERE tender_id = p_tender_id

  AND id <> p_quote_id;


END; $function$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  SECURITY DEFINER
  AS $function$ BEGIN INSERT INTO public.profiles (id, email, full_name, avatar_url) VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url'); RETURN new; END; $function$;

ALTER TABLE "public"."invitations"
  ADD CONSTRAINT "invitations_client_id_fkey" FOREIGN KEY (client_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."job_files"
  ADD CONSTRAINT "job_files_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."jobs"
  ADD CONSTRAINT "jobs_client_id_fkey" FOREIGN KEY (client_id) REFERENCES auth.users(id);

ALTER TABLE "public"."applications"
  ADD CONSTRAINT "applications_job_id_fkey" FOREIGN KEY (job_id) REFERENCES public.jobs(id) ON DELETE CASCADE;

ALTER TABLE "public"."invitations"
  ADD CONSTRAINT "invitations_job_id_fkey" FOREIGN KEY (job_id) REFERENCES public.jobs(id) ON DELETE CASCADE;

ALTER TABLE "public"."job_files"
  ADD CONSTRAINT "job_files_job_id_fkey" FOREIGN KEY (job_id) REFERENCES public.jobs(id) ON DELETE CASCADE;

ALTER TABLE "public"."profile_files"
  ADD CONSTRAINT "profile_files_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."profiles"
  ADD CONSTRAINT "profiles_id_fkey" FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE "public"."applications"
  ADD CONSTRAINT "applications_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

ALTER TABLE "public"."invitations"
  ADD CONSTRAINT "invitations_tradie_id_fkey" FOREIGN KEY (tradie_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

ALTER TABLE "public"."jobs"
  ADD CONSTRAINT "jobs_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public.profiles(id) ON DELETE CASCADE;

ALTER TABLE "public"."quotes"
  ADD CONSTRAINT "quotes_job_id_fkey" FOREIGN KEY (job_id) REFERENCES public.jobs(id) ON DELETE CASCADE;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

CREATE POLICY "Authenticated users can insert own applications" ON "public"."applications"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can delete own applications" ON "public"."applications"
  FOR DELETE
  TO "authenticated"
  USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own applications" ON "public"."applications"
  FOR INSERT
  TO PUBLIC
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update own applications" ON "public"."applications"
  FOR UPDATE
  TO "authenticated"
  USING ((auth.uid() = user_id))
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can view own applications or applications on their jobs" ON "public"."applications"
  FOR SELECT
  TO "authenticated"
  USING (((auth.uid() = user_id) OR (EXISTS ( SELECT 1
   FROM public.jobs
  WHERE ((jobs.id = applications.job_id) AND (jobs.user_id = auth.uid()))))));

CREATE POLICY "Users can view their own applications" ON "public"."applications"
  FOR SELECT
  TO PUBLIC
  USING ((auth.uid() = user_id));

CREATE POLICY "Clients can create invitations" ON "public"."invitations"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((auth.uid() = client_id));

CREATE POLICY "Clients can view sent invitations" ON "public"."invitations"
  FOR SELECT
  TO "authenticated"
  USING ((auth.uid() = client_id));

CREATE POLICY "Tradies can update own invitations" ON "public"."invitations"
  FOR UPDATE
  TO "authenticated"
  USING ((auth.uid() = tradie_id))
  WITH CHECK ((auth.uid() = tradie_id));

CREATE POLICY "Tradies can view received invitations" ON "public"."invitations"
  FOR SELECT
  TO "authenticated"
  USING ((auth.uid() = tradie_id));

CREATE POLICY "Anyone can view job files" ON "public"."job_files"
  FOR SELECT
  TO "anon", "authenticated"
  USING (true);

CREATE POLICY "Job owners can delete own job files" ON "public"."job_files"
  FOR DELETE
  TO "authenticated"
  USING ((auth.uid() = user_id));

CREATE POLICY "Job owners can insert job files" ON "public"."job_files"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Anyone can view jobs" ON "public"."jobs"
  FOR SELECT
  TO "anon", "authenticated"
  USING (true);

CREATE POLICY "Authenticated users can insert own jobs" ON "public"."jobs"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can delete own jobs" ON "public"."jobs"
  FOR DELETE
  TO "authenticated"
  USING ((auth.uid() = user_id));

CREATE POLICY "Users can update own jobs" ON "public"."jobs"
  FOR UPDATE
  TO "authenticated"
  USING ((auth.uid() = user_id))
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Anyone can view profile files" ON "public"."profile_files"
  FOR SELECT
  TO "anon", "authenticated"
  USING (true);

CREATE POLICY "Users can delete own profile files" ON "public"."profile_files"
  FOR DELETE
  TO "authenticated"
  USING ((auth.uid() = user_id));

CREATE POLICY "Users can upload own profile files" ON "public"."profile_files"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Anyone can view profiles" ON "public"."profiles"
  FOR SELECT
  TO "anon", "authenticated"
  USING (true);

CREATE POLICY "Public profiles are viewable by everyone" ON "public"."profiles"
  FOR SELECT
  TO PUBLIC
  USING (true);

CREATE POLICY "Users can delete own profile" ON "public"."profiles"
  FOR DELETE
  TO "authenticated"
  USING ((auth.uid() = id));

CREATE POLICY "Users can insert own profile" ON "public"."profiles"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((auth.uid() = id));

CREATE POLICY "Users can update own profile" ON "public"."profiles"
  FOR UPDATE
  TO "authenticated"
  USING ((auth.uid() = id))
  WITH CHECK ((auth.uid() = id));

CREATE POLICY "Allow authenticated inserts" ON "public"."quotes"
  FOR INSERT
  TO "authenticated"
  WITH CHECK (true);

CREATE POLICY "Allow job poster to update quotes" ON "public"."quotes"
  FOR UPDATE
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.jobs
  WHERE ((jobs.id = quotes.job_id) AND (jobs.user_id = auth.uid())))));

CREATE POLICY "Allow public read access" ON "public"."quotes"
  FOR SELECT
  TO PUBLIC
  USING (true);

CREATE POLICY "Users can insert their own quotes" ON "public"."quotes"
  FOR INSERT
  TO PUBLIC
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can view their own quotes" ON "public"."quotes"
  FOR SELECT
  TO PUBLIC
  USING ((auth.uid() = user_id));

CREATE POLICY "Admin storage mod ns7vgg_0" ON "storage"."objects"
  FOR SELECT
  TO PUBLIC
  USING ((auth.role() = 'admin'::text));

CREATE POLICY "Admin storage mod ns7vgg_1" ON "storage"."objects"
  FOR INSERT
  TO PUBLIC
  WITH CHECK ((auth.role() = 'admin'::text));

CREATE POLICY "Admin storage mod ns7vgg_2" ON "storage"."objects"
  FOR UPDATE
  TO PUBLIC
  USING ((auth.role() = 'admin'::text));

CREATE POLICY "Admin storage mod ns7vgg_3" ON "storage"."objects"
  FOR DELETE
  TO PUBLIC
  USING ((auth.role() = 'admin'::text));

CREATE POLICY "Anyone can view job files storage" ON "storage"."objects"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((bucket_id = 'job-files'::text));

CREATE POLICY "Anyone can view profile storage" ON "storage"."objects"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((bucket_id = 'profile-files'::text));

CREATE POLICY "Authenticated Uploads" ON "storage"."objects"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((bucket_id = 'attachments'::text));

CREATE POLICY "Authenticated upload on trade-files" ON "storage"."objects"
  FOR INSERT
  TO PUBLIC
  WITH CHECK (((bucket_id = 'trade-files'::text) AND (auth.role() = 'authenticated'::text)));

CREATE POLICY "Authenticated users can upload job files" ON "storage"."objects"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((bucket_id = 'job-files'::text));

CREATE POLICY "Authenticated users can upload" ON "storage"."objects"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((bucket_id = 'attachments'::text));

CREATE POLICY "Public Access" ON "storage"."objects"
  FOR SELECT
  TO PUBLIC
  USING ((bucket_id = 'attachments'::text));

CREATE POLICY "Public access on trade-files" ON "storage"."objects"
  FOR SELECT
  TO PUBLIC
  USING ((bucket_id = 'trade-files'::text));

CREATE POLICY "User upload access ns7vgg_0" ON "storage"."objects"
  FOR SELECT
  TO PUBLIC
  USING (((bucket_id = 'compliance-docs'::text) AND (OWNER = auth.uid())));

CREATE POLICY "User upload access ns7vgg_1" ON "storage"."objects"
  FOR INSERT
  TO PUBLIC
  WITH CHECK (((bucket_id = 'compliance-docs'::text) AND (owner = auth.uid())));

CREATE POLICY "User upload access ns7vgg_2" ON "storage"."objects"
  FOR UPDATE
  TO PUBLIC
  USING (((bucket_id = 'compliance-docs'::text) AND (OWNER = auth.uid())));

CREATE POLICY "User upload access ns7vgg_3" ON "storage"."objects"
  FOR DELETE
  TO PUBLIC
  USING (((bucket_id = 'compliance-docs'::text) AND (OWNER = auth.uid())));

CREATE POLICY "Users can delete own job files storage" ON "storage"."objects"
  FOR DELETE
  TO "authenticated"
  USING (((bucket_id = 'job-files'::text) AND (OWNER = auth.uid())));

CREATE POLICY "Users delete own profile files" ON "storage"."objects"
  FOR DELETE
  TO "authenticated"
  USING (((bucket_id = 'profile-files'::text) AND (OWNER = auth.uid())));

CREATE POLICY "Users upload profile files" ON "storage"."objects"
  FOR INSERT
  TO "authenticated"
  WITH CHECK ((bucket_id = 'profile-files'::text));

GRANT EXECUTE ON FUNCTION "public"."award_tender"(uuid, uuid) TO PUBLIC, "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."award_tender"(uuid, uuid) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."award_tender"(uuid, uuid) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."award_tender"(uuid, uuid) TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO PUBLIC, "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."handle_new_user"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."handle_new_user"() TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."applications" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."applications" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."applications" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."applications" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."invitations" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."invitations" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."invitations" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."invitations" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."job_files" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."job_files" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."job_files" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."job_files" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."jobs" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."jobs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."jobs" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."jobs" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profile_files" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."profile_files" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profile_files" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profile_files" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profiles" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."profiles" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profiles" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."profiles" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."quotes" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."quotes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."quotes" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."quotes" TO "service_role";

