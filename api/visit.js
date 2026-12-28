const LOTS = require('../lots.js');
const OK = ['inicio', 'cielo', 'infierno', ...LOTS.map(l => l.id), ...LOTS.map(l => 'buy:' + l.id)];

module.exports = async (req, res) => {
  const ev = req.body && req.body.ev;
  if (req.method !== 'POST' || !OK.includes(ev)) return res.status(400).end();
  try {
    const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
    const month = new Date(Date.now() - 6 * 3600 * 1000).toISOString().slice(0, 7); // hora de Guatemala
    const r = await fetch(url, { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: JSON.stringify(['HINCRBY', 'stats:' + month, ev, 1]) });
    if (!r.ok) throw new Error('database ' + r.status);
  } catch (e) { console.error(e); }
  res.status(204).end();
};
