'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * TechSpecs
 * - Ficha técnica com contadores animados (contagem crescente ao entrar no viewport).
 * - Respeita prefers-reduced-motion.
 */
interface Stat {
  label: string;
  value: number;
  suffix: string;
  description: string;
}

interface TechSpecsProps {
  className?: string;
}

export default function TechSpecs({ className }: TechSpecsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const stats: Stat[] = [
    { label: 'Tela interna', value: 7.9, suffix: ' polegadas', description: 'Formato tablet desdobrado' },
    { label: 'Câmera principal', value: 48, suffix: ' MP', description: 'Fotos com qualidade profissional' },
    { label: 'Chip', value: 1, suffix: ' A18 Pro', description: 'Desempenho de nível desktop' },
    { label: 'Bateria', value: 24, suffix: ' horas', description: 'Autonomia para o dia todo' },
    { label: 'Dobradiça', value: 100, suffix: ' mil', description: 'Ciclos de abertura testados' },
    { label: 'Resistência', value: 6, suffix: ' metros', description: 'IP68 contra água e poeira' },
  ];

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

    // Contadores animados com stagger
    gsap.set('.stat-value', { textContent: '0' });

    gsap.to('.stat-value', {
      textContent: (i: number) => stats[i].value,
      duration: adjustedDuration(1.2),
      ease: 'power2.out',
      stagger: 0.12,
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
        once: true,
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
        'relative w-full bg-gray-950 overflow-hidden',
        className,
      ].join(' ')}
      aria-label="Ficha técnica do iPhone Duo"
    >
      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36">
        <div className="grid md:grid-cols-3 gap-12">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 md:p-10 shadow-premium hover:border-white/20 transition-all duration-300"
            >
              <div className="flex items-baseline gap-2 mb-4">
                <span
                  className="stat-value text-[clamp(2.5rem,6vw,4rem)] font-display font-medium tracking-tight text-white leading-none"
                >
                  0
                </span>
                <span className="text-[clamp(1rem,2vw,1.25rem)] font-medium text-soft">
                  {stat.suffix}
                </span>
              </div>
              <h3 className="text-lg font-medium tracking-tight text-white mb-2">
                {stat.label}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
