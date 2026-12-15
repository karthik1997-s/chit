import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SHOP } from '@/config/shop';

const Ctx = createContext({ go: () => {} });
export const useCurtain = () => useContext(Ctx);

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Wipes a steel curtain up over the page, swaps the route underneath, then lifts it away.
export function CurtainProvider({ children }) {
  const navigate = useNavigate();
  const loc = useLocation();
  const [phase, setPhase] = useState('idle');
  const busy = useRef(false);
  const here = useRef('');
  here.current = loc.pathname + loc.search;

  const go = useCallback((to) => {
    if (busy.current) return;
    if (to === here.current) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (reduced()) { navigate(to); window.scrollTo(0, 0); return; }
    busy.current = true;
    setPhase('cover');
    setTimeout(() => {
      navigate(to);
      window.scrollTo(0, 0);
      setPhase('reveal');
      setTimeout(() => { setPhase('idle'); busy.current = false; }, 720);
    }, 680);
  }, [navigate]);

  // Back and forward buttons should also start at the top.
  useEffect(() => {
    const onPop = () => window.scrollTo(0, 0);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div className="curtain" data-phase={phase} aria-hidden="true">
        <div className="mark text-center">
          <div className="mx-auto mb-4 h-16 w-10 rounded-t-full border border-steel/60" />
          <div className="font-display text-3xl tracking-[0.35em] text-steel">{SHOP.name.toUpperCase()}</div>
        </div>
      </div>
    </Ctx.Provider>
  );
}

// A normal link that plays the curtain transition.
export function TLink({ to, children, onClick, ...rest }) {
  const { go } = useCurtain();
  return (
    <a
      href={to}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.(e);
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
