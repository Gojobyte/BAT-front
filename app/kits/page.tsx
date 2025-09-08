import { Metadata } from 'next';
import { apiService } from '@/lib/api';
import { Kit } from '@/lib/types';
import { KitCard } from '@/components/KitCard';

export const metadata: Metadata = {
  title: 'Nos kits',
  description: 'Découvrez tous nos kits de produits essentiels disponibles pour vous aider au quotidien.',
};

async function getKits(): Promise<Kit[]> {
  // Tentative de récupération des kits via l'API
  if (!process.env.NEXT_PUBLIC_API_URL) {
    console.warn('NEXT_PUBLIC_API_URL non configurée, utilisation de données vides');
    return [];
  }

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/kits`, {
      next: { revalidate: 3600 },
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch kits');
    }
    
    const data = await response.json();
    // L'API retourne {success: true, kits: [], ...} donc on extrait le tableau kits
    return data.kits || [];
  } catch (error) {
    console.error('Error fetching kits:', error);
    return [];
  }
}

export default async function KitsPage() {
  const kits = await getKits();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Nos kits de solidarité</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Découvrez tous nos kits de produits essentiels conçus pour répondre 
          à vos besoins quotidiens avec dignité et respect.
        </p>
      </div>

      {kits.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">
            Aucun kit disponible pour le moment. Revenez bientôt !
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {kits.map((kit) => (
            <KitCard key={kit.id} kit={kit} />
          ))}
        </div>
      )}
    </div>
  );
}