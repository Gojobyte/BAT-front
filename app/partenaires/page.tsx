import { Metadata } from 'next';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Building2, Users, Handshake, Target, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nos partenaires',
  description: 'Découvrez les partenaires qui nous accompagnent dans notre mission de solidarité.',
};

export default function PartenairesPage() {
  const partnerTypes = [
    {
      icon: Building2,
      title: 'Pharmacies',
      count: 25,
      description: 'Pharmacies partenaires qui nous aident à constituer et distribuer nos kits',
      partners: ['Pharmacie Lafayette', 'Pharmacie Monge', 'Pharmacie du Centre']
    },
    {
      icon: Users,
      title: 'Associations',
      count: 18,
      description: 'Associations caritatives qui nous orientent des bénéficiaires',
      partners: ['Secours Populaire', 'Croix-Rouge française', 'Emmaüs France']
    },
    {
      icon: Handshake,
      title: 'Entreprises',
      count: 12,
      description: 'Entreprises engagées qui soutiennent financièrement notre mission',
      partners: ['Groupe BNP Paribas', 'Orange Solidarité', 'Carrefour Foundation']
    },
    {
      icon: Target,
      title: 'Institutions',
      count: 8,
      description: 'Institutions publiques qui nous accompagnent dans notre développement',
      partners: ['Mairie de Paris', 'Région Île-de-France', 'Ministère des Solidarités']
    },
  ];

  const benefits = [
    {
      title: 'Impact social mesurable',
      description: 'Participez à une action concrète avec des résultats quantifiables',
    },
    {
      title: 'Visibilité positive',
      description: 'Valorisez votre engagement RSE auprès de vos parties prenantes',
    },
    {
      title: 'Partenariat flexible',
      description: 'Différentes modalités de partenariat selon vos possibilités',
    },
    {
      title: 'Transparence totale',
      description: 'Reporting détaillé sur l\'utilisation de votre contribution',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Nos partenaires</h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Ensemble, nous créons un écosystème de solidarité qui transforme 
          concrètement la vie de milliers de familles.
        </p>
      </div>

      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Notre réseau</h2>
          <p className="text-xl text-gray-400">
            Un écosystème diversifié au service de la solidarité
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {partnerTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <Card key={index}>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-primary-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold">{type.title}</h3>
                    <p className="text-primary-400 font-semibold">{type.count} partenaires</p>
                  </div>
                </div>
                
                <p className="text-gray-400 mb-6">{type.description}</p>
                
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-300">Partenaires phares :</p>
                  <div className="flex flex-wrap gap-2">
                    {type.partners.map((partner, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-dark-800 text-gray-300 text-sm rounded-lg"
                      >
                        {partner}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-dark-900/50 rounded-3xl mb-20">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Pourquoi devenir partenaire ?</h2>
            <p className="text-xl text-gray-400">
              Les avantages d\'un partenariat avec Bienvenue à Tous
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">{index + 1}</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Rejoignez notre mission</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Que vous soyez une entreprise, une association, une pharmacie ou 
              une institution, il existe de nombreuses façons de nous accompagner 
              dans notre mission de solidarité.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                <span className="text-gray-300">Partenariat financier</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                <span className="text-gray-300">Don de produits</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                <span className="text-gray-300">Mise à disposition de services</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                <span className="text-gray-300">Bénévolat et compétences</span>
              </div>
            </div>
          </div>

          <Card>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 flex-shrink-0">
                <Mail className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-semibold mb-4">Démarrez un partenariat</h3>
              <p className="text-gray-400 mb-6">
                Contactez notre équipe pour discuter des modalités 
                de collaboration qui vous conviennent le mieux.
              </p>
              
              <div className="space-y-4">
                <Button 
                  size="lg" 
                  className="w-full"
                  onClick={() => window.location.href = '/contact'}
                >
                  Nous contacter
                </Button>
                
                <div className="text-sm text-gray-400">
                  <p>📧 partenariats@bat.td</p>
                  <p>📞 01 23 45 67 89</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-12 bg-primary-600/10 border border-primary-600/20 rounded-2xl text-center">
        <h2 className="text-2xl font-bold mb-4">Vous êtes déjà partenaire ?</h2>
        <p className="text-gray-300 mb-6">
          Accédez à votre espace dédié pour suivre l\'impact de votre contribution
        </p>
        <Button variant="secondary" onClick={() => window.location.href = '/auth/login'}>
          Espace partenaire
        </Button>
      </section>
    </div>
  );
}