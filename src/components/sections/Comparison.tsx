'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import { Check } from 'lucide-react';

/**
 * Comparison
 * - Comparativo entre iPhone Duo e o iPhone tradicional.
 * - Tabela acessível e responsiva (rola horizontalmente no mobile).
 */
const ROWS = [
  { feature: 'Tela', duo: '7,9″ desdobrável', classic: '6,1″ fixa', highlight: true },
  { feature: 'Formato', duo: 'Dobrável', classic: 'Retangular', highlight: true },
  { feature: 'Chassi', duo: 'Titânio grau 5', classic: 'Alumínio', highlight: true },
  { feature: 'Câmera principal', duo: '48 MP', classic: '48 MP', highlight: false },
  { feature: 'Chip', duo: 'A18 Pro', classic: 'A17 Pro', highlight: true },
  { feature: 'Dobradiça', duo: 'Precisão em titânio', classic: '—', highlight: true },
  { feature: 'Multitarefa', duo: 'Apps lado a lado', classic: 'Um app por vez', highlight: true },
];

export default function Comparison({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(sectionRef.current, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.from(sectionRef.current?.querySelectorAll('[data-reveal]') ?? [], {
        autoAlpha: 0,
        y: 28,
        duration: adjustedDuration(0.6),
        ease: 'power2.out',
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', once: true },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="comparativo"
      className={['relative w-full overflow-hidden bg-black', className].filter(Boolean).join(' ')}
      aria-label="Comparativo iPhone Duo versus iPhone tradicional"
    >
      <div className="relative mx-auto max-w-4xl px-6 py-24 md:py-32">
        <div data-reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link">
            Comparativo
          </span>
          <h2 className="font-display text-[clamp(2.3rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-tighter text-white">
            O dobro do iPhone.
            <br />
            <span className="text-soft">Sempre.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-soft">
            Dois aparelhos em um. Mais tela, mais produtividade, o mesmo tamanho no bolso.
          </p>
        </div>

        <div
          data-reveal
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-premium backdrop-blur-md"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <caption className="sr-only">
                Comparativo de recursos entre iPhone Duo e iPhone 16 Pro
              </caption>
              <thead>
                <tr className="border-b border-white/10">
                  <th scope="col" className="px-6 py-5 text-xs font-medium uppercase tracking-[0.15em] text-gray-400 md:px-8">
                    Recurso
                  </th>
                  <th scope="col" className="px-6 py-5 text-xs font-medium uppercase tracking-[0.15em] text-white md:px-8">
                    iPhone Duo
                  </th>
                  <th scope="col" className="px-6 py-5 text-xs font-medium uppercase tracking-[0.15em] text-gray-400 md:px-8">
                    iPhone 16 Pro
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className={[
                      'border-b border-white/5 transition-colors duration-200 last:border-0 hover:bg-white/[0.04]',
                      row.highlight ? 'bg-white/[0.03]' : '',
                    ].join(' ')}
                  >
                    <th scope="row" className="px-6 py-5 text-sm font-medium text-white md:px-8">
                      {row.feature}
                    </th>
                    <td className="px-6 py-5 md:px-8">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-apple-link">
                        {row.highlight && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                        {row.duo}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm text-soft md:px-8">{row.classic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p data-reveal className="mt-10 text-center text-xs uppercase tracking-[0.2em] text-gray-400">
          Especificações sujeitas a alteração.
        </p>
      </div>
    </section>
  );
}
