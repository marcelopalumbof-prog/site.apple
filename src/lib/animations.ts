/**
 * @file src/lib/animations.ts
 * @description Ponto único de configuração do GSAP + ScrollTrigger do site iPhone Duo.
 *
 * Filosofia de motion (archetype "Premium"):
 * - Durações curtas (350–600ms) para microinterações; timelines de scroll usam scrub.
 * - Easings de desaceleração na entrada (power2.out) e aceleração na saída (power2.in).
 * - Sem overshoot em elementos de produto (apenas microelementos lúdicos usam back.out).
 * - Tudo respeita `prefers-reduced-motion`.
 *
 * Importante: NÃO matamos todos os ScrollTriggers globalmente em nenhum componente.
 * Cada componente usa `useGSAP` (de @gsap/react) com `scope`, que faz o cleanup
 * automático e isolado das animações que ele mesmo criou. Isso evita o bug clássico
 * de um componente derrubar as animações de todos os outros (causa de travamentos).
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registra o plugin apenas no cliente (ScrollTrigger depende do DOM).
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/** Durações base (em segundos) do arquétipo Premium. */
export const DURATION = {
  quick: 0.35,
  standard: 0.5,
  slow: 0.6,
} as const;

/** Easings padronizados. */
export const EASE = {
  enter: 'power2.out',
  exit: 'power2.in',
  both: 'power2.inOut',
  ambient: 'sine.inOut',
  bounce: 'back.out(1.2)',
} as const;

/** Retorna true se o usuário pediu menos movimento no sistema operacional. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Ajusta uma duração para ~0 quando o usuário prefere movimento reduzido. */
export function adjustedDuration(base: number): number {
  return prefersReducedMotion() ? 0.01 : base;
}

export { gsap, ScrollTrigger };
