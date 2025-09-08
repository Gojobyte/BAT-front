'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { 
  Plus, 
  Trash2, 
  Calendar, 
  MapPin, 
  AlertTriangle,
  Package,
  Calculator 
} from 'lucide-react';

interface Pharmacy {
  _id: string;
  pharmacyName: string;
  creditLimit: number;
  currentDebt: number;
  address: {
    street: string;
    city: string;
    region: string;
  };
}

interface MedicationItem {
  name: string;
  quantity: number;
  unit: string;
  estimatedCost: number;
}

interface RequestFormData {
  items: MedicationItem[];
  priority: 'low' | 'normal' | 'high' | 'urgent';
  requestedDeliveryDate: string;
  deliveryAddress: string;
  notes: string;
  prescription: string;
}

const MEDICATION_UNITS = [
  { value: 'comprime', label: 'Comprimé(s)' },
  { value: 'boite', label: 'Boîte(s)' },
  { value: 'flacon', label: 'Flacon(s)' },
  { value: 'tube', label: 'Tube(s)' },
  { value: 'sachet', label: 'Sachet(s)' },
  { value: 'ampoule', label: 'Ampoule(s)' },
  { value: 'ml', label: 'Millilitre(s)' },
  { value: 'mg', label: 'Milligramme(s)' },
  { value: 'g', label: 'Gramme(s)' }
];

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Faible', color: 'bg-gray-100 text-gray-800', description: 'Pas urgent, délai standard' },
  { value: 'normal', label: 'Normale', color: 'bg-blue-100 text-blue-800', description: 'Commande standard' },
  { value: 'high', label: 'Élevée', color: 'bg-orange-100 text-orange-800', description: 'Besoin dans les 2-3 jours' },
  { value: 'urgent', label: 'Urgente', color: 'bg-red-100 text-red-800', description: 'Besoin immédiat, supplément possible' }
];

interface NewPharmaRequestFormProps {
  pharmacy: Pharmacy;
}

export default function NewPharmaRequestForm({ pharmacy }: NewPharmaRequestFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<RequestFormData>({
    items: [{
      name: '',
      quantity: 1,
      unit: 'comprime',
      estimatedCost: 0
    }],
    priority: 'normal',
    requestedDeliveryDate: '',
    deliveryAddress: '',
    notes: '',
    prescription: ''
  });

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, {
        name: '',
        quantity: 1,
        unit: 'comprime',
        estimatedCost: 0
      }]
    }));
  };

  const removeItem = (index: number) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    }
  };

  const updateItem = (index: number, field: keyof MedicationItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const calculateEstimatedTotal = () => {
    return formData.items.reduce((total, item) => total + (item.estimatedCost || 0), 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Valider les items
      const validItems = formData.items.filter(item => 
        item.name.trim() && item.quantity > 0
      );

      if (validItems.length === 0) {
        alert('Veuillez ajouter au moins un médicament valide');
        setIsLoading(false);
        return;
      }

      const estimatedTotal = calculateEstimatedTotal();

      // Vérifier la limite de crédit si applicable
      if (pharmacy.creditLimit > 0) {
        const availableCredit = pharmacy.creditLimit - pharmacy.currentDebt;
        if (estimatedTotal > availableCredit) {
          if (!confirm(`Cette demande (${formatCurrency(estimatedTotal)}) dépasse votre crédit disponible (${formatCurrency(availableCredit)}). Continuer quand même?`)) {
            setIsLoading(false);
            return;
          }
        }
      }

      const requestData = {
        items: validItems,
        estimatedTotal,
        priority: formData.priority,
        requestedDeliveryDate: formData.requestedDeliveryDate || undefined,
        deliveryAddress: formData.deliveryAddress || undefined,
        notes: formData.notes || undefined,
        prescription: formData.prescription || undefined
      };

      const response = await fetch('/api/pharma', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        const result = await response.json();
        router.push(`/pharmacie/demandes/${result.request._id}?created=true`);
      } else {
        const error = await response.json();
        alert(error.message || 'Erreur lors de la création de la demande');
      }
    } catch (error) {
      console.error('Request creation error:', error);
      alert('Erreur de connexion');
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const estimatedTotal = calculateEstimatedTotal();
  const availableCredit = pharmacy.creditLimit - pharmacy.currentDebt;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Section Médicaments */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Package className="w-6 h-6 text-primary-400" />
            <h3 className="text-xl font-semibold">Médicaments demandés</h3>
          </div>
          <Button
            type="button"
            onClick={addItem}
            variant="secondary"
            size="sm"
            className="flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter</span>
          </Button>
        </div>

        <div className="space-y-4">
          {formData.items.map((item, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-6 gap-4 p-4 bg-dark-700/50 rounded-lg">
              <div className="md:col-span-2">
                <Input
                  label={index === 0 ? "Nom du médicament *" : ""}
                  placeholder="Ex: Paracétamol 500mg"
                  value={item.name}
                  onChange={(e) => updateItem(index, 'name', e.target.value)}
                  required
                />
              </div>

              <div>
                <Input
                  label={index === 0 ? "Quantité *" : ""}
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                  required
                />
              </div>

              <div>
                {index === 0 && (
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Unité *
                  </label>
                )}
                <select
                  value={item.unit}
                  onChange={(e) => updateItem(index, 'unit', e.target.value)}
                  className="w-full px-4 py-2 bg-dark-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-white"
                  required
                >
                  {MEDICATION_UNITS.map(unit => (
                    <option key={unit.value} value={unit.value}>
                      {unit.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Input
                  label={index === 0 ? "Prix estimé (FCFA)" : ""}
                  type="number"
                  min="0"
                  value={item.estimatedCost}
                  onChange={(e) => updateItem(index, 'estimatedCost', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                />
              </div>

              <div className="flex items-end">
                <Button
                  type="button"
                  onClick={() => removeItem(index)}
                  variant="secondary"
                  size="sm"
                  disabled={formData.items.length === 1}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Total estimé */}
        <div className="mt-6 p-4 bg-primary-900/20 border border-primary-600/30 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Calculator className="w-5 h-5 text-primary-400" />
              <span className="font-medium">Total estimé:</span>
            </div>
            <span className="text-xl font-bold text-primary-400">
              {formatCurrency(estimatedTotal)}
            </span>
          </div>
          
          {pharmacy.creditLimit > 0 && (
            <div className="mt-2 text-sm text-gray-400">
              Crédit disponible: {formatCurrency(availableCredit)}
              {estimatedTotal > availableCredit && (
                <span className="text-orange-400 ml-2">
                  ⚠️ Dépasse le crédit disponible
                </span>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Section Priorité */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Priorité de la demande</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRIORITY_OPTIONS.map((priority) => (
            <label
              key={priority.value}
              className={`flex items-start space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                formData.priority === priority.value
                  ? 'border-primary-500 bg-primary-900/20'
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              <input
                type="radio"
                name="priority"
                value={priority.value}
                checked={formData.priority === priority.value}
                onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as any }))}
                className="mt-1 w-4 h-4 text-primary-600 bg-dark-700 border-gray-600"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <Badge className={priority.color}>
                    {priority.label}
                  </Badge>
                </div>
                <p className="text-sm text-gray-400 mt-1">
                  {priority.description}
                </p>
              </div>
            </label>
          ))}
        </div>
      </Card>

      {/* Section Livraison */}
      <Card className="p-6">
        <div className="flex items-center space-x-3 mb-4">
          <MapPin className="w-6 h-6 text-primary-400" />
          <h3 className="text-lg font-semibold">Informations de livraison</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Date de livraison souhaitée"
            type="date"
            value={formData.requestedDeliveryDate}
            onChange={(e) => setFormData(prev => ({ ...prev, requestedDeliveryDate: e.target.value }))}
            min={new Date().toISOString().split('T')[0]}
          />

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Adresse de livraison (si différente)
            </label>
            <textarea
              value={formData.deliveryAddress}
              onChange={(e) => setFormData(prev => ({ ...prev, deliveryAddress: e.target.value }))}
              placeholder={`Adresse par défaut:\n${pharmacy.address.street}\n${pharmacy.address.city}, ${pharmacy.address.region}`}
              className="w-full px-4 py-2 bg-dark-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-white resize-none"
              rows={3}
            />
          </div>
        </div>
      </Card>

      {/* Section Notes */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Notes/Commentaires
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Informations complémentaires, instructions spéciales..."
              className="w-full px-4 py-2 bg-dark-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-white resize-none"
              rows={4}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Référence prescription (optionnel)
            </label>
            <textarea
              value={formData.prescription}
              onChange={(e) => setFormData(prev => ({ ...prev, prescription: e.target.value }))}
              placeholder="Numéro ou référence de prescription médicale..."
              className="w-full px-4 py-2 bg-dark-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-white resize-none"
              rows={4}
            />
          </div>
        </div>
      </Card>

      {/* Boutons de soumission */}
      <div className="flex items-center justify-between pt-6">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
        >
          Annuler
        </Button>

        <Button
          type="submit"
          disabled={isLoading || formData.items.every(item => !item.name.trim())}
          className="px-8"
        >
          {isLoading ? 'Création en cours...' : 'Créer la demande'}
        </Button>
      </div>
    </form>
  );
}