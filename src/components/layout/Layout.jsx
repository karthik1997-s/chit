import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import RateStrip from './RateStrip';
import Header from './Header';
import Footer from './Footer';
import { ScrollBar } from '@/components/ui/motion';

export default function Layout({ children }) {
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const root = mainRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;

    const headings = Array.from(root.querySelectorAll('h1, h2, h3')).filter(
      (el) => !el.closest('[data-in]') && el.children.length === 0 && el.textContent.trim().length > 0
    );

    headings.forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      words.forEach((word, idx) => {
        const span = document.createElement('span');
        span.className = 'heading-word';
        span.style.setProperty('--wd', `${idx * 70}ms`);
        span.textContent = word;
        el.appendChild(span);
        if (idx < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
      const rect = el.getBoundingClientRect();
      el.setAttribute('data-in', rect.top < window.innerHeight && rect.bottom > 0 ? 'true' : 'false');
    });

    const els = Array.from(root.querySelectorAll('p')).filter(
      (el) => !el.closest('[data-in]') && !el.classList.contains('fade-up')
    );

    els.forEach((el) => {
      el.classList.add('fade-up');
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.setAttribute('data-in', 'true');
      } else {
        el.setAttribute('data-in', 'false');
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', 'true');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    [...headings, ...els]
      .filter((el) => el.getAttribute('data-in') === 'false')
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div className="min-h-screen bg-pearl">
      <ScrollBar />
      <div className="fixed inset-x-0 top-0 z-40"><RateStrip /></div>
      <Header />
      <main ref={mainRef}>{children}</main>
      <Footer />
    </div>
  );
}
