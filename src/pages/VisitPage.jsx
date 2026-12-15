import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, MessageCircle } from 'lucide-react';
import { SHOP, waLink } from '@/config/shop';

const field = 'w-full rounded-[10px] border border-ink/20 bg-white/70 px-4 py-3.5 text-[15px] outline-none transition focus:border-brass';

export default function VisitPage() {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Hello ${SHOP.name}, I am ${f.get('name')}. ${f.get('message')} Please call me on ${f.get('phone')}.`;
    window.open(waLink(msg), '_blank', 'noopener');
    setSent(true);
  };

  return (
    <div className="bg-mint pb-28 pt-40 text-ink">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <h1 className="text-6xl leading-none sm:text-8xl">Visit us</h1>
        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="space-y-9 text-[16px]">
            <div className="flex gap-4"><MapPin className="mt-1 h-5 w-5 shrink-0 text-brass" /><div>{SHOP.address.map((l) => <p key={l}>{l}</p>)}<a href={SHOP.mapsUrl} target="_blank" rel="noreferrer" className="ulink mt-2 inline-block text-brass">Open in Google Maps</a></div></div>
            <div className="flex gap-4"><Clock className="mt-1 h-5 w-5 shrink-0 text-brass" /><div className="space-y-1">{SHOP.hours.map(([d, t]) => <p key={d}><span className="text-ink/55">{d}:</span> {t}</p>)}</div></div>
            <a href={SHOP.phoneHref} className="flex gap-4 hover:text-brass"><Phone className="mt-1 h-5 w-5 shrink-0 text-brass" />{SHOP.phone}</a>
            <a href={`mailto:${SHOP.email}`} className="flex gap-4 hover:text-brass"><Mail className="mt-1 h-5 w-5 shrink-0 text-brass" />{SHOP.email}</a>
            <div className="overflow-hidden rounded-[14px]"><img src="/images/shop-2.jpg" alt="Minestone showroom interior" loading="lazy" className="aspect-[16/9] w-full object-cover" /></div>
          </div>

          <div className="rounded-[14px] bg-sage p-7 sm:p-10">
            <h2 className="text-4xl sm:text-5xl">Tell us what you are looking for</h2>
            <p className="mt-3 text-[15px] text-ink/65">We will message you back on WhatsApp and have the pieces ready when you arrive.</p>
            {sent ? (
              <p className="mt-8 rounded-[10px] bg-white/70 p-5 text-[15px]" role="status">WhatsApp should have opened with your message. If it did not, call us on {SHOP.phone}.</p>
            ) : (
              <form onSubmit={submit} className="mt-8 space-y-4">
                <div><label htmlFor="name" className="mb-1.5 block text-sm">Your name</label><input id="name" name="name" required autoComplete="name" className={field} /></div>
                <div><label htmlFor="phone" className="mb-1.5 block text-sm">Phone number</label><input id="phone" name="phone" required type="tel" autoComplete="tel" className={field} /></div>
                <div><label htmlFor="message" className="mb-1.5 block text-sm">What would you like to see?</label><textarea id="message" name="message" required rows="4" className={field} placeholder="For example: a 22K necklace for a wedding in March" /></div>
                <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-steel px-8 py-4 text-sm text-pearl transition hover:bg-steelDeep"><MessageCircle className="h-4 w-4" />Send on WhatsApp</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
