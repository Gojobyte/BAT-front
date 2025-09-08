'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { authService } from '@/lib/auth';
import { useAuth } from '@/components/providers/AuthProvider';
import { UserPlus } from 'lucide-react';

const registerSchema = z.object({
  first_name: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  last_name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Numéro de téléphone invalide (ex: +23566123456)'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const registerMutation = useMutation({
    mutationFn: (data: Omit<RegisterForm, 'confirmPassword'>) => 
      authService.register(data),
    onSuccess: (response) => {
      login(response.user); // Met à jour l'état global
      router.push('/dashboard');
    },
    onError: (error: any) => {
      console.error('Register error:', error);
    },
  });

  const getErrorMessage = () => {
    if (registerMutation.error?.status === 409) {
      const message = registerMutation.error?.message;
      if (message?.includes('email')) {
        return 'Cette adresse email est déjà utilisée';
      }
      if (message?.includes('téléphone') || message?.includes('phone')) {
        return 'Ce numéro de téléphone est déjà utilisé';
      }
      return 'Email ou téléphone déjà utilisé';
    }
    return 'Erreur lors de la création du compte';
  };

  const onSubmit = (data: RegisterForm) => {
    const { confirmPassword, ...registerData } = data;
    registerMutation.mutate(registerData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mb-4">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Créer un compte</h1>
          <p className="text-gray-400">
            Rejoignez-nous pour accéder à nos services de solidarité
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Prénom"
                placeholder="Jean"
                {...register('first_name')}
                error={errors.first_name?.message}
              />
              <Input
                label="Nom"
                placeholder="Dupont"
                {...register('last_name')}
                error={errors.last_name?.message}
              />
            </div>

            <Input
              label="Adresse email"
              type="email"
              placeholder="votre@email.com"
              {...register('email')}
              error={errors.email?.message}
            />

            <Input
              label="Numéro de téléphone"
              type="tel"
              placeholder="+23566123456"
              {...register('phone')}
              error={errors.phone?.message}
            />

            <Input
              label="Mot de passe"
              type="password"
              placeholder="••••••••"
              {...register('password')}
              error={errors.password?.message}
            />

            <Input
              label="Confirmer le mot de passe"
              type="password"
              placeholder="••••••••"
              {...register('confirmPassword')}
              error={errors.confirmPassword?.message}
            />

            {registerMutation.error && (
              <div className="text-red-400 text-sm text-center">
                {getErrorMessage()}
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={registerMutation.isPending}
            >
              {registerMutation.isPending ? 'Création...' : 'Créer mon compte'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Déjà un compte ?{' '}
              <Link href="/auth/login" className="text-primary-400 hover:text-primary-300">
                Se connecter
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}