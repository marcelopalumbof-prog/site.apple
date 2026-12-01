'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import WordReveal from '@/components/ui/WordReveal';

/**
 * Hero
 * - Tela cheia, fundo preto absoluto com um halo de estúdio.
 * - iPhone 18 Pro Max (PNG recortado, sem fundo) flutuando a direita;
 *   texto a esquerda (no mobile empilha).
 * - Titulo revelado palavra por palavra, parallax sutil e microinteracoes nos CTAs.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneWrapRef = useRef<HTMLDivElement>(null);
  const phoneFloatRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set([copyRef.current, phoneWrapRef.current], { autoAlpha: 1, y: 0 });
        return;
      }

      // Entrada do bloco de texto
      gsap.from(copyRef.current, {
        autoAlpha: 0,
        y: 28,
        duration: adjustedDuration(0.8),
        ease: 'power2.out',
        delay: 0.15,
      });

      // Entrada do aparelho (sobe levemente + fade)
      gsap.from(phoneWrapRef.current, {
        autoAlpha: 0,
        y: 40,
        scale: 0.96,
        duration: adjustedDuration(1),
        ease: 'power2.out',
        delay: 0.1,
      });

      // Flutuação contínua e suave (wrapper interno para não brigar com o parallax)
      gsap.to(phoneFloatRef.current, {
        y: -14,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Parallax do aparelho ao rolar
      gsap.to(phoneWrapRef.current, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-black pt-24 pb-16 md:pt-28"
      aria-label="Apresentação do iPhone 18 Pro Max"
    >
      {/* Halo de estúdio */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(60% 55% at 72% 42%, rgba(0,113,227,0.16) 0%, rgba(0,113,227,0.04) 38%, transparent 70%), radial-gradient(40% 40% at 20% 20%, rgba(255,255,255,0.05) 0%, transparent 60%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-8">
        {/* Texto */}
        <div ref={copyRef} className="order-2 text-center lg:order-1 lg:text-left">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/70 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-apple-blue" aria-hidden="true" />
            Novo
          </span>

          <WordReveal
            as="h1"
            text="iPhone 18 Pro Max"
            stagger={0.08}
            className="font-display text-[clamp(2.7rem,7.5vw,6.5rem)] font-semibold leading-[0.94] tracking-tightest text-white"
          />

          <p className="mx-auto mt-6 max-w-md text-[clamp(1.05rem,1.6vw,1.35rem)] leading-relaxed text-soft lg:mx-0">
            Câmeras Pro, chip A20 Pro e o acabamento Roxo. O iPhone mais avançado
            já criado pela Apple.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#comprar"
              className="inline-flex w-full items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-medium tracking-tight text-black shadow-premium transition-all duration-300 hover:scale-[1.03] hover:bg-gray-100 sm:w-auto"
              aria-label="Pré-encomendar iPhone 18 Pro Max"
              data-magnet
            >
              Pré-encomendar
            </a>
            <a
              href="#especificacoes"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-8 py-3.5 text-base font-medium tracking-tight text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5 sm:w-auto"
              aria-label="Saber mais sobre as especificações do iPhone 18 Pro Max"
              data-magnet
            >
              Saber mais
            </a>
          </div>

          {/* Mini ficha */}
          <dl className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.15em] text-white/60 lg:justify-start">
            <div className="flex items-center gap-2">
              <dt className="sr-only">Tela</dt>
              <dd>6,9″</dd>
            </div>
            <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <dt className="sr-only">Chip</dt>
              <dd>A20 Pro</dd>
            </div>
            <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <dt className="sr-only">Acabamento</dt>
              <dd>Roxo</dd>
            </div>
          </dl>
        </div>

        {/* Aparelho */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div ref={phoneWrapRef} className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px]">
            {/* Brilho atrás do aparelho */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(0,113,227,0.35) 0%, transparent 70%)' }}
              aria-hidden="true"
            />
            <div ref={phoneFloatRef} className="relative">
              <Image
                src="/images/iphone-18-pro-max.webp"
                alt="iPhone 18 Pro Max em acabamento Roxo, vistas frontal e traseira"
                width={990}
                height={1551}
                priority
                sizes="(max-width: 640px) 70vw, (max-width: 1024px) 380px, 440px"
                className="h-auto w-full select-none object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-[0.65rem] uppercase tracking-[0.25em] text-white/60">
          Role para explorar
        </span>
        <span className="block h-10 w-px overflow-hidden bg-white/15" aria-hidden="true">
          <span className="block h-4 w-px animate-[scrollHint_2s_ease-in-out_infinite] bg-white/70" />
        </span>
      </div>
    </section>
  );
}
