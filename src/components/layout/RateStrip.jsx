import React from 'react';
import { useRates } from '@/hooks/useRates';
import { formatINR } from '@/utils/pricing';

// Today's board rates, scrolling slowly. Pauses on hover.
export default function RateStrip() {
  const { rates, isLive, updatedAt } = useRates();
  const rows = [
    ['24K gold', rates.gold24k],
    ['22K gold', rates.gold22k],
    ['18K gold', rates.gold18k],
    ['18K rose gold', rates.roseGold18k],
    ['Silver 999', rates.silver999],
    ['Silver 92.5', rates.silver925],
  ];
  const time = updatedAt ? new Date(updatedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : null;
  const line = (k) => (
    <div key={k} className="flex shrink-0 items-center gap-10 pr-10">
      <span className="text-champagne">{isLive ? `${rates.source} rates${time ? `, ${time}` : ''}` : "Board rates"}</span>
      {rows.map(([l, v]) => (
        <span key={l} className="tabular-nums">
          <span className="text-pearl/70">{l}</span> <span className="text-pearl">{formatINR(v)}/g</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="strip overflow-hidden bg-steel text-[12px] text-pearl tracking-wide" aria-label="Today's gold and silver rates">
      <div className="strip-track h-8 items-center">{line('a')}{line('b')}{line('c')}{line('d')}</div>
    </div>
  );
}
