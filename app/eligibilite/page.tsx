'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { EligibilityResponse } from '@/lib/types';
import { apiService } from '@/lib/api';
import { CheckCircle, AlertCircle, Users, Home, DollarSign } from 'lucide-react';

const eligibilitySchema = z.object({
  first_name: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  last_name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  phone: z.string().optional(),
  address: z.string().min(5, 'L\'adresse doit contenir au moins 5 caractères'),
  city: z.string().min(2, 'La ville doit contenir au moins 2 caractères'),
  postal_code: z.string().min(5, 'Le code postal doit contenir 5 caractères'),
  situation: z.string().min(1, 'Veuillez sélectionner votre situation'),
  income_range: z.string().min(1, 'Veuillez sélectionner votre tranche de revenus'),
  household_size: z.number().min(1, 'La taille du foyer doit être d\'au moins 1 personne'),
  additional_info: z.string().optional(),
});

type EligibilityFormData = z.infer<typeof eligibilitySchema>;

export default function EligibilityPage() {
  const [result, setResult] = useState<'eligible' | 'not-eligible' | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EligibilityFormData>({
    resolver: zodResolver(eligibilitySchema),
  });

  const checkEligibilityMutation = useMutation({
    mutationFn: (data: EligibilityFormData) => 
      apiService.post<EligibilityResponse>('/eligibility/check', data),
    onSuccess: (response: EligibilityResponse) => {
      setResult(response.eligible ? 'eligible' : 'not-eligible');
    },
    onError: (error) => {
      console.error('Eligibility check error:', error);
    },
  });

  const onSubmit = (data: EligibilityFormData) => {
    checkEligibilityMutation.mutate(data);
  };

  if (result) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="text-center">
          {result === 'eligible' ? (
            <>
              <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-primary-400">
                Félicitations ! Vous êtes éligible
              </h2>
              <p className="text-gray-300 mb-8">
                Votre profil correspond à nos critères d\'éligibilité. 
                Vous pouvez maintenant découvrir nos kits et faire votre demande.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={() => window.location.href = '/kits'}>
                  Découvrir nos kits
                </Button>
                <Button variant="secondary" size="lg" onClick={() => setResult(null)}>
                  Refaire le test
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-red-400">
                Vous n\'êtes pas éligible actuellement
              </h2>
              <p className="text-gray-300 mb-8">
                Votre profil ne correspond pas à nos critères d\'éligibilité actuels. 
                N\'hésitez pas à nous contacter pour plus d\'informations sur d\'autres formes d\'aide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={() => window.location.href = '/contact'}>
                  Nous contacter
                </Button>
                <Button variant="secondary" size="lg" onClick={() => setResult(null)}>
                  Refaire le test
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Vérifiez votre éligibilité</h1>
        <p className="text-xl text-gray-400">
          Remplissez ce formulaire pour savoir si vous pouvez bénéficier de nos services
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <Users className="w-6 h-6 mr-2 text-primary-400" />
              Informations personnelles
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Prénom"
                {...register('first_name')}
                error={errors.first_name?.message}
              />
              <Input
                label="Nom"
                {...register('last_name')}
                error={errors.last_name?.message}
              />
              <Input
                label="Email"
                type="email"
                {...register('email')}
                error={errors.email?.message}
              />
              <Input
                label="Téléphone (optionnel)"
                {...register('phone')}
                error={errors.phone?.message}
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <Home className="w-6 h-6 mr-2 text-primary-400" />
              Adresse
            </h2>
            
            <div className="space-y-6">
              <Input
                label="Adresse complète"
                {...register('address')}
                error={errors.address?.message}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Ville"
                  {...register('city')}
                  error={errors.city?.message}
                />
                <Input
                  label="Code postal"
                  {...register('postal_code')}
                  error={errors.postal_code?.message}
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <DollarSign className="w-6 h-6 mr-2 text-primary-400" />
              Situation
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Situation professionnelle
                </label>
                <select
                  {...register('situation')}
                  className="input w-full"
                >
                  <option value="">Sélectionnez votre situation</option>
                  <option value="unemployed">Sans emploi</option>
                  <option value="student">Étudiant</option>
                  <option value="part_time">Temps partiel</option>
                  <option value="full_time">Temps plein</option>
                  <option value="retired">Retraité</option>
                  <option value="disabled">En situation de handicap</option>
                  <option value="other">Autre</option>
                </select>
                {errors.situation && (
                  <p className="text-sm text-red-400 mt-1">{errors.situation.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Tranche de revenus mensuelle
                </label>
                <select
                  {...register('income_range')}
                  className="input w-full"
                >
                  <option value="">Sélectionnez votre tranche de revenus</option>
                  <option value="0-500">0 - 500€</option>
                  <option value="500-1000">500 - 1000€</option>
                  <option value="1000-1500">1000 - 1500€</option>
                  <option value="1500-2000">1500 - 2000€</option>
                  <option value="2000+">Plus de 2000€</option>
                </select>
                {errors.income_range && (
                  <p className="text-sm text-red-400 mt-1">{errors.income_range.message}</p>
                )}
              </div>

              <Input
                label="Nombre de personnes dans le foyer"
                type="number"
                min="1"
                {...register('household_size', { valueAsNumber: true })}
                error={errors.household_size?.message}
              />

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Informations complémentaires (optionnel)
                </label>
                <textarea
                  {...register('additional_info')}
                  rows={4}
                  className="input w-full resize-none"
                  placeholder="Précisez ici toute information qui pourrait nous aider à mieux évaluer votre situation..."
                />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={checkEligibilityMutation.isPending}
          >
            {checkEligibilityMutation.isPending ? 'Vérification...' : 'Vérifier mon éligibilité'}
          </Button>
        </form>
      </Card>
    </div>
  );
}