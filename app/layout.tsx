import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './providers';
import { Header } from '@/components/Layout/Header';
import { Footer } from '@/components/Layout/Footer';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    template: '%s | Bienvenue à Tous',
    default: 'Bienvenue à Tous - Pharmacie sociale accessible à tous',
  },
  description: 'Une pharmacie sociale qui rend accessible les produits de première nécessité pour tous, sans discrimination ni jugement.',
  keywords: ['pharmacie sociale', 'solidarité', 'aide', 'produits essentiels', 'accessibilité'],
  authors: [{ name: 'Bienvenue à Tous' }],
  creator: 'Bienvenue à Tous',
  publisher: 'Bienvenue à Tous',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://bat.td'),
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://bat.td',
    title: 'Bienvenue à Tous - Pharmacie sociale accessible à tous',
    description: 'Une pharmacie sociale qui rend accessible les produits de première nécessité pour tous, sans discrimination ni jugement.',
    siteName: 'Bienvenue à Tous',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bienvenue à Tous - Pharmacie sociale accessible à tous',
    description: 'Une pharmacie sociale qui rend accessible les produits de première nécessité pour tous, sans discrimination ni jugement.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-16">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}