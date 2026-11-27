'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * CTA
 * - Chamada final "Comprar" com microinteração no botão.
 * - Fundo branco para contraste premium (apple.com style).
 */
interface CTAProps {
  className?: string;
}

export default function CTA({ className }: CTAProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([containerRef.current, btnRef.current], {
        autoAlpha: 1,
        y: 0,
        clearProps: 'all',
      });
      return;
    }

    gsap.set(containerRef.current, { autoAlpha: 0, y: 40 });

    gsap.to(containerRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: adjustedDuration(0.8),
      ease: 'power2.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
        once: true,
      },
    });

    // Microinteração no botão: leve escala ao entrar
    gsap.fromTo(
      btnRef.current,
      { scale: 0.9, autoAlpha: 0 },
      {
        scale: 1,
        autoAlpha: 1,
        duration: adjustedDuration(0.6),
        ease: 'power2.out',
        delay: 0.3,
        scrollTrigger: {
          trigger: btnRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="comprar"
      className={[
        'relative w-full bg-white text-black overflow-hidden',
        className,
      ].join(' ')}
      aria-label="Chamada para comprar o iPhone Duo"
    >
      <div className="relative max-w-3xl mx-auto px-6 py-24 md:py-36 text-center">
        <span className="text-xs font-medium tracking-widest text-apple-blue uppercase mb-6 block">
          Pré-encomende agora
        </span>
        <h2 className="text-[clamp(2.5rem,7vw,4.5rem)] font-display font-medium tracking-tighter text-black mb-8 leading-tight">
          iPhone Duo.<br />
          Disponível agora.
        </h2>
        <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] text-gray-600 max-w-xl mx-auto mb-12 leading-relaxed">
          O primeiro iPhone dobrável. Disponível em quatro acabamentos de titânio.
          Pré-encomende com entrega no dia do lançamento.
        </p>
        <a
          ref={btnRef}
          href="#"
          className="inline-flex items-center justify-center px-12 py-6 rounded-full bg-black text-white font-medium tracking-tight text-lg data-[magnet]:scale-105 data-magnet shadow-premium hover:bg-gray-900 transition-all duration-300"
          aria-label="Comprar iPhone Duo"
        >
          Comprar
          <span className="ml-2 text-lg">→</span>
        </a>
        <p className="mt-8 text-xs text-gray-400 tracking-widest uppercase">
          Entrega gratuita · Pagamento em até 12x
        </p>
      </div>
    </section>
  );
}
