/* Builds the payment invoice PDF in the browser (pdf-lib, loaded only when someone downloads).
   Invoice data comes from /api/verify-payment, which reads the payment back from Razorpay. */
const NAVY = [0.024, 0.071, 0.149], BLUE = [0.043, 0.408, 0.671], MUTED = [0.42, 0.45, 0.52], LINE = [0.88, 0.9, 0.93], GREEN = [0.106, 0.498, 0.271];

export async function invoicePdf(inv, seller) {
  const { PDFDocument, StandardFonts, rgb } = await import('./vendor/pdf-lib.js');
  const c = a => rgb(...a);
  const doc = await PDFDocument.create();
  doc.setTitle(`Invoice ${inv.number}`); doc.setAuthor(seller.name); doc.setCreator(seller.name);
  const page = doc.addPage([595.28, 841.89]); // A4
  const W = page.getWidth(), M = 48;
  const reg = await doc.embedFont(StandardFonts.Helvetica), bold = await doc.embedFont(StandardFonts.HelveticaBold);

  // Standard PDF fonts only cover Latin text; swap anything else so the PDF never fails.
  const safe = (s, f = reg) => [...String(s ?? '')].map(ch => { try { f.encodeText(ch); return ch; } catch { return '?'; } }).join('');
  const text = (s, x, y, o = {}) => { const f = o.bold ? bold : reg, t = safe(s, f), size = o.size || 10;
    const tx = o.right ? x - f.widthOfTextAtSize(t, size) : x;
    page.drawText(t, { x: tx, y, size, font: f, color: c(o.color || NAVY) }); };
  const wrap = (s, size, maxW, f = reg) => { const out = []; let line = '';
    for (const w of safe(s, f).split(/\s+/)) { const t = line ? line + ' ' + w : w;
      if (f.widthOfTextAtSize(t, size) > maxW && line) { out.push(line); line = w; } else line = t; }
    if (line) out.push(line); return out; };
  const money = n => 'INR ' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Header band
  page.drawRectangle({ x: 0, y: 841.89 - 120, width: W, height: 120, color: c(NAVY) });
  try {
    const png = await fetch('/images/favicon-192.png').then(r => r.arrayBuffer());
    const img = await doc.embedPng(png);
    page.drawImage(img, { x: M, y: 841.89 - 96, width: 56, height: 56 });
  } catch {}
  text(seller.name, M + 70, 841.89 - 62, { bold: true, size: 20, color: [1, 1, 1] });
  text('avorabrands.in', M + 70, 841.89 - 80, { size: 10, color: [0.75, 0.8, 0.9] });
  text('INVOICE', W - M, 841.89 - 62, { bold: true, size: 22, color: [1, 1, 1], right: true });
  text(inv.number, W - M, 841.89 - 80, { size: 10, color: [0.75, 0.8, 0.9], right: true });

  // Test-mode warning
  let y = 841.89 - 150;
  if (inv.test) {
    page.drawRectangle({ x: M, y: y - 8, width: W - 2 * M, height: 24, color: rgb(1, 0.965, 0.867) });
    text('TEST MODE - no real money was paid. This invoice is not valid.', M + 10, y, { bold: true, size: 9.5, color: [0.48, 0.32, 0] });
    y -= 40;
  }

  // From / Billed to
  const colR = W / 2 + 10;
  text('FROM', M, y, { bold: true, size: 8.5, color: MUTED });
  text('BILLED TO', colR, y, { bold: true, size: 8.5, color: MUTED });
  y -= 16;
  const from = [seller.name, ...wrap(seller.address, 10, W / 2 - M - 20), seller.phone, seller.email, seller.gstin && 'GSTIN: ' + seller.gstin].filter(Boolean);
  const to = [inv.customer.name, inv.customer.phone, inv.customer.email].filter(Boolean);
  for (let i = 0; i < Math.max(from.length, to.length); i++) {
    if (from[i]) text(from[i], M, y, { bold: i === 0, size: 10 });
    if (to[i]) text(to[i], colR, y, { bold: i === 0, size: 10 });
    y -= 15;
  }

  // Invoice details
  y -= 14;
  const details = [['Invoice date', inv.date], ['Payment ID', inv.paymentId], ['Order ID', inv.orderId], ['Paid by', inv.method]];
  page.drawRectangle({ x: M, y: y - details.length * 18 + 4, width: W - 2 * M, height: details.length * 18 + 12, color: rgb(0.965, 0.973, 0.988) });
  y -= 8;
  for (const [k, v] of details) { text(k, M + 14, y, { size: 9.5, color: MUTED }); text(v, M + 130, y, { size: 9.5 }); y -= 18; }

  // Line items
  y -= 26;
  page.drawRectangle({ x: M, y: y - 8, width: W - 2 * M, height: 26, color: c(BLUE) });
  text('DESCRIPTION', M + 14, y, { bold: true, size: 9, color: [1, 1, 1] });
  text('AMOUNT', W - M - 14, y, { bold: true, size: 9, color: [1, 1, 1], right: true });
  y -= 30;
  const desc = wrap(inv.purpose, 10.5, W - 2 * M - 160);
  desc.forEach((l, i) => text(l, M + 14, y - i * 14, { size: 10.5 }));
  text(money(inv.amount), W - M - 14, y, { size: 10.5, right: true });
  y -= desc.length * 14 + 10;
  page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 1, color: c(LINE) });

  // Total
  y -= 28;
  text('Total paid', W - M - 170, y, { bold: true, size: 12 });
  text(money(inv.amount), W - M - 14, y, { bold: true, size: 12, right: true });
  y -= 30;
  page.drawRectangle({ x: W - M - 90, y: y - 6, width: 90, height: 24, borderColor: c(GREEN), borderWidth: 1.5, color: rgb(0.92, 0.98, 0.94) });
  text('PAID', W - M - 45 - bold.widthOfTextAtSize('PAID', 11) / 2, y + 1, { bold: true, size: 11, color: GREEN });

  // Footer
  const fy = 70;
  page.drawLine({ start: { x: M, y: fy + 34 }, end: { x: W - M, y: fy + 34 }, thickness: 1, color: c(LINE) });
  text('Thank you for your business.', M, fy + 14, { bold: true, size: 10 });
  text(seller.gstin ? 'Payment received through Razorpay.' : 'Payment received through Razorpay. This is a computer-generated invoice and needs no signature.', M, fy, { size: 8.5, color: MUTED });
  text(`Questions? ${seller.phone} · ${seller.email}`.replace('·', '-'), M, fy - 13, { size: 8.5, color: MUTED });

  return doc.save();
}

export async function downloadInvoice(inv, seller) {
  const bytes = await invoicePdf(inv, seller);
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `Avora-Brands-Invoice-${inv.number}.pdf` });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
