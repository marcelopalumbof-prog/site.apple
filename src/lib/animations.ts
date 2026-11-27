/**
 * @file src/lib/animations.ts
 * @description Centraliza todas as animações GSAP + Lenis do site iPhone Duo.
 * Segue o skill motion-design: Premium (durations 350-600ms, cubic-bezier(0.4,0,0.2,1),
 * sem overshoot, easing de entrada deceleração e saída aceleração).
 * Respeita prefers-reduced-motion.
 */

import gsap, { Power2, Power3, Power4, Expo, Back, Sine } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Registra plugins do GSAP (obrigatório antes de usar ScrollTrigger)
gsap.registerPlugin(ScrollTrigger);

// Constantes de duração seguindo a tabela do motion-design (Premium archetype)
// Entrada > saída: entradas 30-50% mais longas
export const DURATION = {
  quick: 0.35, // 350ms
  standard: 0.5, // 500ms
  slow: 0.6, // 600ms
} as const;

// Easing padrão Premium (Material Design 3 emphasis para entradas, accelerate para saídas)
export const EASE = {
  enter: 'power2.out', // decelera: entrada suave
  exit: 'power2.in', // acelera: saída rápida
  both: 'power2.inOut',
  ambient: 'sine.inOut', // looping ambiente sem interrupção
  bounce: 'back.out(1.2)', // overshoot controlado (apenas elementos lúdicos)
} as const;

/**
 * Cria e retorna uma instância Lenis configurada para scroll suave 60fps.
 * Sincroniza automaticamente com GSAP ScrollTrigger via requestAnimationFrame.
 */
export function createLenis() {
  const lenis = new Lenis({
    duration: 1.2, // duração da inércia (premium: mais suave)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo decéleração
    lerp: 0.15, // suavização do scroll (quanto menor, mais suave)
    smoothWheel: true,
    orientation: 'vertical',
    infinite: false,
    respectReducedMotion: true, // respeita prefers-reduced-motion
  });

  // Sincroniza Lenis com ScrollTrigger a cada frame
  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Atualiza ScrollTrigger no scroll do Lenis
  lenis.on('scroll', ScrollTrigger.update);

  return lenis;
}

/**
 * Destrói todas as instâncias ScrollTrigger e limpa o GSAP.
 * Útil para trocas de rota no Next.js (evita memory leaks).
 */
export function cleanupGSAP() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  gsap.killTweensOf('*');
}

/**
 * Verifica se o usuário solicitou redução de movimento.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Retorna a duração ajustada conforme preferência de movimento reduzido.
 * Se reduzido, retorna 0.01ms (quase instantâneo) respeitando a acessibilidade.
 */
export function adjustedDuration(base: number): number {
  return prefersReducedMotion() ? 0.01 : base;
}

/**
 * Helper para criar uma timeline GSAP com ScrollTrigger vinculada a um ref.
 * Usa `useGSAP` nos componentes React para auto-cleanup.
 */
export function createScrollTimeline({
  trigger,
  start = 'top 80%',
  end = 'bottom 20%',
  scrub = true,
  markers = false,
}: {
  trigger: string | Element;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  markers?: boolean;
}) {
  return {
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub,
      markers: markers && process.env.NODE_ENV === 'development',
      anticipatePin: 1,
    },
  };
}

export { gsap, ScrollTrigger, Power2, Power3, Power4, Expo, Back, Sine };
