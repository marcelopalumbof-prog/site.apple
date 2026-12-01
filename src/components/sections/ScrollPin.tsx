"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/animations";

/**
 * ScrollPin
 * - Seção pinada em que o iPhone Duo "se desdobra" conforme a rolagem.
 * - Usa a foto real da tela interna dividida em duas metades (clip-path) e
 *   aplica uma rotação 3D em cada metade, criando a sensação de abrir como um livro.
 * - O movimento é 100% controlado pelo scroll (scrub), sem autoplay.
 */
export default function ScrollPin({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set([leftRef.current, rightRef.current], { rotateY: 0 });
        gsap.set(seamRef.current, { opacity: 0 });
        gsap.set(textRef.current, { autoAlpha: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Metade esquerda (fechada): iPhone Duo dobrado
      tl.from(leftRef.current, {
        rotateY: 52,
        ease: "none",
        duration: 1,
      }, 0);

      // Metade direita (aberto): tela interna em modo tablet
      tl.from(rightRef.current, {
        rotateY: -52,
        ease: "none",
        duration: 1,
      }, 0);

      // Linha de luz da dobradiça central desaparecendo
      tl.to(seamRef.current, {
        opacity: 0,
        ease: "none",
        duration: 0.45,
      }, 0.55);

      // Texto ganha foco no fim da abertura (mantém contraste AA)
      tl.from(textRef.current, {
        autoAlpha: 0.85,
        y: 18,
        ease: "power2.out",
        duration: 0.4,
      }, 0.6);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="duo"
      className={['relative w-full overflow-hidden bg-black', className].filter(Boolean).join(' ')}
      aria-label="iPhone Duo se desdobrando conforme você rola"
    >
      <p className="sr-only">
        O iPhone Duo aberto, com a tela interna no formato de tablet, se desdobra e volta a fechar conforme a rolagem.
      </p>

      <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
        {/* Texto */}
        <div ref={textRef} className="mb-16 max-w-2xl text-center md:mb-24">
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link">
            Dobra de precisão
          </span>
          <h2 className="font-display text-[clamp(2rem,5.5vw,4rem)] font-medium leading-[1.05] tracking-tighter text-white">
            Dois mundos.<br />
            <span className="text-soft">Um só iPhone.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed text-soft">
            Desdobre o iPhone Duo e transforme o bolso em um iPad. A dobradiça de titânio abre com um movimento fluido, como um livro de capa dura.
          </p>
        </div>

        {/* Palco 3D: a mesma foto real do aparelho aberto, partida ao meio na dobra */}
        <div
          className="relative mx-auto aspect-square w-full max-w-[94vw] sm:aspect-[11/10] sm:max-w-[560px]"
          style={{ perspective: '2600px' }}
        >
          {/* Brilho difuso atrás do produto */}
          <div
            className="pointer-events-none absolute -inset-12 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12),transparent_65%)]"
            aria-hidden="true"
          />

          <div
            ref={leftRef}
            className="absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "right center",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0 50% 0 0)" }}>
              <Image
                src="/images/scrollpin-device.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 94vw, 560px"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div
            ref={rightRef}
            className="absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0 0 0 50%)" }}>
              <Image
                src="/images/scrollpin-device.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 94vw, 560px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Linha de luz da dobradiça central desaparecendo */}
          <div
            ref={seamRef}
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/60 to-transparent"
            aria-hidden="true"
          />

          {/* Reflexo suave sobre a tela */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}