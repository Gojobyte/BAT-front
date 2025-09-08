import { Metadata } from 'next';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { formatDate } from '@/lib/utils';
import { Calendar, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Actualités',
  description: 'Suivez l\'actualité de Bienvenue à Tous et découvrez nos dernières initiatives.',
};

export default function ActualitesPage() {
  const articles = [
    {
      id: '1',
      title: 'Lancement de notre nouveau kit famille nombreuse',
      excerpt: 'Nous sommes fiers d\'annoncer le lancement de notre nouveau kit spécialement conçu pour les familles de plus de 4 personnes.',
      date: '2024-01-20',
      category: 'Nouveauté',
      image: '/api/placeholder/400/250',
    },
    {
      id: '2',
      title: 'Partenariat avec la Croix-Rouge française',
      excerpt: 'Un nouveau partenariat qui nous permet d\'élargir notre réseau de distribution et d\'accompagner plus de familles.',
      date: '2024-01-15',
      category: 'Partenariat',
      image: '/api/placeholder/400/250',
    },
    {
      id: '3',
      title: '10 000 kits distribués en 2023',
      excerpt: 'Retour sur une année riche en solidarité avec plus de 10 000 kits distribués à travers toute la France.',
      date: '2024-01-10',
      category: 'Bilan',
      image: '/api/placeholder/400/250',
    },
    {
      id: '4',
      title: 'Ouverture à Lyon et Marseille',
      excerpt: 'Bienvenue à Tous s\'étend dans deux nouvelles métropoles pour rapprocher nos services des familles.',
      date: '2024-01-05',
      category: 'Expansion',
      image: '/api/placeholder/400/250',
    },
    {
      id: '5',
      title: 'Témoignage : Marie, mère de famille à Paris',
      excerpt: 'Découvrez le témoignage touchant de Marie qui a bénéficié de nos services pendant une période difficile.',
      date: '2023-12-28',
      category: 'Témoignage',
      image: '/api/placeholder/400/250',
    },
    {
      id: '6',
      title: 'Bilan 2023 : une année de croissance solidaire',
      excerpt: 'Retour sur les principales réalisations de 2023 et nos objectifs pour l\'année à venir.',
      date: '2023-12-20',
      category: 'Bilan',
      image: '/api/placeholder/400/250',
    },
  ];

  const categories = ['Toutes', 'Nouveauté', 'Partenariat', 'Bilan', 'Expansion', 'Témoignage'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Actualités</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Suivez nos dernières initiatives et découvrez les histoires 
          qui font la richesse de notre communauté solidaire.
        </p>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map(category => (
            <button
              key={category}
              className="px-4 py-2 bg-dark-800 hover:bg-primary-600 text-gray-300 hover:text-white rounded-lg text-sm font-medium transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map(article => (
          <Card key={article.id} hover>
            <div className="relative h-48 mb-4 rounded-xl overflow-hidden bg-dark-800">
              <div className="w-full h-full flex items-center justify-center text-gray-600">
                📰 Image d&apos;actualité
              </div>
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
                  {article.category}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center text-gray-400 text-sm">
                <Calendar className="w-4 h-4 mr-2" />
                {formatDate(article.date)}
              </div>

              <h3 className="text-xl font-semibold leading-tight">
                {article.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {article.excerpt}
              </p>

              <div className="pt-4 border-t border-white/10">
                <Link
                  href={`/actualites/${article.id}`}
                  className="inline-flex items-center text-primary-400 hover:text-primary-300 font-medium"
                >
                  Lire la suite
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <button className="btn-secondary">
          Charger plus d&apos;articles
        </button>
      </div>

      <div className="mt-20 bg-dark-900/50 rounded-3xl p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Restez informé</h2>
        <p className="text-xl text-gray-400 mb-8">
          Ne manquez aucune de nos actualités en vous abonnant à notre newsletter
        </p>
        
        <div className="max-w-md mx-auto flex gap-4">
          <input
            type="email"
            placeholder="Votre adresse email"
            className="input flex-1"
          />
          <button className="btn-primary px-8">
            S&apos;abonner
          </button>
        </div>
        
        <p className="text-sm text-gray-500 mt-4">
          Nous respectons votre vie privée. Désinscription en un clic.
        </p>
      </div>
    </div>
  );
}