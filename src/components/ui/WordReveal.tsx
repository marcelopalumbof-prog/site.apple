'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * WordReveal
 * - Revela texto palavra por palavra ao entrar no viewport.
 * - Divide automaticamente o conteúdo do elemento em spans.
 * - Usa ScrollTrigger (não Lenis direto, pois ScrollTrigger lida com a sincronia).
 * - Respeita prefers-reduced-motion (mostra tudo de uma vez).
 */
interface WordRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // stagger entre palavras (ms)
  once?: boolean; // anima apenas uma vez
}

export default function WordReveal({
  children,
  className,
  delay = 0.03,
  once = true,
}: WordRevealProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (prefersReducedMotion()) {
      // Em movimento reduzido, mostra todo o texto instantaneamente
      gsap.set(ref.current, { autoAlpha: 1, clearProps: 'all' });
      return;
    }

    // Divide o texto em palavras e caracteres para animação palavra por palavra
    const text = ref.current.textContent || '';
    const words = text.trim().split(/\s+/);

    // Limpa o conteúdo e envolve cada palavra em span
    ref.current.innerHTML = words
      .map(
        (word) =>
          `<span class="inline-block opacity-0 transform translate-y-4" style="display:inline-block">${word.split('').map((char) => `<span>${char}</span>`).join('')}</span>`
      )
      .join(' ');

    const wordSpins = ref.current.querySelectorAll('span > span');
    const wordBlocks = ref.current.querySelectorAll(':scope > span');

    gsap.set(wordBlocks, { display: 'inline-block' });

    gsap.to(wordBlocks, {
      duration: adjustedDuration(0.6),
      opacity: 1,
      y: 0,
      ease: 'power2.out',
      stagger: delay,
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        end: 'bottom 60%',
        scrub: false,
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        once,
      },
    });

    // Anima os caracteres dentro de cada palavra (efeito de digitação suave)
    gsap.to(wordSpins, {
      duration: adjustedDuration(0.4),
      opacity: 1,
      y: 0,
      stagger: { amount: 0.05, from: 'start' },
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        once,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [delay, once]);

  return (
    <h2 ref={ref} className={className}>
      {children}
    </h2>
  );
}
