'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import { Check } from 'lucide-react';

/**
 * Comparison
 * - Comparativo lado a lado dos tres iPhones do site: Duo, 17 Pro Max e 18 Pro Max.
 * - Tabela acessivel e responsiva (rola horizontalmente no mobile).
 */
interface Row {
  feature: string;
  duo: string;
  p17: string;
  p18: string;
  highlight: boolean;
}

const ROWS: Row[] = [
  { feature: 'Formato', duo: 'Dobrável', p17: 'Retangular', p18: 'Retangular', highlight: true },
  { feature: 'Tela', duo: '7,9″ desdobrável', p17: '6,9″', p18: '6,9″', highlight: true },
  { feature: 'Chip', duo: 'A19 Pro', p17: 'A19 Pro', p18: 'A20 Pro', highlight: true },
  { feature: 'Câmera principal', duo: '48 MP', p17: '48 MP', p18: '48 MP', highlight: false },
  { feature: 'Chassi', duo: 'Titânio grau 5', p17: 'Alumínio', p18: 'Titânio', highlight: true },
  {
    feature: 'Acabamentos',
    duo: 'Quatro cores',
    p17: 'Prata, Laranja, Azul',
    p18: 'Roxo',
    highlight: false,
  },
  {
    feature: 'Dobradiça',
    duo: 'Precisão em titânio',
    p17: 'Não se aplica',
    p18: 'Não se aplica',
    highlight: true,
  },
  {
    feature: 'Multitarefa',
    duo: 'Apps lado a lado',
    p17: 'Um app por vez',
    p18: 'Um app por vez',
    highlight: true,
  },
];

const HEADS = ['iPhone Duo', 'iPhone 17 Pro Max', 'iPhone 18 Pro Max'] as const;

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
      aria-label="Comparativo entre iPhone Duo, iPhone 17 Pro Max e iPhone 18 Pro Max"
    >
      <div className="relative mx-auto max-w-5xl px-6 py-24 md:py-32">
        <div data-reveal className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link">
            Comparativo
          </span>
          <h2 className="font-display text-[clamp(2.3rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-tighter text-white">
            Um só ecossistema.
            <br />
            <span className="text-soft">Três iPhones.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-soft">
            Compare o iPhone Duo, o iPhone 17 Pro Max e o iPhone 18 Pro Max lado a
            lado e escolha o que combina com o seu dia a dia.
          </p>
        </div>

        <div
          data-reveal
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-premium backdrop-blur-md"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[840px] border-collapse text-left">
              <caption className="sr-only">
                Comparativo de recursos entre iPhone Duo, iPhone 17 Pro Max e iPhone 18 Pro Max
              </caption>
              <thead>
                <tr className="border-b border-white/10">
                  <th
                    scope="col"
                    className="px-6 py-5 text-xs font-medium uppercase tracking-[0.15em] text-gray-400 md:px-8"
                  >
                    Recurso
                  </th>
                  {HEADS.map((head, i) => (
                    <th
                      key={head}
                      scope="col"
                      className={[
                        'px-6 py-5 text-xs font-medium uppercase tracking-[0.15em] md:px-8',
                        i === 0 ? 'text-apple-link' : 'text-white',
                      ].join(' ')}
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-white/5 transition-colors duration-200 last:border-0 hover:bg-white/[0.04]"
                  >
                    <th scope="row" className="px-6 py-5 text-sm font-medium text-white md:px-8">
                      {row.feature}
                    </th>
                    <td className="bg-white/[0.03] px-6 py-5 md:px-8">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-apple-link">
                        {row.highlight && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                        {row.duo}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm text-soft md:px-8">{row.p17}</td>
                    <td className="px-6 py-5 text-sm text-soft md:px-8">{row.p18}</td>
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
