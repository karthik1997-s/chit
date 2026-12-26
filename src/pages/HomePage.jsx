import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Plus, Minus, Check } from 'lucide-react';
import { TLink } from '@/components/ui/Curtain';
import { SHOP, waLink } from '@/config/shop';
import { PRODUCTS } from '@/data/products';
import { COLLECTIONS } from '@/data/collections';
import { calculatePrice, formatINR } from '@/utils/pricing';
import { useRates } from '@/hooks/useRates';
import ScrollImage from '@/components/motion/ScrollImage';
import ScrollText from '@/components/motion/ScrollText';
import CountUp from '@/components/motion/CountUp';
import HeroOffers from '@/components/home/HeroOffers';
import OfferRates from '@/components/home/OfferRates';

const img = (n) => `/images/home/${n}.jpg`;
const wrap = 'mx-auto max-w-[1240px] px-5 sm:px-8';
const h2 = 'font-sans text-4xl font-semibold uppercase leading-[1.05] text-velvet sm:text-5xl';
const pill = 'inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm transition hover:opacity-85';
const tag = 'mb-4 inline-block rounded-full bg-velvet/10 px-4 py-1.5 text-xs text-velvet';
const STATS = [[PRODUCTS.length, 'Designs online'], [COLLECTIONS.length, 'Collections'], ['22K & 18K', 'Gold purities'], ['BIS', 'Hallmarked gold']];
const STYLES = [...new Map(PRODUCTS.map((p) => [p.subCategory, p])).values()].filter((p) => p.subCategory);
const PRICES = [['Under ₹25,000', 0, 25000], ['₹25,000 to ₹50,000', 25000, 50000], ['₹50,000 to ₹1 lakh', 50000, 100000], ['Above ₹1 lakh', 100000, Infinity]];
const TABS = [
  ['Featured pieces', () => true, null],
  ['Best sellers', () => true, (a, b) => b.soldCount - a.soldCount],
  ['New arrivals', (p) => p.badge === 'Just in', null],
  ['Under ₹25,000', (p) => calculatePrice(p).finalPrice < 25000, null],
];
const PLANS = [['Starter', 2000], ['Signature', 5000], ['Wedding', 10000]];
const FAQ = [
  ['Is the gold hallmarked?', 'Our gold is BIS hallmarked. Ask to see the HUID mark on your piece.'],
  ['How is the price worked out?', 'Metal weight at the current rate, plus stone value, making charge and 3% GST.'],
  ['How does the gold chit work?', 'Pay ten monthly instalments on time and Minestone adds the eleventh.'],
  ['Can I see a piece before buying?', 'Yes. Message us its name and we will keep it ready at the showroom.'],
];

export default function HomePage() {
  useRates();
  const [open, setOpen] = useState(0);
  const [filter, setFilter] = useState(null);
  const [tab, setTab] = useState(0);
  const shown = PRODUCTS.filter((p) => {
    if (!filter) return TABS[tab][1](p);
    if (filter.style) return p.subCategory === filter.style;
    const price = calculatePrice(p).finalPrice;
    return price >= filter.min && price < filter.max;
  });
  if (!filter && TABS[tab][2]) shown.sort(TABS[tab][2]);
  const pick = (next) => {
    setFilter(next);
    document.getElementById('pieces')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FCF5F3] text-ink">
      <section className="relative overflow-hidden bg-[#5A0F1F] pt-32 text-pearl">
        <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-32 text-center font-sans text-[18vw] font-bold leading-none text-pearl/10">JEWELLERY</p>
        <img src={img('initial-s')} alt="Hand holding a gold initial pendant" className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-30 [mask-image:linear-gradient(to_right,transparent,black_35%)] md:w-3/5 md:opacity-100" />
        <div className={`${wrap} relative flex min-h-[640px] flex-col justify-end pb-8`}>
          <HeroOffers />
          <h1 className="max-w-xl font-sans text-5xl font-semibold uppercase leading-[1.02] sm:text-7xl">Timeless pieces modern expression</h1>
          <p className="mt-5 max-w-sm text-sm text-pearl/80">Gold, diamond and silver jewellery, made to be seen and tried on in Karaikudi.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <TLink to="/collections" className={`${pill} bg-white text-velvet`}>Shop the collection <ArrowRight className="h-4 w-4" /></TLink>
            <a href={waLink('I would like a custom piece made.')} target="_blank" rel="noreferrer" className={`${pill} border border-white/50`}>Customise yours</a>
          </div>
          <TLink to="/showroom" className="absolute right-8 top-24 hidden w-40 rounded-xl bg-white p-2 text-velvet shadow-2xl lg:block">
            <img src={img('ruby-halo')} alt="" className="aspect-square w-full rounded-lg object-cover" />
            <span className="mt-2 flex items-end justify-between text-xs">Craft in every detail <ArrowUpRight className="h-4 w-4" /></span>
          </TLink>
          <dl className="mt-14 grid grid-cols-2 gap-y-5 border-t border-white/20 pt-6 sm:grid-cols-4">
            {STATS.map(([n, l]) => <div key={l} className="flex flex-col-reverse border-l border-white/20 pl-4"><dt className="text-xs text-pearl/70">{l}</dt><dd className="text-2xl font-semibold">{typeof n === 'number' ? <CountUp value={n} /> : n}</dd></div>)}
          </dl>
        </div>
      </section>

      <ul className="flex flex-wrap justify-center gap-x-10 gap-y-2 bg-velvet px-5 py-3 text-sm text-white">
        {['BIS HUID hallmarked gold', 'Certified diamonds', '10+1 gold chit', 'Try before you buy'].map((t) => <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4" />{t}</li>)}
      </ul>

      <OfferRates />

      <nav aria-label="Collections" className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-10 font-display text-2xl text-velvet`}>
        {COLLECTIONS.map((c) => <TLink key={c.slug} to="/collections">{c.label}</TLink>)}
      </nav>

      <section className={`${wrap} py-10`}>
        <h2 className={`${h2} text-center`}>Shop by style</h2>
        <div className="mt-8 flex gap-5 overflow-x-auto pb-2">
          {STYLES.map((p) => (
            <button key={p.subCategory} onClick={() => pick({ style: p.subCategory, label: p.subCategory })} className="mx-auto w-28 shrink-0 text-sm">
              <img src={p.image} alt="" loading="lazy" className="h-28 w-28 rounded-full border-2 border-velvet/20 object-cover p-1" />
              <span className="mt-2 block">{p.subCategory}</span>
            </button>
          ))}
        </div>
        <h2 className={`${h2} mt-14 text-center`}>Shop by price</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PRICES.map(([label, min, max]) => <button key={label} onClick={() => pick({ min, max, label })} className="rounded-2xl bg-[#5A0F1F] px-4 py-8 text-white transition hover:bg-velvet">{label}</button>)}
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 py-14 md:grid-cols-[1.5fr_1fr]`}>
        <div>
          <span className={tag}>More than jewellery</span>
          <h2 className={h2}>Our promise through real craftsmanship</h2>
          <ScrollText className="mt-5 max-w-md text-2xl leading-snug text-ink" text="Pieces that mark the moments you want to remember, chosen with you across the counter." />
          <TLink to="/showroom" className={`${pill} mt-7 bg-velvet text-white`}>Explore the showroom <ArrowRight className="h-4 w-4" /></TLink>
        </div>
        <ScrollImage src={img('ruby-band')} alt="Ruby and gold band" className="mx-auto aspect-[3/4] w-full max-w-xs rounded-2xl" />
      </section>

      <section className={`${wrap} py-14`}>
        <h2 className={h2}>Collections</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {COLLECTIONS.map((c) => (
            <TLink key={c.slug} to="/collections" className="relative block overflow-hidden rounded-2xl">
              <ScrollImage src={c.image} className="aspect-[3/4] w-full" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-[#5A0F1F]/90 p-4 text-white">{c.label}<small className="block text-white/70">{c.count} designs</small></span>
            </TLink>
          ))}
        </div>
        <div id="pieces" className="mt-12 flex scroll-mt-36 flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {TABS.map(([label], i) => <button key={label} onClick={() => { setFilter(null); setTab(i); }} aria-pressed={!filter && tab === i} className={`rounded-full border border-velvet/30 px-5 py-2 text-sm ${!filter && tab === i ? 'bg-velvet text-white' : 'text-velvet'}`}>{label}</button>)}
          </div>
          {filter && <button onClick={() => setFilter(null)} className="text-sm underline">Showing {filter.label}. Clear</button>}
        </div>
        {shown.length === 0 && <div className="mt-4 text-sm">No pieces in this range yet. Clear the filter or ask us on WhatsApp.</div>}
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {shown.slice(0, 8).map((p) => (
            <TLink key={p.id} to={`/piece/${p.id}`} className="block rounded-2xl bg-white p-3">
              <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
              <span className="mt-3 block text-sm">{p.name}</span>
              <span className="mt-1 block font-semibold text-velvet">{formatINR(calculatePrice(p).finalPrice)}</span>
            </TLink>
          ))}
        </div>
      </section>

      <section className={`${wrap} py-10`}>
        <TLink to="/showroom" className="relative block overflow-hidden rounded-2xl">
          <img src={img('leaf-necklace')} alt="Leaf necklace on display" loading="lazy" className="h-80 w-full object-cover sm:h-[26rem]" />
          <span className="absolute inset-x-0 bottom-8 text-center text-white"><span className={`${pill} bg-white text-velvet`}>Step inside our showroom <ArrowRight className="h-4 w-4" /></span></span>
        </TLink>
      </section>

      <section className={`${wrap} py-14`}>
        <h2 className={`${h2} text-center`}>What are we celebrating?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[['Wedding', 'haram-set'], ['Anniversary', 'ruby-halo'], ['Birthday', 'initial-s']].map(([label, n]) => (
            <a key={label} href={waLink(`Please suggest jewellery for a ${label.toLowerCase()}.`)} target="_blank" rel="noreferrer" className="relative block overflow-hidden rounded-2xl">
              <img src={img(n)} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <span className="absolute inset-x-4 bottom-4 rounded-full bg-white py-3 text-center text-velvet">{label}</span>
            </a>
          ))}
        </div>
      </section>

      <section className={`${wrap} py-14`}>
        <h2 className={`${h2} text-center`}>Gold chit plans</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PLANS.map(([name, m], i) => (
            <div key={name} className={`rounded-2xl p-7 ${i === 1 ? 'bg-[#5A0F1F] text-white' : 'bg-white'}`}>
              <h3 className="font-display text-3xl">{name}</h3>
              <div className="mt-2 text-4xl font-semibold"><CountUp value={m} format={formatINR} /><small className="text-sm font-normal"> / month</small></div>
              <ul className="my-6 space-y-2 text-sm">{['Pay for 10 months', 'We add the 11th', `Redeem ${formatINR(m * 11)} in gold value`].map((t) => <li key={t} className="flex gap-2"><Check className="h-4 w-4" />{t}</li>)}</ul>
              <TLink to="/chit" className={`${pill} w-full justify-center border border-current`}>Get started <ArrowRight className="h-4 w-4" /></TLink>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} py-10`}>
        <div className="grid items-center gap-8 rounded-2xl bg-white p-6 md:grid-cols-2">
          <ScrollImage src="/images/shop-2.jpg" alt={`${SHOP.name} showroom`} className="aspect-video w-full rounded-xl" />
          <div>
            <h2 className={h2}>Find our store</h2>
            <address className="mt-4 not-italic">{SHOP.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <a href={SHOP.mapsUrl} target="_blank" rel="noreferrer" className={`${pill} mt-6 bg-velvet text-white`}>Get directions <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <section className={`${wrap} grid gap-10 pb-20 pt-14 md:grid-cols-[1fr_1.5fr]`}>
        <div>
          <h2 className="text-4xl text-velvet sm:text-5xl">Frequently asked questions</h2>
          <p className="mt-6 text-sm">Have more questions? Call {SHOP.phone}.</p>
          <a href={waLink('I have a question.')} target="_blank" rel="noreferrer" className={`${pill} mt-4 bg-velvet text-white`}>Ask directly <ArrowRight className="h-4 w-4" /></a>
        </div>
        <div>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-b border-velvet/15">
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full justify-between gap-4 py-5 text-left">{q}{open === i ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}</button>
              {open === i && <div className="pb-5 text-sm text-ink/70">{a}</div>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
