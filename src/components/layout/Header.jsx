import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X, Home, Gem, Store, Coins, MapPin, Phone } from 'lucide-react';
import { TLink } from '@/components/ui/Curtain';
import { SHOP } from '@/config/shop';
import MegaMenu, { MENU, link } from './MegaMenu';

const NAV = [
  { to: '/collections', label: 'Collections' },
  { to: '/showroom', label: 'The showroom' },
  { to: '/chit', label: 'Gold chit' },
  { to: '/visit', label: 'Visit us' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(null);
  const dark = pathname === '/' && !menu;
  const { search } = useLocation();
  useEffect(() => { setMenu(null); }, [pathname, search]);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header onMouseLeave={() => setMenu(null)} onKeyDown={(e) => e.key === 'Escape' && setMenu(null)} className={`fixed inset-x-0 top-8 z-40 transition-colors duration-500 ${menu ? 'bg-pearl' : solid ? (dark ? 'bg-night/70 backdrop-blur-xl' : 'bg-pearl/75 backdrop-blur-xl') : 'bg-transparent'}`}>
        <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-5 sm:px-8">
          <TLink to="/" className="flex items-center" aria-label={`${SHOP.name} home`}>
            <img src="/images/logo.png" alt={SHOP.name} className={`h-20 w-auto scale-125 object-contain ${dark ? 'brightness-0 invert' : ''}`} />
          </TLink>
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Main">
            {MENU.map((m) => (
              <button key={m} type="button" onMouseEnter={() => setMenu(m)} onClick={() => setMenu(menu === m ? null : m)} aria-expanded={menu === m} className={`ulink pb-1 text-[14px] ${dark ? 'text-pearl/90' : 'text-ink/90'}`}>{m}</button>
            ))}
            {NAV.slice(1).map((n) => (
              <TLink key={n.to} to={n.to} aria-current={pathname === n.to ? 'page' : undefined} className={`ulink pb-1 text-[14px] tracking-wide ${dark ? 'text-pearl/90' : 'text-ink/90'}`}>
                {n.label}
              </TLink>
            ))}
          </nav>
          <button type="button" className={`p-2 xl:hidden ${dark ? 'text-pearl' : 'text-ink'}`} onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
        {menu && <MegaMenu name={menu} onPick={() => setMenu(null)} />}
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* YouTube-style left slide-over drawer */}
          <div className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col justify-between overflow-y-auto bg-pearl px-3 py-4 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-ink/10 px-2 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <img src="/images/logo.png" alt={SHOP.name} className="h-8 w-auto object-contain" />
                  <span className="font-display text-base tracking-[0.22em] text-ink">{SHOP.name.toUpperCase()}</span>
                </div>
                <button
                  type="button"
                  className="rounded-full p-1.5 text-ink transition hover:bg-ink/10"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-3 flex flex-col gap-1" aria-label="Mobile">
                {[
                  { to: '/', label: 'Home', Icon: Home },
                  { to: '/collections', label: 'Collections', Icon: Gem },
                  { to: '/showroom', label: 'The showroom', Icon: Store },
                  { to: '/chit', label: 'Gold chit', Icon: Coins },
                  { to: '/visit', label: 'Visit us', Icon: MapPin },
                  { to: '/contact', label: 'Contact', Icon: Phone },
                ].map(({ to, label, Icon }) => {
                  const active = pathname === to;
                  return (
                    <TLink
                      key={to}
                      to={to}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-4 rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors ${
                        active
                          ? 'bg-ink/10 text-ink'
                          : 'text-ink/75 hover:bg-ink/5 hover:text-ink'
                      }`}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span>{label}</span>
                    </TLink>
                  );
                })}
              </nav>
              <div className="mt-3 border-t border-ink/10 pt-2">
                {MENU.map((m) => (
                  <TLink key={m} to={link(m === 'Offers' ? { offers: '1' } : { category: m })} onClick={() => setOpen(false)} className="block px-3.5 py-2.5 text-[15px] text-ink">{m}</TLink>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-ink/10 px-3 pt-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-steel/70">Showroom</p>
              <a
                href={SHOP.phoneHref}
                className="mt-1.5 flex items-center gap-2.5 text-sm font-medium text-ink"
              >
                <Phone className="h-4 w-4 text-steel" />
                <span>{SHOP.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
      {/* Mobile bottom navigation bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t backdrop-blur-md md:hidden ${
          dark
            ? 'border-pearl/15 bg-night/95 text-pearl'
            : 'border-ink/10 bg-pearl/95 text-ink'
        }`}
      >
        {[
          { to: '/', label: 'Home', Icon: Home },
          { to: '/collections', label: 'Collections', Icon: Gem },
          { to: '/showroom', label: 'Showroom', Icon: Store },
          { to: '/chit', label: 'Chit', Icon: Coins },
          { to: '/contact', label: 'Contact', Icon: Phone },
        ].map(({ to, label, Icon }) => {
          const active = pathname === to;
          return (
            <TLink
              key={to}
              to={to}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium transition-colors ${
                active
                  ? dark
                    ? 'text-champagne'
                    : 'text-ink'
                  : dark
                    ? 'text-pearl/55 hover:text-pearl'
                    : 'text-steel/70 hover:text-ink'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </TLink>
          );
        })}
      </nav>
    </>
  );
}
