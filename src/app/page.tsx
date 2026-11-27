'use client';

import LenisProvider from '@/components/LenisProvider';
import MagneticCursor from '@/components/ui/MagneticCursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import ScrollPin from '@/components/sections/ScrollPin';
import InnerScreen from '@/components/sections/InnerScreen';
import Cameras from '@/components/sections/Cameras';
import Titanium from '@/components/sections/Titanium';
import Colors from '@/components/sections/Colors';
import TechSpecs from '@/components/sections/TechSpecs';
import Comparison from '@/components/sections/Comparison';
import CTA from '@/components/sections/CTA';

/**
 * Página principal — iPhone Duo
 *
 * Estrutura (uma mensagem por tela):
 * 1. Hero — frase de impacto, aparelho flutuando
 * 2. ScrollPin — aparelho abre/fecha conforme rolagem (pinado)
 * 3. InnerScreen — tela interna no formato tablet com apps
 * 4. Cameras — zoom cinematográfico nas câmeras
 * 5. Titanium — macro da dobradiça e chassi
 * 6. Colors — troca interativa de cores
 * 7. TechSpecs — ficha técnica com contadores animados
 * 8. Comparison — comparativo com iPhone tradicional
 * 9. CTA — chamada final "Comprar"
 *
 * Animações: GSAP ScrollTrigger + Lenis (scroll suave 60fps),
 * cursor magnético, parallax, texto revelado palavra por palavra,
 * microinterações nos botões. Respeita prefers-reduced-motion.
 */
export default function Page() {
  return (
    <LenisProvider>
      <MagneticCursor />
      <Navbar />

      <main className="relative">
        <Hero />
        <ScrollPin />
        <InnerScreen />
        <Cameras />
        <Titanium />
        <Colors />
        <TechSpecs />
        <Comparison />
        <CTA />
      </main>
    </LenisProvider>
  );
}
