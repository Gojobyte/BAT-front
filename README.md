# 🍎 BAT Tchad - Application Frontend

> **Banque Alimentaire du Travailleur du Tchad** - Interface utilisateur moderne construite avec Next.js 14

[![Next.js](https://img.shields.io/badge/Next.js-14.2.5-000000?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![React Query](https://img.shields.io/badge/React_Query-5.50.0-FF4154?style=flat&logo=react-query)](https://tanstack.com/query)

## 📋 Table des Matières

- [🎯 Aperçu](#-aperçu)
- [✨ Fonctionnalités](#-fonctionnalités)
- [🛠️ Technologies](#️-technologies)
- [📂 Structure du Projet](#-structure-du-projet)
- [🚀 Installation](#-installation)
- [⚡ Démarrage Rapide](#-démarrage-rapide)
- [🔧 Scripts Disponibles](#-scripts-disponibles)
- [🧪 Tests](#-tests)
- [🌍 Variables d'Environnement](#-variables-denvironnement)
- [📱 Pages et Routes](#-pages-et-routes)
- [🎨 Composants UI](#-composants-ui)
- [🔐 Authentification](#-authentification)
- [🚀 Déploiement](#-déploiement)
- [📈 Performance](#-performance)
- [🤝 Contribution](#-contribution)

## 🎯 Aperçu

**BAT Tchad Frontend** est une application web moderne qui permet aux utilisateurs d'accéder aux services de la Banque Alimentaire du Travailleur du Tchad. L'application offre une interface intuitive pour la commande de kits alimentaires, la gestion de profils utilisateur, et l'accès aux informations sur l'impact social.

### Caractéristiques Principales
- 🎨 **Design Moderne** : Interface élégante avec Tailwind CSS
- ⚡ **Performance Optimisée** : Next.js 14 avec App Router
- 🔐 **Authentification Robuste** : Système de sessions persistantes
- 📱 **Responsive Design** : Compatible tous appareils
- 🌍 **Multilingue** : Support français natif
- ♿ **Accessibilité** : Conforme aux standards WCAG

## ✨ Fonctionnalités

### 🏠 Pages Publiques
- **Accueil** : Présentation de la mission et services
- **Kits Alimentaires** : Catalogue des produits disponibles
- **Comment ça marche** : Guide d'utilisation
- **Éligibilité** : Critères et conditions d'accès
- **Impact** : Statistiques et témoignages
- **Contact** : Formulaire de contact et informations

### 👤 Espace Utilisateur
- **Authentification** : Connexion/inscription sécurisée
- **Tableau de Bord** : Vue d'ensemble personnalisée
- **Profil** : Gestion des informations personnelles
- **Mes Kits** : Historique des commandes
- **Notifications** : Alertes et communications

### 🛡️ Fonctionnalités Avancées
- **Menu Déroulant Utilisateur** : Style Facebook/Amazon
- **Sessions Persistantes** : Connexion longue durée (30 jours)
- **Tracker d'Activité** : Maintien automatique de session
- **Refresh Token Automatique** : Expérience fluide
- **Gestion d'Erreurs** : Messages utilisateur clairs

## 🛠️ Technologies

### Core Technologies
```json
{
  "framework": "Next.js 14.2.5",
  "language": "TypeScript 5.x",
  "styling": "Tailwind CSS 3.4.1",
  "state": "React Query 5.50.0",
  "forms": "React Hook Form 7.52.1",
  "validation": "Zod 3.23.8",
  "icons": "Lucide React 0.400.0"
}
```

### Development & Testing
```json
{
  "testing": "Jest + Testing Library",
  "e2e": "Playwright 1.55.0",
  "linting": "ESLint + Next.js Config",
  "bundler": "Next.js Built-in"
}
```

## 📂 Structure du Projet

```
frontend-app/
├── 📁 app/                          # Pages et layouts (App Router)
│   ├── 📁 auth/                     # Authentification
│   │   ├── login/page.tsx           # Page de connexion
│   │   └── register/page.tsx        # Page d'inscription
│   ├── 📁 dashboard/                # Tableau de bord utilisateur
│   ├── 📁 profile/                  # Gestion du profil
│   ├── layout.tsx                   # Layout principal
│   ├── page.tsx                     # Page d'accueil
│   └── providers.tsx                # Providers React
├── 📁 components/                   # Composants réutilisables
│   ├── 📁 Layout/                   # Composants de mise en page
│   │   ├── Header.tsx               # Header principal
│   │   └── Footer.tsx               # Footer
│   ├── 📁 providers/                # Context providers
│   │   └── AuthProvider.tsx         # Provider d'authentification
│   └── 📁 ui/                       # Composants UI de base
│       ├── Button.tsx               # Bouton réutilisable
│       ├── Input.tsx                # Input avec validation
│       ├── Badge.tsx                # Badge informatif
│       └── UserDropdown.tsx         # Menu déroulant utilisateur
├── 📁 lib/                          # Utilitaires et services
│   ├── auth.ts                      # Service d'authentification
│   ├── api.ts                       # Client API avec intercepteurs
│   ├── activity-tracker.ts          # Tracker d'activité utilisateur
│   └── utils.ts                     # Fonctions utilitaires
├── 📁 styles/                       # Styles globaux
│   └── globals.css                  # CSS global avec Tailwind
├── 📁 __tests__/                    # Tests unitaires et d'intégration
├── 📁 e2e/                          # Tests end-to-end
├── .env.example                     # Variables d'environnement exemple
├── next.config.js                   # Configuration Next.js
├── tailwind.config.ts               # Configuration Tailwind
├── tsconfig.json                    # Configuration TypeScript
└── package.json                     # Dépendances et scripts
```

## 🚀 Installation

### Prérequis
- **Node.js** ≥ 20.0.0
- **pnpm** ≥ 8.0.0 (recommandé) ou npm/yarn
- **Backend API** fonctionnel

### 1. Cloner le Repository
```bash
git clone <repository-url>
cd frontend-app
```

### 2. Installer les Dépendances
```bash
# Avec pnpm (recommandé)
pnpm install

# Avec npm
npm install

# Avec yarn
yarn install
```

### 3. Configuration Environnement
```bash
# Copier le fichier d'exemple
cp .env.example .env.local

# Éditer les variables
vim .env.local
```

## ⚡ Démarrage Rapide

### Mode Développement
```bash
pnpm dev
# L'application sera disponible sur http://localhost:3000
```

### Mode Production
```bash
# Build de production
pnpm build

# Démarrage production
pnpm start
```

## 🔧 Scripts Disponibles

```bash
# 🔧 Développement
pnpm dev                    # Serveur de développement
pnpm build                  # Build de production
pnpm start                  # Serveur de production
pnpm lint                   # Vérification du code

# 🧪 Tests
pnpm test                   # Tests unitaires
pnpm test:watch             # Tests en mode watch
pnpm test:coverage          # Tests avec couverture
pnpm test:ci                # Tests pour CI/CD

# 🎭 Tests E2E
pnpm test:e2e               # Tests Playwright
pnpm test:e2e:ui            # Interface Playwright
pnpm test:e2e:headed        # Tests avec navigateur visible
```

## 🧪 Tests

### Tests Unitaires (Jest + Testing Library)
```bash
# Lancer tous les tests
pnpm test

# Tests avec surveillance
pnpm test:watch

# Rapport de couverture
pnpm test:coverage
```

### Tests E2E (Playwright)
```bash
# Tests end-to-end
pnpm test:e2e

# Interface graphique
pnpm test:e2e:ui
```

### Structure des Tests
```
__tests__/
├── components/             # Tests des composants
├── pages/                  # Tests des pages
├── lib/                    # Tests des utilitaires
└── integration/            # Tests d'intégration
```

## 🌍 Variables d'Environnement

### Fichier `.env.local`
```bash
# API Backend
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Configuration App
NEXT_PUBLIC_APP_NAME="BAT Tchad"
NEXT_PUBLIC_APP_VERSION="1.0.0"

# Analytics (optionnel)
NEXT_PUBLIC_GA_ID=your_google_analytics_id

# Environnement
NODE_ENV=development
```

### Variables Requises
| Variable | Description | Exemple |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | URL de l'API backend | `http://localhost:5000/api` |
| `NEXT_PUBLIC_APP_NAME` | Nom de l'application | `BAT Tchad` |

## 📱 Pages et Routes

### Routes Publiques
```typescript
/                           # Page d'accueil
/kits                       # Catalogue des kits
/comment-ca-marche          # Guide d'utilisation
/eligibilite                # Critères d'éligibilité
/impact                     # Impact social
/contact                    # Page de contact
```

### Routes Authentifiées
```typescript
/auth/login                 # Connexion utilisateur
/auth/register              # Inscription utilisateur
/dashboard                  # Tableau de bord
/profile                    # Profil utilisateur
/my-kits                    # Mes commandes
/history                    # Historique
```

### Protection des Routes
```typescript
// Middleware automatique pour routes protégées
// Redirection vers /auth/login si non connecté
```

## 🎨 Composants UI

### Composants de Base
```typescript
// Button - Bouton réutilisable avec variantes
<Button variant="primary" size="md" onClick={handleClick}>
  Cliquer ici
</Button>

// Input - Input avec validation intégrée
<Input
  label="Email"
  type="email"
  error={errors.email?.message}
  {...register('email')}
/>

// Badge - Badge informatif
<Badge leftIcon={<Shield />} variant="success">
  Actif
</Badge>
```

### Composants Avancés
```typescript
// UserDropdown - Menu utilisateur style Amazon/Facebook
<UserDropdown className="ml-4" />

// AuthProvider - Provider d'authentification
<AuthProvider>
  {children}
</AuthProvider>
```

## 🔐 Authentification

### Fonctionnalités
- **Sessions Persistantes** : Durée de 30 jours
- **Refresh Automatique** : Tokens rafraîchis automatiquement
- **Tracker d'Activité** : Maintien de session selon l'activité
- **Stockage Sécurisé** : localStorage avec expiration

### Utilisation
```typescript
// Hook d'authentification
const { user, login, logout, isLoading } = useAuth();

// Connexion
await login(userData);

// Vérification d'authentification
if (user) {
  // Utilisateur connecté
}
```

### Configuration Session
```typescript
// Durée des tokens
ACCESS_TOKEN_DURATION = 2h
REFRESH_TOKEN_DURATION = 30d
ACTIVITY_TIMEOUT = 2h
```

## 🚀 Déploiement

### Déploiement Vercel (Recommandé)
```bash
# Installation Vercel CLI
npm install -g vercel

# Déploiement
vercel --prod
```

### Déploiement Manuel
```bash
# Build de production
pnpm build

# Les fichiers sont dans .next/
# Copier sur votre serveur
```

### Variables d'Environnement Production
```bash
NEXT_PUBLIC_API_URL=https://api.votredomaine.com/api
NODE_ENV=production
```

## 📈 Performance

### Optimisations Implémentées
- **Code Splitting** : Chargement par route
- **Image Optimization** : Next.js Image component
- **Static Generation** : Pages statiques quand possible
- **Bundle Analysis** : Analyse de la taille du bundle

### Métriques Cibles
- **First Contentful Paint** : < 1.5s
- **Largest Contentful Paint** : < 2.5s
- **Time to Interactive** : < 3.5s
- **Cumulative Layout Shift** : < 0.1

## 🤝 Contribution

### Guidelines
1. **Fork** le repository
2. **Créer** une branche feature (`git checkout -b feature/AmazingFeature`)
3. **Committer** les changements (`git commit -m 'Add: Amazing Feature'`)
4. **Pusher** la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrir** une Pull Request

### Conventions de Code
- **TypeScript** strict mode
- **ESLint** + Prettier pour le formatage
- **Tests** obligatoires pour nouvelles fonctionnalités
- **Documentation** des composants complexes

### Commit Messages
```
feat: add user dropdown menu
fix: resolve authentication redirect issue
docs: update README with deployment steps
style: improve button hover effects
test: add integration tests for auth flow
```

---

## 📞 Support

- **Documentation** : Voir ce README
- **Issues** : [GitHub Issues](repository-url/issues)
- **Contact** : contact@bat-tchad.org

---

**Développé avec ❤️ par l'équipe BAT Tchad**