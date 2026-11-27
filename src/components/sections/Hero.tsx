'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * Hero
 * - Tela cheia, fundo preto absoluto.
 * - iPhone Duo "flutuando" no centro.
 * - Frase de impacto (WordReveal palavra por palavra).
 * - Parallax sutil do aparelho ao rolar.
 * - CTA "Pré-encomendar" e "Saber mais".
 */
export default function Hero() {
  const phoneRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([phoneRef.current, titleRef.current, subtitleRef.current, ctaRef.current], {
        autoAlpha: 1,
        y: 0,
        clearProps: 'all',
      });
      return;
    }

    // Estado inicial dos elementos
    gsap.set([titleRef.current, subtitleRef.current, ctaRef.current], {
      autoAlpha: 0,
      y: 30,
    });
    gsap.set(phoneRef.current, { y: 0, scale: 0.9 });

    // Título revelado palavra por palavra (suavizado)
    gsap.to(titleRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: adjustedDuration(0.8),
      ease: 'power2.out',
      delay: 0.2,
    });

    // Subtítulo entra em seguida
    gsap.to(subtitleRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: adjustedDuration(0.8),
      ease: 'power2.out',
      delay: 0.7,
    });

    // CTA entra por último
    gsap.to(ctaRef.current, {
      autoAlpha: 1,
      y: 0,
      duration: adjustedDuration(0.8),
      ease: 'power2.out',
      delay: 1.2,
    });

    // Parallax do telefone ao rolar (hero ocupa 100vh)
    gsap.to(phoneRef.current, {
      y: -80,
      scale: 1.05,
      ease: 'none',
      scrollTrigger: {
        trigger: phoneRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={ctaRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black"
      aria-label="Hero do iPhone Duo"
    >
      {/* Sobreposição de luz de estúdio sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.6)_100%)] pointer-events-none" />

      {/* iPhone Duo flutuando - representação visual (placeholder SVG) */}
      <div
        ref={phoneRef}
        className="relative w-full max-w-md aspect-[9/19] flex items-center justify-center z-10"
        aria-label="iPhone Duo dobrável"
        role="img"
        aria-busy="true"
      >
        {/* Moldura do dispositivo (vidro fosco) */}
        <div className="relative w-[88%] h-full rounded-[3rem] bg-white/5 backdrop-blur-md border border-white/10 shadow-premium overflow-hidden">
          {/* Tela do aparelho (dobrada) */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-32 h-32 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.15)]">
              {/* Dois círculos representando as duas telas */}
              <div className="w-full h-full rounded-[1.5rem] bg-gradient-to-br from-apple-blue/20 to-transparent flex items-center justify-center">
                <span className="text-[0.7rem] font-medium tracking-tighter text-apple-blue/60 uppercase">
                  DUO
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo textual à esquerda (empilhado sobre o hero em desktop) */}
      <div className="absolute inset-0 flex flex-col items-start justify-center pl-24 pt-24 pb-32 z-20 pointer-events-none">
        <h1
          ref={titleRef}
          className="text-[clamp(3rem,12vw,10rem)] font-display font-medium tracking-tighter leading-none text-white pointer-events-auto"
        >
          iPhone Duo
        </h1>
        <p
          ref={subtitleRef}
          className="mt-8 text-[clamp(1.1rem,2vw,1.5rem)] text-soft leading-relaxed max-w-md pointer-events-auto"
        >
          O primeiro iPhone dobrável. Dois mundos. Um só dispositivo.
        </p>
        <div ref={ctaRef} className="mt-16 flex flex-col sm:flex-row gap-6 pointer-events-auto">
          <a
            href="#comprar"
            className="px-10 py-5 rounded-full bg-white text-black font-medium tracking-tight text-base hover:bg-gray-100 transition-all duration-300 data-[magnet]:scale-105 data-magnet shadow-premium"
            aria-label="Pré-encomendar iPhone Duo"
          >
            Pré-encomendar
          </a>
          <a
            href="#especificacoes"
            className="px-10 py-5 rounded-full border border-white/10 text-white font-medium tracking-tight text-base hover:border-white/40 transition-all duration-300 data-magnet"
            aria-label="Saber mais sobre o iPhone Duo"
          >
            Saber mais
          </a>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 opacity-60 animate-bounce pointer-events-none sm:hidden">
        <span className="text-xs text-soft tracking-widest uppercase">role para explorar</span>
        <div className="w-1 h-4 bg-white rounded-full" />
      </div>
    </section>
  );
}
