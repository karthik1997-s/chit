import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { formatINR } from '@/utils/pricing';
import { useRates } from '@/hooks/useRates';
import { useStore } from '@/context/StoreContext';

export default function ChitPage() {
  const { rates } = useRates();
  const { user, guardPaymentRoute, openPolicy } = useStore();
  const [monthly, setMonthly] = useState(5000);
  const [nominee, setNominee] = useState('');
  const [passbook, setPassbook] = useState(null);

  const maturity = monthly * 11;
  const estGrams = (maturity / rates.gold22k).toFixed(3);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guardPaymentRoute('/chit', 'Please Sign In or Sign Up to pay your first Chit installment.')) {
      return;
    }
    setPassbook({
      id: 'CHIT-' + Math.floor(10000 + Math.random() * 90000),
      monthly,
      maturity,
      estGrams,
      nominee: nominee || 'Nominee',
    });
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-8 space-y-8">
      <div className="bg-[#111111] text-white rounded-3xl p-8 sm:p-10">
        <span className="inline-flex items-center gap-1.5 bg-[#D2452B] text-xs font-bold px-3.5 py-1 rounded-xl mb-3">
          <Sparkles className="w-3.5 h-3.5" /> 10+1 GOLD CHIT APPLICATION
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold mb-2">
          Monthly Gold Chit &amp; Maturity Calculator
        </h1>
        <p className="text-xs sm:text-sm text-neutral-300">
          Pay 10 monthly installments and receive the 11th month bonus toward 22K gold jewelry or coins.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-[#F1ECE4] rounded-3xl p-7 space-y-5">
          <h2 className="text-lg font-bold">Calculator</h2>
          <div className="flex justify-between text-xs font-bold">
            <span>Monthly Installment</span>
            <span className="text-[#9A6F2B] text-base font-bold tabular-nums">
              {formatINR(monthly)}
            </span>
          </div>
          <input
            type="range"
            min="2000"
            max="50000"
            step="1000"
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value))}
            className="w-full accent-[#111111]"
          />
          <div className="bg-white rounded-xl p-4 text-xs space-y-2 border border-neutral-200">
            <div className="flex justify-between font-bold text-sm">
              <span>11-Month Value</span>
              <span className="text-[#9A6F2B] tabular-nums">{formatINR(maturity)}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Est. 22K Gold (@ {formatINR(rates.gold22k)}/g)</span>
              <span className="font-bold tabular-nums">≈ {estGrams}g</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openPolicy('chit-terms')}
            className="text-xs font-bold underline text-neutral-700"
          >
            View Chit Terms and Conditions and Overall Conditions
          </button>
        </div>

        <div className="lg:col-span-6 bg-[#F1ECE4] rounded-3xl p-7">
          {passbook ? (
            <div className="bg-white rounded-3xl p-7 text-center space-y-3 border border-emerald-200">
              <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-bold">Passbook Activated: {passbook.id}</h3>
              <p className="text-xs text-neutral-600">
                Monthly: <strong>{formatINR(passbook.monthly)}</strong> • Est. Gold:{' '}
                <strong>{passbook.estGrams}g</strong>
              </p>
              <button
                type="button"
                onClick={() => setPassbook(null)}
                className="bg-[#111111] text-white text-xs font-bold px-6 py-3 rounded-full"
              >
                New Chit Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-bold">Chit Enrollment</h2>
              <div>
                <label className="block text-xs font-bold mb-1">Nominee Name *</label>
                <input
                  required
                  type="text"
                  value={nominee}
                  onChange={(e) => setNominee(e.target.value)}
                  placeholder="Nominee full name"
                  className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#111111] hover:bg-[#2b2b2b] text-white text-xs font-bold py-4 rounded-xl transition"
              >
                {user
                  ? `PAY FIRST INSTALLMENT (${formatINR(monthly)})`
                  : 'SIGN IN TO PAY CHIT INSTALLMENT'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
