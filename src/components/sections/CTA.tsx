'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import { ArrowRight } from 'lucide-react';

/**
 * CTA
 * - Chamada final "Comprar" em fundo claro (contraste premium apple.com).
 * - Usa a foto real do iPhone Duo branco para fechar a narrativa.
 * - Microinteração no botão e revelação suave ao entrar no viewport.
 */
export default function CTA({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(sectionRef.current?.querySelectorAll('[data-reveal]') ?? [], {
          autoAlpha: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      gsap.from(sectionRef.current?.querySelectorAll('[data-reveal]') ?? [], {
        autoAlpha: 0,
        y: 30,
        duration: adjustedDuration(0.7),
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="comprar"
      className={['relative w-full overflow-hidden bg-[#fbfbfd] text-black', className].filter(Boolean).join(' ')}
      aria-label="Comprar o iPhone Duo"
    >
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <span data-reveal className="mb-6 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link-light">
          Pré-encomende agora
        </span>

        <h2
          data-reveal
          className="mx-auto max-w-3xl font-display text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[0.98] tracking-tightest text-black"
        >
          iPhone Duo.
          <br />
          Disponível agora.
        </h2>

        <p
          data-reveal
          className="mx-auto mt-7 max-w-xl text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-gray-600"
        >
          O primeiro iPhone dobrável. Disponível em quatro acabamentos de titânio.
          Pré-encomende com entrega no dia do lançamento.
        </p>

        <div data-reveal className="mt-10 flex justify-center">
          <a
            href="https://www.apple.com/br/iphone/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-black px-10 py-4 text-lg font-medium tracking-tight text-white shadow-premium transition-all duration-300 hover:scale-[1.03] hover:bg-[#1d1d1f]"
            aria-label="Comprar iPhone Duo (abre em nova aba)"
            data-magnet
          >
            Comprar
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

        <p data-reveal className="mt-7 text-xs uppercase tracking-[0.18em] text-gray-600">
          Entrega gratuita · Pagamento em até 12x
        </p>

        {/* Imagem real de fechamento */}
        <div
          data-reveal
          className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-[2rem] border border-black/5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)] md:mt-20"
        >
          <Image
            src="/images/cta-iphone-duo.webp"
            alt="iPhone Duo branco aberto em um cenário de dunas ao pôr do sol"
            width={940}
            height={940}
            sizes="(max-width: 1024px) 100vw, 768px"
            loading="lazy"
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
