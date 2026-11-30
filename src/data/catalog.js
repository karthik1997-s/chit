export const BULLION_RATES = {
  gold22k: 7180,
  gold18k: 5875,
  silver925: 98,
  roseGold18k: 5920,
};

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
const L = (label, category, subCategory = '', extra = {}) => ({
  label,
  query: { category, subCategory, ...extra },
});
const types = (category, names) => names.map((n) => L(n, category, n));

export const HEADER_NAV = [
  { id: 'home', label: 'Home', to: '/' },
  {
    id: 'gold',
    label: 'Gold',
    category: 'Gold',
    feature: { title: 'Temple filigree in 22K', text: 'BIS 916 hallmarked, HUID on every piece', image: img('photo-1605100804763-247f67b3557e') },
    subGroups: [
      { heading: 'Hands', links: [...types('Gold', ['Rings', 'Bangles', 'Bracelets'])] },
      { heading: 'Neck', links: types('Gold', ['Necklaces', 'Chains', 'Pendants', 'Mangalsutra']) },
      { heading: 'Ears and nose', links: types('Gold', ['Earrings', 'Jhumkas', 'Studs', 'Nose Pins']) },
      {
        heading: 'By purity',
        links: [
          L('22K gold rings', 'Gold', 'Rings', { purity: '22K' }),
          L('18K gold rings', 'Gold', 'Rings', { purity: '18K' }),
          L('All 22K gold', 'Gold', '', { purity: '22K' }),
          L('All 18K gold', 'Gold', '', { purity: '18K' }),
        ],
      },
    ],
  },
  {
    id: 'diamond',
    label: 'Diamond',
    category: 'Diamond',
    feature: { title: 'IGI-certified solitaires', text: 'Natural diamonds set in hallmarked gold', image: img('photo-1603561591411-07134e71a2a9') },
    subGroups: [
      { heading: 'By type', links: types('Diamond', ['Rings', 'Earrings', 'Pendants', 'Necklaces', 'Bracelets', 'Bangles']) },
      {
        heading: 'By gold purity',
        links: [
          L('18K diamond rings', 'Diamond', 'Rings', { purity: '18K' }),
          L('22K diamond rings', 'Diamond', 'Rings', { purity: '22K' }),
          L('All 18K diamond', 'Diamond', '', { purity: '18K' }),
          L('All 22K diamond', 'Diamond', '', { purity: '22K' }),
        ],
      },
    ],
  },
  {
    id: 'silver',
    label: 'Silver',
    category: 'Silver',
    feature: { title: 'Chettinad silver', text: 'Hand-finished in the Karaikudi tradition', image: img('photo-1617038220319-276d3cfab638') },
    subGroups: [
      { heading: 'Collections', links: [L('Chettinad Silver', 'Silver', 'Chettinad Silver'), L('Other Silvers', 'Silver', 'Other Silvers')] },
      { heading: 'Jewellery', links: types('Silver', ['Anklets', 'Bracelets', 'Chains', 'Earrings', 'Toe Rings']) },
      { heading: 'Pooja and gifting', links: types('Silver', ['Pooja Items', 'Lamps', 'Bowls', 'Gift Sets']) },
    ],
  },
  {
    id: 'rose-gold',
    label: 'Rose Gold',
    category: 'Rose Gold',
    feature: { title: '18K rose gold', text: 'High-luster polish, BIS 750 hallmarked', image: img('photo-1602751584552-8ba73aad10e1') },
    subGroups: [
      { heading: 'By type', links: types('Rose Gold', ['Rings', 'Earrings', 'Pendants', 'Bracelets', 'Necklaces']) },
      { heading: 'By purity', links: [L('18K rose gold rings', 'Rose Gold', 'Rings', { purity: '18K' }), L('All 18K rose gold', 'Rose Gold', '', { purity: '18K' })] },
    ],
  },
  {
    id: 'coins',
    label: 'Coins',
    category: 'Coins',
    feature: { title: '22K gold coins', text: 'Sealed 916 coins from 1 g to 10 g', image: img('photo-1610375461246-83df859d849d') },
    subGroups: [
      {
        heading: '22K by weight',
        links: [1, 4, 8, 10].map((g) => ({
          label: `${g} gram coin`,
          query: { category: 'Coins', subCategory: '', purity: '22K', weightGrams: g },
        })),
      },
      { heading: 'By design', links: [L('Lakshmi coins', 'Coins', 'Lakshmi'), L('Ganesha coins', 'Coins', 'Ganesha')] },
    ],
  },
  {
    id: 'chit',
    label: 'Chit',
    to: '/chit',
    feature: { title: 'Pay 10, get the 11th free', text: 'Save in gold every month with the Swarna chit', image: img('photo-1610375461246-83df859d849d') },
    subGroups: [
      {
        heading: 'Swarna gold chit',
        links: [
          { label: 'Join the 10+1 plan', to: '/chit' },
          { label: 'Maturity calculator', to: '/chit' },
        ],
      },
      { heading: 'Know the rules', links: [{ label: 'Chit terms and conditions', policy: 'chit-terms' }] },
    ],
  },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'contacts', label: 'Contacts', to: '/contacts' },
];

export const PRODUCTS = [
  {
    id: 'gold-ring-22k-01',
    sku: 'AC-GLD-2201',
    name: 'Kaveri Temple Nakshi 22K Gold Ring',
    category: 'Gold',
    subCategory: 'Rings',
    purity: '22K',
    availablePurities: ['22K', '18K'],
    weightGrams: 4.5,
    makingChargePct: 10,
    rating: 4.9,
    soldCount: 652,
    badge: 'Just in',
    isDeal: true,
    discountPct: 12,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
    ],
    description: 'Handcrafted South Indian temple filigree ring in BIS 916 Hallmarked 22K gold with HUID.',
  },
  {
    id: 'gold-ring-18k-02',
    sku: 'AC-GLD-1802',
    name: 'Madurai Lotus 18K Gold Everyday Ring',
    category: 'Gold',
    subCategory: 'Rings',
    purity: '18K',
    availablePurities: ['22K', '18K'],
    weightGrams: 3.2,
    makingChargePct: 9,
    rating: 4.8,
    soldCount: 412,
    badge: 'Trending',
    isDeal: true,
    discountPct: 10,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
    ],
    description: 'Clean satin-finish 18K BIS 750 gold ring crafted for daily comfort.',
  },
  {
    id: 'dia-ring-18k-01',
    sku: 'AC-DIA-1801',
    name: 'Celestial Solitaire VVS-EF Diamond Ring (18K)',
    category: 'Diamond',
    subCategory: 'Rings',
    purity: '18K',
    availablePurities: ['18K', '22K'],
    weightGrams: 3.8,
    stoneValue: 28500,
    makingChargePct: 12,
    rating: 5.0,
    soldCount: 901,
    badge: 'Just in',
    isDeal: true,
    discountPct: 15,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=900&q=85',
    ],
    description: 'IGI-certified natural solitaire diamond ring set in hallmarked gold.',
  },
  {
    id: 'dia-ring-22k-02',
    sku: 'AC-DIA-2202',
    name: 'Heritage Cluster Diamond Ring (22K)',
    category: 'Diamond',
    subCategory: 'Rings',
    purity: '22K',
    availablePurities: ['22K', '18K'],
    weightGrams: 5.1,
    stoneValue: 34000,
    makingChargePct: 14,
    rating: 4.9,
    soldCount: 318,
    badge: 'Heirloom',
    isDeal: false,
    discountPct: 8,
    image: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=85',
    ],
    description: 'Traditional South Indian diamond ring crafted in 22K 916 gold.',
  },
  {
    id: 'slv-chettinad-01',
    sku: 'AC-SLV-9251',
    name: 'Chettinad Antique Silver Ceremonial Bowl & Lamp',
    category: 'Silver',
    subCategory: 'Chettinad Silver',
    purity: '92.5 Silver',
    weightGrams: 185,
    makingChargePct: 15,
    rating: 4.9,
    soldCount: 516,
    badge: 'Chettinad',
    isDeal: true,
    discountPct: 10,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
    ],
    description: 'Hand-finished Chettinad silver collection celebrating Karaikudi heritage.',
  },
  {
    id: 'slv-other-02',
    sku: 'AC-SLV-9252',
    name: '92.5 Sterling Silver Filigree Anklet Set',
    category: 'Silver',
    subCategory: 'Other Silvers',
    purity: '92.5 Silver',
    weightGrams: 42,
    makingChargePct: 12,
    rating: 4.8,
    soldCount: 740,
    badge: 'Just in',
    isDeal: false,
    discountPct: 8,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
    ],
    description: 'Tarnish-resistant 92.5 sterling silver ornaments for festive and daily wear.',
  },
  {
    id: 'rg-ring-18k-01',
    sku: 'AC-RGD-1801',
    name: 'Blush Petal 18K Rose Gold Infinity Ring',
    category: 'Rose Gold',
    subCategory: 'Rings',
    purity: '18K',
    availablePurities: ['18K'],
    weightGrams: 3.4,
    makingChargePct: 11,
    rating: 4.9,
    soldCount: 489,
    badge: 'Just in',
    isDeal: true,
    discountPct: 14,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=85',
    ],
    description: 'Modern 18K BIS 750 rose gold ring with high-luster polish.',
  },
  {
    id: 'coin-22k-1g',
    sku: 'AC-CON-2201',
    name: 'Lakshmi Embossed 22K Gold Coin — 1 Gram',
    category: 'Coins',
    subCategory: '22K Coins',
    purity: '22K',
    weightGrams: 1,
    availableWeights: [1, 4, 8, 10],
    makingChargePct: 4,
    rating: 5.0,
    soldCount: 1840,
    badge: '22K Bullion',
    isDeal: false,
    discountPct: 3,
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=900&q=85',
    ],
    description: 'Sealed 22K 916 gold coin available in 1g, 4g, 8g, and 10g denominations.',
  },
];

export function calculatePrice(product, overridePurity, overrideWeight) {
  const purity = overridePurity || product.purity;
  const weight = overrideWeight || product.weightGrams;

  let ratePerGram = BULLION_RATES.gold22k;
  if (product.category === 'Rose Gold') ratePerGram = BULLION_RATES.roseGold18k;
  else if (product.category === 'Silver') ratePerGram = BULLION_RATES.silver925;
  else if (purity === '18K') ratePerGram = BULLION_RATES.gold18k;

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
