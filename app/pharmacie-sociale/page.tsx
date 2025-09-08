import { Metadata } from 'next';
import { Card } from '@/components/ui/Card';
import { Heart, Users, Shield, Target, Award, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pharmacie sociale',
  description: 'Découvrez notre concept de pharmacie sociale et notre mission pour rendre les produits essentiels accessibles à tous.',
};

export default function PharmaSocialePage() {
  const missions = [
    {
      icon: Heart,
      title: 'Solidarité',
      description: 'Créer un lien social fort en favorisant l\'entraide et la bienveillance entre tous les membres de notre communauté.',
    },
    {
      icon: Users,
      title: 'Accessibilité',
      description: 'Garantir l\'accès aux produits de première nécessité pour toutes les personnes, sans distinction de situation.',
    },
    {
      icon: Shield,
      title: 'Dignité',
      description: 'Préserver la dignité de chaque personne en proposant un service respectueux et confidentiel.',
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'Mesurer et maximiser notre impact social pour améliorer concrètement la vie des bénéficiaires.',
    },
  ];

  const features = [
    {
      title: 'Service gratuit',
      description: 'Nos kits sont entièrement gratuits pour les personnes éligibles',
      icon: '🎁',
    },
    {
      title: 'Livraison incluse',
      description: 'Livraison gratuite à domicile sous 24-48h',
      icon: '🚚',
    },
    {
      title: 'Confidentialité',
      description: 'Vos informations restent strictement confidentielles',
      icon: '🔒',
    },
    {
      title: 'Sans conditions',
      description: 'Aucune justification ou paperasse excessive',
      icon: '✨',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Notre pharmacie sociale</h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Un nouveau modèle de solidarité qui rend les produits essentiels 
          accessibles à tous, dans le respect et la dignité.
        </p>
      </div>

      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Notre mission</h2>
          <p className="text-xl text-gray-400">
            Les valeurs qui guident notre action quotidienne
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {missions.map((mission, index) => {
            const Icon = mission.icon;
            return (
              <Card key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 flex-shrink-0">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{mission.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {mission.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mb-20 bg-dark-900/50 rounded-3xl p-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Comment ça fonctionne</h2>
          <p className="text-xl text-gray-400">
            Un service pensé pour être simple et accessible
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Un modèle innovant</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Approche holistique</h3>
                  <p className="text-gray-400">
                    Au-delà de la simple distribution, nous créons du lien social et accompagnons 
                    les personnes dans leur parcours vers l\'autonomie.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Réactivité</h3>
                  <p className="text-gray-400">
                    Notre service digital permet une réponse rapide aux besoins urgents, 
                    avec une livraison sous 24-48h maximum.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Réseau partenarial</h3>
                  <p className="text-gray-400">
                    Nous travaillons avec un réseau de pharmacies et d\'associations 
                    pour garantir la qualité et la proximité du service.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-2xl font-semibold mb-6">Nos chiffres</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Familles aidées</span>
                <span className="text-2xl font-bold text-primary-400">10,000+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Kits distribués</span>
                <span className="text-2xl font-bold text-primary-400">25,000+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Partenaires</span>
                <span className="text-2xl font-bold text-primary-400">50+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Taux de satisfaction</span>
                <span className="text-2xl font-bold text-primary-400">95%</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}