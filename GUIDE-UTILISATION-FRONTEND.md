# 📋 Guide d'Utilisation - Frontend Application

## 🎯 Vue d'Ensemble

Application frontend Next.js 14 avec React 18 pour une pharmacie sociale, utilisant TypeScript, Tailwind CSS et une suite complète de tests.

## 📁 Structure du Projet

```
frontend-app/
├── 📂 app/                    # Next.js App Router (Pages & Layouts)
│   ├── 📄 layout.tsx         # Layout principal de l'application
│   ├── 📄 page.tsx           # Page d'accueil
│   ├── 📂 auth/              # Pages d'authentification
│   ├── 📂 kits/              # Pages des kits de solidarité
│   ├── 📂 pharmacie/         # Pages dédiées aux pharmacies
│   └── 📂 admin/             # Interface d'administration
├── 📂 components/            # Composants React réutilisables
│   ├── 📂 ui/                # Composants UI de base
│   ├── 📂 Layout/            # Composants de layout
│   ├── 📂 sections/          # Sections de page
│   └── 📂 pharmacy/          # Composants spécifiques pharmacie
├── 📂 lib/                   # Utilitaires et services
│   ├── 📄 api.ts            # Service API centralisé
│   ├── 📄 auth.ts           # Gestion d'authentification
│   └── 📄 utils.ts          # Fonctions utilitaires
├── 📂 styles/                # Fichiers de style globaux
├── 📂 public/               # Assets statiques
├── 📂 __tests__/            # Tests d'intégration
├── 📂 e2e/                  # Tests end-to-end Playwright
└── 📂 docs/                 # Documentation technique
```

## 🚀 Installation & Démarrage Rapide

### Prérequis

- **Node.js** 18+ 
- **pnpm** (recommandé) ou npm
- **Git**

### Installation

```bash
# 1. Cloner le projet
git clone <repository-url>
cd frontend-app

# 2. Installer les dépendances
pnpm install
# ou
npm install

# 3. Configurer l'environnement
cp .env.example .env.local
# Éditer .env.local avec vos variables

# 4. Lancer le serveur de développement
pnpm dev
# ou
npm run dev
```

🌐 **Application accessible sur** : `http://localhost:3000`

## ⚙️ Scripts Disponibles

### 🔧 Développement

```bash
# Serveur de développement avec hot-reload
pnpm dev

# Build de production
pnpm build

# Serveur de production (après build)
pnpm start

# Linting du code
pnpm lint
```

### 🧪 Testing

```bash
# Tests unitaires (Jest)
pnpm test

# Tests en mode watch
pnpm test:watch

# Tests avec couverture
pnpm test:coverage

# Tests CI (sans watch)
pnpm test:ci

# Tests e2e (Playwright) 
pnpm test:e2e

# Tests e2e avec interface utilisateur
pnpm test:e2e:ui

# Tests e2e en mode headed (avec navigateur visible)
pnpm test:e2e:headed
```

## 🏗️ Architecture & Technologies

### Stack Technique

| Technologie | Version | Usage |
|-------------|---------|-------|
| **Next.js** | 14.2.5 | Framework React avec App Router |
| **React** | 18 | Bibliothèque UI |
| **TypeScript** | 5+ | Typage statique |
| **Tailwind CSS** | 3.4.1 | Framework CSS utilitaire |
| **React Hook Form** | 7.52.1 | Gestion des formulaires |
| **Zod** | 3.23.8 | Validation de schémas |
| **React Query** | 5.50.0 | Gestion d'état serveur |
| **Lucide React** | 0.400.0 | Icônes |

### Outils de Développement

| Outil | Usage |
|-------|-------|
| **Jest** | Tests unitaires |
| **Playwright** | Tests e2e |
| **React Testing Library** | Tests de composants |
| **ESLint** | Linting du code |
| **pnpm** | Gestionnaire de paquets |

## 📱 Fonctionnalités Principales

### 🏠 Pages Principales

1. **Accueil** (`/`)
   - Hero section avec CTA
   - Présentation des kits
   - Statistiques et témoignages

2. **Kits de Solidarité** (`/kits`)
   - Catalogue des kits disponibles
   - Filtres et recherche
   - Système de demande

3. **Espace Pharmacie** (`/pharmacie/*`)
   - Dashboard pharmacie
   - Gestion des demandes
   - Formulaires de configuration

4. **Authentification** (`/auth/*`)
   - Connexion/Inscription
   - Gestion de profil
   - Réinitialisation de mot de passe

### 🧩 Composants Clés

#### 🎨 Composants UI (`components/ui/`)

```typescript
// Boutons avec variants
<Button variant="primary|secondary|outline" size="sm|md|lg">
  Cliquer ici
</Button>

// Cards avec différents styles
<Card className="p-6">
  <CardHeader>Titre</CardHeader>
  <CardContent>Contenu</CardContent>
</Card>

// Badges de statut
<Badge variant="success|warning|error">Statut</Badge>

// Inputs avec validation
<Input 
  type="text" 
  placeholder="Saisir..." 
  error={errors.field}
/>
```

#### 🏗️ Layout (`components/Layout/`)

```typescript
// Header avec navigation
<Header />

// Footer de l'application  
<Footer />

// Layout principal
<Layout>
  <main>{children}</main>
</Layout>
```

## 🔐 Gestion d'Authentification

### Configuration Auth

```typescript
// lib/auth.ts
const authService = {
  login: (credentials) => Promise<User>,
  register: (userData) => Promise<User>,
  logout: () => Promise<void>,
  getCurrentUser: () => Promise<User | null>
}
```

### Utilisation dans les Composants

```typescript
// Hook d'authentification
const { user, isLoading, login, logout } = useAuth();

// Protection de routes
const ProtectedRoute = ({ children }) => {
  if (!user) return <Redirect to="/auth/login" />;
  return children;
};
```

## 🎨 Système de Design

### 🎨 Couleurs Principales

```css
/* Couleurs de marque */
--primary-50: #eff6ff;
--primary-500: #3b82f6;
--primary-900: #1e3a8a;

/* Couleurs sémantiques */
--success: #10b981;
--warning: #f59e0b;
--error: #ef4444;
```

### 🖼️ Typographie

```css
/* Headings */
.text-4xl { font-size: 2.25rem; } /* H1 */
.text-2xl { font-size: 1.5rem; }  /* H2 */
.text-xl { font-size: 1.25rem; }  /* H3 */

/* Corps de texte */
.text-base { font-size: 1rem; }   /* Normal */
.text-sm { font-size: 0.875rem; } /* Small */
```

### 📏 Espacement

```css
/* Spacing scale */
.p-4 { padding: 1rem; }    /* 16px */
.p-6 { padding: 1.5rem; }  /* 24px */
.p-8 { padding: 2rem; }    /* 32px */

/* Gaps */
.gap-4 { gap: 1rem; }
.gap-6 { gap: 1.5rem; }
```

## 🧪 Guide des Tests

### 🔬 Tests Unitaires (Jest + RTL)

```bash
# Lancer tous les tests unitaires
pnpm test

# Tests en mode watch avec feedback instantané
pnpm test:watch

# Couverture de code complète
pnpm test:coverage
```

#### Structure des Tests

```typescript
// Exemple de test de composant
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '@/components/ui/Button';

describe('Button Component', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalled();
  });
});
```

### 🎭 Tests E2E (Playwright)

```bash
# Lancer tous les tests e2e
pnpm test:e2e

# Interface utilisateur interactive  
pnpm test:e2e:ui

# Mode debug avec navigateur visible
pnpm test:e2e:headed
```

#### Structure des Tests E2E

```typescript
// Exemple de test e2e
import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Accueil|Home/i);
    await expect(page.locator('main')).toBeVisible();
  });

  test('should navigate to kits page', async ({ page }) => {
    await page.goto('/');
    await page.click('a[href="/kits"]');
    await expect(page.url()).toContain('/kits');
  });
});
```

### 📊 Couverture de Tests

**État actuel** :
- **Tests d'intégration** : 48/48 ✅ (100%)
- **Tests unitaires** : 534 tests ✅ (100% Jest)
- **Tests e2e** : Configuration fonctionnelle ✅
- **Couverture globale** : ~47%

## 🌐 API & Services

### 🔌 Configuration API

```typescript
// lib/api.ts - Service API centralisé
class ApiService {
  private baseURL = process.env.NEXT_PUBLIC_API_URL;

  async get<T>(endpoint: string): Promise<T> {
    // Implémentation GET avec gestion d'erreurs
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    // Implémentation POST avec gestion d'erreurs
  }
}

export const apiService = new ApiService();
```

### 🗂️ Utilisation dans les Composants

```typescript
// Exemple d'utilisation avec React Query
import { useQuery } from '@tanstack/react-query';
import { apiService } from '@/lib/api';

const PharmacyDashboard = () => {
  const { data: pharmacies, isLoading, error } = useQuery({
    queryKey: ['pharmacies'],
    queryFn: () => apiService.get('/pharmacies')
  });

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      {pharmacies?.map(pharmacy => (
        <PharmacyCard key={pharmacy.id} pharmacy={pharmacy} />
      ))}
    </div>
  );
};
```

## 📱 Responsive Design

### 🖥️ Breakpoints Tailwind

```css
/* Breakpoints par défaut */
sm: '640px',   /* Tablette portrait */  
md: '768px',   /* Tablette paysage */
lg: '1024px',  /* Desktop petit */
xl: '1280px',  /* Desktop large */
2xl: '1536px'  /* Desktop très large */
```

### 📱 Exemples d'Usage

```jsx
// Responsive avec Tailwind
<div className="
  grid 
  grid-cols-1      /* Mobile: 1 colonne */
  md:grid-cols-2   /* Tablette: 2 colonnes */ 
  lg:grid-cols-3   /* Desktop: 3 colonnes */
  gap-4 
  p-4 
  sm:p-6 
  lg:p-8
">
  {/* Contenu responsive */}
</div>
```

## 🔧 Développement & Bonnes Pratiques

### 📝 Conventions de Code

#### 🗂️ Structure des Fichiers

```
components/
├── ui/
│   ├── Button.tsx          # Composant + export nommé
│   ├── Button.test.tsx     # Tests du composant
│   └── index.ts            # Export centralisé
```

#### 🎯 Conventions de Nommage

```typescript
// Composants : PascalCase
export function PharmacyCard({ pharmacy }: Props) {}

// Hooks personnalisés : camelCase avec 'use'
export function usePharmacyData() {}

// Types : PascalCase avec suffixe
interface PharmacyCardProps {}
type ApiResponse<T> = {}

// Constants : SCREAMING_SNAKE_CASE
export const API_ENDPOINTS = {
  PHARMACIES: '/api/pharmacies'
};
```

### 🔒 Sécurité

```typescript
// Validation avec Zod
import { z } from 'zod';

const PharmacySchema = z.object({
  name: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  license: z.string().min(5, 'Numéro de licence requis')
});

// Utilisation dans les formulaires
const { register, handleSubmit } = useForm({
  resolver: zodResolver(PharmacySchema)
});
```

### ⚡ Performance

```typescript
// Lazy loading des composants
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Spinner />,
  ssr: false
});

// Optimisation des images
import Image from 'next/image';

<Image 
  src="/pharmacy.jpg"
  alt="Pharmacie"
  width={400}
  height={300}
  priority={isAboveTheFold}
/>
```

## 🚀 Déploiement

### 🔨 Build de Production

```bash
# 1. Build l'application
pnpm build

# 2. Tester le build localement
pnpm start

# 3. Vérifier que tout fonctionne sur http://localhost:3000
```

### 🌐 Variables d'Environnement

```bash
# .env.local (développement)
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_ENV=development

# .env.production (production)
NEXT_PUBLIC_API_URL=https://api.votre-domaine.com
NEXT_PUBLIC_APP_ENV=production
```

### ☁️ Plateformes de Déploiement

#### Vercel (Recommandé pour Next.js)
```bash
# Installation de Vercel CLI
npm install -g vercel

# Déploiement
vercel
```

#### Netlify
```bash
# Build command: pnpm build
# Publish directory: .next
```

#### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

## 🐛 Debugging & Troubleshooting

### 🔍 Outils de Debug

```typescript
// Debug en développement
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', data);
}

// React DevTools
// Installer l'extension navigateur React Developer Tools

// Next.js DevTools  
// Built-in dans Next.js 14+
```

### ❗ Problèmes Courants

#### 1. **Erreurs d'Hydratation**
```typescript
// ✅ Solution : useEffect pour le code client uniquement
const [isClient, setIsClient] = useState(false);

useEffect(() => {
  setIsClient(true);
}, []);

if (!isClient) return <Skeleton />;
```

#### 2. **Erreurs d'Import**
```typescript
// ❌ Erreur courante
import Component from './Component'; // Default import sur named export

// ✅ Correction  
import { Component } from './Component'; // Named import
```

#### 3. **Erreurs de Build**
```bash
# Nettoyer le cache Next.js
rm -rf .next
pnpm dev

# Réinstaller les dépendances
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## 📚 Ressources & Documentation

### 📖 Documentation Technique

- [`/docs/`](/docs/) - Documentation technique complète
- [`CLAUDE_SESSION_LOG.md`](CLAUDE_SESSION_LOG.md) - Log des sessions de développement
- [`README.md`](README.md) - Overview du projet

### 🔗 Liens Utiles

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Jest Testing Framework](https://jestjs.io/docs/getting-started)
- [Playwright Testing](https://playwright.dev/docs/intro)

### 🆘 Support & Contribution

#### 🐛 Signaler un Bug

1. Vérifier si le bug n'existe pas déjà dans les issues
2. Créer une nouvelle issue avec :
   - Description détaillée
   - Étapes de reproduction  
   - Environnement (OS, navigateur, version Node.js)
   - Screenshots si applicable

#### 🚀 Contribuer au Code

1. Fork du repository
2. Créer une branche feature : `git checkout -b feature/ma-feature`
3. Commits avec messages clairs
4. Tests pour les nouvelles fonctionnalités
5. Pull Request avec description détaillée

## ✅ Checklist de Développement

### 🎯 Avant de Commencer

- [ ] Node.js 18+ installé
- [ ] pnpm installé globalement
- [ ] Variables d'environnement configurées
- [ ] Dependencies installées (`pnpm install`)
- [ ] Serveur de développement démarré (`pnpm dev`)

### 🔧 Pendant le Développement

- [ ] Respecter les conventions de nommage
- [ ] Écrire des tests pour les nouvelles fonctionnalités
- [ ] Utiliser TypeScript pour le typage
- [ ] Optimiser les performances (lazy loading, images)
- [ ] Tester la responsivité sur différents écrans
- [ ] Valider l'accessibilité (ARIA, sémantique HTML)

### ✅ Avant le Déploiement

- [ ] Tests unitaires passent (`pnpm test`)
- [ ] Tests e2e passent (`pnpm test:e2e`)
- [ ] Build de production réussit (`pnpm build`)
- [ ] Linting sans erreurs (`pnpm lint`)
- [ ] Variables d'environnement de production configurées
- [ ] Performance auditée (Lighthouse)

---

## 🎉 Félicitations !

Vous avez maintenant toutes les clés en main pour développer efficacement sur cette application frontend. Ce guide évoluera avec le projet, n'hésitez pas à le mettre à jour selon vos besoins !

**📞 Besoin d'aide ?** Consultez la documentation technique dans `/docs/` ou créez une issue sur le repository.

---

*Guide mis à jour le 7 septembre 2025*