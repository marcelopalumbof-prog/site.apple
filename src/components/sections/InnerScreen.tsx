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
                    <span className="text-2xl" aria-hidden="true">{getIconEmoji(app.name)}</span>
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

function getIconEmoji(name: string): string {
  const map: Record<string, string> = {
    Mensagens: '💬',
    Fotos: '📷',
    Safari: '🧭',
    Música: '🎵',
    Mapas: '🗺️',
    Notas: '📝',
    Calendário: '📅',
    Ajustes: '⚙️',
  };
  return map[name] || '•';
}
