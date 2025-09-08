import { Metadata } from 'next';
import PharmacySetupForm from '@/components/pharmacy/PharmacySetupForm';

export const metadata: Metadata = {
  title: 'Configuration Pharmacie - Banque Alimentaire du Travailleur',
  description: 'Créez votre profil pharmacie pour accéder aux services de la filiale pharmaceutique.',
};

export default function PharmacySetupPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Configuration Pharmacie</h1>
        <p className="text-xl text-gray-400">
          Créez votre profil pharmacie pour commencer à passer des commandes de médicaments
        </p>
      </div>

      <div className="bg-dark-800/50 rounded-xl p-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Informations requises</h2>
          <p className="text-gray-400 text-sm mb-4">
            Tous les champs marqués d'un astérisque (*) sont obligatoires. 
            Votre profil sera vérifié par notre équipe avant activation.
          </p>
          
          <div className="bg-blue-900/20 border border-blue-600/30 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">!</span>
              </div>
              <div>
                <h3 className="font-semibold text-blue-300">Documents requis</h3>
                <ul className="text-sm text-blue-200 mt-2 space-y-1">
                  <li>• Licence d'exploitation de pharmacie</li>
                  <li>• Certificat fiscal (optionnel)</li>
                  <li>• Enregistrement commercial (optionnel)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <PharmacySetupForm />
      </div>
    </div>
  );
}