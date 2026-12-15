import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { formatINR } from '@/utils/pricing';
import { useRates } from '@/hooks/useRates';
import { waLink } from '@/config/shop';

const TERMS = [
  'Pay ten monthly installments on time and the eleventh month is added by Minestone.',
  'The total is converted to 22K gold value at the rate on the day you redeem it.',
  'Redeem against jewellery or 22K coins at the showroom. Bring a photo ID when you join and when you redeem.',
  'Joining is done at the showroom. This page is a calculator, not a payment page.',
];

export default function ChitPage() {
  const { rates } = useRates();
  const [monthly, setMonthly] = useState(5000);
  const paid = monthly * 10;
  const total = monthly * 11;
  const grams = (total / rates.gold22k).toFixed(2);
  const ask = `Hello Minestone, I would like to join the 10+1 gold chit with ${formatINR(monthly)} per month.`;

  return (
    <div className="bg-pearl px-5 pb-28 pt-40 sm:px-8">
      <div className="mx-auto max-w-[1360px]">
        <h1 className="max-w-4xl text-6xl leading-[0.98] text-ink sm:text-8xl">Pay for ten months. We add the eleventh.</h1>
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="rounded-[14px] bg-sage p-8 ring-1 ring-steel/25 sm:p-10">
            <label htmlFor="monthly" className="flex items-baseline justify-between text-ink/70"><span>Monthly installment</span><span className="font-display text-4xl tabular-nums text-steel">{formatINR(monthly)}</span></label>
            <input id="monthly" type="range" min="2000" max="50000" step="1000" value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="mt-6 w-full accent-[#5B7389]" />
            <div className="mt-10 grid grid-cols-3 gap-4 text-center">
              <div><p className="text-xs text-ink/50">You pay (10 months)</p><p className="mt-1 font-display text-3xl tabular-nums text-ink">{formatINR(paid)}</p></div>
              <div><p className="text-xs text-ink/50">You redeem</p><p className="mt-1 font-display text-3xl tabular-nums text-steel">{formatINR(total)}</p></div>
              <div><p className="text-xs text-ink/50">About in 22K gold</p><p className="mt-1 font-display text-3xl tabular-nums text-ink">{grams} g</p></div>
            </div>
            <p className="mt-6 text-xs text-ink/45">Gold weight uses today's 22K rate of {formatINR(rates.gold22k)}/g and will change by the time you redeem.</p>
            <a href={waLink(ask)} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-steel px-7 py-3.5 text-sm font-medium text-pearl shadow-[0_10px_24px_-10px_rgba(91,115,137,.7)] transition hover:bg-steelDeep"><MessageCircle className="h-4 w-4" />Ask about joining</a>
          </div>
          <div>
            <h2 className="text-4xl text-ink sm:text-5xl">How it works</h2>
            <ol className="mt-8 space-y-5">
              {TERMS.map((t, i) => (
                <li key={t} className="flex gap-5 border-t border-steel/15 pt-5 text-[15px] leading-relaxed text-ink/75">
                  <span className="font-display text-3xl leading-none text-steel">{i + 1}</span><span>{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
