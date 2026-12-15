import React from 'react';
import { TLink } from '@/components/ui/Curtain';
import { SHOP } from '@/config/shop';

const rooms = [
  { title: 'The ring niches', text: 'Tall arched niches with warm lights hold rings and pendants, each on its own shelf so the stones catch the light.', src: '/images/shop-1.jpg', alt: 'Showroom wall with tall arched niches and a gold-lit mirror' },
  { title: 'The necklace wall', text: 'Rose-coloured busts show how a necklace sits. Ask and we will bring any piece to the counter to try on.', src: '/images/shop-2.jpg', alt: 'Wall of arched shelves with necklaces on rosewood busts' },
];

export default function ShowroomPage() {
  return (
    <div className="bg-mint pb-24 pt-40 text-ink">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <h1 className="max-w-4xl text-6xl leading-[0.98] sm:text-8xl">A showroom built for looking slowly.</h1>
        <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-ink/70">
          {SHOP.name} was designed around the way families actually buy jewellery: together, over a counter, with time. Warm pearl walls, brass trims and arched niches keep the focus on the metal and the stones.
        </p>
      </div>

      <div className="mx-auto mt-20 max-w-[1360px] space-y-24 px-5 sm:px-8">
        {rooms.map((r, i) => (
          <section key={r.title} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${i % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
            <div className="overflow-hidden rounded-[14px] shadow-[0_30px_80px_-30px_rgba(14,19,38,0.5)]">
              <img src={r.src} alt={r.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            </div>
            <div>
              <h2 className="text-5xl leading-none sm:text-6xl">{r.title}</h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-ink/70">{r.text}</p>
            </div>
          </section>
        ))}
      </div>

      <div className="mx-auto mt-28 grid max-w-[1360px] gap-10 px-5 sm:px-8 md:grid-cols-3">
        {[
          ['Hallmarked', 'Gold carries the BIS hallmark with HUID, so you can verify every piece.'],
          ['Tried on first', 'Nothing is shown behind glass only. Sit down and try each piece.'],
          ['Clear pricing', 'Weight, purity, making charge and GST are shown before you decide.'],
        ].map(([t, d]) => (
          <div key={t} className="border-t border-brass/50 pt-6">
            <h3 className="text-3xl">{t}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-24 text-center">
        <TLink to="/visit" className="inline-block rounded-full bg-steel px-8 py-4 text-sm text-pearl transition hover:bg-steelDeep">Plan your visit</TLink>
      </div>
    </div>
  );
}
