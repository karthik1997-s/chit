import React, { useState } from 'react';
import Animation from '@/components/ui/Animation';
import contact from '@/assets/lottie/contact.json';
import { SHOP, waLink } from '@/config/shop';

const box = 'mt-1 w-full rounded-lg border border-ink/20 px-3 py-2.5';

export default function ContactPage() {
  const [f, setF] = useState({ name: '', phone: '', message: '' });
  const set = (key) => (e) => setF({ ...f, [key]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    window.open(waLink(`Hello ${SHOP.name},\n${f.message}\n\nName: ${f.name}\nMobile: ${f.phone}`), '_blank', 'noopener');
  };
  return (
    <div className="bg-pearl px-5 pb-28 pt-40">
      <div className="mx-auto grid max-w-[1000px] gap-10 md:grid-cols-2">
        <div className="text-ink">
          <h1 className="text-6xl">Contact us</h1>
          <Animation data={contact} className="h-32 w-32" />
          <address className="not-italic">{SHOP.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <a href={SHOP.phoneHref} className="mt-3 block">{SHOP.phone}</a>
          <a href={`mailto:${SHOP.email}`} className="block">{SHOP.email}</a>
          <dl className="mt-4 text-sm">{SHOP.hours.map(([d, t]) => <div key={d}><dt className="inline font-semibold">{d}: </dt><dd className="inline">{t}</dd></div>)}</dl>
          <a href={SHOP.mapsUrl} target="_blank" rel="noreferrer" className="ulink mt-4 inline-block">Get directions</a>
        </div>
        <form onSubmit={send} className="space-y-4 rounded-2xl bg-white p-6 text-sm text-ink">
          <label className="block">Your name<input required value={f.name} onChange={set('name')} className={box} /></label>
          <label className="block">Mobile number<input required type="tel" pattern="[6-9][0-9]{9}" title="10-digit mobile number" value={f.phone} onChange={set('phone')} className={box} /></label>
          <label className="block">Message<textarea required rows="4" value={f.message} onChange={set('message')} className={box} /></label>
          <button type="submit" className="w-full rounded-full bg-[#1f7a4a] py-3.5 text-white">Send on WhatsApp</button>
        </form>
      </div>
    </div>
  );
}
