import express from 'express';
import Razorpay from 'razorpay';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { computeAmount, verifySignature, verifyWebhook } from './lib.js';

dotenv.config();
const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET, PORT = 5000 } = process.env;

const razorpay =
  RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET
    ? new Razorpay({ key_id: RAZORPAY_KEY_ID, key_secret: RAZORPAY_KEY_SECRET })
    : null;

// Demo store. In production keep orders in a database.
const orders = new Map();

const app = express();

// Webhook first: it needs the raw body to check the signature.
app.post('/api/razorpay/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  if (!verifyWebhook(req.body, req.headers['x-razorpay-signature'], RAZORPAY_WEBHOOK_SECRET)) {
    return res.status(400).json({ error: 'Invalid signature' });
  }
  const event = JSON.parse(req.body.toString('utf8'));
  const orderId = event.payload?.payment?.entity?.order_id || event.payload?.order?.entity?.id;
  if (['payment.captured', 'order.paid'].includes(event.event) && orders.has(orderId)) {
    orders.get(orderId).status = 'paid';
    console.log(`Webhook: order ${orderId} paid`);
  }
  return res.json({ ok: true });
});

app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true, razorpayConfigured: Boolean(razorpay) }));

// 1) Create a Razorpay order for the cart.
app.post('/api/orders', async (req, res) => {
  if (!razorpay) {
    return res.status(503).json({ error: 'Payments are not set up yet. Add the Razorpay keys to the server .env file.' });
  }
  const { items, customer = {} } = req.body || {};
  const calc = computeAmount(items);
  if (!calc.ok) return res.status(400).json({ error: calc.error });

  try {
    const order = await razorpay.orders.create({
      amount: calc.amountPaise,
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
      notes: { customer_email: String(customer.email || '').slice(0, 100), customer_name: String(customer.name || '').slice(0, 100) },
    });
    orders.set(order.id, { amountPaise: calc.amountPaise, lines: calc.lines, customer, status: 'created' });
    return res.json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId: RAZORPAY_KEY_ID });
  } catch (err) {
    console.error('Razorpay order error:', err?.error || err);
    return res.status(502).json({ error: 'Could not start the payment. Please try again.' });
  }
});

// 2) Verify the signature Checkout returns after payment.
app.post('/api/orders/verify', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  const order = orders.get(razorpay_order_id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (!verifySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature, RAZORPAY_KEY_SECRET)) {
    return res.status(400).json({ verified: false, error: 'Payment could not be verified.' });
  }
  order.status = 'paid';
  order.paymentId = razorpay_payment_id;
  return res.json({ verified: true, orderId: razorpay_order_id, paymentId: razorpay_payment_id, amount: order.amountPaise / 100 });
});

// Serve the built site when it exists (production).
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.use((req, res, next) => (req.method === 'GET' && !req.path.startsWith('/api') ? res.sendFile(path.join(dist, 'index.html')) : next()));
}

app.listen(PORT, () => console.log(`API on http://localhost:${PORT}  (Razorpay ${razorpay ? 'configured' : 'NOT configured'})`));
