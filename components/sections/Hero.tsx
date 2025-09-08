import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Heart, Users, Package } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-950 to-black" />
      
      <div className="relative max-w-7xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-primary-200 to-primary-400 bg-clip-text text-transparent">
            Bienvenue à Tous
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Une pharmacie sociale qui rend accessible les produits de première nécessité 
            pour tous, sans discrimination ni jugement.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/kits">
            <Button size="lg" className="group">
              Demander un kit
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link href="/comment-ca-marche">
            <Button variant="secondary" size="lg">
              Comment ça marche ?
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="card text-center">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Solidarité</h3>
            <p className="text-gray-400">
              Un accès équitable aux produits essentiels pour tous
            </p>
          </div>

          <div className="card text-center">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Communauté</h3>
            <p className="text-gray-400">
              Un réseau de partenaires engagés dans l'entraide
            </p>
          </div>

          <div className="card text-center">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Accessibilité</h3>
            <p className="text-gray-400">
              Des kits adaptés aux besoins de chacun
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}