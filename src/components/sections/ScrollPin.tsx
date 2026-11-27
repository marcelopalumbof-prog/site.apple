'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * ScrollPin
 * - Seção pinada onde o iPhone Duo abre e fecha conforme a rolagem (scrub).
 * - À medida que o usuário rola, o aparelho vai se abrindo (dobradiça se separando)
 *   até ficar completamente aberto no formato tablet.
 * - Segue motion-design: scrub true, ease none, animação vinculada ao scroll.
 */
interface ScrollPinProps {
  className?: string;
}

export default function ScrollPin({ className }: ScrollPinProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const leftScreenRef = useRef<HTMLDivElement>(null);
  const rightScreenRef = useRef<HTMLDivElement>(null);
  const hingeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([leftScreenRef.current, rightScreenRef.current, hingeRef.current], {
        clearProps: 'all',
        autoAlpha: 1,
      });
      return;
    }

    // Estado inicial: aparelho fechado (telas sobrepostas)
    gsap.set(leftScreenRef.current, {
      x: 0,
      scaleX: 1,
      autoAlpha: 1,
      transformOrigin: 'center center',
      zIndex: 2,
    });
    gsap.set(rightScreenRef.current, {
      x: 0,
      scaleX: 1,
      autoAlpha: 1,
      transformOrigin: 'center center',
      zIndex: 1,
    });
    gsap.set(hingeRef.current, { autoAlpha: 1, scale: 1 });

    // Timeline controlada pelo scroll (scrub)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=200%', // 2x a altura da viewport para dar tempo de abrir
        pin: true, // trava a seção enquanto anima
        scrub: 1, // vinculado 1:1 ao scroll
        anticipatePin: 1,
        markers: process.env.NODE_ENV === 'development',
      },
    });

    // 1. Abre a esquerda (desloca para esquerda)
    tl.to(
      leftScreenRef.current,
      {
        x: '-50%',
        scaleX: 0.98,
        duration: adjustedDuration(1),
        ease: 'none',
      },
      0
    );

    // 2. Abre a direita (desloca para direita)
    tl.to(
      rightScreenRef.current,
      {
        x: '50%',
        scaleX: 0.98,
        duration: adjustedDuration(1),
        ease: 'none',
      },
      0
    );

    // 3. A dobradiça se estreita ligeiramente no meio da abertura
    tl.to(
      hingeRef.current,
      {
        scaleX: 0.4,
        opacity: 0.4,
        duration: adjustedDuration(0.5),
        ease: 'none',
      },
      0.2
    );

    // 4. Quando totalmente aberto, conteúdo da tela interna aparece (fade)
    tl.to(
      '[data-inner-screen]',
      {
        autoAlpha: 1,
        y: 0,
        duration: adjustedDuration(0.8),
        ease: 'power2.out',
      },
      0.6
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className={[
        'relative w-full min-h-[100vh] bg-black overflow-hidden',
        className,
      ].join(' ')}
      aria-label="iPhone Duo abrindo conforme você rola"
    >
      {/* Faixa de luz superior/inferior para efeito de cinema */}
      <div className="absolute inset-x-0 top-0 h-[6vh] bg-black z-20" />
      <div className="absolute inset-x-0 bottom-0 h-[6vh] bg-black z-20" />

      {/* Texto introdutório */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6 pointer-events-none">
        <h2 className="text-[clamp(2rem,6vw,4rem)] font-display font-medium tracking-tighter text-white mb-4">
          Dois mundos.<br />
          <span className="text-soft">Um só iPhone.</span>
        </h2>
        <p className="text-[clamp(1rem,1.5vw,1.25rem)] text-soft max-w-md">
          Desdobra o iPhone Duo e transforma o bolso em um iPad. A trava de titânio
          abre com um movimento fluido, como um livro de capa dura.
        </p>
      </div>

      {/* Dispositivo central */}
      <div
        ref={phoneRef}
        className="relative w-full max-w-[700px] h-[90vh] flex items-center justify-center z-0 mx-auto"
        role="img"
        aria-label="iPhone Duo fechado e aberto"
        aria-busy="true"
      >
        {/* Estrutura externa / chassi de titânio */}
        <div className="relative w-full h-full rounded-[3rem] bg-white/3 backdrop-blur-sm border border-white/10 shadow-premium overflow-hidden">
          {/* Linha da dobradiça (vertical, central) */}
          <div
            ref={hingeRef}
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-white/20 z-20"
          />

          {/* Tela esquerda */}
          <div
            ref={leftScreenRef}
            className="absolute inset-0 bg-black flex items-center justify-center z-10 transition-transform duration-700 ease-in-out"
            data-screen="left"
          >
            <div className="text-center px-6">
              <span className="text-3xl font-medium tracking-tight text-white">Mensagens</span>
              <p className="mt-2 text-sm text-gray-400">Seus contatos, suas conversas.</p>
            </div>
          </div>

          {/* Tela direita */}
          <div
            ref={rightScreenRef}
            className="absolute inset-0 bg-black flex items-center justify-center z-10 transition-transform duration-700 ease-in-out"
            data-screen="right"
          >
            <div className="text-center px-6">
              <span className="text-3xl font-medium tracking-tight text-white">Fotos</span>
              <p className="mt-2 text-sm text-gray-400">Sua biblioteca, em tela cheia.</p>
            </div>
          </div>

          {/* Sobreposição que revela a tela interna quando aberto */}
          <div
            ref={leftScreenRef}
            className="absolute inset-0 bg-gradient-to-r from-black via-black to-transparent z-20 pointer-events-none opacity-100"
            data-inner-screen
          />
        </div>
      </div>

      {/* Guia visual de scroll */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30 opacity-70">
        <span className="text-xs text-soft tracking-widest uppercase">continue rolando</span>
        <div className="w-0.5 h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
