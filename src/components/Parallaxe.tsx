'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type ReactNode } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);
/** Fait glisser la photo dans son cadre au défilement. Grand écran seulement, et jamais en mouvement réduit. */
export function Parallaxe({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => { gsap.matchMedia().add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(ref.current, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: ref.current!.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  }); }, { scope: ref });
  return <div ref={ref} className="absolute inset-x-0 -inset-y-[7%]">{children}</div>;
}
