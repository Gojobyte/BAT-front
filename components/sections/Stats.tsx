export function Stats() {
  const stats = [
    {
      value: '10,000+',
      label: 'Kits distribués',
      description: 'Familles aidées chaque mois',
    },
    {
      value: '50+',
      label: 'Partenaires',
      description: 'Pharmacies et associations',
    },
    {
      value: '95%',
      label: 'Satisfaction',
      description: 'Utilisateurs satisfaits',
    },
    {
      value: '24h',
      label: 'Traitement',
      description: 'Délai moyen de traitement',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Notre impact en chiffres
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Des résultats concrets au service de la solidarité
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="card text-center">
              <div className="text-4xl font-bold text-primary-400 mb-2">
                {stat.value}
              </div>
              <h3 className="text-xl font-semibold mb-1">{stat.label}</h3>
              <p className="text-gray-400 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}