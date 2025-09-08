'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, Package, Heart, BarChart3, Calendar, Settings } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { useRouter } from 'next/navigation';

// Metadata moved to layout.tsx for client components

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    router.push('/auth/login');
    return null;
  }

  const stats = [
    {
      title: 'Kits demandés',
      value: '3',
      icon: Package,
      color: 'bg-blue-600',
    },
    {
      title: 'Kits reçus',
      value: '2',
      icon: Heart,
      color: 'bg-primary-600',
    },
    {
      title: 'En cours',
      value: '1',
      icon: BarChart3,
      color: 'bg-yellow-600',
    },
    {
      title: 'Jours d\'aide',
      value: '45',
      icon: Calendar,
      color: 'bg-purple-600',
    },
  ];

  const recentRequests = [
    {
      id: '1',
      kitName: 'Kit Hygiène Familial',
      status: 'En cours',
      date: '2024-01-15',
      statusColor: 'text-yellow-400',
    },
    {
      id: '2',
      kitName: 'Kit Alimentaire Essentiel',
      status: 'Livré',
      date: '2024-01-10',
      statusColor: 'text-primary-400',
    },
    {
      id: '3',
      kitName: 'Kit Bébé Confort',
      status: 'Livré',
      date: '2024-01-05',
      statusColor: 'text-primary-400',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Bonjour, {user?.first_name} !
            </h1>
            <p className="text-xl text-gray-400">
              Voici un aperçu de votre parcours avec nous
            </p>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <User className="w-5 h-5" />
            <span className="capitalize">{user?.role || 'Utilisateur'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <div className="flex items-center">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mr-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-2xl font-semibold mb-6">Mes demandes récentes</h2>
            
            {recentRequests.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Aucune demande pour le moment</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentRequests.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 bg-dark-800 rounded-xl"
                  >
                    <div>
                      <h3 className="font-semibold">{request.kitName}</h3>
                      <p className="text-gray-400 text-sm">
                        Demandé le {new Date(request.date).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <span className={`font-semibold ${request.statusColor}`}>
                      {request.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-white/10">
              <Button className="w-full">
                Voir toutes mes demandes
              </Button>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="text-xl font-semibold mb-4">Actions rapides</h3>
            <div className="space-y-3">
              <Button 
                variant="secondary" 
                className="w-full justify-start"
                onClick={() => router.push('/kits')}
              >
                <Package className="w-4 h-4 mr-2" />
                Demander un nouveau kit
              </Button>
              <Button 
                variant="secondary" 
                className="w-full justify-start"
                onClick={() => router.push('/eligibilite')}
              >
                <Heart className="w-4 h-4 mr-2" />
                Vérifier mon éligibilité
              </Button>
              <Button 
                variant="secondary" 
                className="w-full justify-start"
                onClick={() => router.push('/profile')}
              >
                <Settings className="w-4 h-4 mr-2" />
                Modifier mon profil
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold mb-4">Aide & Support</h3>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">
                Une question ? Notre équipe est là pour vous accompagner.
              </p>
              <Button 
                variant="secondary" 
                className="w-full"
                onClick={() => router.push('/contact')}
              >
                Nous contacter
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}