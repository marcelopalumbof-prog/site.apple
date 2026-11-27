'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * SectionTransition
 * - Aplica fade-in suave quando a seção entra no viewport.
 * - Útil para transições suaves entre seções longas (apple.com style).
 * - Respeita prefers-reduced-motion.
 */
interface SectionTransitionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function SectionTransition({
  children,
  className,
  delay = 0,
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    if (prefersReducedMotion()) {
      gsap.set(ref.current, { autoAlpha: 1, clearProps: 'all' });
      return;
    }

    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: adjustedDuration(0.8),
        ease: 'power2.out',
        delay,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play none none reverse',
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [delay]);

  return <div ref={ref} className={className}>
    {children}
  </div>;
}
