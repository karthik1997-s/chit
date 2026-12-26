import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { TLink } from '@/components/ui/Curtain';
import PieceCard from '@/components/ui/PieceCard';
import { PRODUCTS } from '@/data/products';
import { COLLECTIONS } from '@/data/collections';
import { calculatePrice } from '@/utils/pricing';
import { useRates } from '@/hooks/useRates';

export default function CollectionsPage() {
  const [params] = useSearchParams();
  const active = params.get('category') || '';
  useRates();
  const [sub, purity, weight, price, offers] = ['sub', 'purity', 'weight', 'price', 'offers'].map((k) => params.get(k));
  const [min, max] = (price || '-').split('-').map(Number);
  const list = PRODUCTS.filter((p) => {
    const cost = calculatePrice(p).finalPrice;
    return (!active || p.category === active) && (!sub || p.subCategory === sub) && (!purity || p.purity === purity)
      && (!weight || p.weightGrams === Number(weight)) && (!offers || p.isDeal) && (!price || (cost >= min && (!max || cost < max)));
  });
  const chip = (on) => `rounded-full border px-5 py-2 text-sm transition ${on ? 'border-steel bg-steel text-pearl' : 'border-steel/40 text-ink/80 hover:border-steel'}`;

  return (
    <div className="bg-pearl px-5 pb-28 pt-40 sm:px-8">
      <div className="mx-auto max-w-[1360px]">
        <h1 className="text-6xl leading-none text-ink sm:text-8xl">{sub || (offers ? 'Offers' : active || 'All collections')}</h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink/65">
          These pieces are on display at the showroom. Open one to see its weight, purity and today's indicative value, then ask us to keep it aside for you.
        </p>
        <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filter by collection">
          <TLink to="/collections" className={chip(!active)}>All</TLink>
          {COLLECTIONS.map((c) => (
            <TLink key={c.slug} to={`/collections?category=${encodeURIComponent(c.slug)}`} className={chip(active === c.slug)}>{c.label}</TLink>
          ))}
        </div>
        {list.length ? (
          <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-4">
            {list.map((p) => <PieceCard key={p.id} p={p} />)}
          </div>
        ) : (
          <p className="mt-20 text-ink/60">Nothing in this collection is listed online yet. Visit the showroom to see what is on the counters.</p>
        )}
      </div>
    </div>
  );
}
