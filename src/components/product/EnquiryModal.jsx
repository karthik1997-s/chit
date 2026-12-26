import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { SHOP, waLink } from '@/config/shop';
import { formatINR } from '@/utils/pricing';

const saved = () => { try { return JSON.parse(localStorage.getItem('customer')) || {}; } catch { return {}; } };
const FIELDS = [['name', 'Your name', { required: true }], ['phone', 'Mobile number', { required: true, type: 'tel', pattern: '[6-9][0-9]{9}', title: '10-digit mobile number', inputMode: 'numeric' }], ['city', 'City or pincode', { required: true }], ['note', 'Message (optional)', {}]];

export default function EnquiryModal({ product: p, price, rates, onClose }) {
  const [form, setForm] = useState(() => ({ ...saved(), note: '' }));
  const send = (e) => {
    e.preventDefault();
    const { note, ...customer } = form;
    try { localStorage.setItem('customer', JSON.stringify(customer)); } catch { /* storage blocked */ }
    const text = [
      `Hello ${SHOP.name}, I am interested in this piece.`, '',
      '*Product*', p.name, `Code: ${p.sku}`, `${p.category}, ${p.purity}, ${p.weightGrams} g`,
      `Price: ${formatINR(price.finalPrice)} (incl. GST)`, `Rate used: ${formatINR(price.ratePerGram)}/g (${rates.source})`,
      `Link: ${window.location.href}`, '',
      '*My details*', `Name: ${form.name}`, `Mobile: ${form.phone}`, `City: ${form.city}`, note && `Message: ${note}`,
    ].filter((l) => l !== '' ? Boolean(l) : true).join('\n');
    window.open(waLink(text), '_blank', 'noopener');
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4" role="dialog" aria-modal="true" aria-label="WhatsApp enquiry">
      <form onSubmit={send} className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6">
        <div className="flex items-center justify-between text-ink"><span className="text-lg font-semibold">Your details</span><button type="button" onClick={onClose} aria-label="Close"><X className="h-5 w-5" /></button></div>
        {FIELDS.map(([key, label, attrs]) => (
          <label key={key} className="block text-sm text-ink/70">{label}
            <input {...attrs} value={form[key] || ''} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-1 w-full rounded-lg border border-ink/20 px-3 py-2.5 text-ink" />
          </label>
        ))}
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1f7a4a] py-3.5 text-white"><MessageCircle className="h-4 w-4" />Send on WhatsApp</button>
      </form>
    </div>
  );
}
