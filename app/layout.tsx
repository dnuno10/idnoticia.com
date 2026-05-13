import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: 'AI Noticia | Inteligencia artificial, negocios y tecnología en México', template: '%s | AI Noticia' },
  description: site.description,
  keywords: ['AI Noticia', 'noticias de inteligencia artificial', 'AI en México', 'IA para negocios', 'automatización empresarial', 'herramientas AI', 'inteligencia artificial México'],
  authors: [{ name: site.author }],
  creator: site.author,
  publisher: 'AI Noticia',
  icons: {
    icon: [{ url: '/favicon.jpg', type: 'image/jpeg' }]
  },
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'es_MX', url: site.domain, siteName: site.name, title: 'AI Noticia', description: site.description, images: [{ url: '/images/og-ai-noticia.jpg', width: 1200, height: 630, alt: 'AI Noticia' }] },
  twitter: { card: 'summary_large_image', title: 'AI Noticia', description: site.description, images: ['/images/og-ai-noticia.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
