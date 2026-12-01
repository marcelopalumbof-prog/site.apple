'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import { ShieldCheck, Feather, RotateCw } from 'lucide-react';

/**
 * Titanium
 * - Macro da dobradiça e do chassi de titânio usando a foto real.
 * - Imagem à esquerda e texto à direita (alterna o ritmo em relação a Cameras).
 */
export default function Titanium({ className }: { className?: string }) {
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

      // Leve movimento de "examinar" a dobradiça ao rolar.
      gsap.fromTo(
        imageRef.current,
        { scale: 1.03, rotate: -1.2 },
        {
          scale: 1.12,
          rotate: 1.2,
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
      id="titanio"
      className={['relative w-full overflow-hidden bg-gray-950', className].filter(Boolean).join(' ')}
      aria-label="Chassi de titânio e dobradiça do iPhone Duo"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(50% 50% at 25% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Imagem */}
          <div
            ref={frameRef}
            className="relative order-2 mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-premium lg:order-1"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                ref={imageRef}
                src="/images/titanium-hinge.webp"
                alt="Macro da dobradiça de titânio e do módulo de câmeras do iPhone Duo em titânio laranja"
                width={1200}
                height={1274}
                sizes="(max-width: 1024px) 90vw, 480px"
                loading="lazy"
                className="h-full w-full object-cover will-change-transform"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <p className="text-sm font-medium text-white">Dobradiça de titânio grau 5</p>
              <p className="text-xs uppercase tracking-[0.14em] text-white/50">Usinada com precisão</p>
            </div>
          </div>

          {/* Texto */}
          <div ref={copyRef} className="order-1 lg:order-2">
            <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link">
              Titânio grau 5
            </span>
            <h2 className="font-display text-[clamp(2.3rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-tighter text-white">
              Titânio. Mais leve.
              <br />
              <span className="text-soft">Mais forte.</span>
            </h2>
            <p className="mt-6 max-w-lg text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-soft">
              O chassi de titânio grau 5 do iPhone Duo oferece resistência
              excepcional com peso reduzido. A dobradiça de precisão abre e fecha
              com um movimento de relógio de luxo — suave, firme, feito para durar.
            </p>

            <ul className="mt-10 space-y-4">
              {[
                { icon: Feather, text: 'Chassi de titânio grau 5 aeroespacial' },
                { icon: RotateCw, text: 'Dobradiça com mais de 100 mil ciclos testados' },
                { icon: ShieldCheck, text: 'Resistência à água e poeira IP68' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-apple-link" aria-hidden="true" />
                  <span className="text-soft">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
