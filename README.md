# Bite & Beyond survey

1. Supabase: create a project, run `supabase.sql` in the SQL editor.
2. Vercel: import this folder, add environment variables:
   - `SUPABASE_URL` (Project Settings > API > Project URL)
   - `SUPABASE_SERVICE_KEY` (the service_role key, keep it secret)
   - `ADMIN_USER` = abc, `ADMIN_PASS` = 123 (optional; these are the defaults)
3. Deploy. Survey is `/`, admin is `/admin`.
