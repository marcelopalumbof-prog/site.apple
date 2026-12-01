'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import { Camera, Moon, Video } from 'lucide-react';

/**
 * Cameras
 * - Zoom cinematográfico na foto real do módulo de câmeras.
 * - Texto à esquerda, imagem à direita com leve escala vinculada ao scroll.
 */
export default function Cameras({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set([copyRef.current, frameRef.current], { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      gsap.from(copyRef.current, {
        autoAlpha: 0,
        y: 30,
        duration: adjustedDuration(0.7),
        ease: 'power2.out',
        scrollTrigger: { trigger: copyRef.current, start: 'top 85%', once: true },
      });

      gsap.from(frameRef.current, {
        autoAlpha: 0,
        y: 40,
        scale: 0.97,
        duration: adjustedDuration(0.9),
        ease: 'power2.out',
        scrollTrigger: { trigger: frameRef.current, start: 'top 85%', once: true },
      });

      // Zoom lento conforme a seção atravessa a viewport.
      gsap.fromTo(
        imageRef.current,
        { scale: 1.02 },
        {
          scale: 1.16,
          ease: 'none',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="cameras"
      className={['relative w-full overflow-hidden bg-black', className].filter(Boolean).join(' ')}
      aria-label="Sistema de câmeras do iPhone 18 Pro Max"
    >
      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Texto */}
          <div ref={copyRef}>
            <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link">
              Câmeras Pro
            </span>
            <h2 className="font-display text-[clamp(2.3rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-tighter text-white">
              Zoom cinematográfico.
              <br />
              <span className="text-soft">Três ângulos, uma visão.</span>
            </h2>
            <p className="mt-6 max-w-lg text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-soft">
              O sistema de câmeras Pro do iPhone 18 Pro Max captura cada detalhe em
              qualquer abertura. Do modo Noturno ao HDR inteligente, tudo com
              qualidade de cinema no seu bolso ou na sua mesa.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: Camera, title: '48 MP', text: 'Câmera principal' },
                { icon: Moon, title: 'Modo Noturno', text: 'Detalhes no escuro' },
                { icon: Video, title: '4K 60 fps', text: 'Dolby Vision' },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <Icon className="mb-3 h-5 w-5 text-apple-link" aria-hidden="true" />
                  <p className="text-base font-medium tracking-tight text-white">{title}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-white/60">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Imagem com zoom */}
          <div
            ref={frameRef}
            className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-gray-950 shadow-premium"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                ref={imageRef}
                src="/images/cameras-closeup.webp"
                alt="Close-up do módulo de câmeras do iPhone 18 Pro Max em roxo"
                width={848}
                height={1264}
                sizes="(max-width: 1024px) 90vw, 480px"
                loading="lazy"
                className="h-full w-full object-cover will-change-transform"
              />
            </div>
            {/* Legenda sobre a imagem */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <p className="text-sm font-medium text-white">Sistema de câmera Pro</p>
              <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                Grande angular, teleobjetivo e ultrawide
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
