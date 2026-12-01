'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * TechSpecs
 * - Ficha tecnica em tres blocos, um por iPhone do site: Duo, 17 Pro Max e 18 Pro Max.
 * - Contadores animados ao entrar no viewport.
 * - Implementacao confiavel: anima um objeto numerico e escreve o texto no onUpdate
 *   (nao depende de plugins de texto do GSAP).
 * - Valores finais ja vem no HTML (bom para SEO e para quem esta sem JS).
 */
interface Stat {
  label: string;
  description: string;
  suffix: string;
  value?: number;
  decimals?: number;
  text?: string;
}

interface Product {
  id: string;
  name: string;
  tagline: string;
  stats: Stat[];
}

const PRODUCTS: Product[] = [
  {
    id: 'duo',
    name: 'iPhone Duo',
    tagline: 'O primeiro que dobra',
    stats: [
      {
        label: 'Tela interna',
        value: 7.9,
        decimals: 1,
        suffix: '″',
        description: 'Formato tablet desdobrado',
      },
      { label: 'Chip', text: 'A19 Pro', suffix: '', description: 'Desempenho de nível desktop' },
      {
        label: 'Dobradiça',
        value: 100,
        suffix: ' mil',
        description: 'Ciclos de abertura testados',
      },
      { label: 'Bateria', value: 24, suffix: ' h', description: 'Autonomia para o dia todo' },
    ],
  },
  {
    id: '17',
    name: 'iPhone 17 Pro Max',
    tagline: 'Três acabamentos',
    stats: [
      { label: 'Tela', value: 6.9, decimals: 1, suffix: '″', description: 'Super Retina XDR' },
      { label: 'Chip', text: 'A19 Pro', suffix: '', description: 'Desempenho de nível desktop' },
      {
        label: 'Cores',
        value: 3,
        suffix: '',
        description: 'Prata, Laranja Cósmico e Azul Profundo',
      },
      {
        label: 'Câmera principal',
        value: 48,
        suffix: ' MP',
        description: 'Fotos com qualidade profissional',
      },
    ],
  },
  {
    id: '18',
    name: 'iPhone 18 Pro Max',
    tagline: 'Roxo exclusivo',
    stats: [
      { label: 'Tela', value: 6.9, decimals: 1, suffix: '″', description: 'Super Retina XDR' },
      { label: 'Chip', text: 'A20 Pro', suffix: '', description: 'Desempenho de nível desktop' },
      {
        label: 'Câmera principal',
        value: 48,
        suffix: ' MP',
        description: 'Fotos com qualidade profissional',
      },
      { label: 'Acabamento', text: 'Roxo', suffix: '', description: 'Cor exclusiva da geração' },
    ],
  },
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

      // Entrada dos blocos de produto
      gsap.from(root.querySelectorAll('[data-card]'), {
        autoAlpha: 0,
        y: 30,
        duration: adjustedDuration(0.6),
        ease: 'power2.out',
        stagger: 0.1,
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
      aria-label="Ficha técnica do iPhone Duo, do iPhone 17 Pro Max e do iPhone 18 Pro Max"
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
          <p className="mx-auto mt-6 max-w-xl text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-soft">
            Três iPhones, três propósitos. Veja o que cada um oferece.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <div
              key={product.id}
              data-card
              className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-premium backdrop-blur-md transition-colors duration-300 hover:border-white/20 md:p-9"
            >
              <div className="mb-6">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-apple-link">
                  {product.tagline}
                </span>
                <h3 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,1.9rem)] font-medium tracking-tight text-white">
                  {product.name}
                </h3>
              </div>

              <ul className="grow divide-y divide-white/10 border-t border-white/10">
                {product.stats.map((stat) => (
                  <li key={stat.label} className="py-5">
                    <div className="flex items-baseline gap-1.5">
                      {typeof stat.value === 'number' ? (
                        <span
                          data-count={stat.value}
                          data-decimals={stat.decimals ?? 0}
                          className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-none tracking-tight text-white"
                        >
                          {stat.value.toFixed(stat.decimals ?? 0).replace('.', ',')}
                        </span>
                      ) : (
                        <span className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-medium leading-none tracking-tight text-white">
                          {stat.text}
                        </span>
                      )}
                      <span className="text-[clamp(0.9rem,1.4vw,1.1rem)] font-medium text-soft">
                        {stat.suffix}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-medium tracking-tight text-white">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-400">
                      {stat.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
