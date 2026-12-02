import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PhoneCall, MapPin, ArrowRight, Instagram, Facebook, Youtube } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const SHOP = ['Gold', 'Diamond', 'Silver', 'Rose Gold', 'Coins'];

export default function Footer() {
  const navigate = useNavigate();
  const { openPolicy, setFilter, setSearchQuery, notify } = useStore();
  const [email, setEmail] = useState('');

  const shop = (category) => {
    setFilter({ category, subCategory: '', purity: '', weightGrams: null });
    setSearchQuery('');
    navigate('/catalog');
  };

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    notify('Thanks, you are on the list');
    setEmail('');
  };

  const linkCls = 'text-sm text-white/65 hover:text-white text-left transition-colors';
  const head = 'text-sm font-bold mb-4';

  return (
    <footer className="bg-dark text-white mt-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-14 pb-8 max-lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-4">
            <p className="text-2xl font-extrabold tracking-tight">
              Aurum <span className="text-gold">&amp;</span> Chit
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
              BIS 916 hallmarked gold, IGI-certified diamonds, Chettinad silver, 22K coins and the 10+1
              Swarna chit.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                  <Icon className="w-4 h-4" />
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className={head}>Shop</p>
            <ul className="space-y-2.5">
              {SHOP.map((c) => (
                <li key={c}>
                  <button type="button" onClick={() => shop(c)} className={linkCls}>{c}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className={head}>Help</p>
            <ul className="space-y-2.5">
              <li><Link to="/chit" className={linkCls}>Gold chit</Link></li>
              <li><Link to="/about" className={linkCls}>About</Link></li>
              <li><Link to="/contacts" className={linkCls}>Contacts</Link></li>
              <li><Link to="/admin" className={linkCls}>Admin</Link></li>
              <li><button type="button" onClick={() => openPolicy('shipping')} className={linkCls}>Shipping policy</button></li>
              <li><button type="button" onClick={() => openPolicy('privacy')} className={linkCls}>Privacy policy</button></li>
              <li><button type="button" onClick={() => openPolicy('chit-terms')} className={linkCls}>Chit terms</button></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className={head}>Stay updated</p>
            <p className="text-sm text-white/60 mb-3">Get new designs and rate alerts.</p>
            <form onSubmit={subscribe} className="flex items-center gap-2 rounded-full bg-white/10 p-1.5 pl-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 min-w-0 bg-transparent text-sm placeholder:text-white/40 focus:outline-none"
              />
              <button type="submit" aria-label="Subscribe" className="h-10 w-10 rounded-full bg-gold text-ink flex items-center justify-center hover:bg-[#d4b06a]">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <p className="mt-6 flex items-center gap-2 text-sm font-semibold">
              <PhoneCall className="w-4 h-4 text-gold" /> 1800-425-9160
            </p>
            <p className="mt-2 flex items-start gap-2 text-xs text-white/55 leading-relaxed">
              <MapPin className="w-4 h-4 text-gold shrink-0" /> 118, North Usman Road, T. Nagar, Chennai and Karaikudi
            </p>
          </div>
        </div>

        <div className="pt-6 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Aurum &amp; Chit. All rights reserved.</span>
          <span>BIS 916 hallmarked and insured delivery</span>
        </div>
      </div>
    </footer>
  );
}
