import { fetchSpotUsd, fetchUsdInr } from '@/api/ratesApi';
import { env } from '@/config/env';
import { PURITY, ROSE_GOLD_FACTOR, TROY_OUNCE_GRAMS } from '@/config/rates';
import { setCurrentRates } from '@/utils/pricing';

// Turns world spot prices (USD per ounce) into Indian retail rates (rupees per gram).
export function toRupeePerGram(usdPerOunce, usdInr) {
  const uplift = (1 + env.importDutyPct / 100) * (1 + env.premiumPct / 100);
  return (usdPerOunce / TROY_OUNCE_GRAMS) * usdInr * uplift;
}

export async function getLiveRates() {
  const [xau, xag, usdInr] = await Promise.all([fetchSpotUsd('XAU'), fetchSpotUsd('XAG'), fetchUsdInr()]);
  const gold24k = toRupeePerGram(xau, usdInr);
  const silver999 = toRupeePerGram(xag, usdInr);
  const r = Math.round;

  const rates = {
    gold24k: r(gold24k),
    gold22k: r(gold24k * PURITY.gold22k),
    gold18k: r(gold24k * PURITY.gold18k),
    roseGold18k: r(gold24k * PURITY.gold18k * ROSE_GOLD_FACTOR),
    silver999: r(silver999),
    silver925: r(silver999 * PURITY.silver925),
    // No free live diamond feed exists, so this is the store's own rate from .env (or hidden).
    diamondPerCarat: env.diamondPerCarat > 0 ? env.diamondPerCarat : null,
    usdInr,
    source: 'live',
    updatedAt: Date.now(),
  };
  setCurrentRates(rates); // product prices follow the live rates
  return rates;
}
