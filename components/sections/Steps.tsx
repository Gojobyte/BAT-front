import { FileText, CheckCircle, Truck, Heart } from 'lucide-react';

export function Steps() {
  const steps = [
    {
      icon: FileText,
      title: 'Vérifiez votre éligibilité',
      description: 'Remplissez notre formulaire simple pour vérifier si vous pouvez bénéficier de nos services.',
      step: '01',
    },
    {
      icon: CheckCircle,
      title: 'Choisissez votre kit',
      description: 'Parcourez notre catalogue et sélectionnez le kit qui correspond à vos besoins.',
      step: '02',
    },
    {
      icon: Truck,
      title: 'Recevez votre commande',
      description: 'Nous livrons votre kit sous 24-48h directement à votre domicile, gratuitement.',
      step: '03',
    },
    {
      icon: Heart,
      title: 'Partagez votre expérience',
      description: 'Aidez-nous à améliorer nos services en partageant votre retour d\'expérience.',
      step: '04',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            4 étapes simples pour accéder à nos services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="card text-center h-full">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-dark-800 border-2 border-primary-400 rounded-full flex items-center justify-center text-primary-400 font-bold text-sm">
                      {step.step}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary-600 to-transparent transform -translate-y-1/2" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}