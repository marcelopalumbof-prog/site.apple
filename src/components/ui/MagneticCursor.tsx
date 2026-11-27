'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion, adjustedDuration } from '@/lib/animations';

/**
 * MagneticCursor
 * - Cursor customizado que segue o mouse com leve atraso (suavização).
 * - Expande ("magnesismo") ao passar sobre elementos com data-magnet.
 * - Esconde o cursor nativo e mostra um ponto + anel.
 * - Desativado em touch devices e prefers-reduced-motion.
 */
export default function MagneticCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const updateCursor = useCallback(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    const dx = mouseRef.current.x - posRef.current.x;
    const dy = mouseRef.current.y - posRef.current.y;

    // Interpolação suave (lerp) para movimento fluido a 60fps
    posRef.current.x += dx * 0.15;
    posRef.current.y += dy * 0.15;

    cursor.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px) translate3d(0,0,0)`;
    ring.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px) translate3d(0,0,0)`;

    rafRef.current = requestAnimationFrame(updateCursor);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) {
      // Não renderiza cursor em touch ou movimento reduzido
      return;
    }

    // Cria os elementos do cursor dinamicamente
    const cursor = document.createElement('div');
    const ring = document.createElement('div');

    Object.assign(cursor.style, {
      position: 'fixed',
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      backgroundColor: '#fff',
      pointerEvents: 'none',
      zIndex: '999999',
      transform: 'translate(-50%, -50%) translate3d(0,0,0)',
      transition: 'transform 0.1s ease-out',
    });

    Object.assign(ring.style, {
      position: 'fixed',
      width: '40px',
      height: '40px',
      border: '1px solid rgba(255,255,255,0.4)',
      borderRadius: '50%',
      pointerEvents: 'none',
      zIndex: '999998',
      transform: 'translate(-50%, -50%) translate3d(0,0,0)',
      transition:
        'width 0.3s cubic-bezier(0.2,0,0,1), height 0.3s cubic-bezier(0.2,0,0,1), border-color 0.3s ease',
      mixBlendMode: 'difference',
    });

    document.body.style.cursor = 'none';
    document.body.appendChild(cursor);
    document.body.appendChild(ring);

    cursorRef.current = cursor;
    ringRef.current = ring;

    const onMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const onMouseEnter = () => setIsActive(true);
    const onMouseLeave = () => setIsActive(false);

    // Ativa magnesismo em elementos [data-magnet]
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseenter', onMouseEnter, true);
    document.addEventListener('mouseleave', onMouseLeave, true);
    document.querySelectorAll('[data-magnet]').forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    if (!rafRef.current) rafRef.current = requestAnimationFrame(updateCursor);

    return () => {
      document.body.style.cursor = '';
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter, true);
      document.removeEventListener('mouseleave', onMouseLeave, true);
      document.querySelectorAll('[data-magnet]').forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      cursor.remove();
      ring.remove();
    };
  }, []);

  // Aplica escala de magnesismo via GSAP quando ativo
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    if (isActive) {
      gsap.to(ring, {
        duration: adjustedDuration(0.3),
        width: 60,
        height: 60,
        borderColor: '#0071e3',
        ease: 'power2.out',
      });
    } else {
      gsap.to(ring, {
        duration: adjustedDuration(0.3),
        width: 40,
        height: 40,
        borderColor: 'rgba(255,255,255,0.4)',
        ease: 'power2.out',
      });
    }
  }, [isActive]);

  return null; // renderiza apenas no DOM via document.body
}
