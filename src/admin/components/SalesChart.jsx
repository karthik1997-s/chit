import React from 'react';

const W = 640, H = 250, P = { l: 52, r: 14, t: 14, b: 30 };

const compact = (n) => (n >= 1e7 ? `${(n / 1e7).toFixed(1)}Cr` : n >= 1e5 ? `${(n / 1e5).toFixed(1)}L` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(Math.round(n)));

function smooth(pts) {
  if (pts.length < 2) return '';
  return pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [x0, y0] = pts[i - 1];
    const cx = (x0 + x) / 2;
    return `${d} C${cx},${y0} ${cx},${y} ${x},${y}`;
  }, '');
}

// Revenue and order count for the last 6 months, drawn as two smooth lines.
export default function SalesChart({ orders }) {
  const now = new Date();
  const buckets = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    return { key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleString('en-IN', { month: 'short' }), revenue: 0, count: 0 };
  });
  orders.forEach((o) => {
    const d = new Date(o.date);
    const b = buckets.find((x) => x.key === `${d.getFullYear()}-${d.getMonth()}`);
    if (b) { b.revenue += o.amount; b.count += 1; }
  });

  const maxR = Math.max(...buckets.map((b) => b.revenue), 1);
  const maxC = Math.max(...buckets.map((b) => b.count), 1);
  const iw = W - P.l - P.r, ih = H - P.t - P.b;
  const x = (i) => P.l + (i * iw) / (buckets.length - 1);
  const yR = (v) => P.t + ih - (v / maxR) * ih;
  const yC = (v) => P.t + ih - (v / maxC) * ih;
  const rev = buckets.map((b, i) => [x(i), yR(b.revenue)]);
  const cnt = buckets.map((b, i) => [x(i), yC(b.count)]);
  const area = `${smooth(rev)} L${x(buckets.length - 1)},${P.t + ih} L${x(0)},${P.t + ih} Z`;

  return (
    <div>
      <div className="mb-2 flex gap-4 text-xs font-semibold">
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-brand" /> Revenue</span>
        <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#1F2937]" /> Orders</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Revenue and orders for the last six months">
        <defs>
          <linearGradient id="rev-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F2551D" stopOpacity="0.12" />
            <stop offset="1" stopColor="#F2551D" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map((t) => (
          <g key={t}>
            <line x1={P.l} x2={W - P.r} y1={P.t + ih - t * ih} y2={P.t + ih - t * ih} stroke="#E5E7EB" />
            <text x={P.l - 8} y={P.t + ih - t * ih + 4} textAnchor="end" fontSize="11" fill="#6B7280">₹{compact(maxR * t)}</text>
          </g>
        ))}
        <path d={area} fill="url(#rev-fill)" />
        <path d={smooth(rev)} fill="none" stroke="#F2551D" strokeWidth="2.5" strokeLinecap="round" />
        <path d={smooth(cnt)} fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
        {rev.map(([px, py], i) => <circle key={`r${i}`} cx={px} cy={py} r="3.5" fill="#F2551D" />)}
        {buckets.map((b, i) => (
          <text key={b.key} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#6B7280">{b.label}</text>
        ))}
      </svg>
    </div>
  );
}
