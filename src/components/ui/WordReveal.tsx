'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * WordReveal
 * - Revela o texto palavra por palavra com um leve "subir" (clip + translate).
 * - Recebe `text` como string (não usa children com JSX para preservar o layout).
 * - Acessível: o texto real permanece no DOM e é lido normalmente por leitores de tela.
 * - Respeita `prefers-reduced-motion`.
 */
interface WordRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  /** Intervalo entre palavras (segundos). */
  stagger?: number;
  /** Atraso inicial (segundos). */
  delay?: number;
}

export default function WordReveal({
  text,
  className,
  as = 'h2',
  stagger = 0.06,
  delay = 0,
}: WordRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const Tag = as;

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll<HTMLElement>('[data-word]');
      if (!words || words.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(words, { opacity: 1, yPercent: 0 });
        return;
      }

      gsap.from(words, {
        opacity: 0,
        yPercent: 115,
        duration: adjustedDuration(0.7),
        ease: 'power3.out',
        stagger,
        delay,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {text.split(' ').map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.08em]"
        >
          <span data-word className="inline-block will-change-transform">
            {word}
            {index < text.split(' ').length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
