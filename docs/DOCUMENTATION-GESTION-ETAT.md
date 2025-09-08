# Documentation Gestion d'État

## 🗃️ Architecture de Gestion d'État

### Vue d'ensemble
L'application BAT utilise une approche hybride combinant React Query pour les données serveur, Context API pour l'état global et useState pour l'état local.

## 🔄 TanStack React Query

### Configuration
**Fichier**: `app/providers.tsx`

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,     // 5 minutes
      cacheTime: 10 * 60 * 1000,    // 10 minutes  
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

### Hooks de Données

#### Récupération des Kits
```typescript
// hooks/useKits.ts
export const useKits = () => {
  return useQuery({
    queryKey: ['kits'],
    queryFn: async () => {
      const response = await fetch('/api/kits');
      if (!response.ok) throw new Error('Failed to fetch kits');
      return response.json();
    },
    select: (data) => data.kits,
  });
};

// Usage dans les composants
const { data: kits, isLoading, error } = useKits();
```

#### Mutations pour Réservations
```typescript
// hooks/useReservations.ts
export const useCreateReservation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reservationData: CreateReservationData) => {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reservationData),
      });
      
      if (!response.ok) throw new Error('Failed to create reservation');
      return response.json();
    },
    onSuccess: () => {
      // Invalider les queries liées
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
    },
    onError: (error) => {
      console.error('Reservation failed:', error);
    },
  });
};
```

### Gestion du Cache

#### Stratégies de Cache
```typescript
// Cache persistant pour les données statiques
const useStaticData = () => {
  return useQuery({
    queryKey: ['static-data'],
    queryFn: fetchStaticData,
    staleTime: Infinity,        // Jamais obsolète
    cacheTime: Infinity,        // Jamais supprimé
  });
};

// Cache court pour les données dynamiques
const useDynamicData = () => {
  return useQuery({
    queryKey: ['dynamic-data'],
    queryFn: fetchDynamicData,
    staleTime: 30 * 1000,       // 30 secondes
    refetchInterval: 60 * 1000, // Refetch toutes les minutes
  });
};
```

#### Invalidation Intelligente
```typescript
// Invalidation ciblée après actions
const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserProfile,
    onSuccess: (newProfileData) => {
      // Mise à jour optimiste
      queryClient.setQueryData(['user-profile'], newProfileData);
      
      // Invalidation des queries liées
      queryClient.invalidateQueries({ 
        queryKey: ['user'], 
        refetchType: 'active' 
      });
    },
  });
};
```

## 🌐 Context API

### Auth Context
```typescript
// contexts/AuthContext.tsx
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Vérification du token au montage
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = getCookie('auth-token');
      if (token) {
        const userData = await verifyToken(token);
        setUser(userData);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      // Nettoyage des cookies invalides
      removeCookie('auth-token');
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginCredentials) => {
    const { user, token } = await loginAPI(credentials);
    setCookie('auth-token', token);
    setUser(user);
  };

  const logout = () => {
    removeCookie('auth-token');
    setUser(null);
    // Nettoyage du cache React Query
    queryClient.clear();
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isLoading,
      login,
      logout,
      updateUser: setUser 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### Theme Context
```typescript
// contexts/ThemeContext.tsx
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Récupération du thème sauvegardé
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

## 🏪 État Local avec useState

### État des Formulaires
```typescript
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitContactForm(formData);
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      setErrors(parseApiErrors(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Champs du formulaire */}
    </form>
  );
};
```

### État UI Temporaire
```typescript
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Fermeture automatique sur clic extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
        setActiveDropdown(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <nav>
      {/* Navigation markup */}
    </nav>
  );
};
```

## 🎯 Hooks Personnalisés

### useLocalStorage
```typescript
export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  };

  return [storedValue, setValue] as const;
};
```

### useDebounce
```typescript
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Usage pour recherche
const SearchComponent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const { data: results } = useQuery({
    queryKey: ['search', debouncedSearchTerm],
    queryFn: () => searchAPI(debouncedSearchTerm),
    enabled: debouncedSearchTerm.length > 0,
  });
};
```

## 🔄 Patterns de Synchronisation

### Optimistic Updates
```typescript
const useToggleFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleFavoriteAPI,
    onMutate: async (kitId: string) => {
      // Annuler les requêtes en cours
      await queryClient.cancelQueries({ queryKey: ['kits'] });

      // Snapshot de l'état précédent
      const previousKits = queryClient.getQueryData(['kits']);

      // Mise à jour optimiste
      queryClient.setQueryData(['kits'], (old: Kit[]) => 
        old?.map(kit => 
          kit.id === kitId 
            ? { ...kit, isFavorite: !kit.isFavorite }
            : kit
        )
      );

      return { previousKits };
    },
    onError: (err, kitId, context) => {
      // Rollback en cas d'erreur
      queryClient.setQueryData(['kits'], context?.previousKits);
    },
    onSettled: () => {
      // Revalidation dans tous les cas
      queryClient.invalidateQueries({ queryKey: ['kits'] });
    },
  });
};
```

### Background Sync
```typescript
const useBackgroundSync = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const syncInterval = setInterval(() => {
      // Synchronisation des données critiques
      queryClient.invalidateQueries({ 
        queryKey: ['reservations'], 
        refetchType: 'active' 
      });
    }, 5 * 60 * 1000); // Toutes les 5 minutes

    return () => clearInterval(syncInterval);
  }, [queryClient]);

  useEffect(() => {
    const handleOnline = () => {
      // Re-synchronisation lors du retour en ligne
      queryClient.invalidateQueries();
    };

    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [queryClient]);
};
```

## 📊 Monitoring et Debugging

### DevTools
```typescript
// Configuration pour le développement
if (process.env.NODE_ENV === 'development') {
  import('@tanstack/react-query-devtools').then(({ ReactQueryDevtools }) => {
    // Activation des devtools React Query
  });
}
```

### Logs d'État
```typescript
const useStateLogger = (stateName: string, state: any) => {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`${stateName}:`, state);
    }
  }, [stateName, state]);
};
```

## 🎨 Performance

### Memoization
```typescript
const ExpensiveComponent = ({ data, filters }) => {
  const filteredData = useMemo(() => {
    return data.filter(item => 
      filters.every(filter => filter.fn(item))
    );
  }, [data, filters]);

  return <div>{/* Rendu des données filtrées */}</div>;
};
```

### Lazy Loading d'État
```typescript
const useLazyState = <T>(initializer: () => T) => {
  const [state, setState] = useState<T | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!isInitialized) {
      setState(initializer());
      setIsInitialized(true);
    }
  }, [isInitialized, initializer]);

  return [state, setState, isInitialized] as const;
};
```

---

*Cette documentation couvre la gestion complète de l'état dans l'application BAT. Pour l'intégration avec les APIs, consultez la documentation backend correspondante.*