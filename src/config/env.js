const num = (value, fallback) => {
  const n = Number(value);
  return value !== undefined && value !== '' && Number.isFinite(n) ? n : fallback;
};

const e = import.meta.env;

export const env = {
  razorpayKey: e.VITE_RAZORPAY_KEY_ID || '',
  goldApiUrl: e.VITE_GOLD_API_URL || 'https://api.gold-api.com',
  fxApiUrl: e.VITE_FX_API_URL || 'https://api.frankfurter.dev',
  importDutyPct: num(e.VITE_METAL_IMPORT_DUTY_PCT, 15),
  premiumPct: num(e.VITE_METAL_PREMIUM_PCT, 0),
  diamondPerCarat: num(e.VITE_DIAMOND_RATE_PER_CARAT, 0),
  adminEmail: e.VITE_ADMIN_EMAIL || '',
  adminPassword: e.VITE_ADMIN_PASSWORD || '',
  ratesRefreshMs: num(e.VITE_RATES_REFRESH_MS, 60000),
};
