'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * Colors
 * - Troca interativa de acabamento.
 * - Temos a foto real do aparelho no Laranja Cósmico; Prata e Azul Profundo são
 *   simulados com filtros CSS (matiz/saturação/brilho), e a troca é real e visível.
 * - Ordem e cores seguem a linha real do iPhone 17 Pro Max.
 * - Abaixo, a foto real da linha completa (três aparelhos) fecha a seção.
 */
interface ColorOption {
  id: string;
  name: string;
  swatch: string;
  /** Filtro CSS aplicado à foto base (laranja). */
  filter: string;
}

const COLORS: ColorOption[] = [
  {
    id: 'prata',
    name: 'Prata',
    swatch: '#dcdcdf',
    // Laranja → cinza neutro e claro, como alumínio/titanio prata.
    filter: 'grayscale(1) brightness(1.3) contrast(1.02)',
  },
  {
    id: 'laranja',
    name: 'Laranja Cósmico',
    swatch: '#f97316',
    // É a cor real da foto; só realça a saturação para o laranja "cósmico".
    filter: 'saturate(1.2) brightness(1.02)',
  },
  {
    id: 'azul',
    name: 'Azul Profundo',
    swatch: '#3a4a66',
    // Laranja → azul-marinho escuro e dessaturado.
    filter: 'hue-rotate(200deg) saturate(0.7) brightness(0.5) contrast(1.12)',
  },
];

export default function Colors({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);
  const lineupRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<ColorOption>(COLORS[0]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set([headingRef.current, deviceRef.current, lineupRef.current], {
          autoAlpha: 1,
          y: 0,
        });
        return;
      }

      gsap.from(headingRef.current, {
        autoAlpha: 0,
        y: 30,
        duration: adjustedDuration(0.7),
        ease: 'power2.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 88%', once: true },
      });

      gsap.from(deviceRef.current, {
        autoAlpha: 0,
        y: 40,
        duration: adjustedDuration(0.8),
        ease: 'power2.out',
        scrollTrigger: { trigger: deviceRef.current, start: 'top 88%', once: true },
      });

      gsap.from(lineupRef.current, {
        autoAlpha: 0,
        y: 48,
        duration: adjustedDuration(0.8),
        ease: 'power2.out',
        scrollTrigger: { trigger: lineupRef.current, start: 'top 88%', once: true },
      });
    },
    { scope: sectionRef }
  );

  const handleSelect = (color: ColorOption) => {
    setSelected(color);
    if (!prefersReducedMotion() && deviceRef.current) {
      gsap.fromTo(
        deviceRef.current,
        { scale: 0.97 },
        { scale: 1, duration: 0.5, ease: 'power2.out' }
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="cores"
      className={['relative w-full overflow-hidden bg-black', className].filter(Boolean).join(' ')}
      aria-label="Escolha o acabamento do iPhone 17 Pro Max"
    >
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        {/* Cabeçalho */}
        <div ref={headingRef} className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link">
            Acabamentos
          </span>
          <h2 className="font-display text-[clamp(2.3rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-tighter text-white">
            Três acabamentos.
            <br />
            <span className="text-soft">Um só desejo.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-soft">
            Escolha a cor que combina com você. Cada acabamento é usinado com
            precisão e escovado à mão.
          </p>
        </div>

        {/* Seletor de cores */}
        <div
          className="mb-12 flex flex-wrap justify-center gap-4 md:gap-6"
          role="group"
          aria-label="Selecionar acabamento"
        >
          {COLORS.map((color) => {
            const isActive = selected.id === color.id;
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => handleSelect(color)}
                aria-pressed={isActive}
                aria-label={color.name}
                className={[
                  'group relative h-12 w-12 rounded-full transition-all duration-300 focus-visible:outline-none md:h-14 md:w-14',
                  isActive
                    ? 'ring-2 ring-white ring-offset-4 ring-offset-black'
                    : 'ring-1 ring-white/20 hover:ring-white/50',
                ].join(' ')}
                data-magnet
              >
                <span
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: color.swatch }}
                  aria-hidden="true"
                />
                <span className="sr-only">{color.name}</span>
              </button>
            );
          })}
        </div>

        {/* Aparelho na cor selecionada */}
        <div className="relative flex flex-col items-center">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(0,113,227,0.18) 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <div ref={deviceRef} className="relative w-full max-w-sm">
            <Image
              src="/images/colors-iphone-duo-orange.webp"
              alt={`iPhone 17 Pro Max no acabamento ${selected.name}`}
              width={447}
              height={447}
              sizes="(max-width: 768px) 80vw, 384px"
              loading="lazy"
              className="h-auto w-full select-none object-contain"
              style={{
                filter: selected.filter,
                transition: 'filter 600ms cubic-bezier(0.2, 0, 0, 1)',
              }}
            />
          </div>
          <p className="mt-6 text-sm font-medium tracking-tight text-white" aria-live="polite">
            {selected.name}
          </p>
        </div>

        {/* Linha completa (foto real) */}
        <div ref={lineupRef} className="mt-20 md:mt-28">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 shadow-premium">
            <Image
              src="/images/group-iphone-duo.webp"
              alt="Linha de iPhone: três aparelhos em acabamentos diferentes"
              width={1200}
              height={675}
              sizes="(max-width: 1024px) 100vw, 896px"
              loading="lazy"
              className="h-auto w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 md:p-8">
              <p className="text-sm font-medium text-white md:text-base">A linha iPhone.</p>
              <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                Acabamento escovado em cada detalhe
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs uppercase tracking-[0.2em] text-gray-400">
          As cores podem variar conforme a iluminação.
        </p>
      </div>
    </section>
  );
}
