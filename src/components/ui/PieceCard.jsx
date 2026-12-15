import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TLink } from '@/components/ui/Curtain';

// A piece in the showroom: rounded photo with a frosted glass panel holding the name, facts and a go button.
export default function PieceCard({ p }) {
  return (
    <TLink to={`/piece/${p.id}`} className="piece group relative block overflow-hidden rounded-[28px] bg-sage" aria-label={p.name}>
      <div className="aspect-[4/5]">
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
      </div>
      {p.badge && (
        <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide text-steelDeep">{p.badge}</span>
      )}
      <div className="glass absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 rounded-[22px] p-4">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[19px] leading-tight text-ink">{p.name}</h3>
          <p className="mt-1 text-[13px] text-ink/65">{p.purity} · {p.weightGrams} g · {p.subCategory}</p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-steel text-pearl transition group-hover:bg-steelDeep" aria-hidden="true">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </TLink>
  );
}
