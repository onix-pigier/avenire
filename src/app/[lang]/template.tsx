'use client';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, type ReactNode } from 'react';

let premiere = true;
/** Fondu entre les pages. Opacité seule : un transform casserait la section figée par GSAP. */
export default function Template({ children }: { children: ReactNode }) {
  const calme = useReducedMotion(), debut = premiere;
  useEffect(() => { premiere = false; const t = setTimeout(() => ScrollTrigger.refresh(), 500); return () => clearTimeout(t); }, []);
  return <motion.div initial={debut || calme ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .4 }}>{children}</motion.div>;
}
