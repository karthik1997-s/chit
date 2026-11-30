import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, Zap, Minus, Plus, ChevronDown, BadgeCheck, Gem, Truck } from 'lucide-react';
import { PRODUCTS, calculatePrice, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart, guardPaymentRoute, setFilter } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [purity, setPurity] = useState(product.purity);
  const [weight, setWeight] = useState(product.weightGrams);
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState('price');

  const pricing = calculatePrice(product, purity, weight);
  const off = Math.round((1 - pricing.finalPrice / pricing.mrpPrice) * 100);
  const related = [
    ...PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category),
    ...PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category),
  ].slice(0, 4);

  const handleAdd = () =>
    addToCart({ product, selectedPurity: purity, selectedWeight: weight, quantity: qty, unitPrice: pricing.finalPrice });
  const handleBuyNow = () => {
    handleAdd();
    guardPaymentRoute('/checkout', 'Sign in or create an account to complete your purchase.');
  };

  const chip = (on) =>
    `h-10 min-w-[64px] px-4 rounded-full border text-[13px] font-semibold transition-colors ${
      on ? 'bg-dark text-white border-dark' : 'bg-white text-ink/75 border-black/15 hover:border-dark'
    }`;

  const rows = [
    [`Metal (${pricing.weight} g × ${formatINR(pricing.ratePerGram)})`, pricing.metalValue],
    ...(pricing.stoneValue > 0 ? [['Diamond value', pricing.stoneValue]] : []),
    [`Making charge (${product.makingChargePct}%)`, pricing.makingCharge],
    ['GST (3%)', pricing.gst],
  ];

  const accordions = [
    {
      key: 'price',
      title: 'Price breakup',
      body: (
        <div className="space-y-2 text-sm">
          {rows.map(([l, v]) => (
            <div key={l} className="flex justify-between gap-4">
              <span className="text-ink/60">{l}</span>
              <span className="font-semibold tabular-nums">{formatINR(v)}</span>
            </div>
          ))}
          <div className="flex justify-between gap-4 border-t border-black/10 pt-2 font-bold">
            <span>Total per piece</span>
            <span className="tabular-nums">{formatINR(pricing.finalPrice)}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'details',
      title: 'Product details',
      body: (
        <dl className="grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-ink/60">SKU</dt><dd className="font-semibold">{product.sku}</dd>
          <dt className="text-ink/60">Category</dt><dd className="font-semibold">{product.category} · {product.subCategory}</dd>
          <dt className="text-ink/60">Purity</dt><dd className="font-semibold">{pricing.purity}</dd>
          <dt className="text-ink/60">Weight</dt><dd className="font-semibold">{pricing.weight} g</dd>
        </dl>
      ),
    },
    {
      key: 'shipping',
      title: 'Shipping method',
      body: (
        <p className="text-sm leading-relaxed text-ink/70">
          Every order ships insured in tamper-evident packaging. Delivery is free, and the recipient
          confirms with an OTP at handover.
        </p>
      ),
    },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-6">
      <nav className="text-xs text-ink/55 mb-5 flex flex-wrap gap-1.5" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-ink">Home</Link> /
        <Link
          to="/catalog"
          onClick={() => setFilter({ category: product.category, subCategory: '', purity: '', weightGrams: null })}
          className="hover:text-ink"
        >
          {product.category}
        </Link>{' '}
        / <span className="text-ink font-semibold">{product.subCategory}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7 flex gap-4">
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex flex-col gap-3 shrink-0">
              {product.gallery.map((g, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImage(g)}
                  aria-label={`View image ${i + 1}`}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 transition-colors ${
                    selectedImage === g ? 'border-dark' : 'border-transparent'
                  }`}
                >
                  <img src={g} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="flex-1 aspect-square rounded-[28px] overflow-hidden bg-soft">
            <img key={selectedImage} src={selectedImage} alt={product.name} className="w-full h-full object-cover page-enter" />
          </div>
        </div>

        <div className="lg:col-span-5">
          <h1 className="text-4xl sm:text-[44px] leading-[1.05]">{product.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-sm">
            <span className="flex">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className={`w-4 h-4 ${n <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-ink/20'}`} />
              ))}
            </span>
            <span className="font-bold tabular-nums">{product.rating}</span>
            <span className="text-ink/55">· {product.soldCount} sold</span>
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {[product.subCategory, `${pricing.purity} hallmarked`, product.badge].filter(Boolean).map((t) => (
              <span key={t} className="rounded-full border border-black/10 bg-soft px-3 py-1 text-xs font-medium">{t}</span>
            ))}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-ink/65">{product.description}</p>

          {product.availablePurities && (
            <div className="mt-6">
              <p className="text-sm font-bold mb-2">Purity</p>
              <div className="flex flex-wrap gap-2">
                {product.availablePurities.map((pur) => (
                  <button key={pur} type="button" onClick={() => setPurity(pur)} aria-pressed={purity === pur} className={chip(purity === pur)}>
                    {pur}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.availableWeights && (
            <div className="mt-6">
              <p className="text-sm font-bold mb-2">Coin weight</p>
              <div className="flex flex-wrap gap-2">
                {product.availableWeights.map((wt) => (
                  <button key={wt} type="button" onClick={() => setWeight(wt)} aria-pressed={weight === wt} className={chip(weight === wt)}>
                    {wt} g
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <p className="text-sm font-bold mb-2">Quantity</p>
            <div className="inline-flex items-center rounded-full bg-soft p-1">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-white">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold tabular-nums">{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="h-9 w-9 rounded-full bg-dark text-white flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex items-baseline gap-3 tabular-nums">
            <span className="text-3xl font-extrabold">{formatINR(pricing.finalPrice * qty)}</span>
            <span className="text-sm text-ink/40 line-through">{formatINR(pricing.mrpPrice * qty)}</span>
            <span className="rounded-full bg-sale/10 text-sale text-xs font-bold px-2.5 py-1">{off}% off</span>
          </div>
          <p className="text-xs text-ink/55 mt-1">Includes 3% GST. Free insured delivery.</p>

          <div className="mt-4 rounded-2xl bg-soft px-4 py-3">
            <p className="text-sm font-bold">Save towards this with the Swarna chit</p>
            <p className="text-xs text-ink/60 mt-0.5">Pay 10 monthly instalments and we add the 11th.</p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button type="button" onClick={handleBuyNow} className="h-13 py-3.5 rounded-xl bg-dark text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-accent active:scale-[0.98] transition">
              <Zap className="w-4 h-4" /> Buy now
            </button>
            <button type="button" onClick={handleAdd} className="py-3.5 rounded-xl border-2 border-dark text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-dark hover:text-white active:scale-[0.98] transition">
              <ShoppingBag className="w-4 h-4" /> Add to cart
            </button>
          </div>

          <div className="mt-6">
            {accordions.map((a) => {
              const open = openAcc === a.key;
              return (
                <div key={a.key} className="border-b border-black/10">
                  <button
                    type="button"
                    onClick={() => setOpenAcc(open ? '' : a.key)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between py-4 text-left text-lg font-bold tracking-tight"
                  >
                    {a.title}
                    <ChevronDown className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && <div className="menu-in pb-5">{a.body}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-black/10 py-8">
        {[
          { Icon: BadgeCheck, t: 'BIS 916 hallmarked', d: 'HUID on every 22K piece. Buy with confidence.' },
          { Icon: Gem, t: 'IGI-certified diamonds', d: 'Natural stones set in hallmarked gold.' },
          { Icon: Truck, t: 'Insured delivery', d: 'Tamper-evident packaging, OTP at handover.' },
        ].map(({ Icon, t, d }) => (
          <div key={t} className="flex flex-col items-center text-center gap-2">
            <Icon className="w-7 h-7" />
            <p className="text-sm font-bold">{t}</p>
            <p className="text-xs text-ink/60 max-w-[220px]">{d}</p>
          </div>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="text-3xl sm:text-4xl mb-6">You may also like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
