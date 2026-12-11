// Shared helpers for the Razorpay functions. Keys come from environment variables only:
//   RAZORPAY_KEY_ID      (rzp_test_... while testing, rzp_live_... when live)
//   RAZORPAY_KEY_SECRET  (never sent to the browser)
// On Vercel: Project Settings > Environment Variables. Locally: .env.local (gitignored).

const MIN_RUPEES = 1;
const MAX_RUPEES = 500000;

function keys() {
  const id = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!id || !secret) throw Object.assign(new Error('Payments are not set up yet.'), { status: 503 });
  return { id, secret };
}

function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { return {}; }
}

function send(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

const clean = (v, n) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

module.exports = { MIN_RUPEES, MAX_RUPEES, keys, body, send, clean };
