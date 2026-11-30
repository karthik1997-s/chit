import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-8">
      <div className="bg-[#F1ECE4] rounded-3xl p-8 sm:p-12 space-y-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#9A6F2B]">
          <ShieldCheck className="w-4 h-4" /> ABOUT AURUM &amp; CHIT
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-[#111111]">
          Hallmarked Gold, Diamond, Chettinad Silver &amp; Chit Plans
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed max-w-2xl">
          We craft 22K and 18K gold rings, diamond rings, Chettinad and other silver collections,
          18K rose gold rings, and 22K coins (1g, 4g, 8g, 10g) alongside transparent gold chit plans.
        </p>
        <Link
          to="/catalog"
          className="inline-block bg-[#111111] text-white text-xs font-bold px-7 py-3.5 rounded-full"
        >
          Browse Catalog
        </Link>
      </div>
    </div>
  );
}
