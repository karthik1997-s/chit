import { fetchMetal } from '@/api/ratesApi';
import { perGram } from '@/services/nebulaParser';
import { env } from '@/config/env';
import { PURITY, ROSE_GOLD_FACTOR } from '@/config/rates';
import { setCurrentRates } from '@/utils/pricing';

const build = (gold24k, gold22k, silver999, source) => {
  const r = Math.round;
  const rates = {
    gold24k: r(gold24k),
    gold22k: r(gold22k),
    gold18k: r(gold24k * PURITY.gold18k),
    roseGold18k: r(gold24k * PURITY.gold18k * ROSE_GOLD_FACTOR),
    silver999: r(silver999),
    silver925: r(silver999 * PURITY.silver925),
    diamondPerCarat: env.diamondPerCarat > 0 ? env.diamondPerCarat : null,
    source,
    updatedAt: Date.now(),
  };
  setCurrentRates(rates); // product prices follow the live rates
  return rates;
};

export async function getLiveRates() {
  if (env.shopGold22k > 0 && env.shopSilver > 0) {
    return build(env.shopGold22k / PURITY.gold22k, env.shopGold22k, env.shopSilver, 'Shop');
  }
  const [gold, silver] = await Promise.all([fetchMetal('gold'), fetchMetal('silver')]);
  const gold22k = perGram(gold, '22', 5000, 40000);
  return build(gold22k / PURITY.gold22k, gold22k, perGram(silver, '', 50, 1000), 'Nebula Metals');
}
