import React from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { PRODUCTS, HEADER_NAV } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

const EMPTY = { category: 'All', subCategory: '', purity: '', weightGrams: null };
const CATEGORIES = ['All', 'Gold', 'Diamond', 'Silver', 'Rose Gold', 'Coins'];

// Sub-header match: exact sub-category, or the singular word at the start of a word in the name
// (so "Anklets" finds a product called "...Anklet Set").
const matchSub = (p, sub) => {
  if (!sub) return true;
  if (p.subCategory === sub) return true;
  const kw = sub.replace(/s$/i, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${kw}`, 'i').test(`${p.name} ${p.subCategory}`);
};

export default function CatalogPage() {
  const { filter, setFilter, searchQuery, setSearchQuery } = useStore();

  const list = PRODUCTS.filter((p) => {
    if (filter.category && filter.category !== 'All' && p.category !== filter.category) return false;
    if (!matchSub(p, filter.subCategory)) return false;
    if (filter.purity && p.purity !== filter.purity) return false;
    if (filter.weightGrams && p.weightGrams !== filter.weightGrams) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const text = `${p.name} ${p.category} ${p.subCategory} ${p.purity} ${p.description}`.toLowerCase();
      if (!text.includes(q)) return false;
    }
    return true;
  });

  const reset = () => {
    setFilter(EMPTY);
    setSearchQuery('');
  };

  const navItem = HEADER_NAV.find((i) => i.category === filter.category);
  const subLinks = (navItem?.subGroups || []).flatMap((g) => g.links).filter((l) => l.query);
  const isActive = (q) =>
    (q.subCategory || '') === filter.subCategory &&
    (q.purity || '') === filter.purity &&
    (q.weightGrams || null) === filter.weightGrams;

  const title =
    [
      filter.category === 'All' ? 'All collections' : filter.category,
      filter.subCategory,
      filter.purity,
      filter.weightGrams ? `${filter.weightGrams} g` : '',
    ]
      .filter(Boolean)
      .join(' · ') || 'All collections';

  const chip = (on) =>
    `h-9 px-4 rounded-full text-[13px] font-semibold transition-colors ${
      on ? 'bg-dark text-white' : 'bg-soft text-ink/75 hover:bg-[#E7DFD2]'
    }`;

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div>
          <h1 className="text-5xl sm:text-6xl leading-none">{title}</h1>
          <p className="mt-3 text-sm text-ink/60 tabular-nums">
            {list.length} {list.length === 1 ? 'piece' : 'pieces'}
            {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-ink/20 text-[13px] font-semibold hover:bg-soft transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset filters
        </button>
      </div>

      <div className="flex flex-wrap gap-2 pb-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter({ ...EMPTY, category: cat })}
            className={chip(filter.category === cat && !filter.subCategory && !filter.purity && !filter.weightGrams)}
          >
            {cat}
          </button>
        ))}
      </div>

      {subLinks.length > 0 && (
        <div className="flex flex-wrap gap-2 pb-6 border-b border-ink/10">
          {subLinks.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={() => setFilter({ ...EMPTY, ...l.query })}
              className={`${chip(isActive(l.query))} !h-8 !px-3.5 !text-xs`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}

      {list.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 pt-8">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="py-20 max-w-md">
          <h2 className="text-4xl">Nothing here yet</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/65">
            We have no pieces listed for this selection. Clear the filters, or tell us what you are looking
            for and our team will get back to you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="h-11 px-6 rounded-full bg-dark text-white text-sm font-semibold hover:bg-[#2b2b2b]"
            >
              Show all pieces
            </button>
            <Link
              to="/contacts"
              className="h-11 px-6 inline-flex items-center rounded-full border border-ink/25 text-sm font-semibold hover:bg-soft"
            >
              Request this design
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
