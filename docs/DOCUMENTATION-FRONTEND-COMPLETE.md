# Documentation Complète du Frontend - Bienvenue à Tous (BAT)

## 🏗️ Architecture Générale

### Stack Technologique
- **Framework**: Next.js 14.2.5 avec App Router
- **Language**: TypeScript 5
- **UI Framework**: React 18
- **Styling**: Tailwind CSS 3.4.1
- **Formulaires**: React Hook Form 7.52.1 + Zod 3.23.8
- **State Management**: TanStack React Query 5.50.0
- **Icons**: Lucide React 0.400.0

### Structure du Projet
```
frontend-app/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── providers.tsx      # Providers React Query
│   ├── dashboard/         # Pages du tableau de bord
│   ├── auth/             # Pages d'authentification
│   ├── contact/          # Page de contact
│   ├── eligibilite/      # Page d'éligibilité
│   ├── impact/           # Page d'impact
│   ├── actualites/       # Page d'actualités
│   ├── partenaires/      # Page partenaires
│   └── comment-ca-marche/ # Page explicative
├── components/           # Composants réutilisables
│   ├── ui/              # Composants UI de base
│   ├── sections/        # Sections de pages
│   ├── Layout/          # Composants de mise en page
│   └── KitCard.tsx      # Carte de produit
├── lib/                 # Utilitaires et configuration
├── styles/              # Styles globaux
├── public/              # Assets statiques
└── middleware.ts        # Middleware Next.js
```

## 🎨 Design System

### Couleurs Principales
- **Primary**: Système de couleurs primaires (primary-400, primary-600)
- **Dark**: Tons sombres (dark-900)
- **Glass Effect**: Effet de verre avec transparence

### Composants UI de Base
- **Button**: Boutons avec variantes (ghost, solid)
- **Input**: Champs de saisie
- **Card**: Cartes de contenu

## 📱 Pages et Navigation

### Pages Principales
1. **Accueil** (`/`) - Page d'accueil avec Hero, Steps, Stats, LogoCloud
2. **Kits** (`/kits`) - Catalogue des kits disponibles
3. **Comment ça marche** (`/comment-ca-marche`) - Processus d'utilisation
4. **Éligibilité** (`/eligibilite`) - Critères d'éligibilité
5. **Impact** (`/impact`) - Mesures d'impact social
6. **Contact** (`/contact`) - Formulaire de contact
7. **Actualités** (`/actualites`) - Blog et actualités
8. **Partenaires** (`/partenaires`) - Partenaires du projet
9. **Dashboard** (`/dashboard`) - Tableau de bord utilisateur

### Navigation
- **Header fixe** avec navigation responsive
- **Menu mobile** avec hamburger
- **Footer** avec liens utiles

## 🧩 Architecture des Composants

### Layout Components
- `Header`: Navigation principale avec logo BAT (coeur)
- `Footer`: Pied de page avec liens et informations

### Section Components  
- `Hero`: Section héroïque de la page d'accueil
- `Steps`: Étapes du processus
- `Stats`: Statistiques d'impact
- `LogoCloud`: Logos des partenaires

### UI Components
- Système de composants réutilisables
- Utilisation de `cn()` pour la gestion conditionnelle des classes CSS
- Composants accessibles et responsive

## 🔧 Configuration Technique

### Métadonnées SEO
- Titre template: `%s | Bienvenue à Tous`
- Description optimisée pour le référencement
- Open Graph et Twitter Cards configurés
- URL de base: `https://bat.td`

### Middleware
- Gestion des routes protégées
- Redirection d'authentification

### Providers
- React Query pour la gestion d'état et cache
- Configuration centralisée des providers

## 🎯 Fonctionnalités Clés

### Système d'Authentification
- Pages de connexion et inscription
- Routes protégées via middleware

### Responsive Design
- Navigation mobile avec menu hamburger
- Design adaptatif sur tous les devices

### Performance
- Next.js App Router pour le routing optimisé
- Server Components par défaut
- Optimisation des images et assets

## 🚀 Scripts de Développement

```json
{
  "dev": "next dev",        // Serveur de développement
  "build": "next build",    // Build de production
  "start": "next start",    // Serveur de production
  "lint": "next lint"       // Linting du code
}
```

## 📦 Dépendances Principales

### Core
- `next`: Framework React full-stack
- `react` & `react-dom`: Librairie React
- `typescript`: Support TypeScript

### Styling & UI
- `tailwindcss`: Framework CSS utilitaire
- `lucide-react`: Icônes modernes
- `clsx`: Gestion conditionnelle des classes
- `tailwind-merge`: Fusion intelligente des classes

### Formulaires & Validation
- `react-hook-form`: Gestion des formulaires
- `zod`: Validation de schémas TypeScript-first
- `@hookform/resolvers`: Résolveurs pour RHF

### State Management
- `@tanstack/react-query`: Cache et synchronisation d'état

## 🌐 Internationalisation

### Langue
- Interface en français (`lang="fr"`)
- Locale configurée: `fr_FR`
- Contenu adapté au public francophone

## 🔒 Sécurité

### Middleware
- Protection des routes sensibles
- Gestion des sessions utilisateur

### Validation
- Validation côté client avec Zod
- Sanitisation des données d'entrée

## 📈 Performance & SEO

### Optimisations
- Server Components Next.js 14
- App Router pour le routing optimisé
- Métadonnées structurées

### SEO
- Balises meta optimisées
- Open Graph configuré
- Structure semantic HTML

---

*Cette documentation couvre l'architecture générale du frontend. Consultez les documentations spécifiques pour chaque section pour plus de détails.*