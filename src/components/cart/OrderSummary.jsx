import React from 'react';
import { ShieldCheck, Truck, BadgeCheck } from 'lucide-react';
import { calculatePrice, formatINR } from '@/utils/pricing';

export function summarize(cart) {
  let mrp = 0;
  let total = 0;
  let count = 0;
  cart.forEach((i) => {
    const p = calculatePrice(i.product, i.selectedPurity, i.selectedWeight);
    mrp += p.mrpPrice * i.quantity;
    total += i.unitPrice * i.quantity;
    count += i.quantity;
  });
  return { mrp, total, count, discount: Math.max(0, mrp - total) };
}

export const card = 'rounded-3xl border border-black/10 bg-white';

export default function OrderSummary({ cart, showItems = false, children }) {
  const { mrp, total, count, discount } = summarize(cart);
  return (
    <aside className={`${card} p-6 lg:sticky lg:top-28`}>
      <p className="text-lg font-bold">Order summary</p>

      {showItems && (
        <div className="mt-5 space-y-4">
          {cart.map((i) => (
            <div key={i.key} className="flex gap-4">
              <img src={i.product.image} alt="" className="h-20 w-20 shrink-0 rounded-2xl bg-soft object-cover" />
              <div className="min-w-0">
                <p className="text-sm font-semibold line-clamp-2">{i.product.name}</p>
                <p className="mt-1 text-xs text-ink/55">
                  {i.selectedPurity} · {i.selectedWeight} g · Qty {i.quantity}
                </p>
                <p className="mt-1 text-sm font-semibold tabular-nums">{formatINR(i.unitPrice * i.quantity)}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <dl className={`${showItems ? 'mt-5 border-t border-black/10 pt-5' : 'mt-5'} space-y-3.5 text-sm tabular-nums`}>
        <div className="flex justify-between">
          <dt className="text-ink/70">Subtotal ({count} {count === 1 ? 'item' : 'items'})</dt>
          <dd>{formatINR(mrp)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink/70">Shipping</dt>
          <dd>{formatINR(0)}</dd>
        </div>
        <div className="flex justify-between text-sale">
          <dt>Discount</dt>
          <dd>− {formatINR(discount)}</dd>
        </div>
      </dl>

      <div className="mt-5 flex items-baseline justify-between border-t border-black/10 pt-5">
        <span className="font-bold">Total</span>
        <span className="text-2xl font-extrabold tabular-nums">{formatINR(total)}</span>
      </div>

      {children && <div className="mt-6">{children}</div>}

      <div className="mt-6 grid grid-cols-3 gap-2 border-t border-black/10 pt-5 text-center text-xs text-ink/65">
        {[
          [ShieldCheck, 'Secure checkout'],
          [Truck, 'Insured delivery'],
          [BadgeCheck, 'BIS 916 hallmark'],
        ].map(([Icon, t]) => (
          <div key={t} className="flex flex-col items-center gap-1.5">
            <Icon className="h-6 w-6 text-accent" />
            {t}
          </div>
        ))}
      </div>
    </aside>
  );
}
