import { PRODUCTS } from '@/data/products';

export const COLLECTIONS = [
  { slug: 'Gold', label: 'Gold', note: '22K and 18K, BIS hallmarked', image: '/images/piece-17.jpg' },
  { slug: 'Diamond', label: 'Diamond', note: 'Certified natural solitaires', image: '/images/piece-18.jpg' },
  { slug: 'Rose Gold', label: 'Rose Gold', note: '18K, high polish', image: '/images/piece-16.jpg' },
  { slug: 'Silver', label: 'Silver', note: 'Chettinad and sterling', image: '/images/piece-9.jpg' },
  { slug: 'Coins', label: 'Coins', note: 'Sealed 22K, 1 g to 10 g', image: '/images/piece-11.jpg' },
].map((c) => ({ ...c, count: PRODUCTS.filter((p) => p.category === c.slug).length }));
