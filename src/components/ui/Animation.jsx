import React from 'react';
import Lottie from 'lottie-react';
import { useReducedMotion } from 'framer-motion';

export default function Animation({ data, className = 'h-16 w-16' }) {
  const still = useReducedMotion();
  return <Lottie animationData={data} loop={!still} autoplay={!still} className={className} aria-hidden="true" />;
}
