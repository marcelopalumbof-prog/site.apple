# iPhone Duo — Site Conceito Ultra Premium

Site conceito para o lançamento do iPhone Duo, o primeiro iPhone dobrável da Apple, no estilo apple.com.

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

As imagens são placeholders em SVG. Substitua por renders fotorrealistas em `.webp` na pasta `public/images/` para produção.

## Acessibilidade e performance

- `prefers-reduced-motion` respeitado em todas as animações GSAP
- Imagens com lazy loading e `loading="lazy"`
- HTML semântico e ARIA em todos os componentes
- Foco visível em navegação por teclado
