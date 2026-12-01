import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

/* Inter como fonte principal (fallback SF Pro no macOS/iOS). */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.apple.com'),
  title: 'iPhone Duo | Apple (Brasil)',
  description:
    'Conheça o iPhone Duo, o primeiro iPhone dobrável da Apple. Design em titânio, tela interna no formato tablet e câmeras profissionais. Pré-encomende agora.',
  keywords: [
    'iPhone Duo',
    'iPhone dobrável',
    'Apple',
    'iPhone',
    'lançamento',
    'titânio',
    'câmera',
    'conceito',
  ],
  authors: [{ name: 'Apple Concept' }],
  creator: 'Apple Concept',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'iPhone Duo | Apple',
    description:
      'O primeiro iPhone dobrável da Apple. Design em titânio, tela interna no formato tablet e câmeras profissionais.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Apple',
    url: '/',
    images: [
      {
        url: '/og-iphone-duo.jpg',
        width: 1200,
        height: 630,
        alt: 'iPhone Duo — o primeiro iPhone dobrável da Apple',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iPhone Duo | Apple',
    description:
      'O primeiro iPhone dobrável da Apple. Design em titânio, tela interna no formato tablet e câmeras profissionais.',
    images: ['/og-iphone-duo.jpg'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'iPhone Duo',
  description:
    'O primeiro iPhone dobrável da Apple, com chassi de titânio grau 5 e tela interna no formato tablet.',
  brand: { '@type': 'Brand', name: 'Apple' },
  image: 'https://www.apple.com/og-iphone-duo.jpg',
  offers: {
    '@type': 'Offer',
    priceCurrency: 'BRL',
    price: '12999.00',
    availability: 'https://schema.org/PreOrder',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="bg-black font-sans text-white antialiased">
        <a
          href="#hero"
          className="sr-only z-[100] rounded-full bg-white px-5 py-3 text-sm font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Pular para o conteúdo
        </a>
        {children}
        <noscript>
          <strong>Este site funciona melhor com JavaScript ativado.</strong>
        </noscript>
        <script
          type="application/ld+json"
          // JSON-LD é conteúdo estático e confiável definido acima.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      </body>
    </html>
  );
}
