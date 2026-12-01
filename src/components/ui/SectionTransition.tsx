'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * SectionTransition
 * - Envolve um bloco e aplica fade + subida suave quando ele entra no viewport.
 * - Cleanup isolado via useGSAP (não afeta animações de outras seções).
 * - Respeita `prefers-reduced-motion`.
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

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(ref.current, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.from(ref.current, {
        autoAlpha: 0,
        y: 24,
        duration: adjustedDuration(0.7),
        ease: 'power2.out',
        delay,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
