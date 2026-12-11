// POST /api/verify-payment  { razorpay_order_id, razorpay_payment_id, razorpay_signature }
// Confirms the payment really came from Razorpay by checking its signature with the secret key,
// then reads the payment back from Razorpay so the invoice shows what was actually paid.
const crypto = require('crypto');
const { keys, body, send } = require('./_razorpay');

const IST = { timeZone: 'Asia/Kolkata' };
const METHOD = { card: 'Card', upi: 'UPI', netbanking: 'Net banking', wallet: 'Wallet', emi: 'EMI', paylater: 'Pay later', bank_transfer: 'Bank transfer' };

function invoiceFrom(p) {
  const d = new Date(p.created_at * 1000);
  const ymd = d.toLocaleDateString('en-CA', IST).replace(/-/g, '');
  const n = p.notes || {};
  let via = METHOD[p.method] || p.method || '';
  if (p.method === 'card' && p.card) via += ` (${[p.card.network, p.card.last4 && '•••• ' + p.card.last4].filter(Boolean).join(' ')})`;
  if (p.method === 'upi' && p.vpa) via += ` (${p.vpa})`;
  if (p.method === 'wallet' && p.wallet) via += ` (${p.wallet})`;
  if (p.method === 'netbanking' && p.bank) via += ` (${p.bank})`;
  return {
    number: `AVB-${ymd}-${p.id.slice(-6).toUpperCase()}`,
    date: d.toLocaleString('en-IN', { ...IST, day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }),
    paymentId: p.id,
    orderId: p.order_id,
    amount: p.amount / 100,
    currency: p.currency,
    status: p.status,
    method: via,
    purpose: n.purpose || 'Payment to Avora Brands',
    customer: { name: n.name || '', phone: n.phone || p.contact || '', email: n.email || p.email || '' },
    test: process.env.RAZORPAY_KEY_ID.startsWith('rzp_test_')
  };
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  try {
    const { id, secret } = keys();
    const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: sig } = body(req);
    if (![o, p, sig].every(v => typeof v === 'string' && v.length < 200)) return send(res, 400, { ok: false, error: 'Missing payment details.' });
    const expected = crypto.createHmac('sha256', secret).update(`${o}|${p}`).digest('hex');
    const a = Buffer.from(expected), b = Buffer.from(sig);
    if (!(a.length === b.length && crypto.timingSafeEqual(a, b))) return send(res, 400, { ok: false });

    // Signature is genuine. Fetch the payment for the invoice; if that fails the payment is still confirmed.
    let invoice = null;
    try {
      const r = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(p)}`, {
        headers: { Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64') }
      });
      const pay = await r.json();
      if (r.ok && pay.order_id === o && ['captured', 'authorized'].includes(pay.status)) invoice = invoiceFrom(pay);
    } catch (e) {
      console.error('Razorpay payment fetch failed', e.message);
    }
    return send(res, 200, { ok: true, paymentId: p, invoice });
  } catch (e) {
    return send(res, e.status || 500, { ok: false });
  }
};
