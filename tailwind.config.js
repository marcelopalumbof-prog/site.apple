/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Paleta Apple ultra premium
      colors: {
        black: '#000000',
        white: '#fbfbfd',
        gray: '#f5f5f7',
        apple: {
          blue: '#0071e3',
          dark: '#1d1d1f',
          mid: '#86868b',
          light: '#d2d2d7',
        },
      },
      fontFamily: {
        // SF Pro com fallback Inter (sistema Apple primeiro)
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Text',
          'SF Pro Icons',
          'SF Icons',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        display: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Display',
          'SF Pro Icons',
          'SF Icons',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: ['SF Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      // Tracking apertado (letter-spacing) para títulos grandes
      letterSpacing: {
        tight: '-0.02em',
        tighter: '-0.03em',
        tightest: '-0.04em',
      },
      // Sombra de vidro fosco sutil
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-light': '0 4px 16px 0 rgba(0, 0, 0, 0.12)',
        premium: '0 20px 40px -10px rgba(0, 0, 0, 0.5)',
      },
      // Animações customizadas
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-pop': {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'fade-out': 'fade-out 0.4s ease-in forwards',
        'slide-up': 'slide-up 0.7s cubic-bezier(0.2, 0, 0, 1) forwards',
        'scale-pop': 'scale-pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
      // Espaço negativo generoso
      spacing: {
        '128': '32rem',
        '160': '40rem',
        '192': '48rem',
      },
    },
  },
  plugins: [],
};
