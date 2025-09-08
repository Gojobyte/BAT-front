'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Heart, LogOut, UserCircle, Bell, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { UserDropdown } from '@/components/ui/UserDropdown';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/providers/AuthProvider';

const navigation = [
  { name: 'Accueil', href: '/', auth: false },
  { name: 'Kits', href: '/kits', auth: false },
  { name: 'Comment ça marche', href: '/comment-ca-marche', auth: false },
  { name: 'Éligibilité', href: '/eligibilite', auth: false },
  { name: 'Impact', href: '/impact', auth: false },
  { name: 'Contact', href: '/contact', auth: false },
];

const authenticatedNavigation = [
  { name: 'Dashboard', href: '/dashboard', auth: true },
  { name: 'Mes Kits', href: '/my-kits', auth: true },
  { name: 'Historique', href: '/history', auth: true },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading, logout } = useAuth();

  // Gestion du scroll pour un header adaptatif
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      logout();
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const currentNavigation = user ? [...navigation, ...authenticatedNavigation] : navigation;

  return (
    <header 
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-500 ease-out',
        scrolled 
          ? 'bg-white/80 dark:bg-black/80 backdrop-blur-2xl border-b border-gray-200/30 dark:border-gray-800/30 shadow-sm shadow-black/5 dark:shadow-black/20' 
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Apple-style */}
          <div className="flex items-center">
            <Link 
              href={user ? "/dashboard" : "/"} 
              className="flex items-center space-x-4 group"
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/25 group-hover:shadow-2xl group-hover:shadow-blue-500/40 transition-all duration-300 group-hover:scale-105">
                  <Heart className="w-7 h-7 text-white" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white tracking-tight">
                  BAT Tchad
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 -mt-1 font-medium">
                  Banque Alimentaire du Travailleur
                </p>
              </div>
            </Link>
          </div>

          {/* Navigation Apple-style */}
          <div className="hidden lg:block">
            <nav className="flex items-center space-x-2">
              {currentNavigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200',
                    'hover:bg-gray-100/80 dark:hover:bg-gray-800/50 backdrop-blur-sm',
                    pathname === item.href 
                      ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 shadow-lg' 
                      : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100'
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Actions Apple-style */}
          <div className="hidden md:flex items-center space-x-1">
            {isLoading ? (
              <div className="w-10 h-10 rounded-full bg-gray-100/50 dark:bg-gray-800/50 backdrop-blur-sm animate-pulse"></div>
            ) : user ? (
              <div className="flex items-center space-x-1">
                {/* Notifications avec badge élégant */}
                <div className="relative">
                  <button className="w-10 h-10 rounded-full bg-gray-100/80 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:bg-gray-200/80 dark:hover:bg-gray-700/50 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95">
                    <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  </button>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-xs font-bold text-white">3</span>
                  </div>
                </div>

                {/* Profil utilisateur élégant */}
                <button
                  onClick={() => router.push('/profile')}
                  className="flex items-center space-x-3 pl-3 pr-4 py-2 rounded-full bg-gray-100/80 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:bg-gray-200/80 dark:hover:bg-gray-700/50 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                    <UserCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {user.first_name}
                  </span>
                </button>

                {/* Menu contextuel */}
                <button
                  onClick={handleLogout}
                  className="w-10 h-10 rounded-full bg-gray-100/80 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group"
                >
                  <LogOut className="w-4 h-4 text-gray-700 dark:text-gray-300 group-hover:text-red-600 dark:group-hover:text-red-400" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/auth/login">
                  <button className="px-6 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 rounded-full hover:bg-gray-100/50 dark:hover:bg-gray-800/30 transition-all duration-200">
                    Connexion
                  </button>
                </Link>
                <Link href="/auth/register">
                  <button className="px-6 py-2.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 hover:scale-105 active:scale-95">
                    Inscription
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Menu mobile Apple-style */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-12 h-12 rounded-2xl bg-gray-100/80 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:bg-gray-200/80 dark:hover:bg-gray-700/50 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Menu mobile Apple-style */}
        {isOpen && (
          <div className="md:hidden">
            <div className="absolute inset-x-4 top-full mt-4 p-6 bg-white/95 dark:bg-black/95 backdrop-blur-2xl rounded-3xl border border-gray-200/50 dark:border-gray-800/50 shadow-2xl shadow-black/10 dark:shadow-black/30 animate-in slide-in-from-top-2 duration-300">
              {/* Navigation */}
              <div className="space-y-2 pb-6 border-b border-gray-200/50 dark:border-gray-800/50">
                {currentNavigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'flex items-center px-4 py-3 text-base font-medium rounded-2xl transition-all duration-200',
                      pathname === item.href
                        ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 shadow-lg'
                        : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100/80 dark:hover:bg-gray-800/50'
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Actions utilisateur */}
              <div className="pt-6 space-y-3">
                {user ? (
                  <>
                    {/* Profil utilisateur */}
                    <button
                      onClick={() => {
                        router.push('/profile');
                        setIsOpen(false);
                      }}
                      className="flex items-center space-x-4 w-full p-4 rounded-2xl bg-gray-100/50 dark:bg-gray-800/30 hover:bg-gray-200/50 dark:hover:bg-gray-700/30 transition-all duration-200"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                        <UserCircle className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-gray-900 dark:text-gray-100">
                          {user.first_name} {user.last_name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Voir mon profil
                        </p>
                      </div>
                    </button>

                    {/* Notifications */}
                    <button className="flex items-center space-x-4 w-full p-4 rounded-2xl hover:bg-gray-100/50 dark:hover:bg-gray-800/30 transition-all duration-200">
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center relative">
                        <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">3</span>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-gray-900 dark:text-gray-100">
                          Notifications
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          3 nouveaux messages
                        </p>
                      </div>
                    </button>

                    {/* Déconnexion */}
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="flex items-center space-x-4 w-full p-4 rounded-2xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
                    >
                      <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                        <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-red-600 dark:text-red-400">
                          Déconnexion
                        </p>
                        <p className="text-sm text-red-500/70 dark:text-red-400/70">
                          Quitter l'application
                        </p>
                      </div>
                    </button>
                  </>
                ) : (
                  <div className="space-y-3">
                    <Link href="/auth/login" className="block">
                      <button 
                        className="w-full px-6 py-4 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 rounded-2xl hover:bg-gray-100/50 dark:hover:bg-gray-800/30 transition-all duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        Connexion
                      </button>
                    </Link>
                    <Link href="/auth/register" className="block">
                      <button 
                        className="w-full px-6 py-4 text-base font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        Inscription
                      </button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}