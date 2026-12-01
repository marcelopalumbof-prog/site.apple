# Apple | Site Conceito Ultra Premium

Site conceito da Apple apresentando três iPhones: o **iPhone Duo** (o primeiro dobrável), o **iPhone 17 Pro Max** (em três acabamentos: Prata, Laranja Cósmico e Azul Profundo) e o **iPhone 18 Pro Max** (em Roxo), no estilo apple.com.

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- GSAP ScrollTrigger + Lenis (scroll suave 60fps)
- TypeScript
- Lucide React (ícones)

## Como rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Imagens

Fotos reais dos aparelhos em `.webp`/`.png` na pasta `public/images/`. As fontes originais ficam em `sources/images/` (fora do bundle).

## Acessibilidade e performance

- `prefers-reduced-motion` respeitado em todas as animações GSAP
- Imagens com lazy loading e `loading="lazy"`
- HTML semântico e ARIA em todos os componentes
- Foco visível em navegação por teclado
