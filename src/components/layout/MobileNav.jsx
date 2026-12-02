import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Badge } from 'antd';
import { Home, LayoutGrid, Coins, ShoppingBag, User, ChevronRight, ChevronLeft, X, LogOut, ArrowRight } from 'lucide-react';
import { HEADER_NAV } from '@/config/nav';
import { useStore } from '@/context/StoreContext';

const EMPTY = { category: 'All', subCategory: '', purity: '', weightGrams: null };

export default function MobileNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, signOut, cartCount, setFilter, setSearchQuery, openPolicy } = useStore();
  const [sheet, setSheet] = useState(null); // null | 'menu' | 'account'
  const [section, setSection] = useState(null);

  const close = () => {
    setSheet(null);
    setSection(null);
  };

  useEffect(close, [pathname]);

  useEffect(() => {
    if (!sheet) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [sheet]);

  if (pathname === '/auth' || pathname === '/checkout') return null;

  const go = (item, sub) => {
    close();
    if (sub?.to) return navigate(sub.to);
    if (sub?.policy) return openPolicy(sub.policy);
    const q = sub?.query || { category: item.category };
    setFilter({ ...EMPTY, ...q, category: q.category || 'All' });
    setSearchQuery('');
    return navigate('/catalog');
  };

  const active = HEADER_NAV.find((i) => i.id === section);

  const tab = (on) =>
    `flex flex-1 flex-col items-center gap-1 pt-2 pb-1.5 text-[10px] font-semibold transition-colors ${on ? 'text-ink' : 'text-ink/55'}`;
  const pill = (on) =>
    `flex h-8 w-14 items-center justify-center rounded-2xl transition-colors ${on ? 'bg-dark text-white' : ''}`;

  return (
    <>
      <nav
        aria-label="Main"
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.18)]"
      >
        <div className="mx-auto flex max-w-[560px] px-2">
          <Link to="/" className={tab(pathname === '/' && !sheet)}>
            <span className={pill(pathname === '/' && !sheet)}><Home className="h-5 w-5" /></span>
            Home
          </Link>
          <button type="button" onClick={() => { setSection(null); setSheet('menu'); }} aria-haspopup="dialog" className={tab(sheet === 'menu' || pathname === '/catalog')}>
            <span className={pill(sheet === 'menu' || pathname === '/catalog')}><LayoutGrid className="h-5 w-5" /></span>
            Menu
          </button>
          <Link to="/chit" className={tab(pathname === '/chit')}>
            <span className={pill(pathname === '/chit')}><Coins className="h-5 w-5" /></span>
            Chit
          </Link>
          <Link to="/cart" className={tab(pathname === '/cart')}>
            <span className={pill(pathname === '/cart')}>
              <Badge count={cartCount} size="small" offset={[6, -4]}>
                <ShoppingBag className="h-5 w-5" />
              </Badge>
            </span>
            Cart
          </Link>
          <button
            type="button"
            onClick={() => (user ? setSheet('account') : navigate('/auth'))}
            className={tab(sheet === 'account')}
          >
            <span className={pill(sheet === 'account')}><User className="h-5 w-5" /></span>
            {user ? 'Account' : 'Sign in'}
          </button>
        </div>
      </nav>

      {sheet && (
        <div className="lg:hidden fixed inset-0 z-50">
          <button type="button" aria-label="Close" onClick={close} className="menu-in absolute inset-0 bg-black/40" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={sheet === 'menu' ? 'Menu' : 'Account'}
            className="sheet-up absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-white pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
          >
            <div className="sticky top-0 z-10 bg-white px-5 pb-3 pt-3">
              <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-black/15" />
              <div className="flex items-center gap-2">
                {sheet === 'menu' && section && (
                  <button type="button" onClick={() => setSection(null)} aria-label="Back to main menu" className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-soft">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}
                <p className="flex-1 text-2xl font-extrabold tracking-tight">
                  {sheet === 'account' ? 'My account' : active ? active.label : 'Menu'}
                </p>
                <button type="button" onClick={close} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full bg-soft">
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {sheet === 'account' && user && (
              <div className="px-5">
                <div className="rounded-2xl bg-soft p-4">
                  <p className="font-bold">{user.name}</p>
                  <p className="mt-0.5 text-sm text-ink/60">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => { signOut(); close(); }}
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-black/15 text-sm font-bold"
                >
                  <LogOut className="h-4 w-4" /> Sign out
                </button>
              </div>
            )}

            {sheet === 'menu' && !active && (
              <ul className="px-5">
                {HEADER_NAV.map((item) => (
                  <li key={item.id} className="border-b border-black/5 last:border-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (item.subGroups) setSection(item.id);
                        else { close(); navigate(item.to); }
                      }}
                      className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold"
                    >
                      {item.label}
                      {item.subGroups ? <ChevronRight className="h-5 w-5 text-ink/40" /> : <ArrowRight className="h-4 w-4 text-ink/40" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {sheet === 'menu' && active && (
              <div className="px-5">
                <button
                  type="button"
                  onClick={() => go(active, active.to ? { to: active.to } : undefined)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-dark text-sm font-bold text-white"
                >
                  {active.to ? `Open ${active.label}` : `Shop all ${active.label}`} <ArrowRight className="h-4 w-4" />
                </button>
                <div className="mt-6 space-y-6">
                  {active.subGroups.map((grp) => (
                    <div key={grp.heading}>
                      <p className="mb-2.5 text-sm font-bold text-ink/55">{grp.heading}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {grp.links.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => go(active, sub)}
                            className="min-h-12 rounded-2xl bg-soft px-3.5 py-2.5 text-left text-sm font-semibold active:bg-[#E7DFD2]"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
