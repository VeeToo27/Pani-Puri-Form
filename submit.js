export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const answers = req.body && req.body.answers;
  if (!answers || typeof answers !== 'object') return res.status(400).json({ ok: false });
  const k = process.env.SUPABASE_SERVICE_KEY;
  const r = await fetch(process.env.SUPABASE_URL + '/rest/v1/responses', {
    method: 'POST',
    headers: { apikey: k, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ answers })
  });
  res.status(r.ok ? 200 : 500).json({ ok: r.ok });
}
