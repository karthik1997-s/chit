import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

// Counts up when the number scrolls into view, and again from the old value when it changes.
export default function CountUp({ value, format = (n) => n.toLocaleString('en-IN') }) {
  const ref = useRef(null);
  const last = useRef(0);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    if (still) { setN(value); return undefined; }
    const run = animate(last.current, value, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => { last.current = v; setN(Math.round(v)); } });
    return () => run.stop();
  }, [seen, value, still]);
  return <span ref={ref} className="tabular-nums">{format(n)}</span>;
}
