import { useSyncExternalStore } from 'react';
import { PRODUCTS } from '@/data/products';

// Admin-managed product list kept in localStorage. The active products are copied into PRODUCTS
// (the same array the storefront reads), so admin changes show on the store after navigating.
const KEY = 'aurum-admin-products';
const ORIGINAL = PRODUCTS.map((p) => ({ ...p })); // untouched copy of the shipped catalog
const seed = () => ORIGINAL.map((p) => ({ ...p, active: true, stock: 25 }));
const FULL = 'Browser storage is full. Remove some images or products and try again.';
const LAST = 'The store needs at least one active product.';

let items = null;
const listeners = new Set();

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (Array.isArray(parsed) && parsed.length) return parsed;
  } catch { /* ignore */ }
  return seed();
}

const syncStorefront = () => {
  PRODUCTS.length = 0;
  PRODUCTS.push(...items.filter((p) => p.active));
};

// Saves to storage first; if the browser refuses (full), nothing changes.
function commit(next) {
  if (!next.some((p) => p.active)) return { ok: false, error: LAST };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return { ok: false, error: FULL };
  }
  items = next;
  syncStorefront();
  listeners.forEach((l) => l());
  return { ok: true };
}

export function initProductStore() {
  if (items) return;
  items = load();
  if (!items.some((p) => p.active)) items = seed();
  syncStorefront();
}

export const getAdminProducts = () => items || seed();
export const useAdminProducts = () =>
  useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb); }, getAdminProducts);

export const saveProduct = (product) =>
  commit(items.some((p) => p.id === product.id) ? items.map((p) => (p.id === product.id ? product : p)) : [product, ...items]);
export const toggleActive = (id, active) => commit(items.map((p) => (p.id === id ? { ...p, active } : p)));
export const deleteProduct = (id) => commit(items.filter((p) => p.id !== id));
export const resetProducts = () => commit(seed());
