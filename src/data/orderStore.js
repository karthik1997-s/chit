import { useMemo, useSyncExternalStore } from 'react';
import { PRODUCTS } from '@/data/products';
import { calculatePrice } from '@/utils/pricing';

const KEY = 'aurum-orders';
const listeners = new Set();

const load = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};
let orders = load();

export function saveOrder(order) {
  orders = [order, ...orders];
  try { localStorage.setItem(KEY, JSON.stringify(orders)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

export function clearOrders() {
  orders = [];
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

// Labelled sample orders so the dashboard is not empty before the first real order.
function buildSample() {
  const names = ['Sample customer A', 'Sample customer B', 'Sample customer C', 'Sample customer D'];
  const statuses = ['Delivered', 'Completed', 'Processing', 'Delivered', 'Completed', 'Delivered'];
  return Array.from({ length: 14 }, (_, i) => {
    const p = PRODUCTS[i % PRODUCTS.length];
    const qty = (i % 3) + 1 > 2 ? 2 : 1;
    return {
      id: `#S${String(1000 + i * 7)}`,
      date: new Date(Date.now() - i * 11 * 86400000).toISOString(),
      customer: names[i % names.length],
      product: p.name,
      qty,
      amount: calculatePrice(p).finalPrice * qty,
      payment: i % 2 ? 'Razorpay' : 'UPI',
      status: statuses[i % statuses.length],
      sample: true,
    };
  });
}

export const useRealOrderCount = () =>
  useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb); }, () => orders.length);

export function useOrders() {
  const real = useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb); }, () => orders);
  const sample = useMemo(buildSample, []);
  return real.length ? { orders: real, isSample: false } : { orders: sample, isSample: true };
}
