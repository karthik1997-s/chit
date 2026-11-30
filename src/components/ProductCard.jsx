import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Plus } from 'lucide-react';
import { calculatePrice, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const isSaved = wishlist.includes(product.id);
  const pricing = calculatePrice(product);
  const off = Math.round((1 - pricing.finalPrice / pricing.mrpPrice) * 100);

  return (
    <article className="reveal group flex flex-col rounded-3xl bg-white border border-black/5 p-3 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.18)] transition-shadow">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-soft">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-sale">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={isSaved}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
            isSaved ? 'bg-sale text-white' : 'bg-white text-ink hover:bg-soft'
          }`}
        >
          <Heart key={String(isSaved)} className={`h-4 w-4 ${isSaved ? 'fill-current pop' : ''}`} />
        </button>
        {off > 0 && (
          <span className="absolute left-3 bottom-3 rounded-full bg-dark/85 px-2.5 py-1 text-[11px] font-semibold text-white">
            {off}% off
          </span>
        )}
      </div>

      <div className="px-1 pt-3.5 flex-1 flex flex-col">
        <Link
          to={`/product/${product.id}`}
          className="block text-sm font-bold leading-snug text-ink line-clamp-2 hover:text-accent transition-colors"
        >
          {product.name}
        </Link>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-ink/55">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-bold text-ink tabular-nums">{product.rating}</span>
          <span>· {product.soldCount} sold · {product.purity} · {product.weightGrams} g</span>
        </p>
        <div className="mt-auto pt-3 flex items-end justify-between gap-2">
          <p className="tabular-nums">
            <span className="block text-[11px] text-ink/40 line-through">{formatINR(pricing.mrpPrice)}</span>
            <span className="block text-base font-extrabold text-ink">{formatINR(pricing.finalPrice)}</span>
          </p>
          <button
            type="button"
            onClick={() => addToCart({ product })}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-dark text-white hover:bg-accent active:scale-90 transition"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
