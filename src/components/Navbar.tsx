'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';

const links = [
  { href: '#duo', label: 'iPhone Duo' },
  { href: '#cores', label: 'iPhone 17 Pro Max' },
  { href: '#cameras', label: 'iPhone 18 Pro Max' },
  { href: '#especificacoes', label: 'Especificações' },
  { href: '#comparativo', label: 'Comparativo' },
];

/**
 * AppleLogo
 * - Glifo da Apple em vetor (currentColor), nítido em qualquer tamanho.
 * - Usado no cabeçalho sobre fundo escuro (por isso é branco).
 */
function AppleLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 814 1000"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
    </svg>
  );
}

/**
 * Navbar
 * - Barra fixa com vidro fosco (backdrop blur) no estilo apple.com.
 * - Logo da Apple em vetor + wordmark "Apple".
 * - Menu mobile acessível (aria-expanded / aria-controls).
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(navRef.current, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        navRef.current,
        { y: -60, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: adjustedDuration(0.7), ease: 'power2.out' }
      );
    },
    { scope: navRef }
  );

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 z-50 w-full border-b border-white/5 bg-black/60 backdrop-blur-xl"
      aria-label="Navegação principal"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-6">
        {/* Logo */}
        <Link
          href="#hero"
          className="group flex items-center gap-2.5 rounded-full py-2 pr-2 text-white"
          aria-label="Apple, início"
          data-magnet
        >
          <AppleLogo className="h-6 w-auto text-white transition-opacity duration-200 group-hover:opacity-80 md:h-7" />
          <span className="font-display text-[clamp(0.95rem,1.1vw,1.15rem)] font-medium tracking-tight">
            Apple
          </span>
        </Link>

        {/* Links desktop */}
        <div className="hidden items-center gap-7 text-sm font-medium tracking-tight lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/70 transition-colors duration-200 hover:text-white"
              data-magnet
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#comprar"
            className="ml-4 rounded-full bg-white px-5 py-2 text-sm font-medium tracking-tight text-black shadow-premium transition-colors duration-200 hover:bg-gray-100"
            data-magnet
          >
            Comprar
          </Link>
        </div>

        {/* Ícones + menu mobile */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="rounded-full p-2.5 text-white/70 transition-colors hover:text-white"
            aria-label="Buscar"
            data-magnet
          >
            <Search size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="rounded-full p-2.5 text-white/70 transition-colors hover:text-white"
            aria-label="Sacola de compras"
            data-magnet
          >
            <ShoppingBag size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="rounded-full p-2.5 text-white/70 transition-colors hover:text-white lg:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            data-magnet
          >
            {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu mobile: renderizado so quando aberto, para nao criar links focaveis ocultos */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="animate-[fade-in_0.2s_ease-out] border-t border-white/5 bg-black/95 backdrop-blur-xl lg:hidden"
        >
          <div className="space-y-1 px-5 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-3 py-3 text-lg font-medium text-white transition-colors hover:bg-white/5 hover:text-apple-link"
                onClick={() => setIsOpen(false)}
                data-magnet
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#comprar"
              className="mt-2 block rounded-xl bg-white px-3 py-3 text-center text-lg font-medium text-black"
              onClick={() => setIsOpen(false)}
              data-magnet
            >
              Comprar
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
