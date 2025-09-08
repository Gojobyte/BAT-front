'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { authService } from '@/lib/auth';
import { apiService } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { 
  User, Mail, Phone, Calendar, Shield, Edit, Save, X, Camera, Settings, 
  LogOut, ChevronRight, Bell, Activity, Clock
} from 'lucide-react';
import type { User as UserType } from '@/lib/auth';

const profileSchema = z.object({
  first_name: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères').max(50, 'Maximum 50 caractères').optional(),
  last_name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères').max(50, 'Maximum 50 caractères').optional(),
  email: z.string().email('Adresse email invalide').optional(),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Numéro de téléphone invalide').optional(),
}).refine(data => Object.values(data).some(value => value !== undefined && value !== ''), {
  message: "Au moins un champ doit être modifié"
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserType | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingFields, setEditingFields] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
    }
  });

  const watchedValues = watch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (!authService.isAuthenticated()) {
          console.log('User not authenticated, redirecting to login');
          router.push('/auth/login');
          return;
        }

        console.log('Fetching user data...');
        const userData = await authService.getMe();
        console.log('User data received:', userData);
        
        setUser(userData);
        setValue('first_name', userData.first_name || '');
        setValue('last_name', userData.last_name || '');
        setValue('email', userData.email || '');
        setValue('phone', userData.phone || '');
      } catch (error: any) {
        console.error('Error fetching user:', error);
        console.error('Error details:', error.message, error.status);
        
        if (error.status === 401) {
          router.push('/auth/login');
        } else {
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router, setValue]);

  const updateProfileMutation = useMutation({
    mutationFn: (data: ProfileForm) => {
      const filteredData: any = {};
      Object.keys(data).forEach(key => {
        if (data[key as keyof ProfileForm] !== undefined && data[key as keyof ProfileForm] !== '') {
          filteredData[key] = data[key as keyof ProfileForm];
        }
      });
      return apiService.put('/users/me', filteredData);
    },
    onSuccess: (response: any) => {
      setUser(response.user);
      setIsEditing(false);
      setEditingFields(new Set());
      setValue('first_name', response.user.first_name);
      setValue('last_name', response.user.last_name);
      setValue('email', response.user.email);
      setValue('phone', response.user.phone);
    },
    onError: (error) => {
      console.error('Profile update error:', error);
    },
  });

  const onSubmit = (data: ProfileForm) => {
    updateProfileMutation.mutate(data);
  };

  const toggleFieldEdit = (field: string) => {
    const newEditingFields = new Set(editingFields);
    if (newEditingFields.has(field)) {
      newEditingFields.delete(field);
      setValue(field as keyof ProfileForm, user?.[field as keyof UserType] || '');
    } else {
      newEditingFields.add(field);
    }
    setEditingFields(newEditingFields);
    
    if (newEditingFields.size === 0) {
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const cancelEdit = () => {
    setValue('first_name', user?.first_name || '');
    setValue('last_name', user?.last_name || '');
    setValue('email', user?.email || '');
    setValue('phone', user?.phone || '');
    setIsEditing(false);
    setEditingFields(new Set());
  };

  const hasChanges = () => {
    if (!user) return false;
    return editingFields.size > 0 && Array.from(editingFields).some(field => {
      const currentValue = watchedValues[field as keyof ProfileForm];
      const originalValue = user[field as keyof UserType];
      return currentValue !== originalValue;
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'inactive':
        return 'bg-gray-500';
      case 'suspended':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Administrateur';
      case 'agent':
        return 'Agent';
      case 'partner':
        return 'Partenaire';
      case 'client':
        return 'Client';
      default:
        return role;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Actif';
      case 'inactive':
        return 'Inactif';
      case 'suspended':
        return 'Suspendu';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/20">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-6">
              <div className="absolute inset-0 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Chargement de votre profil</h3>
            <p className="text-gray-600 dark:text-gray-400">Veuillez patienter...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/20">
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/20 dark:to-red-800/20 rounded-3xl flex items-center justify-center shadow-lg">
              <User className="w-12 h-12 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Accès restreint</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Vous devez être connecté pour accéder à votre profil.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => router.push('/auth/login')}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Se connecter
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => router.push('/')}
                className="px-8 py-3 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-2xl font-semibold transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                Retour à l'accueil
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/20">
      {/* Header avec photo de profil */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 via-indigo-600/90 to-purple-600/90"></div>
        <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-white/5 via-transparent to-white/5"></div>
        
        <div className="relative px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center text-center text-white">
              <div className="relative mb-8 group">
                <div className="w-36 h-36 bg-white/10 backdrop-blur-lg rounded-full border-4 border-white/20 flex items-center justify-center text-4xl font-bold text-white shadow-2xl transition-transform duration-300 group-hover:scale-105">
                  {user.first_name?.charAt(0)?.toUpperCase()}{user.last_name?.charAt(0)?.toUpperCase()}
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <button className="absolute bottom-2 right-2 w-12 h-12 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                  <Camera className="w-6 h-6 text-white" />
                </button>
              </div>
              
              <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-white to-blue-100 bg-clip-text">
                {user.first_name} {user.last_name}
              </h1>
              <p className="text-blue-100 text-xl mb-6 font-medium">{user.email}</p>
              
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Badge 
                  leftIcon={<Shield className="w-3.5 h-3.5" />}
                  size="md"
                  className="bg-white/15 backdrop-blur-sm text-white border-white/20 px-4 py-2 text-sm font-semibold rounded-full"
                >
                  {getRoleLabel(user.role)}
                </Badge>
                <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(user.status)} ring-2 ring-white/30`}></div>
                  <span className="text-white font-medium">{getStatusLabel(user.status)}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 text-white">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    Membre depuis {new Date(user.createdAt).getFullYear()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="relative -mt-16 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            
            {/* Colonne principale - Informations personnelles */}
            <div className="xl:col-span-8 space-y-8">
              
              {/* Carte Informations personnelles */}
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/20 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20 p-8 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Informations personnelles</h2>
                      <p className="text-gray-600 dark:text-gray-400">Gérez vos informations de profil</p>
                    </div>
                    {isEditing && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={cancelEdit}
                        className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Annuler
                      </Button>
                    )}
                  </div>
                </div>

                <div className="p-8 space-y-8">
                  {/* Nom et Prénom */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <div className="flex items-center justify-between mb-4">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          </div>
                          Prénom
                        </label>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFieldEdit('first_name')}
                          className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                      {editingFields.has('first_name') ? (
                        <Input
                          {...register('first_name')}
                          error={errors.first_name?.message}
                          className="rounded-2xl border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500 bg-white dark:bg-gray-700"
                        />
                      ) : (
                        <div 
                          className="p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-700 dark:to-gray-600/50 rounded-2xl cursor-pointer hover:from-blue-50 hover:to-blue-100/50 dark:hover:from-blue-900/20 dark:hover:to-blue-800/20 transition-all duration-300 border border-transparent hover:border-blue-200 dark:hover:border-blue-600/50 group-hover:shadow-lg"
                          onClick={() => toggleFieldEdit('first_name')}
                        >
                          <p className="text-gray-900 dark:text-white font-semibold">{user.first_name}</p>
                        </div>
                      )}
                    </div>

                    <div className="group">
                      <div className="flex items-center justify-between mb-4">
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                          <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                          </div>
                          Nom
                        </label>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFieldEdit('last_name')}
                          className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                      {editingFields.has('last_name') ? (
                        <Input
                          {...register('last_name')}
                          error={errors.last_name?.message}
                          className="rounded-2xl border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500 bg-white dark:bg-gray-700"
                        />
                      ) : (
                        <div 
                          className="p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-700 dark:to-gray-600/50 rounded-2xl cursor-pointer hover:from-purple-50 hover:to-purple-100/50 dark:hover:from-purple-900/20 dark:hover:to-purple-800/20 transition-all duration-300 border border-transparent hover:border-purple-200 dark:hover:border-purple-600/50 group-hover:shadow-lg"
                          onClick={() => toggleFieldEdit('last_name')}
                        >
                          <p className="text-gray-900 dark:text-white font-semibold">{user.last_name}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="group">
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                          <Mail className="w-4 h-4 text-green-600 dark:text-green-400" />
                        </div>
                        Adresse email
                      </label>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFieldEdit('email')}
                        className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                    {editingFields.has('email') ? (
                      <Input
                        type="email"
                        {...register('email')}
                        error={errors.email?.message}
                        className="rounded-2xl border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500 bg-white dark:bg-gray-700"
                      />
                    ) : (
                      <div 
                        className="p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-700 dark:to-gray-600/50 rounded-2xl cursor-pointer hover:from-green-50 hover:to-green-100/50 dark:hover:from-green-900/20 dark:hover:to-green-800/20 transition-all duration-300 border border-transparent hover:border-green-200 dark:hover:border-green-600/50 group-hover:shadow-lg"
                        onClick={() => toggleFieldEdit('email')}
                      >
                        <p className="text-gray-900 dark:text-white font-semibold">{user.email}</p>
                      </div>
                    )}
                  </div>

                  {/* Téléphone */}
                  <div className="group">
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                        <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                          <Phone className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                        </div>
                        Numéro de téléphone
                      </label>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFieldEdit('phone')}
                        className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                    {editingFields.has('phone') ? (
                      <Input
                        type="tel"
                        {...register('phone')}
                        error={errors.phone?.message}
                        className="rounded-2xl border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500 bg-white dark:bg-gray-700"
                      />
                    ) : (
                      <div 
                        className="p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-700 dark:to-gray-600/50 rounded-2xl cursor-pointer hover:from-orange-50 hover:to-orange-100/50 dark:hover:from-orange-900/20 dark:hover:to-orange-800/20 transition-all duration-300 border border-transparent hover:border-orange-200 dark:hover:border-orange-600/50 group-hover:shadow-lg"
                        onClick={() => toggleFieldEdit('phone')}
                      >
                        <p className="text-gray-900 dark:text-white font-semibold">{user.phone}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions de sauvegarde */}
                  {isEditing && (
                    <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800/30">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                              <Edit className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-semibold text-blue-900 dark:text-blue-100">
                                {editingFields.size === 1 
                                  ? `1 champ en cours de modification`
                                  : `${editingFields.size} champs en cours de modification`
                                }
                              </p>
                              <p className="text-sm text-blue-700 dark:text-blue-300">
                                Cliquez sur Enregistrer pour sauvegarder vos modifications
                              </p>
                            </div>
                          </div>
                          <Button
                            onClick={handleSubmit(onSubmit)}
                            disabled={updateProfileMutation.isPending || !hasChanges()}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none shadow-lg hover:shadow-xl"
                          >
                            <Save className="w-5 h-5 mr-2" />
                            {updateProfileMutation.isPending ? 'Enregistrement...' : 'Enregistrer'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {updateProfileMutation.error && (
                  <div className="m-8 p-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 border border-red-200 dark:border-red-800 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                        <X className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-red-900 dark:text-red-100">Erreur lors de la mise à jour</p>
                        <p className="text-sm text-red-700 dark:text-red-300">Veuillez réessayer dans quelques instants</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Carte Activité récente */}
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/20 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 p-8 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Activité récente</h3>
                      <p className="text-gray-600 dark:text-gray-400">Vos dernières actions sur la plateforme</p>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-700 dark:to-gray-600/50 rounded-2xl">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center">
                        <User className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">Profil consulté</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Aujourd'hui à 14:30</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar droite */}
            <div className="xl:col-span-4 space-y-8">
              
              {/* Carte Informations du compte */}
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/20 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-500/10 to-blue-500/10 dark:from-indigo-500/20 dark:to-blue-500/20 p-6 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Informations du compte</h3>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-700 dark:to-gray-600/50 rounded-2xl">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">ID Utilisateur</p>
                      <p className="text-gray-900 dark:text-white font-mono text-sm">{user.id}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-700 dark:to-gray-600/50 rounded-2xl">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Membre depuis</p>
                      <p className="text-gray-900 dark:text-white font-semibold">
                        {new Date(user.createdAt).toLocaleDateString('fr-FR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  {user.updatedAt && (
                    <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 dark:from-gray-700 dark:to-gray-600/50 rounded-2xl">
                      <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center">
                        <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Dernière modification</p>
                        <p className="text-gray-900 dark:text-white font-semibold">
                          {new Date(user.updatedAt).toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Carte Actions rapides */}
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/20 overflow-hidden">
                <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 dark:from-green-500/20 dark:to-emerald-500/20 p-6 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Actions rapides</h3>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <button 
                    onClick={() => router.push('/dashboard')}
                    className="w-full flex items-center gap-4 p-4 text-left hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100/50 dark:hover:from-blue-900/20 dark:hover:to-blue-800/20 rounded-2xl transition-all duration-300 group border border-transparent hover:border-blue-200 dark:hover:border-blue-600/50 hover:shadow-lg"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <User className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 dark:text-white font-bold">Dashboard</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Accéder à votre tableau de bord</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300" />
                  </button>

                  <button 
                    className="w-full flex items-center gap-4 p-4 text-left hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100/50 dark:hover:from-gray-700 dark:hover:to-gray-600/50 rounded-2xl transition-all duration-300 group border border-transparent hover:border-gray-200 dark:hover:border-gray-600/50 hover:shadow-lg"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Settings className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 dark:text-white font-bold">Paramètres</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Configurer votre compte</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 group-hover:translate-x-1 transition-all duration-300" />
                  </button>

                  <button 
                    className="w-full flex items-center gap-4 p-4 text-left hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100/50 dark:hover:from-purple-900/20 dark:hover:to-purple-800/20 rounded-2xl transition-all duration-300 group border border-transparent hover:border-purple-200 dark:hover:border-purple-600/50 hover:shadow-lg"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Bell className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 dark:text-white font-bold">Notifications</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Gérer vos préférences</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-300" />
                  </button>

                  <div className="pt-3 mt-6 border-t border-gray-200 dark:border-gray-700">
                    <button 
                      onClick={() => authService.logout()}
                      className="w-full flex items-center gap-4 p-4 text-left hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100/50 dark:hover:from-red-900/20 dark:hover:to-red-800/20 rounded-2xl transition-all duration-300 group border border-transparent hover:border-red-200 dark:hover:border-red-600/50 hover:shadow-lg"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900/20 dark:to-red-800/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <LogOut className="w-6 h-6 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-red-600 dark:text-red-400 font-bold">Se déconnecter</p>
                        <p className="text-red-500 dark:text-red-500 text-sm">Quitter votre session</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-red-400 group-hover:text-red-600 dark:group-hover:text-red-300 group-hover:translate-x-1 transition-all duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}