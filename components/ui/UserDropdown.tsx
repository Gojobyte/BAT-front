'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, Mail, Phone, Shield, Settings, Bell, Activity, 
  LogOut, ChevronDown, Calendar, Clock, MapPin
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/providers/AuthProvider';
import type { User as UserType } from '@/lib/auth';

interface UserDropdownProps {
  className?: string;
}

export function UserDropdown({ className }: UserDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      logout();
      router.push('/');
      setIsOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'Administrateur';
      case 'agent': return 'Agent';
      case 'partner': return 'Partenaire';
      case 'client': return 'Client';
      default: return role;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'inactive': return 'bg-gray-500';
      case 'suspended': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'inactive': return 'Inactif';
      case 'suspended': return 'Suspendu';
      default: return status;
    }
  };

  if (!user) return null;

  return (
    <div className={cn('relative', className)} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 pl-3 pr-3 py-2 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 hover:bg-white dark:hover:bg-gray-700 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
      >
        {/* Avatar */}
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-md text-white font-bold text-sm">
          {user.first_name?.charAt(0)?.toUpperCase()}{user.last_name?.charAt(0)?.toUpperCase()}
        </div>
        
        {/* Name and Status */}
        <div className="hidden sm:block text-left">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 leading-none">
            {user.first_name}
          </p>
          <div className="flex items-center space-x-1 mt-0.5">
            <div className={cn('w-2 h-2 rounded-full', getStatusColor(user.status))}></div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {getStatusLabel(user.status)}
            </span>
          </div>
        </div>
        
        {/* Chevron */}
        <ChevronDown className={cn(
          'w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform duration-200',
          isOpen && 'rotate-180'
        )} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white/95 dark:bg-gray-800/95 backdrop-blur-2xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl shadow-black/10 dark:shadow-black/30 animate-in slide-in-from-top-2 duration-300 overflow-hidden z-50">
          
          {/* User Header */}
          <div className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 p-6 text-white">
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
            <div className="relative">
              <div className="flex items-center space-x-4">
                {/* Large Avatar */}
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-xl font-bold border border-white/30">
                  {user.first_name?.charAt(0)?.toUpperCase()}{user.last_name?.charAt(0)?.toUpperCase()}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white">
                    {user.first_name} {user.last_name}
                  </h3>
                  <p className="text-blue-100 text-sm opacity-90">
                    {user.email}
                  </p>
                  
                  {/* Role & Status Badges */}
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge 
                      leftIcon={<Shield className="w-3 h-3" />}
                      size="sm"
                      className="bg-white/20 backdrop-blur-sm text-white border-white/30 text-xs"
                    >
                      {getRoleLabel(user.role)}
                    </Badge>
                    <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1">
                      <div className={cn('w-2 h-2 rounded-full', getStatusColor(user.status))}></div>
                      <span className="text-xs text-white font-medium">
                        {getStatusLabel(user.status)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* User Information */}
          <div className="p-4 space-y-3 border-b border-gray-200/50 dark:border-gray-700/50">
            <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Informations
            </h4>
            
            <div className="space-y-2">
              {/* Email */}
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Phone */}
              {user.phone && (
                <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                    <Phone className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Téléphone</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {user.phone}
                    </p>
                  </div>
                </div>
              )}

              {/* Member Since */}
              <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Membre depuis</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {new Date(user.createdAt).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              {/* Last Activity */}
              {user.updatedAt && (
                <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                    <Clock className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Dernière activité</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {new Date(user.updatedAt).toLocaleDateString('fr-FR', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4 space-y-2">
            <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
              Actions rapides
            </h4>
            
            {/* Profile */}
            <button
              onClick={() => {
                router.push('/profile');
                setIsOpen(false);
              }}
              className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200 text-left group"
            >
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Mon Profil
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Voir et modifier mes informations
                </p>
              </div>
            </button>

            {/* Settings */}
            <button
              onClick={() => {
                router.push('/settings');
                setIsOpen(false);
              }}
              className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200 text-left group"
            >
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Paramètres
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Configurer votre compte
                </p>
              </div>
            </button>

            {/* Activity */}
            <button
              onClick={() => {
                router.push('/activity');
                setIsOpen(false);
              }}
              className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200 text-left group"
            >
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Activité
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Historique et statistiques
                </p>
              </div>
            </button>

            {/* Notifications */}
            <button
              className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200 text-left group"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200 relative">
                <Bell className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">3</span>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Notifications
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  3 nouveaux messages
                </p>
              </div>
            </button>

            {/* Divider */}
            <div className="border-t border-gray-200/50 dark:border-gray-700/50 my-3"></div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 text-left group"
            >
              <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-red-600 dark:text-red-400">
                  Se déconnecter
                </p>
                <p className="text-xs text-red-500/70 dark:text-red-400/70">
                  Quitter votre session
                </p>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}