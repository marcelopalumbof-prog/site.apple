'use client';

import { useEffect } from 'react';
import { createLenis, prefersReducedMotion } from '@/lib/animations';

/**
 * LenisProvider
 * - Instancia o Lenis (scroll suave 60fps) uma única vez no mount.
 * - Expõe a instância via context para componentes filhoses (opcional).
 * - Em modo prefers-reduced-motion, desativa o smooth scroll.
 */
export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      // Sem smooth scroll: apenas garante que o scroll funcione normalmente
      return;
    }

    const lenis = createLenis();

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
