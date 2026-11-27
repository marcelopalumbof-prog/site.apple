'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * Colors
 * - Troca interativa de cores do iPhone Duo.
 * - Clicar em uma cor atualiza o aparelho mostrado.
 * - Animação suave de transição de cor.
 */
interface ColorOption {
  id: string;
  name: string;
  hex: string;
  device: string;
}

const COLORS: ColorOption[] = [
  { id: 'titânio', name: 'Titânio Natural', hex: '#c7c7cc', device: '#b8b8be' },
  { id: 'azul', name: 'Azul Titânio', hex: '#0071e3', device: '#1d77e8' },
  { id: 'branco', name: 'Branco Titânio', hex: '#f5f5f7', device: '#e6e6e9' },
  { id: 'preto', name: 'Preto Titânio', hex: '#1d1d1f', device: '#2c2c2e' },
];

interface ColorsProps {
  className?: string;
}

export default function Colors({ className }: ColorsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);
  const [selectedColor, setSelectedColor] = useState<ColorOption>(COLORS[0]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([containerRef.current, deviceRef.current], {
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

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handleSelect = (color: ColorOption) => {
    setSelectedColor(color);
    if (deviceRef.current && !prefersReducedMotion()) {
      gsap.to(deviceRef.current, {
        scale: 0.92,
        duration: 0.15,
        ease: 'power2.in',
        onComplete: () => {
          gsap.to(deviceRef.current, {
            scale: 1,
            duration: 0.4,
            ease: 'power2.out',
            backgroundColor: color.device,
          });
        },
      });
    }
  };

  return (
    <section
      ref={containerRef}
      className={[
        'relative w-full bg-black overflow-hidden',
        className,
      ].join(' ')}
      aria-label="Escolha a cor do iPhone Duo"
    >
      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-36">
        <div className="text-center mb-20 md:mb-28">
          <span className="text-xs font-medium tracking-widest text-apple-blue uppercase mb-3 block">
            Acabamentos
          </span>
          <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-display font-medium tracking-tighter text-white mb-6">
            Quatro acabamentos.<br />
            Um só desejo.
          </h2>
          <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] text-soft max-w-xl mx-auto leading-relaxed">
            Escolha o titânio que mais combina com você. Cada acabamento é
            usinado com precisão e escovado à mão.
          </p>
        </div>

        {/* Opções de cor */}
        <div className="flex flex-wrap justify-center gap-6 mb-20 md:mb-28">
          {COLORS.map((color) => (
            <button
              key={color.id}
              onClick={() => handleSelect(color)}
              className={[
                'w-24 h-24 rounded-full border relative overflow-hidden cursor-pointer transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-apple-blue focus:ring-offset-2 focus:ring-offset-black',
                selectedColor.id === color.id
                  ? 'ring-4 ring-white scale-110 shadow-[0_0_30px_rgba(255,255,255,0.4)]'
                  : 'border-white/10 hover:border-white/40 hover:scale-105',
              ].join(' ')}
              aria-pressed={selectedColor.id === color.id}
              aria-label={color.name}
              data-magnet
            >
              <div
                className="absolute inset-0"
                style={{ backgroundColor: color.hex }}
              />
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[0.65rem] font-medium text-white/70 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                {color.name}
              </span>
            </button>
          ))}
        </div>

        {/* Dispositivo na cor selecionada */}
        <div className="flex justify-center items-end min-h-[500px]">
          <div
            ref={deviceRef}
            className="relative w-full max-w-md aspect-[9/19] rounded-[3rem] bg-white/5 backdrop-blur-md border border-white/10 shadow-premium flex flex-col items-center justify-center p-10 transition-colors duration-500"
            style={{ backgroundColor: selectedColor.device }}
            role="img"
            aria-label={`iPhone Duo na cor ${selectedColor.name}`}
            aria-busy="true"
          >
            <div className="w-32 h-32 rounded-[2rem] bg-white/10 border border-white/20 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.15)]">
              <span className="text-[1rem] font-medium tracking-tighter text-white/90 uppercase">
                DUO
              </span>
            </div>
          </div>
        </div>

        <p className="mt-12 text-center text-xs text-gray-500 tracking-widest uppercase">
          As cores podem variar conforme a iluminação.
        </p>
      </div>
    </section>
  );
}
