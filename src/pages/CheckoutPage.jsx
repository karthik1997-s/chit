import React, { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Lock, ShieldCheck, Smartphone, CreditCard, Landmark } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { payWithRazorpay, getPaymentMode } from '../lib/razorpay';
import OrderSummary, { card, summarize } from '../components/PriceDetails';

const STATES = ['Andhra Pradesh','Karnataka','Kerala','Tamil Nadu','Telangana','Puducherry','Maharashtra','Gujarat','Rajasthan','Delhi','Uttar Pradesh','West Bengal','Odisha','Madhya Pradesh','Punjab','Haryana','Bihar','Assam','Goa','Other'];
const STEPS = ['Shipping', 'Payment', 'Review'];
const SAVED = 'aurum-address';

const primary =
  'flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-dark text-sm font-bold text-white hover:bg-accent active:scale-[0.99] disabled:opacity-60 transition';

function Field({ label, children, className = '' }) {
  return (
    <label className={`block rounded-2xl border border-black/10 bg-white px-4 pb-2.5 pt-2 focus-within:border-dark ${className}`}>
      <span className="block text-xs text-ink/50">{label}</span>
      {children}
    </label>
  );
}
const inp = 'w-full bg-transparent text-sm placeholder:text-ink/35 focus:outline-none';

export default function CheckoutPage() {
  const { user, cart, clearCart } = useStore();
  const saved = (() => {
    try { return JSON.parse(localStorage.getItem(SAVED) || 'null'); } catch { return null; }
  })();
  const [step, setStep] = useState(1);
  const [a, setA] = useState({
    email: user?.email || '',
    name: user?.name || '',
    phone: (user?.phone || '').replace(/\D/g, '').slice(-10),
    line1: '', line2: '', city: '', state: 'Tamil Nadu', pin: '', country: 'India',
    ...(saved || {}),
  });
  const [save, setSave] = useState(true);
  const [mode, setMode] = useState('checking');
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');
  const [doneOrder, setDoneOrder] = useState(null);

  useEffect(() => { getPaymentMode().then(setMode); }, []);

  if (!user && !doneOrder) return <Navigate to="/auth" replace />;

  const { total } = summarize(cart);
  const set = (k) => (e) => setA((x) => ({ ...x, [k]: e.target.value }));

  const toPayment = (e) => {
    e.preventDefault();
    try {
      if (save) localStorage.setItem(SAVED, JSON.stringify(a));
      else localStorage.removeItem(SAVED);
    } catch { /* storage unavailable */ }
    setStep(2);
  };

  const pay = async () => {
    setPayError('');
    setPaying(true);
    try {
      await payWithRazorpay({
        cart,
        user,
        address: { name: a.name, phone: a.phone, address: `${a.line1} ${a.line2}`.trim(), city: a.city, pincode: a.pin },
        onSuccess: (v) => {
          setDoneOrder({ orderNo: v.orderId, paymentId: v.paymentId, amount: v.amount });
          clearCart();
          setPaying(false);
        },
        onFailure: (msg) => { setPayError(msg); setPaying(false); },
        onDismiss: () => setPaying(false),
      });
    } catch (err) {
      setPayError(err.message);
      setPaying(false);
    }
  };

  const Notice = () => (
    <>
      {mode === 'none' && (
        <div role="alert" className="mt-5 rounded-2xl bg-[#fff6e0] px-4 py-3 text-sm">
          <p className="font-semibold">Razorpay keys are missing, so the payment window cannot open.</p>
          <p className="mt-1 text-xs text-ink/65">
            Quick test: create <code>.env.local</code> with <code>VITE_RAZORPAY_KEY_ID=rzp_test_YourKeyId</code> and restart <code>npm run dev</code>.
            For server verification, add the keys to <code>.env</code> and run <code>npm run dev:all</code>.
          </p>
        </div>
      )}
      {mode === 'client' && <p className="mt-5 text-xs text-ink/55">Test mode: the payment window opens, but the server does not verify the payment.</p>}
      {payError && <p role="alert" className="mt-4 text-sm text-sale">{payError}</p>}
    </>
  );

  if (doneOrder) {
    return (
      <div className="max-w-[640px] mx-auto px-4 py-20 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" />
        <h1 className="mt-5 text-4xl">Order placed</h1>
        <p className="mt-3 text-sm text-ink/60">
          Order {doneOrder.orderNo} · {formatINR(doneOrder.amount)} paid · Payment ID {doneOrder.paymentId}
        </p>
        <p className="mt-1 text-sm text-ink/60">Insured delivery is being scheduled. A confirmation goes to {user?.email}.</p>
        <Link to="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-dark px-8 text-sm font-bold text-white hover:bg-accent">Continue shopping</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[640px] mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl">Your cart is empty</h1>
        <Link to="/catalog" className="mt-8 inline-flex h-12 items-center rounded-full bg-dark px-8 text-sm font-bold text-white hover:bg-accent">Shop now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 pb-4">
      <div className="flex items-center justify-between text-sm">
        <Link to="/cart" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to cart
        </Link>
        <span className="inline-flex items-center gap-1.5 text-ink/60"><Lock className="h-4 w-4" /> Secure checkout</span>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-10 items-start">
        <div className="max-w-[640px]">
          <h1 className="text-5xl">Checkout</h1>

          <ol className="mt-6 flex items-center gap-3 text-sm">
            {STEPS.map((s, i) => {
              const n = i + 1;
              const on = step === n;
              const done = step > n;
              return (
                <React.Fragment key={s}>
                  <li className="flex items-center gap-2">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${on || done ? 'bg-dark text-white' : 'border border-black/25 text-ink/50'}`}>
                      {done ? <Check className="h-4 w-4" /> : n}
                    </span>
                    <span className={on ? 'font-semibold' : 'text-ink/55'}>{s}</span>
                  </li>
                  {n < 3 && <span className="h-px flex-1 bg-black/15" />}
                </React.Fragment>
              );
            })}
          </ol>

          {step === 1 && (
            <form onSubmit={toPayment} className="mt-9">
              <h2 className="!text-2xl !font-bold !tracking-tight">Contact information</h2>
              <Field label="Email address" className="mt-4">
                <input required type="email" className={inp} placeholder="youremail@example.com" value={a.email} onChange={set('email')} />
              </Field>

              <h2 className="mt-9 !text-2xl !font-bold !tracking-tight">Shipping address</h2>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <Field label="Full name" className="col-span-2"><input required className={inp} value={a.name} onChange={set('name')} /></Field>
                <Field label="Mobile number" className="col-span-2"><input required inputMode="numeric" pattern="[0-9]{10}" className={inp} placeholder="10-digit number" value={a.phone} onChange={set('phone')} /></Field>
                <Field label="Address line 1" className="col-span-2"><input required className={inp} placeholder="House number and street name" value={a.line1} onChange={set('line1')} /></Field>
                <Field label="Address line 2 (optional)" className="col-span-2"><input className={inp} placeholder="Apartment, suite, etc." value={a.line2} onChange={set('line2')} /></Field>
                <Field label="City"><input required className={inp} value={a.city} onChange={set('city')} /></Field>
                <Field label="State">
                  <select className={inp} value={a.state} onChange={set('state')}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
                </Field>
                <Field label="PIN code"><input required inputMode="numeric" pattern="[0-9]{6}" className={inp} value={a.pin} onChange={set('pin')} /></Field>
                <Field label="Country">
                  <select className={inp} value={a.country} onChange={set('country')}><option>India</option></select>
                </Field>
              </div>

              <label className="mt-5 flex items-center gap-2.5 text-sm">
                <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} className="h-4 w-4 accent-[#111111]" />
                Save this information for next time
              </label>

              <button type="submit" className={`${primary} mt-7`}>Continue to payment <ArrowRight className="h-4 w-4" /></button>
            </form>
          )}

          {step === 2 && (
            <div className="mt-9">
              <h2 className="!text-2xl !font-bold !tracking-tight">Payment</h2>
              <div className={`${card} mt-4 p-5`}>
                <p className="flex items-center gap-2 font-semibold"><ShieldCheck className="h-5 w-5 text-accent" /> Pay securely with Razorpay</p>
                <p className="mt-1 text-sm text-ink/60">You will choose how to pay inside the secure Razorpay window.</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs font-semibold">
                  {[[Smartphone, 'UPI'], [CreditCard, 'Cards'], [Landmark, 'Net banking']].map(([Icon, t]) => (
                    <span key={t} className="rounded-2xl bg-soft py-3.5"><Icon className="mx-auto mb-1.5 h-5 w-5" />{t}</span>
                  ))}
                </div>
              </div>
              <Notice />
              <div className="mt-7 flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="h-14 rounded-2xl border border-black/20 px-6 text-sm font-bold hover:bg-soft">Back</button>
                <button type="button" onClick={() => setStep(3)} className={primary}>Review order <ArrowRight className="h-4 w-4" /></button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="mt-9">
              <h2 className="!text-2xl !font-bold !tracking-tight">Review</h2>
              <div className={`${card} mt-4 divide-y divide-black/10 text-sm`}>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs text-ink/50">Contact</p>
                    <p className="mt-0.5 font-semibold">{a.email}</p>
                  </div>
                  <button type="button" onClick={() => setStep(1)} className="font-semibold text-accent">Edit</button>
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs text-ink/50">Ship to</p>
                    <p className="mt-0.5 font-semibold">{a.name}, {a.phone}</p>
                    <p className="text-ink/65">{[a.line1, a.line2, a.city, a.state, a.pin].filter(Boolean).join(', ')}</p>
                  </div>
                  <button type="button" onClick={() => setStep(1)} className="font-semibold text-accent">Edit</button>
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs text-ink/50">Payment</p>
                    <p className="mt-0.5 font-semibold">Razorpay (UPI, cards, net banking)</p>
                  </div>
                  <button type="button" onClick={() => setStep(2)} className="font-semibold text-accent">Edit</button>
                </div>
              </div>
              <Notice />
              <button type="button" onClick={pay} disabled={paying} className={`${primary} mt-7`}>
                {paying ? 'Opening payment…' : <>Pay {formatINR(total)} <ArrowRight className="h-4 w-4" /></>}
              </button>
            </div>
          )}
        </div>

        <OrderSummary cart={cart} showItems />
      </div>
    </div>
  );
}
