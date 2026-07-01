import type { Metadata } from 'next';
import './globals.css';

const siteUrl = 'https://orvyn.com.tr';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ORVYN Teknoloji | Yangın Mühendisliği, Ürünler ve Karbon Yönetimi',
    template: '%s | ORVYN Teknoloji'
  },
  description: 'ORVYN Teknoloji; yangın mühendisliği, yangın danışmanlığı, periyodik kontroller, acil tahliye planı, yangın ürünleri ve karbon yönetimi çözümleri sunar.',
  keywords: ['yangın mühendisliği', 'yangın danışmanlığı', 'yangın ürünleri', 'yangın tüpü', 'yangın dolabı', 'acil tahliye planı', 'karbon yönetimi', 'ORVYN'],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'ORVYN Teknoloji',
    description: 'Mühendislik, teknoloji ve güvenlik çözümleri.',
    url: siteUrl,
    siteName: 'ORVYN Teknoloji',
    locale: 'tr_TR',
    type: 'website',
    images: ['/assets/hero-preview.png']
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
