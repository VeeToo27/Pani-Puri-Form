export default async function handler(req, res) {
  const u = process.env.ADMIN_USER || 'abc', p = process.env.ADMIN_PASS || '123';
  if (req.headers['x-user'] !== u || req.headers['x-pass'] !== p) return res.status(401).json({ error: 'Invalid username or password' });
  const k = process.env.SUPABASE_SERVICE_KEY;
  const r = await fetch(process.env.SUPABASE_URL + '/rest/v1/responses?select=id,created_at,answers&order=created_at.asc', {
    headers: { apikey: k, Authorization: 'Bearer ' + k }
  });
  if (!r.ok) return res.status(500).json({ error: 'Could not read from Supabase' });
  res.status(200).json(await r.json());
}
