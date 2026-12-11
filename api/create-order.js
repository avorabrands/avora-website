// POST /api/create-order  { amount (₹), name, email, phone, purpose }
// Creates a Razorpay order with the secret key and returns what Checkout needs.
const { MIN_RUPEES, MAX_RUPEES, keys, body, send, clean } = require('./_razorpay');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  try {
    const { id, secret } = keys();
    const b = body(req);
    const rupees = Math.round(Number(b.amount) * 100) / 100;
    if (!Number.isFinite(rupees) || rupees < MIN_RUPEES || rupees > MAX_RUPEES) {
      return send(res, 400, { error: `Enter an amount between ₹${MIN_RUPEES} and ₹${MAX_RUPEES.toLocaleString('en-IN')}.` });
    }
    const name = clean(b.name, 80), phone = clean(b.phone, 20), email = clean(b.email, 120), purpose = clean(b.purpose, 120);
    if (!name || !/^[+\d][\d\s-]{6,}$/.test(phone)) return send(res, 400, { error: 'Enter your name and a valid phone number.' });

    const r = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64') },
      body: JSON.stringify({
        amount: Math.round(rupees * 100), // paise
        currency: 'INR',
        receipt: `avora_${Date.now()}`,
        notes: { name, phone, email, purpose }
      })
    });
    const order = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error('Razorpay order failed', r.status, order && order.error && order.error.description);
      const auth = r.status === 401;
      return send(res, auth ? 401 : 500, { error: auth ? 'Payment setup error. Please contact us.' : 'Could not start the payment. Please try again.' });
    }
    return send(res, 200, { keyId: id, orderId: order.id, amount: order.amount, currency: order.currency, test: id.startsWith('rzp_test_') });
  } catch (e) {
    return send(res, e.status || 500, { error: e.status ? e.message : 'Something went wrong. Please try again.' });
  }
};
