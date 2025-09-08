import { Metadata } from 'next';
import { Steps } from '@/components/sections/Steps';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { FileText, Users, Shield, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Comment ça marche',
  description: 'Découvrez comment utiliser notre plateforme de pharmacie sociale en 4 étapes simples.',
};

export default function HowItWorksPage() {
  const principles = [
    {
      icon: Heart,
      title: 'Dignité',
      description: 'Nous respectons la dignité de chaque personne sans jugement ni discrimination.',
    },
    {
      icon: Users,
      title: 'Solidarité',
      description: 'Notre communauté s\'entraide pour que personne ne soit laissé pour compte.',
    },
    {
      icon: Shield,
      title: 'Confidentialité',
      description: 'Vos informations personnelles sont protégées et restent confidentielles.',
    },
    {
      icon: FileText,
      title: 'Simplicité',
      description: 'Un processus simple et accessible pour tous, sans paperasse excessive.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Comment ça marche ?</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Découvrez comment accéder à nos services de pharmacie sociale 
          en seulement quelques étapes simples.
        </p>
      </div>

      <Steps />

      <section className="py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Nos principes</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Les valeurs qui guident notre mission au quotidien
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <div key={index} className="card text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{principle.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {principle.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-dark-900/50 rounded-3xl text-center">
        <div className="max-w-3xl mx-auto px-8">
          <h2 className="text-3xl font-bold mb-4">Prêt à commencer ?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Vérifiez votre éligibilité dès maintenant et découvrez 
            comment nous pouvons vous accompagner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/eligibilite">
              <Button size="lg">
                Vérifier mon éligibilité
              </Button>
            </Link>
            <Link href="/kits">
              <Button variant="secondary" size="lg">
                Découvrir nos kits
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}