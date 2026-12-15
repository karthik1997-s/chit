import React from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { TLink } from '@/components/ui/Curtain';
import { SHOP, waLink } from '@/config/shop';

export default function Footer() {
  return (
    <footer className="bg-steel text-pearl/85">
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="font-display text-4xl tracking-[0.25em] text-champagne">{SHOP.name.toUpperCase()}</div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-pearl/70">{SHOP.tagline} Every piece is hallmarked and can be tried on at the showroom.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          <TLink to="/collections" className="ulink w-fit">Collections</TLink>
          <TLink to="/showroom" className="ulink w-fit">The showroom</TLink>
          <TLink to="/chit" className="ulink w-fit">Gold chit</TLink>
          <TLink to="/visit" className="ulink w-fit">Visit us</TLink>
        </nav>
        <div className="space-y-1 text-sm">
          {SHOP.hours.map(([d, t]) => (
            <p key={d}><span className="text-pearl/55">{d}</span><br />{t}</p>
          ))}
        </div>
        <div className="space-y-3 text-sm">
          <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" /><span>{SHOP.address.join(', ')}</span></p>
          <a href={SHOP.phoneHref} className="flex gap-3 hover:text-champagne"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />{SHOP.phone}</a>
          <a href={waLink(`Hello ${SHOP.name}, I would like to know more.`)} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-champagne"><MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />WhatsApp us</a>
        </div>
      </div>
      <div className="border-t border-pearl/20 px-5 py-5 text-center text-xs text-pearl/55">
        © {new Date().getFullYear()} {SHOP.name}. Prices shown on this site are indicative and confirmed at the showroom.
      </div>
    </footer>
  );
}
