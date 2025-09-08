# Documentation Authentification & Sécurité

## 🔐 Système d'Authentification

### Vue d'ensemble
L'application BAT implémente un système d'authentification robuste avec gestion des sessions, protection des routes et interface utilisateur intuitive.

## 🚪 Pages d'Authentification

### Page de Connexion
**Route**: `/auth/login`
**Composant**: `app/auth/login/page.tsx`

#### Fonctionnalités
- **Formulaire de connexion** avec email/mot de passe
- **Validation côté client** avec React Hook Form + Zod
- **Gestion d'erreurs** avec messages explicites
- **Redirection** vers dashboard après connexion
- **Liens utiles** vers inscription et récupération

#### Structure du formulaire
```tsx
<form onSubmit={handleSubmit(onSubmit)}>
  <Input
    type="email"
    placeholder="Email"
    {...register('email')}
    error={errors.email?.message}
  />
  <Input
    type="password"
    placeholder="Mot de passe"
    {...register('password')}
    error={errors.password?.message}
  />
  <Button type="submit" disabled={isLoading}>
    {isLoading ? 'Connexion...' : 'Se connecter'}
  </Button>
</form>
```

### Page d'Inscription
**Route**: `/auth/register`
**Composant**: `app/auth/register/page.tsx`

#### Fonctionnalités
- **Formulaire complet** avec informations personnelles
- **Validation stricte** des données
- **Vérification email** optionnelle
- **Conditions d'utilisation** avec checkbox
- **Redirection** après inscription réussie

#### Champs d'inscription
```typescript
interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  acceptTerms: boolean;
}
```

## 🛡️ Middleware de Protection

### Configuration
**Fichier**: `middleware.ts`

#### Routes Protégées
```typescript
const protectedRoutes = [
  '/dashboard',
  '/profile',
  '/orders',
  '/reservations'
];

const authRoutes = [
  '/auth/login',
  '/auth/register'
];
```

#### Logique de Redirection
```typescript
export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  const { pathname } = request.nextUrl;

  // Redirection si non authentifié sur route protégée
  if (protectedRoutes.includes(pathname) && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // Redirection si déjà authentifié sur pages auth
  if (authRoutes.includes(pathname) && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}
```

## 🔑 Gestion des Sessions

### Tokens JWT
- **Stockage**: HTTPOnly cookies pour la sécurité
- **Durée**: 24h avec refresh automatique
- **Chiffrement**: RS256 algorithm
- **Claims**: user_id, role, email, exp

### Refresh Token
```typescript
// Auto-refresh avant expiration
useEffect(() => {
  const refreshInterval = setInterval(() => {
    if (shouldRefreshToken()) {
      refreshAuthToken();
    }
  }, 15 * 60 * 1000); // Toutes les 15 minutes

  return () => clearInterval(refreshInterval);
}, []);
```

## 👤 Gestion d'État Utilisateur

### Context Provider
```tsx
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: ProfileData) => Promise<void>;
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Implémentation des méthodes...
  
  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### Hook useAuth
```typescript
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Usage dans les composants
const { user, login, logout } = useAuth();
```

## 📝 Validation des Formulaires

### Schémas Zod
```typescript
// Schéma de connexion
export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Au moins 8 caractères'),
});

// Schéma d'inscription
export const registerSchema = z.object({
  firstName: z.string().min(2, 'Au moins 2 caractères'),
  lastName: z.string().min(2, 'Au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  password: z.string()
    .min(8, 'Au moins 8 caractères')
    .regex(/[A-Z]/, 'Une majuscule requise')
    .regex(/[0-9]/, 'Un chiffre requis'),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine(val => val, 'Acceptation requise'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});
```

### React Hook Form Integration
```tsx
const {
  register,
  handleSubmit,
  formState: { errors, isSubmitting },
} = useForm<LoginForm>({
  resolver: zodResolver(loginSchema),
});

const onSubmit = async (data: LoginForm) => {
  try {
    await login(data.email, data.password);
    router.push('/dashboard');
  } catch (error) {
    setError('Identifiants incorrects');
  }
};
```

## 🔒 Sécurité

### Mesures de Protection
1. **CSRF Protection**: Tokens CSRF sur les formulaires
2. **Rate Limiting**: Limitation des tentatives de connexion
3. **Password Hashing**: Bcrypt avec salt
4. **HTTPS Enforced**: Redirection automatique
5. **Secure Headers**: Configuration Next.js

### Gestion des Erreurs
```typescript
// Messages d'erreur génériques pour éviter l'énumération
const authErrors = {
  INVALID_CREDENTIALS: 'Identifiants incorrects',
  ACCOUNT_LOCKED: 'Compte temporairement verrouillé',
  EMAIL_NOT_VERIFIED: 'Email non vérifié',
  TOO_MANY_ATTEMPTS: 'Trop de tentatives, réessayez plus tard',
};
```

## 📊 États UI

### Loading States
```tsx
const AuthButton = ({ isLoading, children, ...props }) => (
  <Button disabled={isLoading} {...props}>
    {isLoading && <Spinner className="w-4 h-4 mr-2" />}
    {isLoading ? 'Chargement...' : children}
  </Button>
);
```

### Error States
```tsx
{error && (
  <div className="bg-red-50 border border-red-200 rounded-md p-4">
    <div className="flex">
      <AlertCircle className="w-5 h-5 text-red-400" />
      <div className="ml-3">
        <p className="text-red-800">{error}</p>
      </div>
    </div>
  </div>
)}
```

## 🎨 Interface Utilisateur

### Design des Formulaires
- **Layout centré** avec max-width
- **Cards** avec ombre subtile
- **Espacement cohérent** entre les champs
- **Focus states** clairement visibles
- **Messages d'erreur** contextuels

### Navigation Post-Auth
```tsx
// Header avec état authentifié
{user ? (
  <div className="flex items-center space-x-4">
    <span className="text-sm">Bonjour, {user.firstName}</span>
    <Link href="/dashboard">
      <Button variant="ghost">Dashboard</Button>
    </Link>
    <Button variant="ghost" onClick={logout}>
      Déconnexion
    </Button>
  </div>
) : (
  <div className="flex items-center space-x-4">
    <Link href="/auth/login">
      <Button variant="ghost">Connexion</Button>
    </Link>
    <Link href="/auth/register">
      <Button>Inscription</Button>
    </Link>
  </div>
)}
```

## 🧪 Testing

### Tests d'Authentification
```typescript
// Tests unitaires pour les hooks
describe('useAuth', () => {
  it('should login user with valid credentials', async () => {
    const { result } = renderHook(() => useAuth());
    
    await act(async () => {
      await result.current.login('test@example.com', 'password123');
    });
    
    expect(result.current.user).toBeTruthy();
  });
});
```

## 📱 Responsive Design

### Mobile-First
- **Formulaires adaptés** aux écrans tactiles
- **Boutons suffisamment grands** pour le touch
- **Messages d'erreur lisibles** sur petits écrans
- **Navigation simplifiée** sur mobile

---

*Cette documentation couvre l'implémentation complète du système d'authentification. Pour les aspects backend, consultez la documentation API correspondante.*