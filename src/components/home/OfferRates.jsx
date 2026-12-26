import React from 'react';
import { motion } from 'framer-motion';
import CountUp from '@/components/motion/CountUp';
import Animation from '@/components/ui/Animation';
import sparkle from '@/assets/lottie/sparkle.json';
import { TLink } from '@/components/ui/Curtain';
import { PRODUCTS } from '@/data/products';
import { useRates } from '@/hooks/useRates';
import { calculatePrice, formatINR } from '@/utils/pricing';

export default function OfferRates() {
  const { rates, updatedAt } = useRates();
  const deals = PRODUCTS.filter((p) => p.isDeal).sort((a, b) => b.discountPct - a.discountPct).slice(0, 4);
  const board = [['24K gold', rates.gold24k], ['22K gold', rates.gold22k], ['18K gold', rates.gold18k], ['Silver', rates.silver999]];
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8" aria-labelledby="offers-h">
      <div className="flex items-center gap-3"><h2 id="offers-h" className="text-4xl text-velvet">Today's rates and offers</h2><Animation data={sparkle} /></div>
      <div className="mt-2 text-sm text-ink/60">{updatedAt ? `${rates.source} rates, checked ${new Date(updatedAt).toLocaleTimeString('en-IN')}` : 'Last saved board rates'}</div>
      <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {board.map(([label, v]) => <div key={label} className="rounded-2xl bg-[#5A0F1F] p-5 text-white"><dt className="text-sm text-white/70">{label}, per gram</dt><dd className="text-3xl tabular-nums"><CountUp value={v} format={formatINR} /></dd></div>)}
      </dl>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {deals.map((p) => {
          const price = calculatePrice(p);
          return (
            <motion.div key={p.id} whileHover={{ y: -8 }} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <TLink to={`/piece/${p.id}`} className="group block rounded-2xl bg-white p-3">
              <span className="block overflow-hidden rounded-xl"><img src={p.image} alt="" loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110" /></span>
              <span className="mt-3 inline-block rounded bg-velvet px-2 py-0.5 text-xs text-white">On offer</span>
              <span className="mt-1 block text-sm">{p.name}</span>
              <span className="block">{formatINR(price.finalPrice)} <s className="text-sm text-ink/45">{formatINR(price.mrpPrice)}</s></span>
            </TLink>
            </motion.div>
          );
        })}
      </div>
      <TLink to="/collections?offers=1" className="ulink mt-6 inline-block text-velvet">See all offers</TLink>
    </section>
  );
}
