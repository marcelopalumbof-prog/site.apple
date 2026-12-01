/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Paleta Apple — mantém a escala `gray` padrão do Tailwind intacta.
      colors: {
        black: '#000000',
        white: '#fbfbfd',
        surface: '#f5f5f7',
        ink: '#1d1d1f',
        apple: {
          blue: '#0071e3',
          // Tom mais claro para textos/links pequenos sobre fundo escuro (WCAG AA).
          link: '#2997ff',
          // Azul Apple escurecido para fundo claro (#0071e3 fica com contraste 4.54).
          'link-light': '#0066cc',
          dark: '#1d1d1f',
          mid: '#86868b',
          light: '#d2d2d7',
        },
      },
      fontFamily: {
        // Inter (next/font) primeiro; SF Pro entra automaticamente no Apple OS.
        sans: [
          'var(--font-inter)',
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Text',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        display: [
          'var(--font-inter)',
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Display',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: ['SF Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      letterSpacing: {
        tight: '-0.02em',
        tighter: '-0.03em',
        tightest: '-0.04em',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-light': '0 4px 16px 0 rgba(0, 0, 0, 0.12)',
        premium: '0 20px 40px -10px rgba(0, 0, 0, 0.5)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-pop': {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'slide-up': 'slide-up 0.7s cubic-bezier(0.2, 0, 0, 1) forwards',
        'scale-pop': 'scale-pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        float: 'float 6s ease-in-out infinite',
      },
      spacing: {
        128: '32rem',
        160: '40rem',
        192: '48rem',
      },
    },
  },
  plugins: [],
};
