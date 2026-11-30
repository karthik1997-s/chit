import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, ShoppingCart, Search, ShoppingBag, Heart, User, LogOut, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { BULLION_RATES, HEADER_NAV, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import RateTicker from './RateTicker';

function MinimalHeader({ right }) {
  return (
    <header className="bg-white border-b border-black/5">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <svg viewBox="0 0 36 24" className="w-9 h-6" aria-hidden="true">
            <circle cx="13" cy="12" r="7.5" fill="none" stroke="#C8A25E" strokeWidth="2.2" />
            <circle cx="23" cy="12" r="7.5" fill="none" stroke="#111111" strokeWidth="2.2" />
          </svg>
          <span className="text-[22px] font-extrabold tracking-tight leading-none">Aurum &amp; Chit</span>
        </Link>
        {right}
      </div>
    </header>
  );
}

const EMPTY = { category: 'All', subCategory: '', purity: '', weightGrams: null };

export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {
    user,
    signOut,
    guardPaymentRoute,
    setFilter,
    searchQuery,
    setSearchQuery,
    cartCount,
    wishlist,
    openPolicy,
  } = useStore();

  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // One handler for every menu link: catalog filter, plain route or policy page.
  const go = (item, sub) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (sub?.to) return navigate(sub.to);
    if (sub?.policy) return openPolicy(sub.policy);
    const q = sub?.query || { category: item.category };
    setFilter({ ...EMPTY, ...q, category: q.category || 'All' });
    setSearchQuery('');
    return navigate('/catalog');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setFilter(EMPTY);
    setSearchOpen(false);
    setMobileOpen(false);
    navigate('/catalog');
  };

  const active = HEADER_NAV.find((i) => i.id === openMenu && i.subGroups);

  if (pathname === '/auth' || pathname === '/checkout') {
    return (
      <MinimalHeader
        right={
          pathname === '/auth' ? (
            <Link to="/catalog" className="text-sm font-semibold hover:text-accent">Continue shopping</Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm text-ink/60">
              <ShieldCheck className="w-4 h-4" /> 100% secure payments
            </span>
          )
        }
      />
    );
  }

  const navCls = (on) =>
    `relative inline-flex items-center gap-1 px-3 py-6 text-[13px] font-semibold transition-colors after:absolute after:inset-x-3 after:bottom-4 after:h-[2px] after:bg-[#C8A25E] after:origin-left after:transition-transform ${
      on ? 'text-ink after:scale-x-100' : 'text-ink/70 hover:text-ink after:scale-x-0'
    }`;

  const iconBtn =
    'relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-soft transition-colors';

  return (
    <header className="sticky top-0 z-40 bg-paper">
      <RateTicker />

      <div onMouseLeave={() => setOpenMenu(null)} className="border-b border-ink/10">
        {/* Main bar */}
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className={`${iconBtn} lg:hidden -ml-2`}
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link
            to="/"
            onClick={() => setFilter(EMPTY)}
            className="flex items-center gap-2.5 shrink-0 max-lg:absolute max-lg:left-1/2 max-lg:-translate-x-1/2"
          >
            <svg viewBox="0 0 36 24" className="w-9 h-6" aria-hidden="true">
              <circle cx="13" cy="12" r="7.5" fill="none" stroke="#C8A25E" strokeWidth="2.2" />
              <circle cx="23" cy="12" r="7.5" fill="none" stroke="#111111" strokeWidth="2.2" />
            </svg>
            <span className="font-display text-[28px] leading-none text-dark whitespace-nowrap">
              Aurum <span className="text-accent">&amp;</span> Chit
            </span>
          </Link>

          <ul className="hidden lg:flex items-center">
            {HEADER_NAV.map((item) => {
              const hasSub = Boolean(item.subGroups);
              const open = openMenu === item.id;
              return (
                <li
                  key={item.id}
                  onMouseEnter={() => setOpenMenu(hasSub ? item.id : null)}
                  onFocus={() => setOpenMenu(hasSub ? item.id : null)}
                >
                  {item.to ? (
                    <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => navCls(isActive || open)}>
                      {item.label}
                      {hasSub && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                    </NavLink>
                  ) : (
                    <button
                      type="button"
                      onClick={() => go(item)}
                      aria-haspopup="true"
                      aria-expanded={open}
                      className={navCls(open)}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                setOpenMenu(null);
              }}
              aria-label="Search"
              className={iconBtn}
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link to="/catalog" aria-label="Wishlist" className={`${iconBtn} max-sm:hidden`}>
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-sale text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-1.5 ml-1 pl-1 pr-1 py-1 rounded-full bg-soft">
                <span className="w-8 h-8 rounded-full bg-dark text-white text-xs font-bold flex items-center justify-center uppercase">
                  {user.name.charAt(0)}
                </span>
                <span className="hidden xl:inline text-xs font-semibold max-w-[90px] truncate">{user.name}</span>
                <button onClick={signOut} title="Sign out" aria-label="Sign out" className="p-2 rounded-full hover:bg-white">
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() =>
                  guardPaymentRoute('/checkout', 'Sign in or create an account to manage orders and payments.')
                }
                aria-label="Sign in"
                className={`${iconBtn} lg:w-auto lg:px-3 lg:gap-2 lg:text-[13px] lg:font-semibold`}
              >
                <User className="w-[18px] h-[18px]" />
                <span className="hidden lg:inline">Sign in</span>
              </button>
            )}

            <Link
              to="/cart"
              aria-label={`Cart, ${cartCount} items`}
              className="relative ml-1 inline-flex items-center gap-2 h-10 pl-3.5 pr-4 rounded-full bg-dark text-white text-[13px] font-semibold hover:bg-[#2b2b2b] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span key={cartCount} className="tabular-nums pop">{cartCount}</span>
            </Link>
          </div>
        </div>

        {/* Popsa-style menu: dimmed page + floating rounded card */}
        {active && (
          <>
            <div className="hidden lg:block pointer-events-none absolute inset-x-0 top-full h-screen bg-black/35 menu-in" />
            <div className="hidden lg:block absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[min(1100px,calc(100vw-48px))]">
              <div className="menu-in rounded-[32px] bg-white p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]">
                <div className="flex items-baseline justify-between gap-6">
                  <p className="text-4xl font-bold tracking-tight text-ink">{active.label}</p>
                  <button
                    type="button"
                    onClick={() => go(active, active.to ? { to: active.to } : undefined)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 hover:text-ink"
                  >
                    {active.to ? `Open ${active.label}` : `Shop all ${active.label}`} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-x-12 gap-y-10">
                  {active.subGroups.map((grp) => (
                    <div key={grp.heading}>
                      <p className="text-xl font-semibold text-ink mb-4">{grp.heading}</p>
                      <ul className="space-y-2.5">
                        {grp.links.map((sub) => (
                          <li key={sub.label}>
                            <button
                              type="button"
                              onClick={() => go(active, sub)}
                              className="text-[15px] text-ink/65 hover:text-ink text-left transition-colors"
                            >
                              {sub.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Search panel */}
      {searchOpen && (
        <div className="menu-in absolute inset-x-0 top-full bg-paper border-b border-ink/10 shadow-lg">
          <form onSubmit={handleSearch} className="max-w-[860px] mx-auto px-4 sm:px-6 py-5 flex items-center gap-3">
            <Search className="w-5 h-5 text-ink/50 shrink-0" />
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 22K gold ring, diamond, Chettinad silver, 10 g coin"
              className="flex-1 min-w-0 bg-transparent font-display text-2xl placeholder:text-ink/35 focus:outline-none"
            />
            <button type="submit" className="h-10 px-5 rounded-full bg-dark text-white text-[13px] font-semibold hover:bg-[#2b2b2b]">
              Search
            </button>
            <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search" className={iconBtn}>
              <X className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="drawer-in lg:hidden fixed inset-0 z-50 bg-paper overflow-y-auto">
          <div className="h-16 px-4 flex items-center justify-between border-b border-ink/10">
            <span className="font-display text-2xl text-dark">Aurum &amp; Chit</span>
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className={iconBtn}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSearch} className="px-4 pt-4">
            <div className="flex items-center gap-2 bg-soft rounded-lg px-3 py-2.5">
              <Search className="w-4 h-4 text-ink/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jewellery and coins"
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>
          </form>

          <ul className="px-4 py-2">
            {HEADER_NAV.map((item) => {
              const open = mobileSection === item.id;
              if (!item.subGroups) {
                return (
                  <li key={item.id} className="border-b border-ink/10">
                    <Link to={item.to} onClick={() => setMobileOpen(false)} className="block py-4 font-display text-2xl">
                      {item.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={item.id} className="border-b border-ink/10">
                  <button
                    type="button"
                    onClick={() => setMobileSection(open ? null : item.id)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between py-4 font-display text-2xl"
                  >
                    {item.label}
                    <ChevronDown className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && (
                    <div className="pb-4 space-y-4">
                      <button
                        type="button"
                        onClick={() => go(item, item.to ? { to: item.to } : undefined)}
                        className="text-sm font-semibold text-accent"
                      >
                        {item.to ? `Open ${item.label}` : `Shop all ${item.label}`}
                      </button>
                      {item.subGroups.map((grp) => (
                        <div key={grp.heading}>
                          <p className="text-xs font-semibold text-ink/55 mb-1.5">{grp.heading}</p>
                          <div className="flex flex-wrap gap-2">
                            {grp.links.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => go(item, sub)}
                                className="px-3 py-1.5 rounded-full bg-soft text-[13px] font-medium"
                              >
                                {sub.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
