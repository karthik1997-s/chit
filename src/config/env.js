const num = (value, fallback) => {
  const n = Number(value);
  return value !== undefined && value !== '' && Number.isFinite(n) ? n : fallback;
};

const e = import.meta.env;

export const env = {
  shopGold22k: num(e.VITE_GOLD_22K_RATE, 0),
  shopSilver: num(e.VITE_SILVER_RATE, 0),
  nebulaApiKey: e.VITE_NEBULA_API_KEY || '',
  nebulaCity: e.VITE_NEBULA_CITY || 'Madurai',
  diamondPerCarat: num(e.VITE_DIAMOND_RATE_PER_CARAT, 0),
  ratesRefreshMs: num(e.VITE_RATES_REFRESH_MS, 6 * 60 * 60 * 1000),
};
