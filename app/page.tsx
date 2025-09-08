import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Steps } from '@/components/sections/Steps';
import { Stats } from '@/components/sections/Stats';
import { LogoCloud } from '@/components/sections/LogoCloud';

export const metadata: Metadata = {
  title: 'Accueil',
  description: 'Bienvenue sur la pharmacie sociale accessible à tous. Découvrez nos kits de produits essentiels et notre mission de solidarité.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Steps />
      <Stats />
      <LogoCloud />
    </>
  );
}