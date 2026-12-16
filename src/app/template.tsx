'use client';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, type ReactNode } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let premiere = true;
/** Fondu entre les pages. Opacité seule : un transform casserait les sections figées par GSAP. */
export default function Template({ children }: { children: ReactNode }) {
  const calme = useReducedMotion(), debut = premiere;
  useEffect(() => { premiere = false; const t = setTimeout(() => ScrollTrigger.refresh(), 400); return () => clearTimeout(t); }, []);
  return <motion.div initial={debut || calme ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}>{children}</motion.div>;
}
