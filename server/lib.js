import crypto from 'node:crypto';
import { PRODUCTS, calculatePrice } from '../src/data/catalog.js';

// The server prices the cart itself from the catalog, so the browser cannot change the amount.
export function computeAmount(items) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return { ok: false, error: 'Your cart is empty or invalid.' };
  }
  let total = 0;
  const lines = [];
  for (const it of items) {
    const product = PRODUCTS.find((p) => p.id === it.productId);
    const qty = Number(it.quantity);
    if (!product || !Number.isInteger(qty) || qty < 1 || qty > 20) {
      return { ok: false, error: 'One of the cart items is invalid.' };
    }
    const purityOk = !it.purity || it.purity === product.purity || product.availablePurities?.includes(it.purity);
    const weightOk = !it.weight || it.weight === product.weightGrams || product.availableWeights?.includes(it.weight);
    if (!purityOk || !weightOk) return { ok: false, error: 'One of the cart items has an invalid option.' };
    const price = calculatePrice(product, it.purity, it.weight);
    total += price.finalPrice * qty;
    lines.push({ productId: product.id, purity: price.purity, weight: price.weight, quantity: qty, unitPrice: price.finalPrice });
  }
  return { ok: true, total, amountPaise: Math.round(total * 100), lines };
}

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a || ''));
  const y = Buffer.from(String(b || ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// HMAC-SHA256 of "order_id|payment_id" with the key secret, as in Razorpay's docs.
export function verifySignature(orderId, paymentId, signature, secret) {
  if (!orderId || !paymentId || !signature || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  return safeEqual(expected, signature);
}

// Webhook signature: HMAC-SHA256 of the raw request body with the webhook secret.
export function verifyWebhook(rawBody, signature, secret) {
  if (!rawBody || !signature || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  return safeEqual(expected, signature);
}
