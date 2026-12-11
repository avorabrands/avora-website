// POST /api/verify-payment  { razorpay_order_id, razorpay_payment_id, razorpay_signature }
// Confirms the payment really came from Razorpay by checking its signature with the secret key.
const crypto = require('crypto');
const { keys, body, send } = require('./_razorpay');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  try {
    const { secret } = keys();
    const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: sig } = body(req);
    if (![o, p, sig].every(v => typeof v === 'string' && v.length < 200)) return send(res, 400, { ok: false, error: 'Missing payment details.' });
    const expected = crypto.createHmac('sha256', secret).update(`${o}|${p}`).digest('hex');
    const a = Buffer.from(expected), b = Buffer.from(sig);
    const ok = a.length === b.length && crypto.timingSafeEqual(a, b);
    return send(res, ok ? 200 : 400, { ok, paymentId: ok ? p : undefined });
  } catch (e) {
    return send(res, e.status || 500, { ok: false });
  }
};
