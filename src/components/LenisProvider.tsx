'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger, prefersReducedMotion } from '@/lib/animations';

/**
 * LenisProvider
 * - Instancia o scroll suave (Lenis) uma única vez.
 * - Sincroniza o Lenis com o ScrollTrigger usando um único requestAnimationFrame.
 * - Faz cleanup apenas do que criou (nunca derruba ScrollTriggers de outros componentes).
 * - Respeita `prefers-reduced-motion` (nesse caso usa o scroll nativo).
 */
export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Usuários que preferem movimento reduzido usam o scroll nativo do navegador.
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.1, // suavização; valores menores = mais suave
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      orientation: 'vertical',
      infinite: false,
      anchors: true, // faz os links #âncora usarem o scroll suave
      respectReducedMotion: true,
    });

    // Um único loop de rAF conduz o Lenis e atualiza o ScrollTrigger.
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Sempre que o Lenis rolar, o ScrollTrigger recalcula o progresso.
    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    // Recalcula os triggers depois que imagens/fontes terminam de carregar,
    // evitando animações "desalinhadas" e saltos durante o scroll.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const refreshTimer = window.setTimeout(refresh, 400);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(refreshTimer);
      window.removeEventListener('load', refresh);
      lenis.off('scroll', onScroll);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
