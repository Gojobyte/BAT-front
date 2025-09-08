export function LogoCloud() {
  const partners = [
    'Pharmacies Lafayette',
    'Croix-Rouge française',
    'Secours Populaire',
    'Emmaüs France',
    'Restos du Cœur',
    'ATD Quart Monde',
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            Nos partenaires de confiance
          </h2>
          <p className="text-gray-400">
            Ils nous accompagnent dans notre mission de solidarité
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="card text-center p-4 hover:bg-white/5 transition-all duration-200"
            >
              <div className="text-gray-400 font-medium text-sm">
                {partner}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}