'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/animations';

/**
 * LenisProvider
 * - Instancia o Lenis (scroll suave 60fps) uma única vez no mount.
 * - Sincroniza com GSAP ScrollTrigger via requestAnimationFrame.
 * - Destrói corretamente no unmount para evitar memory leaks e travamentos.
 * - Respeita prefers-reduced-motion.
 */
export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      lerp: 0.15,
      smoothWheel: true,
      orientation: 'vertical',
      infinite: false,
      respectReducedMotion: true,
    });

    // Sincroniza Lenis com ScrollTrigger sem causar re-renders
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.killTweensOf('*');
    };
  }, []);

  return <>{children}</>;
}
