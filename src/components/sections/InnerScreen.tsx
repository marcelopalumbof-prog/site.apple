'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';

/**
 * InnerScreen
 * - Tela interna no formato tablet (iPhone Duo aberto).
 * - Apps iOS flutuando com parallax e stagger ao entrar no viewport.
 * - Transição suave entre seções.
 */
interface InnerScreenProps {
  className?: string;
}

export default function InnerScreen({ className }: InnerScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const appsRef = useRef<HTMLDivElement>(null);

  const apps = [
    { name: 'Mensagens', color: '#0071e3', icon: 'message-circle' },
    { name: 'Fotos', color: '#34c759', icon: 'image' },
    { name: 'Safari', color: '#0071e3', icon: 'compass' },
    { name: 'Música', color: '#fa2d3d', icon: 'music' },
    { name: 'Mapas', color: '#007aff', icon: 'map-pin' },
    { name: 'Notas', color: '#ffcc00', icon: 'file-text' },
    { name: 'Calendário', color: '#ea3d4d', icon: 'calendar' },
    { name: 'Ajustes', color: '#8e8e93', icon: 'settings' },
  ];

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set(appsRef.current, { autoAlpha: 1, y: 0, clearProps: 'all' });
      gsap.set(containerRef.current, { autoAlpha: 1, clearProps: 'all' });
      return;
    }

    gsap.set(containerRef.current, { autoAlpha: 0, y: 30 });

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

    // Apps aparecem com stagger (cascata micro)
    gsap.set(appsRef.current ? appsRef.current.querySelectorAll('.app-tile') : [], {
      autoAlpha: 0,
      y: 40,
      scale: 0.95,
    });

    gsap.to('.app-tile', {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: adjustedDuration(0.6),
      ease: 'power2.out',
      stagger: 0.08, // micro cascade <200ms total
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
      aria-label="Tela interna do iPhone Duo no formato tablet"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,113,227,0.08),_transparent_60%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
        {/* Header da seção */}
        <div className="text-center mb-20 md:mb-28">
          <span className="text-xs font-medium tracking-widest text-apple-blue uppercase mb-3 block">
            iOS no formato tablet
          </span>
          <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-display font-medium tracking-tighter text-white mb-6">
            Mais espaço para<br />
            fazer mais.
          </h2>
          <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] text-soft max-w-xl mx-auto leading-relaxed">
            A tela interna desdobra o iPhone em um canvas de proporções generosas.
            Multitarefa, apps lado a lado e mais espaço para o que importa.
          </p>
        </div>

        {/* Dispositivo aberto com apps */}
        <div className="relative w-full max-w-5xl mx-auto aspect-[3/4] flex items-center justify-center">
          <Image
            src="/images/inner-screen-iphone-duo.webp"
            alt="iPhone Duo aberto no formato tablet exibindo tela interna com paisagem de dunas"
            width={1600}
            height={1200}
            loading="lazy"
            className="w-full h-full object-contain z-10"
            style={{ objectFit: 'contain' }}
          />
          <div
            ref={appsRef}
            className="absolute inset-0 flex items-center justify-center p-8 md:p-16 pointer-events-none z-20"
          >
            {/* Grade de apps com parallax */}
            <div className="grid grid-cols-4 gap-6 md:gap-8 w-full h-full max-w-[600px]">
              {apps.map((app) => (
                <div
                  key={app.name}
                  className="app-tile relative w-full aspect-square rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex flex-col items-center justify-center p-4 transition-all duration-300 hover:bg-white/10 hover:border-white/30 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] group"
                  data-magnet
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300" data-magnet>
                    <AppIcon name={app.name} />
                  </div>
                  <span className="text-[0.8rem] font-medium text-white leading-tight text-center">
                    {app.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Efeito de reflexo de luz passando */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[sweep_3s_infinite] pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

/**
 * AppIcon
 * - Ícones realistas de app estilo iOS, desenhados em SVG.
 * - Substitui emojis por ícones vetoriais consistentes com o visual premium.
 */
function AppIcon({ name }: { name: string }) {
  const colorMap: Record<string, string> = {
    Mensagens: '#22c55e',
    Fotos: '#fbbf24',
    Safari: '#2563eb',
    Música: '#ef4444',
    Mapas: '#0ea5e9',
    Notas: '#eab308',
    Calendário: '#ef4444',
    Ajustes: '#6b7280',
  };

  const iconColor = colorMap[name] || '#9ca3af';

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
      aria-label={name}
    >
      {/* Background do ícone */}
      <rect width="32" height="32" rx="8" fill="url(#app-icon-gradient)" />
      <defs>
        <linearGradient id="app-icon-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={iconColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={iconColor} stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Ícones específicos */}
      {name === 'Mensagens' && (
        <>
          <path
            d="M10 10 Q16 10 22 16 Q16 22 10 22 Q4 22 4 16 Q10 10 10 10 Z"
            fill="white"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8 16 L24 16 M16 10 L16 22" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </>
      )}
      {name === 'Fotos' && (
        <>
          <rect x="6" y="6" width="20" height="20" rx="4" fill="white" />
          <circle cx="16" cy="16" r="5" fill={iconColor} />
          <circle cx="16" cy="16" r="2" fill="white" />
          <path d="M11 11 Q16 6 21 11" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </>
      )}
      {name === 'Safari' && (
        <>
          <path d="M8 24 L24 24 L16 8 Z" fill="white" />
          <circle cx="16" cy="16" r="3" fill={iconColor} />
          <path d="M16 13 Q16 13 19 16 Q16 19 16 13" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </>
      )}
      {name === 'Música' && (
        <>
          <path d="M10 26 L10 10 Q10 4 16 4 Q22 4 22 10 L22 26" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <path d="M16 16 L16 26 M12 20 Q16 16 20 20" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <circle cx="16" cy="20" r="2" fill="white" />
        </>
      )}
      {name === 'Mapas' && (
        <>
          <path d="M10 10 Q16 4 22 10 Q22 16 16 22 Q10 16 10 10 Z" fill="white" />
          <path d="M14 14 L18 18 M16 14 Q16 14 18 16 Q16 18 14 14" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          <circle cx="16" cy="16" r="1.5" fill={iconColor} />
        </>
      )}
      {name === 'Notas' && (
        <>
          <rect x="8" y="6" width="16" height="20" rx="2" fill="white" />
          <path d="M8 10 H24 M8 14 H22 M8 18 H20 M8 22 H18" stroke={iconColor} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <path d="M24 6 V26" stroke={iconColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </>
      )}
      {name === 'Calendário' && (
        <>
          <rect x="6" y="6" width="20" height="20" rx="2" fill="white" />
          <rect x="10" y="6" width="12" height="4" rx="1" fill={iconColor} />
          <path d="M10 12 H22 M10 16 H22 M10 20 H22" stroke={iconColor} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <rect x="14" y="24" width="4" height="4" fill={iconColor} />
        </>
      )}
      {name === 'Ajustes' && (
        <>
          <path d="M16 8 Q16 4 20 4 Q24 8 24 12 Q24 16 20 16 Q24 20 20 20 Q16 24 12 20 Q8 20 8 16 Q8 12 12 12 Q4 8 4 4 Q8 4 8 8 Q4 12 4 16 Q12 16 12 20 Q8 20 8 24 Q4 24 4 28 Q12 28 12 24 Q16 28 16 24 Q20 24 20 20 Q24 20 24 16 Q20 12 20 8 Q16 4 16 8 Z" fill="white" />
          <circle cx="16" cy="16" r="4" fill={iconColor} />
        </>
      )}
    </svg>
  );
}
