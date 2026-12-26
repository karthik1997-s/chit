import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

// Product-launch style: the picture settles from zoomed-in as you scroll, and zooms gently on hover.
export default function ScrollImage({ src, alt = '', className = '' }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  return (
    <div ref={ref} className={`group overflow-hidden ${className}`}>
      <motion.div style={{ scale: still ? 1 : scale }} className="h-full w-full">
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
      </motion.div>
    </div>
  );
}
