-- 1. Убираем дублирующуюся политику загрузки для bucket 'attachments'
DROP POLICY IF EXISTS "Authenticated Uploads" ON "storage"."objects";

-- 2. Разрешаем пользователям удалять только СВОИ файлы в 'attachments' и 'trade-files'
CREATE POLICY "Users can delete own attachments" ON "storage"."objects"
  FOR DELETE
  TO "authenticated"
  USING ((bucket_id = 'attachments'::text) AND (owner = auth.uid()));

CREATE POLICY "Users can delete own trade-files" ON "storage"."objects"
  FOR DELETE
  TO "authenticated"
  USING ((bucket_id = 'trade-files'::text) AND (owner = auth.uid()));
