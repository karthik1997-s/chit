import React, { useState } from 'react';
import { Lock, BadgeCheck, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const field =
  'h-12 w-full rounded-full border border-black/10 bg-white px-5 text-sm placeholder:text-ink/35 focus:border-dark focus:outline-none';
const lab = 'mb-1.5 block text-sm font-semibold';

export default function AuthPage() {
  const { authMessage, completeAuth, openPolicy } = useStore();
  const [mode, setMode] = useState('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return setError('Email and password are required.');
    if (mode === 'signup') {
      if (!name.trim() || !phone.trim()) return setError('Please enter your name and mobile number.');
      if (!agree) return setError('Please agree to the terms to create your account.');
    }
    return completeAuth({
      name: mode === 'signup' ? name.trim() : email.split('@')[0],
      email: email.trim(),
      phone: phone.trim() || '+91 98400 00000',
      id: 'MEM-' + Math.floor(10000 + Math.random() * 90000),
    });
  };

  const signup = mode === 'signup';

  return (
    <div className="bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-2 gap-8 lg:min-h-[640px]">
        <div className="flex items-center justify-center py-6">
          <div className="w-full max-w-[400px]">
            <h1 className="text-center text-3xl">{signup ? 'Create your account' : 'Welcome back'}</h1>
            <p className="mt-2 text-center text-sm text-ink/55">
              {signup ? 'Save your orders, wishlist and Swarna chit in one place.' : 'Log in to see your orders and chit.'}
            </p>

            {authMessage && (
              <p className="mt-5 flex items-center gap-2 rounded-2xl bg-soft px-4 py-3 text-xs text-ink/80">
                <Lock className="h-4 w-4 shrink-0 text-accent" /> {authMessage}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {signup && (
                <div>
                  <label htmlFor="a-name" className={lab}>Name</label>
                  <input id="a-name" className={field} placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              )}
              <div>
                <label htmlFor="a-email" className={lab}>Email</label>
                <input id="a-email" type="email" className={field} placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              {signup && (
                <div>
                  <label htmlFor="a-phone" className={lab}>Mobile number</label>
                  <input id="a-phone" type="tel" className={field} placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              )}
              <div>
                <label htmlFor="a-pass" className={lab}>Password</label>
                <input id="a-pass" type="password" className={field} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>

              {signup && (
                <label className="flex items-start gap-2.5 text-xs text-ink/70">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#111111]" />
                  <span>
                    I agree to the{' '}
                    <button type="button" onClick={() => openPolicy('chit-terms')} className="font-semibold underline">Terms</button>,{' '}
                    <button type="button" onClick={() => openPolicy('privacy')} className="font-semibold underline">Privacy Policy</button> and{' '}
                    <button type="button" onClick={() => openPolicy('shipping')} className="font-semibold underline">Shipping Policy</button>
                  </span>
                </label>
              )}

              {error && <p role="alert" className="text-xs text-sale">{error}</p>}

              <button type="submit" className="h-12 w-full rounded-full bg-dark text-sm font-bold text-white hover:bg-accent active:scale-[0.99] transition">
                {signup ? 'Sign up' : 'Log in'}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-ink/65">
              {signup ? 'Already have an account?' : 'New here?'}{' '}
              <button type="button" onClick={() => { setMode(signup ? 'login' : 'signup'); setError(''); }} className="font-semibold text-accent">
                {signup ? 'Log in' : 'Create an account'}
              </button>
            </p>
          </div>
        </div>

        <div className="relative hidden lg:block overflow-hidden rounded-[40px] bg-soft">
          <img src={PRODUCTS[0].image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-x-8 bottom-8 text-center text-white">
            <p className="text-3xl font-extrabold leading-tight tracking-tight">Hallmarked gold, priced at today's rate</p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-white/80">
              Every piece shows its metal value, making charge and GST before you pay.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {[[BadgeCheck, 'BIS 916 hallmark'], [Truck, 'Insured delivery']].map(([Icon, t]) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-xs font-medium">
                  <Icon className="h-4 w-4" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
