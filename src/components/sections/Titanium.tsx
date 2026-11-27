'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * Titanium
 * - Macro da dobradiça e do chassi de titânio.
 * - Reveal de textura ao rolar, destaque premium do material.
 */
interface TitaniumProps {
  className?: string;
}

export default function Titanium({ className }: TitaniumProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hingeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([containerRef.current, hingeRef.current], {
        autoAlpha: 1,
        scale: 1,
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

    // Destaque na dobradiça ao rolar (scale sutil)
    gsap.to(hingeRef.current, {
      scale: 1.05,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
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
      ref={containerRef}
      className={[
        'relative w-full bg-gray-950 overflow-hidden',
        className,
      ].join(' ')}
      aria-label="Chassi de titânio e dobradiça do iPhone Duo"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.02)_0%,_transparent_70%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-36">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Esquerda: texto */}
          <div>
            <span className="text-xs font-medium tracking-widest text-apple-blue uppercase mb-3 block">
              Titânio grau 5
            </span>
            <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-display font-medium tracking-tighter text-white mb-6">
              Titânio. Mais leve.<br />
            Mais forte.
            </h2>
            <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] text-soft max-w-lg leading-relaxed mb-10">
              O chassi de titânio grau 5 do iPhone Duo oferece resistência
              excepcional com peso reduzido. A dobradiça de precisão, usinada em
              titânio, abre e fecha com um movimento de relógio de luxo — suave,
              firme, feito para durar.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-apple-blue" aria-hidden="true" />
                <span className="text-soft">Chassi de titânio grau 5 aeroespacial</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-apple-blue" aria-hidden="true" />
                <span className="text-soft">Dobradiça de precisão com 100 mil+ ciclos testados</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-apple-blue" aria-hidden="true" />
                <span className="text-soft">Resistência à água e poeira IP68</span>
              </li>
            </ul>
          </div>

          {/* Direita: macro dobradiça */}
          <div className="relative flex justify-center h-[500px]">
            <div
              ref={hingeRef}
              className="relative w-80 h-[320px] rounded-[3rem] bg-white/3 backdrop-blur-md border border-white/10 shadow-premium flex items-center justify-center p-10"
              role="img"
              aria-label="Dobradiça de titânio do iPhone Duo em macro"
              aria-busy="true"
            >
              {/* Representação da dobradiça */}
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-40 animate-[sweep_5s_infinite] rounded-[3rem]" />
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="w-24 h-1 rounded-full bg-white/20 relative">
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-white/40" />
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20" />
                    <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20" />
                  </div>
                  <span className="text-[0.7rem] font-medium tracking-widest text-white/60 uppercase">
                    Trava de titânio
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
