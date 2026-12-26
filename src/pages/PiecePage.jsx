import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MessageCircle, ChevronLeft, ChevronRight, X, Plus, Minus } from 'lucide-react';
import { TLink } from '@/components/ui/Curtain';
import PieceCard from '@/components/ui/PieceCard';
import { PRODUCTS } from '@/data/products';
import { calculatePrice, formatINR } from '@/utils/pricing';
import { useRates } from '@/hooks/useRates';
import Description from '@/components/product/Description';
import EnquiryModal from '@/components/product/EnquiryModal';

export default function PiecePage() {
  const { id } = useParams();
  const p = PRODUCTS.find((x) => x.id === id);
  const { rates } = useRates(); // keeps the price in step with today's rates
  const gallery = p ? [p.image, ...(p.gallery || []).filter((g) => g !== p.image)] : [];
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(0); // 0 = closed, otherwise scale
  const [tab, setTab] = useState('detail');
  const [ask, setAsk] = useState(false);
  useEffect(() => { setIdx(0); setZoom(0); setTab('detail'); setAsk(false); }, [id]);
  const step = (d) => setIdx((i) => (i + d + gallery.length) % gallery.length);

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
  const detail = [
    ['Metal', `${p.purity} ${p.category}`], ['Weight', `${p.weightGrams} g`], ['Category', p.subCategory],
    ['Product code', p.sku], ['Hallmark', p.category === 'Silver' ? '92.5 stamped' : 'BIS hallmark, HUID'],
  ];
  const breakup = [
    [`Metal (${p.weightGrams} g × ${formatINR(price.ratePerGram)})`, formatINR(price.metalValue)], ['Stone value', formatINR(price.stoneValue)],
    [`Making charge (${p.makingChargePct}%)`, formatINR(price.makingCharge)], ['GST (3%)', formatINR(price.gst)], ['Total', formatINR(price.finalPrice)],
  ];
  const arrows = (
    <>
      {[[-1, ChevronLeft, 'left-3', 'Previous photo'], [1, ChevronRight, 'right-3', 'Next photo']].map(([d, Icon, pos, label]) => (
        <button key={d} type="button" onClick={() => step(d)} aria-label={label} className={`absolute top-1/2 ${pos} -translate-y-1/2 rounded-full bg-black/15 p-2 text-ink`}><Icon className="h-5 w-5" /></button>
      ))}
    </>
  );

  return (
    <div key={p.id} className="bg-pearl pb-24 pt-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-ink/70">
          <TLink to="/">Home</TLink>/<TLink to={`/collections?category=${encodeURIComponent(p.category)}`}>{p.category}</TLink>/<span className="text-ink">{p.name}</span>
        </nav>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
              <button type="button" onClick={() => setZoom(1)} className="h-full w-full cursor-zoom-in" aria-label="Zoom photo"><img src={gallery[idx]} alt={p.name} className="h-full w-full object-contain" /></button>
              {gallery.length > 1 && arrows}
            </div>
            <div className="mt-3 text-sm text-ink/60">{idx + 1} / {gallery.length}</div>
            <div className="mt-3 flex gap-3">
              {gallery.map((g, i) => (
                <button key={g} type="button" onClick={() => setIdx(i)} aria-label={`View photo ${i + 1}`} aria-pressed={i === idx} className={`h-20 w-20 overflow-hidden rounded-lg border-2 ${i === idx ? 'border-velvet' : 'border-transparent'}`}><img src={g} alt="" className="h-full w-full object-cover" /></button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="text-4xl leading-tight text-ink sm:text-5xl">{p.name}</h1>
            <div className="mt-3 text-sm text-ink/70">{p.purity} {p.subCategory} | Code: {p.sku}</div>
            <div className="mt-5 text-3xl text-ink">{formatINR(price.finalPrice)} <s className="ml-2 text-lg text-ink/45">{formatINR(price.mrpPrice)}</s></div>
            <div className="mt-1 text-sm text-ink/60">Inclusive of GST. Follows today's {rates.source === 'fallback' ? 'board' : rates.source} rate.</div>
            <button type="button" onClick={() => setAsk(true)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1f7a4a] py-4 text-white"><MessageCircle className="h-5 w-5" />Enquire on WhatsApp</button>

            <div className="mt-8 grid grid-cols-2 rounded-full border border-ink/15 bg-white text-sm">
              {[['detail', 'Product detail'], ['price', 'Price breakup']].map(([k, label]) => (
                <button key={k} type="button" onClick={() => setTab(k)} aria-pressed={tab === k} className={`rounded-full py-3 ${tab === k ? 'bg-velvet text-white' : 'text-ink'}`}>{label}</button>
              ))}
            </div>
            <dl className="mt-4 rounded-2xl bg-white px-5 text-sm">
              {(tab === 'detail' ? detail : breakup).map(([k, v]) => <div key={k} className="flex justify-between gap-6 border-b border-ink/5 py-3"><dt className="text-ink/60">{k}</dt><dd className="text-right text-ink">{v}</dd></div>)}
            </dl>
            <Description text={p.description} />
          </div>
        </div>

        {zoom > 0 && (
          <div className="fixed inset-0 z-50 bg-white" role="dialog" aria-modal="true" aria-label="Photo zoom">
            <div className="h-full overflow-auto"><img src={gallery[idx]} alt={p.name} style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%`, maxWidth: 'none' }} className="object-contain" /></div>
            {arrows}
            <div className="absolute right-4 top-4 flex gap-4 rounded-full bg-white p-2 text-ink">
              <button type="button" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(3, z + 0.5))}><Plus /></button>
              <button type="button" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(1, z - 0.5))}><Minus /></button>
              <button type="button" aria-label="Close zoom" onClick={() => setZoom(0)}><X /></button>
            </div>
          </div>
        )}
        {ask && <EnquiryModal product={p} price={price} rates={rates} onClose={() => setAsk(false)} />}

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
