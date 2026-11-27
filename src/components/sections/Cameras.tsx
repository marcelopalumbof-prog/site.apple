'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * Cameras
 * - Zoom cinematográfico nas câmeras do iPhone Duo.
 * - À medida que rola, a câmera dá zoom e revela detalhes dos lentes.
 * - Parallax de luz refletindo nos elementos de câmera.
 */
interface CamerasProps {
  className?: string;
}

export default function Cameras({ className }: CamerasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraModuleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([containerRef.current, cameraModuleRef.current], {
        autoAlpha: 1,
        scale: 1,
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

    // Zoom cinematográfico no módulo de câmeras (scrub)
    gsap.to(cameraModuleRef.current, {
      scale: 1.35,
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
        'relative w-full bg-black overflow-hidden',
        className,
      ].join(' ')}
      aria-label="Sistema de câmeras do iPhone Duo"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-36">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Texto */}
          <div>
            <span className="text-xs font-medium tracking-widest text-apple-blue uppercase mb-3 block">
              Câmeras Pro
            </span>
            <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-display font-medium tracking-tighter text-white mb-6">
              Zoom cinematográfico.<br />
              Dois ângulos, uma visão.
            </h2>
            <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] text-soft max-w-lg leading-relaxed mb-10">
              O sistema de câmeras duplo do iPhone Duo captura cada detalhe em
              qualquer abertura. Do modo Noturno ao HDR inteligente, tudo com
              qualidade de cinema no seu bolso — ou na sua mesa.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-apple-blue" aria-hidden="true" />
                <span className="text-soft">Câmera principal de 48 MP</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-apple-blue" aria-hidden="true" />
                <span className="text-soft">Ultrawide de 12 MP com modo macro</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-apple-blue" aria-hidden="true" />
                <span className="text-soft">Gravação em 4K Dolby Vision a 60 fps</span>
              </li>
            </ul>
          </div>

          {/* Módulo de câmeras com zoom */}
          <div className="relative flex justify-center h-[500px]">
            <div ref={cameraModuleRef} className="relative w-full max-w-md h-[500px] flex items-center justify-center z-10">
              <Image
                src="/images/cameras-closeup.webp"
                alt="Close-up do módulo de câmeras do iPhone Duo com lentes 48 MP e 12 MP"
                width={1200}
                height={1200}
                loading="lazy"
                className="w-full h-full object-contain z-10"
                style={{ objectFit: 'contain' }}
              />
            </div>
            {/* Faixa de luz refletindo (parallax sutil via CSS) */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-30 animate-[sweep_4s_infinite] pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
