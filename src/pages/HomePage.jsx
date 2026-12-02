import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BadgeCheck, Truck, ShieldCheck, PhoneCall, Star } from 'lucide-react';
import { formatINR } from '@/utils/pricing';
import { PRODUCTS } from '@/data/products';
import { useRates } from '@/hooks/useRates';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/product/ProductCard';

const CATEGORIES = ['Gold', 'Diamond', 'Silver', 'Rose Gold', 'Coins'];
const imgOf = (cat) => PRODUCTS.find((p) => p.category === cat)?.image;

const FEATURES = [
  { Icon: Truck, title: 'Insured delivery', text: 'Tamper-evident packaging' },
  { Icon: BadgeCheck, title: 'BIS 916 hallmark', text: 'HUID on every 22K piece' },
  { Icon: ShieldCheck, title: 'Secure payments', text: 'Encrypted gateways' },
  { Icon: PhoneCall, title: 'Customer care', text: '1800-425-9160' },
];

export default function HomePage() {
  const { rates } = useRates();
  const navigate = useNavigate();
  const { setFilter, setSearchQuery } = useStore();
  const [secsLeft, setSecsLeft] = useState(12 * 3600 + 10 * 60 + 9);
  const [pillFilter, setPillFilter] = useState('All');

  useEffect(() => {
    const t = setInterval(() => setSecsLeft((s) => (s > 0 ? s - 1 : 43809)), 1000);
    return () => clearInterval(t);
  }, []);

  const hh = String(Math.floor(secsLeft / 3600)).padStart(2, '0');
  const mm = String(Math.floor((secsLeft % 3600) / 60)).padStart(2, '0');
  const ss = String(secsLeft % 60).padStart(2, '0');

  const shop = (category) => {
    setFilter({ category, subCategory: '', purity: '', weightGrams: null });
    setSearchQuery('');
    navigate('/catalog');
  };

  const totalSold = PRODUCTS.reduce((s, p) => s + p.soldCount, 0);
  const avgRating = (PRODUCTS.reduce((s, p) => s + p.rating, 0) / PRODUCTS.length).toFixed(1);
  const bestSellers = [...PRODUCTS].sort((a, b) => b.soldCount - a.soldCount).slice(0, 4);
  const deals = PRODUCTS.filter((p) => p.isDeal).slice(0, 5);
  const gridItems = PRODUCTS.filter((p) => pillFilter === 'All' || p.category === pillFilter);

  const wrap = 'max-w-[1360px] mx-auto px-4 sm:px-6';
  const outline =
    'inline-flex items-center gap-1.5 h-10 px-5 rounded-full border border-black/15 bg-white/60 text-[13px] font-semibold hover:bg-white transition-colors';

  const tiles = [
    { bg: '#EADFC6', title: 'Gold chit', text: 'Pay 10 months, get the 11th free.', img: imgOf('Coins'), act: () => navigate('/chit') },
    { bg: '#DCE1D0', title: 'Diamond', text: 'IGI-certified solitaires in hallmarked gold.', img: imgOf('Diamond'), act: () => shop('Diamond') },
    { bg: '#EFD6CE', title: 'Rose gold', text: '18K rings with a high-luster polish.', img: imgOf('Rose Gold'), act: () => shop('Rose Gold') },
  ];

  return (
    <div className="pt-6 space-y-16">
      {/* Hero */}
      <section className={wrap}>
        <div className="rounded-[32px] bg-[#EDE3D3] p-6 sm:p-10 grid lg:grid-cols-2 gap-8 items-center overflow-hidden">
          <div>
            <span className="rise inline-block rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-bold">
              New arrivals · BIS 916 hallmarked
            </span>
            <h1 style={{ '--d': '0.08s' }} className="rise mt-5 text-5xl sm:text-6xl leading-[1.02]">
              Gold, diamond and silver you will love.
            </h1>
            <p style={{ '--d': '0.16s' }} className="rise mt-5 max-w-md text-base leading-relaxed text-ink/65">
              Shop hallmarked 22K and 18K gold, diamond, Chettinad silver, rose gold and 22K coins, priced at
              today's rate of {formatINR(rates.gold22k)}/g.
            </p>
            <div style={{ '--d': '0.24s' }} className="rise mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/catalog')}
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-dark text-white text-sm font-semibold hover:bg-accent active:scale-[0.97] transition"
              >
                Shop collection <ArrowUpRight className="w-4 h-4" />
              </button>
              <Link to="/chit" className={`${outline} !h-12 !px-6 !text-sm`}>
                Join the chit
              </Link>
            </div>
          </div>

          <div className="clip-in relative">
            <img
              src={PRODUCTS[0].image}
              alt={PRODUCTS[0].name}
              className="w-full aspect-[4/3] object-cover rounded-3xl"
            />
            <div className="absolute top-4 right-4 rounded-2xl bg-white px-5 py-4 shadow-lg">
              <p className="text-2xl font-extrabold tabular-nums">{totalSold.toLocaleString('en-IN')}</p>
              <p className="text-xs text-ink/55">pieces sold</p>
            </div>
            <div className="absolute bottom-4 right-4 hidden sm:grid grid-cols-2 gap-2">
              {['Gold', 'Diamond', 'Silver', 'Coins'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => shop(c)}
                  className="flex items-center justify-between gap-6 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold hover:bg-white"
                >
                  {c} <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Promo tiles */}
      <section className={`${wrap} -mt-6`}>
        <div className="grid md:grid-cols-3 gap-4">
          {tiles.map((t) => (
            <div key={t.title} style={{ background: t.bg }} className="reveal relative min-h-[240px] rounded-[28px] p-7 overflow-hidden">
              <div className="relative z-10 max-w-[55%]">
                <h3 className="text-3xl font-extrabold tracking-tight leading-tight">{t.title}</h3>
                <p className="mt-2 text-sm text-ink/65 leading-relaxed">{t.text}</p>
                <button type="button" onClick={t.act} className={`${outline} mt-6`}>
                  Explore now <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <img src={t.img} alt="" loading="lazy" className="absolute right-0 bottom-0 h-full w-[48%] object-cover rounded-tl-[40px]" />
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-[28px] bg-white border border-black/5 px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <Icon className="w-6 h-6 text-accent shrink-0" />
              <div>
                <p className="text-sm font-bold">{title}</p>
                <p className="text-xs text-ink/55">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className={wrap}>
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-4xl sm:text-5xl">
            Find your
            <br />
            perfect piece
          </h2>
          <Link to="/catalog" className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-accent">
            View all categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => shop(c)}
              className="reveal group rounded-3xl bg-soft p-3 text-left hover:bg-white hover:shadow-md transition"
            >
              <span className="block aspect-[4/3] overflow-hidden rounded-2xl">
                <img src={imgOf(c)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="mt-3 block px-1 text-sm font-bold">{c}</span>
              <span className="mb-1 flex items-center gap-1 px-1 text-xs text-ink/55">
                Shop now <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className={wrap}>
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-4xl sm:text-5xl">Best sellers</h2>
          <Link to="/catalog" className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-accent">
            View all products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Deals */}
      <section className={wrap}>
        <div className="rounded-[32px] bg-soft p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-3xl sm:text-4xl">Today's best deals</h2>
              <span className="rounded-full bg-sale text-white text-xs font-bold px-3.5 py-1.5 tabular-nums">
                Ends in {hh} : {mm} : {ss}
              </span>
            </div>
            <Link to="/catalog" className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-accent">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {deals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className={wrap}>
        <div className="rounded-[32px] bg-dark text-white grid lg:grid-cols-2 overflow-hidden">
          <div className="p-8 sm:p-12">
            <h2 className="text-4xl sm:text-5xl leading-[1.05]">Quality jewellery at your fingertips</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
              Every price shows the metal value, making charge and GST, so you know exactly what you pay for.
            </p>
            <button
              type="button"
              onClick={() => navigate('/catalog')}
              className="mt-7 h-12 px-7 rounded-full bg-gold text-ink text-sm font-bold hover:bg-[#d4b06a] active:scale-[0.97] transition"
            >
              Shop now
            </button>
          </div>
          <dl className="grid grid-cols-3 lg:grid-cols-1 gap-px bg-white/10 lg:border-l border-white/10">
            {[
              [totalSold.toLocaleString('en-IN'), 'Pieces sold'],
              [avgRating, 'Average rating'],
              ['BIS 916', 'Hallmarked gold'],
            ].map(([v, l]) => (
              <div key={l} className="bg-dark p-4 sm:p-6 lg:px-10 lg:py-7 flex flex-col lg:flex-row lg:items-center lg:gap-5">
                <dt className="order-2 lg:order-none text-xs lg:text-sm text-white/60 lg:w-36">{l}</dt>
                <dd className="text-lg sm:text-3xl font-extrabold tabular-nums flex items-center gap-2">
                  {l === 'Average rating' && <Star className="w-5 h-5 fill-gold text-gold" />}
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* All pieces */}
      <section className={wrap}>
        <h2 className="text-4xl sm:text-5xl text-center mb-2">Explore jewellery and bullion</h2>
        <p className="text-center text-sm text-ink/55 mb-6">Filter across gold, diamond, silver, rose gold and coins.</p>
        <div className="flex flex-wrap justify-center gap-2 mb-8" role="tablist">
          {['All', ...CATEGORIES].map((pill) => (
            <button
              key={pill}
              type="button"
              role="tab"
              aria-selected={pillFilter === pill}
              onClick={() => setPillFilter(pill)}
              className={`h-10 px-5 rounded-full text-[13px] font-semibold transition-colors ${
                pillFilter === pill ? 'bg-dark text-white' : 'bg-soft text-ink/75 hover:bg-[#E7DFD2]'
              }`}
            >
              {pill}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {gridItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
