import { createClient, ApiError } from './client';
import { env } from '@/config/env';

const goldClient = createClient(env.goldApiUrl); // gold-api.com: free, no key
const fxClient = createClient(env.fxApiUrl); // frankfurter.dev: free, no key

// Reject nonsense values so a bad response never turns into bad prices.
const inRange = (value, min, max, label) => {
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) throw new ApiError(`Unexpected ${label} value from the rates service`);
  return n;
};

// USD per troy ounce.
export async function fetchSpotUsd(symbol) {
  const data = await goldClient.get(`/price/${symbol}`);
  const raw = data?.price ?? data?.priceUsd;
  return symbol === 'XAU' ? inRange(raw, 300, 50000, 'gold') : inRange(raw, 3, 2000, 'silver');
}

// Rupees per US dollar.
export async function fetchUsdInr() {
  const data = await fxClient.get('/v2/rate/usd/inr');
  return inRange(data?.rate ?? data?.rates?.INR, 30, 200, 'USD/INR');
}
