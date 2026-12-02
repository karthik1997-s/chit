import { FALLBACK_RATES } from '@/config/rates';

// Latest rates used by calculatePrice. The live-rates query updates this through setCurrentRates.
let current = FALLBACK_RATES;
export const setCurrentRates = (rates) => {
  current = rates;
};
export const getCurrentRates = () => current;

export function calculatePrice(product, overridePurity, overrideWeight) {
  const purity = overridePurity || product.purity;
  const weight = overrideWeight || product.weightGrams;

  let ratePerGram = current.gold22k;
  if (product.category === 'Rose Gold') ratePerGram = current.roseGold18k;
  else if (product.category === 'Silver') ratePerGram = current.silver925;
  else if (purity === '18K') ratePerGram = current.gold18k;

  const metalValue = Math.round(ratePerGram * weight);
  const stoneValue = product.stoneValue || 0;
  const makingCharge = Math.round((metalValue * product.makingChargePct) / 100);
  const subTotal = metalValue + stoneValue + makingCharge;
  const gst = Math.round(subTotal * 0.03);
  const finalPrice = subTotal + gst;
  const mrpPrice = Math.round(finalPrice * (1 + (product.discountPct || 8) / 100));

  return {
    purity,
    weight,
    ratePerGram,
    metalValue,
    stoneValue,
    makingCharge,
    gst,
    finalPrice,
    mrpPrice,
  };
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
