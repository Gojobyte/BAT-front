import { Metadata } from 'next';
import { Stats } from '@/components/sections/Stats';
import { Card } from '@/components/ui/Card';
import { Users, Heart, Award, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Notre impact',
  description: 'Découvrez l\'impact concret de notre pharmacie sociale sur la vie de milliers de familles.',
};

export default function ImpactPage() {
  const testimonials = [
    {
      name: 'Marie L.',
      location: 'Paris',
      message: 'Grâce à Bienvenue à Tous, j\'ai pu traverser une période difficile avec dignité. Le service est discret et respectueux.',
    },
    {
      name: 'Ahmed K.',
      location: 'Lyon',
      message: 'En tant que père célibataire, ces kits m\'ont vraiment aidé. Livraison rapide et produits de qualité.',
    },
    {
      name: 'Sophie M.',
      location: 'Marseille',
      message: 'Un service formidable qui redonne espoir. L\'équipe est à l\'écoute et sans jugement.',
    },
  ];

  const impacts = [
    {
      icon: Users,
      title: 'Familles accompagnées',
      value: '10,247',
      description: 'Familles ont bénéficié de nos services depuis notre lancement',
    },
    {
      icon: Heart,
      title: 'Kits distribués',
      value: '25,630',
      description: 'Kits de produits essentiels livrés gratuitement',
    },
    {
      icon: Award,
      title: 'Taux de satisfaction',
      value: '95%',
      description: 'De nos bénéficiaires recommandent nos services',
    },
    {
      icon: TrendingUp,
      title: 'Économies réalisées',
      value: '2.1M€',
      description: 'Économies générées pour les familles bénéficiaires',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Notre impact</h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Découvrez comment nous transformons concrètement la vie de milliers 
          de familles grâce à votre soutien et celui de nos partenaires.
        </p>
      </div>

      <Stats />

      <section className="py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Impact détaillé</h2>
          <p className="text-xl text-gray-400">
            Des chiffres qui racontent notre mission
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {impacts.map((impact, index) => {
            const Icon = impact.icon;
            return (
              <Card key={index}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="text-3xl font-bold text-primary-400">{impact.value}</div>
                    <h3 className="text-xl font-semibold">{impact.title}</h3>
                  </div>
                </div>
                <p className="text-gray-400">{impact.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-dark-900/50 rounded-3xl">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Ce qu\'ils disent de nous</h2>
            <p className="text-xl text-gray-400">
              Les témoignages de ceux qui comptent le plus : nos bénéficiaires
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <div className="mb-4">
                  <p className="text-gray-300 italic leading-relaxed">
                    &ldquo;{testimonial.message}&rdquo;
                  </p>
                </div>
                <div className="text-sm text-gray-400">
                  <span className="font-semibold">{testimonial.name}</span>
                  <span className="mx-2">•</span>
                  <span>{testimonial.location}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Un impact qui grandit</h2>
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                Depuis notre création, nous avons pour mission de créer un impact 
                social durable. Chaque kit distribué, chaque famille accompagnée 
                contribue à construire une société plus solidaire.
              </p>
              
              <p className="text-gray-300 leading-relaxed">
                Notre approche va au-delà de la simple distribution : nous créons 
                du lien social, préservons la dignité et accompagnons vers l\'autonomie.
              </p>

              <div className="bg-primary-600/10 border border-primary-600/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-2 text-primary-400">Notre objectif 2025</h3>
                <p className="text-gray-300">
                  Accompagner 20,000 familles supplémentaires et étendre notre 
                  réseau à 10 nouvelles villes en France.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="text-xl font-semibold mb-4">Évolution mensuelle</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Nouvelles familles</span>
                  <span className="font-semibold">+847</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Kits distribués</span>
                  <span className="font-semibold">+2,156</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Nouveaux partenaires</span>
                  <span className="font-semibold">+3</span>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-semibold mb-4">Répartition géographique</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Île-de-France</span>
                  <span className="font-semibold">45%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Rhône-Alpes</span>
                  <span className="font-semibold">22%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">PACA</span>
                  <span className="font-semibold">18%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Autres régions</span>
                  <span className="font-semibold">15%</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}