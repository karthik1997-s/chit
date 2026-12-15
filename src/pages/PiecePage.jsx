import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MessageCircle, Phone, ArrowLeft, BadgeCheck } from 'lucide-react';
import { TLink } from '@/components/ui/Curtain';
import PieceCard from '@/components/ui/PieceCard';
import { PRODUCTS } from '@/data/products';
import { calculatePrice, formatINR } from '@/utils/pricing';
import { useRates } from '@/hooks/useRates';
import { SHOP, waLink } from '@/config/shop';

export default function PiecePage() {
  const { id } = useParams();
  const p = PRODUCTS.find((x) => x.id === id);
  const { rates } = useRates(); // keeps the price in step with today's rates
  const gallery = p ? [p.image, ...(p.gallery || []).filter((g) => g !== p.image)] : [];
  const [idx, setIdx] = useState(0);
  useEffect(() => setIdx(0), [id]);

  if (!p) {
    return (
      <div className="px-5 pb-32 pt-44 text-center">
        <h1 className="text-5xl text-ink">We could not find that piece.</h1>
        <TLink to="/collections" className="ulink mt-6 inline-block text-steel">Back to collections</TLink>
      </div>
    );
  }

  const price = calculatePrice(p);
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).concat(PRODUCTS.filter((x) => x.category !== p.category)).slice(0, 4);
  const specs = [
    ['Collection', `${p.category}, ${p.subCategory}`],
    ['Purity', p.purity],
    ['Weight', `${p.weightGrams} g`],
    ['Making charge', `${p.makingChargePct}%`],
    ['Product code', p.sku],
    ['Hallmark', p.category === 'Silver' ? '92.5 stamped' : 'BIS hallmark, HUID'],
  ];
  const ask = `Hello ${SHOP.name}, I would like to see "${p.name}" (${p.sku}) at the showroom. Please keep it aside for me.`;

  return (
    <div className="bg-pearl pb-24 pt-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <TLink to={`/collections?category=${encodeURIComponent(p.category)}`} className="ulink mb-8 inline-flex items-center gap-2 text-sm text-ink/70"><ArrowLeft className="h-4 w-4" />{p.category}</TLink>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <div className="arch relative mx-auto aspect-[4/5] max-w-[560px] overflow-hidden bg-sage ring-1 ring-steel/30" style={{ boxShadow: '0 0 120px rgba(91,115,137,0.18)' }}>
              <img key={gallery[idx]} src={gallery[idx]} alt={p.name} className="img-swap h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2" style={{ background: 'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(244,224,170,0.35), transparent 70%)', mixBlendMode: 'screen' }} />
            </div>
            {gallery.length > 1 && (
              <div className="mt-6 flex justify-center gap-3">
                {gallery.map((g, i) => (
                  <button key={g} type="button" onClick={() => setIdx(i)} aria-label={`View photo ${i + 1}`} aria-pressed={i === idx}
                    className={`h-16 w-14 overflow-hidden rounded-t-full ring-1 transition ${i === idx ? 'ring-steel' : 'opacity-60 ring-steel/30 hover:opacity-100'}`}>
                    <img src={g} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-32">
            <h1 className="text-5xl leading-[1.02] text-ink sm:text-6xl">{p.name}</h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink/70">{p.description}</p>

            <dl className="mt-10 divide-y divide-champagne/15 border-y border-steel/15 text-sm">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3.5"><dt className="text-ink/55">{k}</dt><dd className="text-right text-ink">{v}</dd></div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href={waLink(ask)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-steel px-7 py-3.5 text-sm font-medium text-pearl shadow-[0_10px_24px_-10px_rgba(91,115,137,.7)] transition hover:bg-steelDeep"><MessageCircle className="h-4 w-4" />Keep it aside for me</a>
              <a href={SHOP.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-steel/60 px-7 py-3.5 text-sm text-steel transition hover:bg-steel/10"><Phone className="h-4 w-4" />Call the showroom</a>
            </div>
          </div>
        </div>

        <section className="mt-28" aria-labelledby="rel-h">
          <h2 id="rel-h" className="mb-10 text-4xl text-ink sm:text-5xl">Also in the showroom</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-4">
            {related.map((r) => <PieceCard key={r.id} p={r} />)}
          </div>
        </section>
      </div>
    </div>
  );
}
