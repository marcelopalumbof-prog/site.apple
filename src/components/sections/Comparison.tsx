'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * Comparison
 * - Comparativo entre iPhone Duo e iPhone tradicional.
 * - Tabela limpa com destaque nas vantagens do Duo.
 */
interface ComparisonProps {
  className?: string;
}

export default function Comparison({ className }: ComparisonProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set(containerRef.current, { autoAlpha: 1, clearProps: 'all' });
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

  const rows = [
    { feature: 'Tela', duo: '7.9" desdobrável', classic: '6.1" fixa', highlight: 'duo' },
    { feature: 'Formato', duo: 'Dobrável', classic: 'Retangular', highlight: 'duo' },
    { feature: 'Chassi', duo: 'Titânio grau 5', classic: 'Alumínio', highlight: 'duo' },
    { feature: 'Câmera principal', duo: '48 MP', classic: '48 MP', highlight: 'none' },
    { feature: 'Chip', duo: 'A18 Pro', classic: 'A17 Pro', highlight: 'duo' },
    { feature: 'Dobradiça', duo: 'Precisão titânio', classic: '—', highlight: 'duo' },
    { feature: 'Multitarefa', duo: 'Apps lado a lado', classic: 'Um app por vez', highlight: 'duo' },
  ];

  return (
    <section
      ref={containerRef}
      className={[
        'relative w-full bg-black overflow-hidden',
        className,
      ].join(' ')}
      aria-label="Comparativo iPhone Duo vs iPhone tradicional"
    >
      <div className="relative max-w-4xl mx-auto px-6 py-24 md:py-36">
        <div className="text-center mb-16 md:mb-24">
          <span className="text-xs font-medium tracking-widest text-apple-blue uppercase mb-3 block">
            Comparativo
          </span>
          <h2 className="text-[clamp(2.5rem,7vw,4.5rem)] font-display font-medium tracking-tighter text-white mb-6">
            O dobro do iPhone.<br />
            Sempre.
          </h2>
          <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] text-soft max-w-xl mx-auto leading-relaxed">
            Dois aparelhos em um. Mais tela, mais produtividade, mesmo tamanho no bolso.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-premium">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-6 px-8 text-xs font-medium tracking-widest uppercase text-gray-500">
                  Recurso
                </th>
                <th className="py-6 px-8 text-xs font-medium tracking-widest uppercase text-gray-500">
                  iPhone Duo
                </th>
                <th className="py-6 px-8 text-xs font-medium tracking-widest uppercase text-gray-500">
                  iPhone 16 Pro
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={[
                    'group hover:bg-white/5 transition-colors duration-200',
                    row.highlight === 'duo' ? 'bg-white/3' : '',
                  ].join(' ')}
                >
                  <td className="py-6 px-8 text-sm font-medium text-white">
                    {row.feature}
                  </td>
                  <td className={`py-6 px-8 text-sm ${
                    row.highlight === 'duo'
                      ? 'text-apple-blue font-medium'
                      : 'text-soft'
                  }`}>
                    {row.duo}
                  </td>
                  <td className="py-6 px-8 text-sm text-soft">
                    {row.classic}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-10 text-center text-xs text-gray-500 tracking-widest uppercase">
          Especificações sujeitas a alteração.
        </p>
      </div>
    </section>
  );
}
