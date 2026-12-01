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
 * Pagina principal da Apple: iPhone Duo, iPhone 17 Pro Max e iPhone 18 Pro Max
 *
 * Estrutura (uma mensagem por tela):
 * 1. Hero: iPhone 18 Pro Max flutuando
 * 2. ScrollPin: iPhone Duo abre e fecha conforme a rolagem (pinado)
 * 3. InnerScreen: tela interna do Duo no formato tablet com apps
 * 4. Cameras: zoom cinematografico nas cameras do iPhone 18 Pro Max
 * 5. Titanium: macro da dobradiaca e chassi do iPhone Duo
 * 6. Colors: tres acabamentos do iPhone 17 Pro Max
 * 7. TechSpecs: ficha tecnica dos tres iPhones com contadores animados
 * 8. Comparison: comparativo dos tres iPhones
 * 9. CTA: chamada final "Comprar"
 *
 * Animacoes: GSAP ScrollTrigger + Lenis (scroll suave 60fps),
 * cursor magnetico, parallax, texto revelado palavra por palavra,
 * microinteracoes nos botoes. Respeita prefers-reduced-motion.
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
