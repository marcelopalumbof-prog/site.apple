'use client';

import Image from 'next/image';
import { useId, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import { LayoutGrid, Maximize2, Gauge, Volume2 } from 'lucide-react';

/**
 * InnerScreen
 * - Mostra a foto real do iPhone Duo aberto em formato tablet.
 * - Um "dock" de apps em vidro fosco flutua sobre a base da imagem.
 * - Abaixo, cards de recursos reforçam a mensagem de produtividade.
 */

const APPS = [
  { name: 'Mensagens', color: '#34c759' },
  { name: 'Fotos', color: '#f5a623' },
  { name: 'Safari', color: '#0a84ff' },
  { name: 'Música', color: '#fa2d48' },
  { name: 'Mapas', color: '#30b0c7' },
  { name: 'Notas', color: '#ffd60a' },
  { name: 'Calendário', color: '#ff3b30' },
  { name: 'Ajustes', color: '#8e8e93' },
];

const FEATURES = [
  { icon: LayoutGrid, title: 'Apps lado a lado', text: 'Multitarefa real com duas janelas abertas ao mesmo tempo.' },
  { icon: Maximize2, title: 'Tela de 7,9″', text: 'O espaço de um tablet, no formato que cabe no bolso.' },
  { icon: Gauge, title: 'ProMotion 120 Hz', text: 'Rolagem e toque com fluidez absoluta em cada gesto.' },
  { icon: Volume2, title: 'Áudio espacial', text: 'Som imersivo que acompanha você em qualquer posição.' },
];

export default function InnerScreen({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set([headingRef.current, imageWrapRef.current], { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      gsap.from(headingRef.current, {
        autoAlpha: 0,
        y: 30,
        duration: adjustedDuration(0.7),
        ease: 'power2.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 88%', once: true },
      });

      gsap.from(imageWrapRef.current, {
        autoAlpha: 0,
        y: 50,
        scale: 0.97,
        duration: adjustedDuration(0.9),
        ease: 'power2.out',
        scrollTrigger: { trigger: imageWrapRef.current, start: 'top 88%', once: true },
      });

      if (dockRef.current) {
        gsap.from(dockRef.current.children, {
          autoAlpha: 0,
          y: 18,
          duration: adjustedDuration(0.5),
          ease: 'power2.out',
          stagger: 0.05,
          scrollTrigger: { trigger: imageWrapRef.current, start: 'top 75%', once: true },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="tela"
      className={['relative w-full overflow-hidden bg-black', className].filter(Boolean).join(' ')}
      aria-label="Tela interna do iPhone Duo no formato tablet"
    >
      {/* Halo sutil */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(55% 45% at 50% 0%, rgba(0,113,227,0.14) 0%, transparent 65%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
        {/* Cabeçalho */}
        <div ref={headingRef} className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.2em] text-apple-link">
            iOS no formato tablet
          </span>
          <h2 className="font-display text-[clamp(2.3rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-tighter text-white">
            Mais espaço para
            <br />
            <span className="text-soft">fazer mais.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[clamp(1rem,1.4vw,1.2rem)] leading-relaxed text-soft">
            A tela interna desdobra o iPhone em um canvas generoso. Multitarefa,
            apps lado a lado e mais espaço para o que importa.
          </p>
        </div>

        {/* Imagem real + dock */}
        <div
          ref={imageWrapRef}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 shadow-premium"
        >
          <Image
            src="/images/inner-screen-iphone-duo.webp"
            alt="iPhone Duo aberto no formato tablet exibindo a tela interna com apps do iOS"
            width={1376}
            height={768}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-auto w-full object-cover"
          />
          {/* Vinheta inferior para dar contraste ao dock */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent"
            aria-hidden="true"
          />

          {/* Dock de apps */}
          <div className="absolute inset-x-0 bottom-4 flex justify-center px-3 md:bottom-6">
            <div
              ref={dockRef}
              className="flex items-center gap-2 rounded-2xl border border-white/15 bg-black/40 px-3 py-2.5 backdrop-blur-xl md:gap-3 md:px-4 md:py-3"
            >
              {APPS.map((app) => (
                <span
                  key={app.name}
                  className="block rounded-[0.55rem] shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
                  title={app.name}
                >
                  <AppIcon name={app.name} color={app.color} />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recursos */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06]"
            >
              <Icon className="mb-4 h-5 w-5 text-apple-link" aria-hidden="true" />
              <h3 className="mb-1.5 text-base font-medium tracking-tight text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * AppIcon
 * - Ícones de app no estilo iOS, desenhados em SVG.
 * - `useId` garante um gradiente único por ícone (evita todos herdarem a mesma cor).
 */
function AppIcon({ name, color }: { name: string; color: string }) {
  const rawId = useId();
  const gradientId = `app-grad-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.72" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill={`url(#${gradientId})`} />

      {name === 'Mensagens' && (
        <path
          d="M16 8c-4.7 0-8.5 3.2-8.5 7.2 0 2.2 1.2 4.2 3.1 5.5-.2 1.3-.8 2.5-1.8 3.4 1.9-.2 3.5-.9 4.8-2 .8.2 1.6.3 2.4.3 4.7 0 8.5-3.2 8.5-7.2S20.7 8 16 8Z"
          fill="white"
        />
      )}

      {name === 'Fotos' && (
        <g fill="white">
          <ellipse cx="16" cy="10.5" rx="3.2" ry="5" />
          <ellipse cx="16" cy="21.5" rx="3.2" ry="5" />
          <ellipse cx="10.5" cy="16" rx="5" ry="3.2" />
          <ellipse cx="21.5" cy="16" rx="5" ry="3.2" />
          <circle cx="16" cy="16" r="2.4" fill={color} />
        </g>
      )}

      {name === 'Safari' && (
        <g>
          <circle cx="16" cy="16" r="8.5" stroke="white" strokeWidth="1.6" />
          <path d="M20.5 11.5 17 17l-5.5 3.5L15 15l5.5-3.5Z" fill="white" />
        </g>
      )}

      {name === 'Música' && (
        <g fill="white">
          <path d="M21 8.5v10.2a3 3 0 1 1-2-2.8V11l-6 1.4v8.3a3 3 0 1 1-2-2.8V10.2l10-2.3v.6Z" />
        </g>
      )}

      {name === 'Mapas' && (
        <g>
          <path
            d="M16 8c-3 0-5.4 2.4-5.4 5.4 0 3.9 5.4 9.6 5.4 9.6s5.4-5.7 5.4-9.6C21.4 10.4 19 8 16 8Z"
            fill="white"
          />
          <circle cx="16" cy="13.3" r="2.1" fill={color} />
        </g>
      )}

      {name === 'Notas' && (
        <g>
          <rect x="9" y="8" width="14" height="16" rx="2" fill="white" />
          <path d="M12 13h8M12 16.5h8M12 20h5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {name === 'Calendário' && (
        <g>
          <rect x="8.5" y="9" width="15" height="14.5" rx="2.5" fill="white" />
          <path d="M8.5 13.5h15" stroke={color} strokeWidth="1.5" />
          <text x="16" y="21" textAnchor="middle" fontSize="7" fontWeight="700" fill={color}>
            17
          </text>
        </g>
      )}

      {name === 'Ajustes' && (
        <g>
          <circle cx="16" cy="16" r="3.2" stroke="white" strokeWidth="1.8" />
          <path
            d="M16 8.2v2.2M16 21.6v2.2M23.8 16h-2.2M10.4 16H8.2M21.5 10.5l-1.6 1.6M12.1 19.9l-1.6 1.6M21.5 21.5l-1.6-1.6M12.1 12.1 10.5 10.5"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
