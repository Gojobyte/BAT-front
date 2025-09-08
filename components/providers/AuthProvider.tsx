'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { authService } from '@/lib/auth';
import { activityTracker } from '@/lib/activity-tracker';
import type { User } from '@/lib/auth';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = async () => {
    try {
      if (authService.isAuthenticated()) {
        const userData = await authService.getMe();
        setUser(userData);
        // Sauvegarder les données utilisateur pour la persistance
        if (typeof window !== 'undefined') {
          localStorage.setItem('user_data', JSON.stringify(userData));
        }
      } else {
        setUser(null);
        // Supprimer les données utilisateur
        if (typeof window !== 'undefined') {
          localStorage.removeItem('user_data');
        }
      }
    } catch (error) {
      console.error('Auth refresh failed:', error);
      setUser(null);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('user_data');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const login = (userData: User) => {
    setUser(userData);
    // Sauvegarder immédiatement les données utilisateur
    if (typeof window !== 'undefined') {
      localStorage.setItem('user_data', JSON.stringify(userData));
    }
  };

  const logout = () => {
    setUser(null);
    // Nettoyer toutes les données stockées
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user_data');
      localStorage.removeItem('access_token');
      localStorage.removeItem('token_expiry');
    }
    authService.logout();
  };

  useEffect(() => {
    // Configuration du tracker d'activité
    activityTracker.setInactivityThreshold(2 * 60 * 60 * 1000); // 2 heures d'inactivité
    activityTracker.setOnInactivityCallback(() => {
      console.log('User has been inactive, but keeping session due to "Remember Me" functionality');
      // Ne pas déconnecter automatiquement, mais on pourrait afficher un avertissement
    });

    // Restaurer immédiatement les données utilisateur depuis le localStorage si disponibles
    if (typeof window !== 'undefined') {
      const storedUserData = localStorage.getItem('user_data');
      const storedToken = localStorage.getItem('access_token');
      const storedExpiry = localStorage.getItem('token_expiry');
      
      if (storedUserData && storedToken && storedExpiry) {
        const expiryTime = new Date(storedExpiry).getTime();
        const now = new Date().getTime();
        
        // Si le token n'a pas expiré ET l'utilisateur était récemment actif, restaurer
        if (expiryTime > now && activityTracker.wasRecentlyActive()) {
          try {
            const userData = JSON.parse(storedUserData);
            setUser(userData);
            console.log('Session restored from localStorage');
          } catch (error) {
            console.error('Failed to parse stored user data:', error);
          }
        } else if (expiryTime <= now) {
          // Token expiré, nettoyer
          localStorage.removeItem('user_data');
          localStorage.removeItem('access_token');
          localStorage.removeItem('token_expiry');
        }
      }
    }
    
    // Ensuite faire un refresh pour vérifier/mettre à jour
    refreshUser();
    
    // Refresh intelligent basé sur l'activité utilisateur
    const refreshInterval = setInterval(() => {
      if (authService.isAuthenticated() && activityTracker.isActive()) {
        // Refresh seulement si l'utilisateur est actif
        refreshUser();
      } else if (authService.isAuthenticated()) {
        // Si inactif mais toujours connecté, faire un refresh moins fréquent
        const timeSinceActivity = activityTracker.getTimeSinceLastActivity();
        if (timeSinceActivity < 60 * 60 * 1000) { // Moins d'1h d'inactivité
          refreshUser();
        }
      }
    }, 15 * 60 * 1000); // Vérifier toutes les 15 minutes
    
    return () => clearInterval(refreshInterval);
  }, []);

  const value = {
    user,
    isLoading,
    login,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}