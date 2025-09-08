'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { apiService } from '@/lib/api';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  subject: z.string().min(5, 'Le sujet doit contenir au moins 5 caractères'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const sendMessageMutation = useMutation({
    mutationFn: (data: ContactForm) => 
      apiService.post('/contact', data),
    onSuccess: () => {
      reset();
      alert('Message envoyé avec succès !');
    },
    onError: (error) => {
      console.error('Contact error:', error);
      alert('Erreur lors de l\'envoi du message');
    },
  });

  const onSubmit = (data: ContactForm) => {
    sendMessageMutation.mutate(data);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Contactez-nous</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Notre équipe est là pour vous accompagner. N\'hésitez pas à nous poser vos questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-2xl font-semibold mb-6">Envoyez-nous un message</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                label="Nom complet"
                {...register('name')}
                error={errors.name?.message}
              />

              <Input
                label="Adresse email"
                type="email"
                {...register('email')}
                error={errors.email?.message}
              />

              <Input
                label="Sujet"
                {...register('subject')}
                error={errors.subject?.message}
              />

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Message
                </label>
                <textarea
                  {...register('message')}
                  rows={6}
                  className="input w-full resize-none"
                  placeholder="Décrivez votre demande ou votre question..."
                />
                {errors.message && (
                  <p className="text-sm text-red-400 mt-1">{errors.message.message}</p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={sendMessageMutation.isPending}
              >
                <Send className="w-4 h-4 mr-2" />
                {sendMessageMutation.isPending ? 'Envoi...' : 'Envoyer le message'}
              </Button>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="text-xl font-semibold mb-6">Nos coordonnées</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-400">contact@bat.td</p>
                  <p className="text-gray-400 text-sm">
                    Réponse sous 24h en moyenne
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Téléphone</p>
                  <p className="text-gray-400">01 23 45 67 89</p>
                  <p className="text-gray-400 text-sm">
                    Du lundi au vendredi
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Adresse</p>
                  <p className="text-gray-400">
                    123 Rue de la Solidarité<br />
                    75000 Paris, France
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Horaires</p>
                  <p className="text-gray-400 text-sm">
                    Lundi - Vendredi: 9h - 18h<br />
                    Samedi: 10h - 16h<br />
                    Dimanche: Fermé
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold mb-4">Questions fréquentes</h3>
            <p className="text-gray-400 text-sm mb-4">
              Vous pouvez également consulter notre FAQ pour trouver 
              des réponses aux questions les plus courantes.
            </p>
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => window.location.href = '/faq'}
            >
              Consulter la FAQ
            </Button>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold mb-4">Urgence</h3>
            <p className="text-gray-400 text-sm mb-4">
              En cas de besoin urgent, vous pouvez nous joindre 
              directement par téléphone pendant nos heures d\'ouverture.
            </p>
            <div className="text-primary-400 font-semibold">
              📞 01 23 45 67 89
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}