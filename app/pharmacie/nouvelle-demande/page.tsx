import { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import NewPharmaRequestForm from '@/components/pharmacy/NewPharmaRequestForm';

export const metadata: Metadata = {
  title: 'Nouvelle Demande Pharmaceutique - BAT Tchad',
  description: 'Créez une nouvelle demande de médicaments pour votre pharmacie.',
};

async function checkPharmacyAccess() {
  const headersList = headers();
  
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pharmacies/my-profile`, {
      headers: {
        'Cookie': headersList.get('Cookie') || '',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        redirect('/pharmacie/setup');
      }
      return null;
    }

    const data = await response.json();
    const pharmacy = data.pharmacy;

    // Vérifier que la pharmacie est vérifiée et active
    if (pharmacy.verificationStatus !== 'verified' || pharmacy.status !== 'active') {
      redirect('/pharmacie/dashboard?error=not_verified');
    }

    return pharmacy;
  } catch (error) {
    console.error('Error checking pharmacy access:', error);
    redirect('/pharmacie/dashboard?error=check_failed');
  }
}

export default async function NewPharmaRequestPage() {
  const pharmacy = await checkPharmacyAccess();

  if (!pharmacy) {
    redirect('/pharmacie/dashboard');
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Nouvelle Demande Pharmaceutique</h1>
        <p className="text-gray-400">
          Créez une demande de médicaments pour {pharmacy.pharmacyName}
        </p>
      </div>

      <div className="bg-dark-800/50 rounded-xl p-6">
        <div className="mb-6 p-4 bg-blue-900/20 border border-blue-600/30 rounded-lg">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold">💡</span>
            </div>
            <div>
              <h3 className="font-semibold text-blue-300">Informations importantes</h3>
              <div className="text-sm text-blue-200 mt-2 space-y-1">
                <p>• Les prix indiqués sont des estimations. Un devis précis vous sera envoyé.</p>
                <p>• Les demandes urgentes sont traitées en priorité (supplément possible).</p>
                <p>• Délai de livraison standard: 2-5 jours ouvrables selon la région.</p>
                {pharmacy.creditLimit > 0 && (
                  <p>• Crédit disponible: {new Intl.NumberFormat('fr-FR', {
                    style: 'currency',
                    currency: 'XAF',
                    minimumFractionDigits: 0
                  }).format(pharmacy.creditLimit - pharmacy.currentDebt)} FCFA</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <NewPharmaRequestForm pharmacy={pharmacy} />
      </div>
    </div>
  );
}