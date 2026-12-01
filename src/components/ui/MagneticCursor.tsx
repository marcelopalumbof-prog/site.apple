'use client';

import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/animations';

/**
 * MagneticCursor
 * - Cursor customizado com um ponto que segue o mouse instantaneamente
 *   e um anel que "persegue" com suavização (efeito magnético).
 * - Expande quando o ponteiro passa sobre qualquer elemento com `data-magnet`.
 * - Usa delegação de eventos (pointerover/out), então funciona com elementos
 *   montados depois e não precisa de listeners por item.
 * - Nunca usa useState: zero re-renders do React durante o movimento.
 * - Desativado em telas touch e quando `prefers-reduced-motion` está ativo.
 */
export default function MagneticCursor() {
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer || prefersReducedMotion()) return;

    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'mc-dot';
    ring.className = 'mc-ring';
    dot.setAttribute('aria-hidden', 'true');
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    document.documentElement.classList.add('has-custom-cursor');

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: mouse.x, y: mouse.y };
    let rafId = 0;
    let visible = false;

    const show = () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };
    const hide = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      visible = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!visible) {
        visible = true;
        ringPos.x = mouse.x;
        ringPos.y = mouse.y;
        show();
      }

      // O ponto é instantâneo (sem lag).
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
    };

    // O anel persegue o ponto com interpolação, criando o atraso "premium".
    const render = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.2;
      ringPos.y += (mouse.y - ringPos.y) * 0.2;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.('[data-magnet]')) ring.classList.add('is-active');
    };
    const onPointerOut = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.('[data-magnet]')) ring.classList.remove('is-active');
    };
    const onPointerDown = () => ring.classList.add('is-down');
    const onPointerUp = () => ring.classList.remove('is-down');

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, true);
    document.addEventListener('pointerout', onPointerOut, true);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointerleave', hide);
    document.addEventListener('pointerenter', show);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver, true);
      document.removeEventListener('pointerout', onPointerOut, true);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointerleave', hide);
      document.removeEventListener('pointerenter', show);
      document.documentElement.classList.remove('has-custom-cursor');
      dot.remove();
      ring.remove();
    };
  }, []);

  return null;
}
