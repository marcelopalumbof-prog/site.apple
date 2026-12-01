'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * TechSpecs
 * - Ficha técnica com contadores animados ao entrar no viewport.
 * - Implementação confiável: anima um objeto numérico e escreve o texto no onUpdate
 *   (não depende de plugins de texto do GSAP).
 * - Valores finais já vêm no HTML (bom para SEO e para quem está sem JS).
 */
interface Stat {
  label: string;
  description: string;
  suffix: string;
  value?: number;
  decimals?: number;
  text?: string;
}

const STATS: Stat[] = [
  { label: 'Tela interna', value: 7.9, decimals: 1, suffix: '″', description: 'Formato tablet desdobrado' },
  { label: 'Câmera principal', value: 48, suffix: ' MP', description: 'Fotos com qualidade profissional' },
  { label: 'Chip', text: 'A18 Pro', suffix: '', description: 'Desempenho de nível desktop' },
  { label: 'Bateria', value: 24, suffix: ' h', description: 'Autonomia para o dia todo' },
  { label: 'Dobradiça', value: 100, suffix: ' mil', description: 'Ciclos de abertura testados' },
  { label: 'Resistência', value: 6, suffix: ' m', description: 'IP68 contra água e poeira' },
];

export default function TechSpecs({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const counters = Array.from(root.querySelectorAll<HTMLElement>('[data-count]'));

      if (prefersReducedMotion()) {
        counters.forEach((el) => {
          const value = Number(el.dataset.count || 0);
          const decimals = Number(el.dataset.decimals || 0);
          el.textContent = value.toFixed(decimals).replace('.', ',');
        });
        return;
      }

      // Entrada dos cards
      gsap.from(root.querySelectorAll('[data-card]'), {
        autoAlpha: 0,
        y: 30,
        duration: adjustedDuration(0.6),
        ease: 'power2.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root, start: 'top 82%', once: true },
      });

      // Contadores
      counters.forEach((el) => {
        const end = Number(el.dataset.count || 0);
        const decimals = Number(el.dataset.decimals || 0);
        const state = { value: 0 };

        el.textContent = (0).toFixed(decimals).replace('.', ',');

        gsap.to(state, {
          value: end,
          duration: adjustedDuration(1.4),
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = state.value.toFixed(decimals).replace('.', ',');
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="especificacoes"
      className={['relative w-full overflow-hidden bg-gray-950', className].filter(Boolean).join(' ')}
      aria-label="Ficha técnica do iPhone Duo"
    >
      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link">
            Ficha técnica
          </span>
          <h2 className="font-display text-[clamp(2.3rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-tighter text-white">
            Números que
            <br />
            <span className="text-soft">falam por si.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              data-card
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-premium backdrop-blur-md transition-colors duration-300 hover:border-white/20 md:p-9"
            >
              <div className="mb-4 flex items-baseline gap-1.5">
                {typeof stat.value === 'number' ? (
                  <span
                    data-count={stat.value}
                    data-decimals={stat.decimals ?? 0}
                    className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-medium leading-none tracking-tight text-white"
                  >
                    {stat.value.toFixed(stat.decimals ?? 0).replace('.', ',')}
                  </span>
                ) : (
                  <span className="font-display text-[clamp(2rem,4.4vw,3rem)] font-medium leading-none tracking-tight text-white">
                    {stat.text}
                  </span>
                )}
                <span className="text-[clamp(0.95rem,1.6vw,1.2rem)] font-medium text-soft">
                  {stat.suffix}
                </span>
              </div>
              <h3 className="mb-1.5 text-base font-medium tracking-tight text-white">{stat.label}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
