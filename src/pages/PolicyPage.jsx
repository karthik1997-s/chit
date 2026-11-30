import React from 'react';
import { useStore } from '../context/StoreContext';

const POLICY_DOCS = {
  'chit-terms': {
    title: 'Chit Terms and Conditions and Overall Conditions',
    clauses: [
      'Monthly chit installments must be paid on schedule to qualify for the 11th-month bonus.',
      'Accumulated savings are converted to 22K gold value at prevailing rates and redeemed in jewelry or 22K coins.',
      'Sign-in and KYC details are required prior to payment processing across purchases and chit installments.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    clauses: [
      'Customer contact, delivery address, and required tax details are used strictly for order fulfillment, insured shipping, and chit passbook records.',
      'Payments are processed through encrypted gateways without storing sensitive card or UPI PIN credentials.',
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    clauses: [
      'All jewelry and gold coin shipments are insured in transit and delivered in tamper-evident packaging.',
      'Recipient verification and delivery OTP are required at handover.',
    ],
  },
};

export default function PolicyPage() {
  const { activePolicy, setActivePolicy } = useStore();
  const doc = POLICY_DOCS[activePolicy] || POLICY_DOCS['chit-terms'];

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 pt-8">
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => setActivePolicy('chit-terms')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${
            activePolicy === 'chit-terms' ? 'bg-[#111111] text-white' : 'bg-[#F1ECE4] text-neutral-700'
          }`}
        >
          Chit Terms &amp; Overall Conditions
        </button>
        <button
          type="button"
          onClick={() => setActivePolicy('privacy')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${
            activePolicy === 'privacy' ? 'bg-[#111111] text-white' : 'bg-[#F1ECE4] text-neutral-700'
          }`}
        >
          Privacy Policy
        </button>
        <button
          type="button"
          onClick={() => setActivePolicy('shipping')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${
            activePolicy === 'shipping' ? 'bg-[#111111] text-white' : 'bg-[#F1ECE4] text-neutral-700'
          }`}
        >
          Shipping Policy
        </button>
      </div>

      <div className="bg-[#F1ECE4] rounded-3xl p-8 space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#111111]">{doc.title}</h1>
        <div className="space-y-3">
          {doc.clauses.map((c, idx) => (
            <div key={idx} className="bg-white rounded-xl p-4 border border-neutral-200 text-xs text-neutral-700 leading-relaxed">
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
