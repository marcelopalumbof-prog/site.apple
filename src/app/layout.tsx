import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

/* Inter como fallback tipográfico */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.apple.com.br/iphone-duo'),
  title: 'iPhone Duo | Apple (Brasil)',
  description:
    'Conheça o iPhone Duo, o primeiro iPhone dobrável da Apple. Design em titânio, tela interna no formato tablet e câmeras profissionais. Pré-encomende agora.',
  keywords: 'iPhone Duo, iPhone dobrável, Apple, iPhone, lançamento, titânio, câmera',
  authors: [{ name: 'Apple Concept' }],
  openGraph: {
    title: 'iPhone Duo | Apple',
    description:
      'O primeiro iPhone dobrável da Apple. Design em titânio, tela interna no formato tablet e câmeras profissionais.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Apple',
    images: [
      {
        url: '/images/og-iphone-duo.jpg',
        width: 1200,
        height: 630,
        alt: 'iPhone Duo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iPhone Duo | Apple',
    description:
      'O primeiro iPhone dobrável da Apple. Design em titânio, tela interna no formato tablet e câmeras profissionais.',
    images: ['/images/og-iphone-duo.jpg'],
  },
  robots: 'index, follow',
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Preconnect para fontes e assets */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        {children}
        <noscript>
          <strong>Este site funciona melhor com JavaScript ativado.</strong>
        </noscript>
      </body>
    </html>
  );
}
