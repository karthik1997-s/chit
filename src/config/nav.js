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
