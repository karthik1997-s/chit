import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TLink } from '@/components/ui/Curtain';
import { PRODUCTS } from '@/data/products';

const best = Math.max(0, ...PRODUCTS.filter((p) => p.isDeal).map((p) => p.discountPct || 0));
const OFFERS = [
  [`Up to ${best}% off on selected pieces`, '/collections?offers=1'],
  ['Gold chit: pay 10 months, we add the 11th', '/chit'],
];

export default function HeroOffers() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const still = useReducedMotion();
  useEffect(() => {
    if (hold || still) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % OFFERS.length), 4000);
    return () => clearInterval(t);
  }, [hold, still]);
  const [label, to] = OFFERS[i];
  return (
    <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} className="mb-5 h-12 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div key={label} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}>
          <TLink to={to} className="inline-flex rounded-full bg-[#F4E0AA] px-5 py-2.5 text-sm font-semibold text-[#5A0F1F]">{label}</TLink>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
