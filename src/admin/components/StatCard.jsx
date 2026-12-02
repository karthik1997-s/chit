import React from 'react';

export default function StatCard({ title, value, icon: Icon, dark = false, note }) {
  return (
    <div className={`rounded-2xl p-6 border border-black/[0.06] ${dark ? 'bg-brand text-white' : 'bg-white'}`}>
      <div className="flex items-start justify-between gap-3">
        <p className={`text-sm font-semibold ${dark ? 'text-white/70' : 'text-ink/60'}`}>{title}</p>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${dark ? 'bg-white text-brand' : 'bg-soft'}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-4 text-3xl font-extrabold tracking-tight tabular-nums">{value}</p>
      {note && <p className={`mt-1 text-xs ${dark ? 'text-white/60' : 'text-ink/50'}`}>{note}</p>}
    </div>
  );
}
