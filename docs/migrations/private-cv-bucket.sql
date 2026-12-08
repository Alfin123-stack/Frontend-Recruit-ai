-- ⚠️ DIGANTIKAN oleh Backend.../supabase/migrations/20261201000100_private_cv_bucket.sql (HR tidak lagi membaca storage langsung;
-- CV dibuka lewat signed URL dari backend). Jangan jalankan file ini.

-- Make CV storage private and allow signed access. REVIEW BEFORE RUNNING; adapt the role check to your schema.
-- Files are stored as <user_id>/<timestamp>_<filename> (see hooks/main/useJobApply.ts).
update storage.buckets set public = false where id = 'cv_candidate';

-- Candidates manage their own folder.
create policy "cv: owner can upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'cv_candidate' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "cv: owner can read" on storage.objects for select to authenticated
  using (bucket_id = 'cv_candidate' and (storage.foldername(name))[1] = auth.uid()::text);

-- HR users can read CVs (tighten to applicants of their own company if your schema allows).
create policy "cv: hr can read" on storage.objects for select to authenticated
  using (bucket_id = 'cv_candidate' and exists (select 1 from public.users u where u.id = auth.uid() and u.role = 'hr'));
