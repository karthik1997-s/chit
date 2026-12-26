import React from 'react';
import { TLink } from '@/components/ui/Curtain';
import { PRODUCTS } from '@/data/products';

export const MENU = ['Gold', 'Diamond', 'Silver', 'Rose Gold', 'Coins', 'Offers'];
export const link = (params) => `/collections?${new URLSearchParams(params)}`;
const uniq = (list, key) => [...new Set(list.map((p) => p[key]))];
const PRICES = [['Under ₹25,000', '0-25000'], ['₹25,000 to ₹50,000', '25000-50000'], ['₹50,000 to ₹1 lakh', '50000-100000'], ['Above ₹1 lakh', '100000-']];

// Columns are built from the products, so the menu never links to an empty page.
export function columns(name) {
  const items = PRODUCTS.filter((p) => (name === 'Offers' ? p.isDeal : p.category === name));
  const base = name === 'Offers' ? { offers: '1' } : { category: name };
  if (name === 'Coins') {
    return uniq(items, 'purity').map((purity) => ({
      title: `${purity} coins`,
      links: uniq(items.filter((p) => p.purity === purity), 'weightGrams').sort((a, b) => a - b)
        .map((w) => ({ label: `${w} g`, to: link({ ...base, purity, weight: w }) })),
    }));
  }
  return [
    { title: 'By category', links: uniq(items, 'subCategory').map((sub) => ({ label: sub, to: link({ ...base, sub }), image: items.find((p) => p.subCategory === sub).image })) },
    { title: 'By purity', links: uniq(items, 'purity').map((purity) => ({ label: purity, to: link({ ...base, purity }) })) },
    { title: 'By price', links: PRICES.map(([label, price]) => ({ label, to: link({ ...base, price }) })) },
  ];
}

export default function MegaMenu({ name, onPick }) {
  const image = PRODUCTS.find((p) => (name === 'Offers' ? p.isDeal : p.category === name))?.image;
  return (
    <div className="absolute inset-x-0 top-full border-t border-velvet/10 bg-white text-velvet shadow-xl">
      <div className="mx-auto flex max-w-[1240px] gap-10 px-8 py-8">
        {columns(name).map((c) => (
          <div key={c.title} className="min-w-[180px]">
            <p className="mb-4 font-semibold">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.label}>
                  <TLink to={l.to} onClick={onPick} className="flex items-center gap-3 text-sm hover:underline">
                    {l.image && <img src={l.image} alt="" className="h-11 w-11 rounded object-cover" />}{l.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <img src={image} alt="" className="ml-auto h-64 w-72 rounded-xl object-cover" />
      </div>
    </div>
  );
}
