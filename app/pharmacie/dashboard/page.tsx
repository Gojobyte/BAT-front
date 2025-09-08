import { Metadata } from 'next';
import { headers } from 'next/headers';
import PharmacyDashboard from '@/components/pharmacy/PharmacyDashboard';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Dashboard Pharmacie - Banque Alimentaire du Travailleur',
  description: 'Gérez vos commandes de médicaments et suivez vos demandes pharmaceutiques.',
};

async function getPharmacyData() {
  const headersList = headers();
  
  try {
    // Récupérer le profil pharmacie
    const profileResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pharmacies/my-profile`, {
      headers: {
        'Cookie': headersList.get('Cookie') || '',
      },
    });

    if (!profileResponse.ok) {
      if (profileResponse.status === 404) {
        // Pas de profil pharmacie, rediriger vers la configuration
        redirect('/pharmacie/setup');
      }
      throw new Error('Erreur lors de la récupération du profil');
    }

    const profileData = await profileResponse.json();

    // Récupérer les demandes récentes
    const requestsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pharma/my-requests?limit=10`, {
      headers: {
        'Cookie': headersList.get('Cookie') || '',
      },
    });

    let requestsData = { requests: [], pagination: { total: 0 } };
    if (requestsResponse.ok) {
      requestsData = await requestsResponse.json();
    }

    return {
      pharmacy: profileData.pharmacy,
      requests: requestsData.requests,
      totalRequests: requestsData.pagination.total
    };
  } catch (error) {
    console.error('Error fetching pharmacy data:', error);
    return {
      pharmacy: null,
      requests: [],
      totalRequests: 0
    };
  }
}

export default async function PharmacyDashboardPage() {
  const { pharmacy, requests, totalRequests } = await getPharmacyData();

  if (!pharmacy) {
    redirect('/pharmacie/setup');
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Tableau de bord - {pharmacy.pharmacyName}
        </h1>
        <p className="text-gray-400">
          Gérez vos commandes et suivez l'état de vos demandes pharmaceutiques
        </p>
      </div>

      <PharmacyDashboard 
        pharmacy={pharmacy}
        initialRequests={requests}
        totalRequests={totalRequests}
      />
    </div>
  );
}