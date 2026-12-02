import { useSyncExternalStore } from 'react';
import { env } from '@/config/env';

// Front-end gate only: anyone who reads the built JavaScript can see these credentials.
// Real admin security needs a backend.
const KEY = 'aurum-admin-session';
const listeners = new Set();
const configured = Boolean(env.adminEmail && env.adminPassword);

export const adminDemoMode = !configured;
export const DEMO_CREDENTIALS = { email: 'admin@aurum.test', password: 'admin123' };
const creds = configured ? { email: env.adminEmail, password: env.adminPassword } : DEMO_CREDENTIALS;

const read = () => {
  try { return sessionStorage.getItem(KEY); } catch { return null; }
};

export function adminLogin(email, password) {
  if (email.trim().toLowerCase() !== creds.email.toLowerCase() || password !== creds.password) return false;
  try { sessionStorage.setItem(KEY, creds.email); } catch { /* ignore */ }
  listeners.forEach((l) => l());
  return true;
}

export function adminLogout() {
  try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

export const useAdminSession = () =>
  useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb); }, read);
