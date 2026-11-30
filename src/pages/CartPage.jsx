import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { calculatePrice, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import OrderSummary, { card } from '../components/PriceDetails';

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, guardPaymentRoute } = useStore();

  if (cart.length === 0) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 text-center">
        <ShoppingBag className="mx-auto h-14 w-14 text-ink/25" strokeWidth={1.3} />
        <h1 className="mt-5 text-4xl">Your cart is empty</h1>
        <p className="mt-2 text-sm text-ink/55">Add something you love to see it here.</p>
        <Link to="/catalog" className="mt-7 inline-flex h-12 items-center rounded-full bg-dark px-8 text-sm font-bold text-white hover:bg-accent">
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8">
      <h1 className="text-4xl sm:text-5xl">
        Shopping cart <span className="text-ink/35 text-3xl align-middle">({cart.length})</span>
      </h1>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
        <div className="space-y-4">
          {cart.map((item) => {
            const p = calculatePrice(item.product, item.selectedPurity, item.selectedWeight);
            const off = Math.round((1 - item.unitPrice / p.mrpPrice) * 100);
            return (
              <div key={item.key} className={`${card} flex gap-5 p-4`}>
                <Link to={`/product/${item.product.id}`} className="shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="h-28 w-28 rounded-2xl bg-soft object-cover sm:h-32 sm:w-32" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link to={`/product/${item.product.id}`} className="text-base font-bold line-clamp-2 hover:text-accent">
                    {item.product.name}
                  </Link>
                  <p className="mt-1 text-xs text-ink/55">{item.selectedPurity} · {item.selectedWeight} g · BIS 916 hallmarked</p>
                  <p className="mt-2 flex flex-wrap items-baseline gap-x-2.5 tabular-nums">
                    <span className="text-lg font-extrabold">{formatINR(item.unitPrice * item.quantity)}</span>
                    <span className="text-xs text-ink/40 line-through">{formatINR(p.mrpPrice * item.quantity)}</span>
                    {off > 0 && <span className="text-xs font-bold text-sale">{off}% off</span>}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="inline-flex items-center rounded-full bg-soft p-1">
                      <button type="button" aria-label="Decrease quantity" onClick={() => updateCartQty(item.key, item.quantity - 1)} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-9 text-center text-sm font-bold tabular-nums">{item.quantity}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => updateCartQty(item.key, item.quantity + 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-dark text-white">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button type="button" onClick={() => removeFromCart(item.key)} className="text-sm font-semibold text-ink/60 hover:text-sale">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <OrderSummary cart={cart}>
          <button
            type="button"
            onClick={() => guardPaymentRoute('/checkout', 'Please log in or sign up to continue to checkout.')}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-dark text-sm font-bold text-white hover:bg-accent active:scale-[0.99] transition"
          >
            Checkout <ArrowRight className="h-4 w-4" />
          </button>
        </OrderSummary>
      </div>
    </div>
  );
}
