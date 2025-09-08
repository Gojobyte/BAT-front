'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Building2, MapPin, User, Phone, Mail, Calendar, Upload } from 'lucide-react';

interface PharmacyFormData {
  pharmacyName: string;
  licenseNumber: string;
  taxNumber: string;
  establishedDate: string;
  address: {
    street: string;
    city: string;
    region: string;
    country: string;
    postalCode: string;
  };
  contact: {
    name: string;
    position: string;
    phone: string;
    email: string;
  };
  specializations: string[];
  creditLimit: number;
  paymentTerms: number;
}

const SPECIALIZATIONS = [
  { value: 'generale', label: 'Pharmacie générale' },
  { value: 'pediatrie', label: 'Pédiatrie' },
  { value: 'geriatrie', label: 'Gériatrie' },
  { value: 'dermatologie', label: 'Dermatologie' },
  { value: 'cardiologie', label: 'Cardiologie' },
  { value: 'diabetologie', label: 'Diabétologie' },
  { value: 'psychiatrie', label: 'Psychiatrie' },
  { value: 'orthopedique', label: 'Orthopédique' },
  { value: 'urgences', label: 'Urgences' },
  { value: 'maternite', label: 'Maternité' }
];

const TCHADREGIONS = [
  'Bahr el Gazel', 'Batha', 'Borkou', 'Chari-Baguirmi', 'Ennedi-Est',
  'Ennedi-Ouest', 'Guéra', 'Hadjer-Lamis', 'Kanem', 'Lac', 'Logone-Occidental',
  'Logone-Oriental', 'Mandoul', 'Mayo-Kebbi-Est', 'Mayo-Kebbi-Ouest',
  'Moyen-Chari', 'N\'Djamena', 'Ouaddaï', 'Salamat', 'Sila', 'Tandjilé', 'Tibesti', 'Wadi-Fira'
];

export default function PharmacySetupForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<PharmacyFormData>({
    pharmacyName: '',
    licenseNumber: '',
    taxNumber: '',
    establishedDate: '',
    address: {
      street: '',
      city: '',
      region: '',
      country: 'Tchad',
      postalCode: ''
    },
    contact: {
      name: '',
      position: '',
      phone: '',
      email: ''
    },
    specializations: [],
    creditLimit: 0,
    paymentTerms: 30
  });

  const updateFormData = (section: keyof PharmacyFormData, data: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: typeof data === 'object' && !Array.isArray(data)
        ? { ...prev[section], ...data }
        : data
    }));
  };

  const handleSpecializationChange = (specialization: string) => {
    setFormData(prev => ({
      ...prev,
      specializations: prev.specializations.includes(specialization)
        ? prev.specializations.filter(s => s !== specialization)
        : [...prev.specializations, specialization]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/pharmacies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push('/pharmacie/dashboard?setup=success');
      } else {
        const error = await response.json();
        alert(error.message || 'Erreur lors de la création du profil');
      }
    } catch (error) {
      console.error('Setup error:', error);
      alert('Erreur de connexion');
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Étape {currentStep} sur 4</span>
          <span>{Math.round((currentStep / 4) * 100)}% complété</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Étape 1: Informations de base */}
      {currentStep === 1 && (
        <Card className="p-6">
          <div className="flex items-center mb-6">
            <Building2 className="w-6 h-6 text-primary-400 mr-3" />
            <h3 className="text-xl font-semibold">Informations de la pharmacie</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nom de la pharmacie *"
              value={formData.pharmacyName}
              onChange={(e) => updateFormData('pharmacyName', e.target.value)}
              placeholder="Ex: Pharmacie Centrale"
              required
            />

            <Input
              label="Numéro de licence *"
              value={formData.licenseNumber}
              onChange={(e) => updateFormData('licenseNumber', e.target.value)}
              placeholder="Ex: PH-001-2024"
              required
            />

            <Input
              label="Numéro fiscal"
              value={formData.taxNumber}
              onChange={(e) => updateFormData('taxNumber', e.target.value)}
              placeholder="Ex: 123456789"
            />

            <Input
              label="Date d'établissement"
              type="date"
              value={formData.establishedDate}
              onChange={(e) => updateFormData('establishedDate', e.target.value)}
            />
          </div>
        </Card>
      )}

      {/* Étape 2: Adresse */}
      {currentStep === 2 && (
        <Card className="p-6">
          <div className="flex items-center mb-6">
            <MapPin className="w-6 h-6 text-primary-400 mr-3" />
            <h3 className="text-xl font-semibold">Adresse de la pharmacie</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                label="Adresse complète *"
                value={formData.address.street}
                onChange={(e) => updateFormData('address', { street: e.target.value })}
                placeholder="Rue, quartier, avenue..."
                required
              />
            </div>

            <Input
              label="Ville *"
              value={formData.address.city}
              onChange={(e) => updateFormData('address', { city: e.target.value })}
              placeholder="Ex: N'Djamena"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Région *
              </label>
              <select
                value={formData.address.region}
                onChange={(e) => updateFormData('address', { region: e.target.value })}
                className="w-full px-4 py-2 bg-dark-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white"
                required
              >
                <option value="">Sélectionner une région</option>
                {TCHADREGIONS.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>

            <Input
              label="Code postal"
              value={formData.address.postalCode}
              onChange={(e) => updateFormData('address', { postalCode: e.target.value })}
              placeholder="Ex: 1234"
            />

            <Input
              label="Pays"
              value={formData.address.country}
              onChange={(e) => updateFormData('address', { country: e.target.value })}
              disabled
            />
          </div>
        </Card>
      )}

      {/* Étape 3: Contact */}
      {currentStep === 3 && (
        <Card className="p-6">
          <div className="flex items-center mb-6">
            <User className="w-6 h-6 text-primary-400 mr-3" />
            <h3 className="text-xl font-semibold">Personne de contact</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nom complet *"
              value={formData.contact.name}
              onChange={(e) => updateFormData('contact', { name: e.target.value })}
              placeholder="Ex: Dr. Jean Dupont"
              required
            />

            <Input
              label="Poste/Fonction *"
              value={formData.contact.position}
              onChange={(e) => updateFormData('contact', { position: e.target.value })}
              placeholder="Ex: Pharmacien titulaire"
              required
            />

            <Input
              label="Téléphone *"
              value={formData.contact.phone}
              onChange={(e) => updateFormData('contact', { phone: e.target.value })}
              placeholder="Ex: +235 66 12 34 56"
              required
            />

            <Input
              label="Email"
              type="email"
              value={formData.contact.email}
              onChange={(e) => updateFormData('contact', { email: e.target.value })}
              placeholder="Ex: contact@pharmacie.td"
            />
          </div>
        </Card>
      )}

      {/* Étape 4: Spécialisations et conditions */}
      {currentStep === 4 && (
        <Card className="p-6">
          <div className="flex items-center mb-6">
            <Calendar className="w-6 h-6 text-primary-400 mr-3" />
            <h3 className="text-xl font-semibold">Spécialisations et conditions</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Spécialisations (optionnel)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {SPECIALIZATIONS.map(spec => (
                  <label key={spec.value} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.specializations.includes(spec.value)}
                      onChange={() => handleSpecializationChange(spec.value)}
                      className="w-4 h-4 text-primary-600 bg-dark-700 border-gray-600 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-300">{spec.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Limite de crédit demandée (FCFA)"
                type="number"
                min="0"
                value={formData.creditLimit}
                onChange={(e) => updateFormData('creditLimit', parseInt(e.target.value) || 0)}
                placeholder="Ex: 1000000"
              />

              <Input
                label="Délai de paiement souhaité (jours)"
                type="number"
                min="0"
                max="90"
                value={formData.paymentTerms}
                onChange={(e) => updateFormData('paymentTerms', parseInt(e.target.value) || 30)}
                placeholder="30"
              />
            </div>
          </div>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        {currentStep > 1 && (
          <Button
            type="button"
            onClick={prevStep}
            variant="secondary"
          >
            Précédent
          </Button>
        )}

        <div className="ml-auto">
          {currentStep < 4 ? (
            <Button
              type="button"
              onClick={nextStep}
              disabled={currentStep === 1 && (!formData.pharmacyName || !formData.licenseNumber)}
            >
              Suivant
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? 'Création en cours...' : 'Créer le profil'}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}