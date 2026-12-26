// Used until live rates arrive, and whenever the rate APIs cannot be reached (rupees per gram).
// Approximate Indian rates as of December 2026 (after the May 2026 duty hike). Update them occasionally.
export const FALLBACK_RATES = {
  gold24k: 12620,
  gold22k: 11560,
  gold18k: 9465,
  roseGold18k: 9541,
  silver999: 160,
  silver925: 148,
  diamondPerCarat: null,
  source: 'fallback',
  updatedAt: null,
};

export const TROY_OUNCE_GRAMS = 31.1034768;
export const PURITY = { gold22k: 0.916, gold18k: 0.75, silver925: 0.925 };
export const ROSE_GOLD_FACTOR = 1.008; // rose gold is sold at a slight premium to plain 18K
