import React from 'react';
import { motion } from 'framer-motion';
import Animation from '@/components/ui/Animation';
import sparkle from '@/assets/lottie/sparkle.json';

export default function Description({ text }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-4 flex items-center gap-4 rounded-2xl bg-white p-5 text-sm text-ink/70">
      <Animation data={sparkle} className="h-16 w-16 shrink-0" />
      <div><span className="mb-2 block font-semibold text-ink">Product description</span>{text}</div>
    </motion.div>
  );
}
