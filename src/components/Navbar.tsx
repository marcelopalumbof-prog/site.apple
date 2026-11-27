'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { adjustedDuration, prefersReducedMotion } from '@/lib/animations';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';

const links = [
  { href: '#hero', label: 'Início' },
  { href: '#especificacoes', label: 'Especificações' },
  { href: '#cores', label: 'Cores' },
  { href: '#comprar', label: 'Comprar' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set(navRef.current, { autoAlpha: 1, y: 0, clearProps: 'all' });
      return;
    }

    // Aparece ao carregar com leve descida
    gsap.fromTo(
      navRef.current,
      { y: -60, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: adjustedDuration(0.8),
        ease: 'power2.out',
      }
    );
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/5"
      aria-label="Navegação principal"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#hero"
          className="flex items-center gap-3 data-magnet"
          aria-label="Apple iPhone Duo — página inicial"
          style={{ willChange: 'transform' }}
        >
          <Image
            src="/images/logo-apple.webp"
            alt="Apple"
            width={32}
            height={32}
            className="w-8 h-8"
            style={{ willChange: 'transform' }}
            priority
          />
          <span className="font-display font-medium tracking-tight text-white text-[clamp(1rem,1.2vw,1.25rem)]">
            iPhone Duo
          </span>
        </Link>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-tight">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/70 hover:text-white transition-colors duration-200 data-magnet"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#comprar"
            className="ml-8 px-6 py-2.5 rounded-full bg-white text-black text-sm font-medium tracking-tight hover:bg-gray-100 transition-colors duration-200 data-magnet shadow-premium"
          >
            Comprar
          </Link>
        </div>

        {/* Ícones e menu mobile */}
        <div className="flex items-center gap-5">
          <button className="text-white/70 hover:text-white transition-colors" aria-label="Buscar">
            <Search size={18} />
          </button>
          <button className="text-white/70 hover:text-white transition-colors md:hidden" onClick={toggleMenu} aria-label="Abrir menu">
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <ShoppingBag size={18} className="text-white/70" aria-label="Sacola de compras" />
        </div>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-b border-white/5 py-6 px-6 space-y-4 z-40">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-white text-lg font-medium py-3 hover:text-apple-blue transition-colors data-magnet"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#comprar"
            className="block px-6 py-3 rounded-2xl bg-white text-black text-lg font-medium text-center hover:bg-gray-100 transition-colors data-magnet"
            onClick={() => setIsOpen(false)}
          >
            Comprar
          </Link>
        </div>
      )}
    </nav>
  );
}
