import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Behaviour from '@/components/Behaviour';
import { site } from '@/lib/site';
import './globals.css';

const manrope = localFont({
  src: '../fonts/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--manrope',
  fallback: ['Arial', 'sans-serif'],
});

const description = 'Engage représente les associations, entreprises et institutions en porte-à-porte, sur les événements et en rue, au Luxembourg et dans la Grande Région, en cinq langues.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Engage | Marketing en face à face au Luxembourg',
  description,
  openGraph: { title: 'Engage | Marketing en face à face', description, type: 'website', locale: 'fr_LU' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={manrope.variable}>
      <body>{children}<Behaviour /></body>
    </html>
  );
}
