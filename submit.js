export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST' });
  const url = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const k = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !k) return res.status(500).json({ ok: false, error: 'Missing SUPABASE_URL or SUPABASE_SERVICE_KEY in Vercel' });
  const answers = req.body && req.body.answers;
  if (!answers || typeof answers !== 'object') return res.status(400).json({ ok: false, error: 'No answers received' });
  try {
    const r = await fetch(url + '/rest/v1/responses', {
      method: 'POST',
      headers: { apikey: k, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ answers })
    });
    if (!r.ok) return res.status(500).json({ ok: false, error: 'Supabase said: ' + (await r.text()) });
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: 'Could not reach Supabase: ' + e.message });
  }
}
