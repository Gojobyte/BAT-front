# 📚 Documentation Frontend BAT

Bienvenue dans la documentation complète du frontend de l'application **Bienvenue à Tous (BAT)**.

## 📋 Table des Matières

### 🏗️ [Documentation Frontend Complète](./DOCUMENTATION-FRONTEND-COMPLETE.md)
Vue d'ensemble de l'architecture Next.js, stack technologique, structure du projet et configuration générale.

**Contenu :**
- Architecture Next.js 14 avec App Router
- Stack technologique (React 18, TypeScript, Tailwind CSS)
- Structure des dossiers et organisation
- Configuration SEO et métadonnées
- Scripts de développement

---

### 🎨 [Composants UI](./DOCUMENTATION-COMPOSANTS-UI.md)
Documentation du système de composants réutilisables et des standards de design.

**Contenu :**
- Composants de base (Button, Input, Card)
- Système de couleurs et typographie
- Patterns responsive et accessibilité
- Utilitaires CSS et bonnes pratiques

---

### 🧭 [Navigation & Layout](./DOCUMENTATION-NAVIGATION-LAYOUT.md)
Guide complet du système de navigation et de la mise en page.

**Contenu :**
- Header fixe avec glass effect
- Navigation responsive avec menu mobile
- Layout principal et structure
- Gestion d'état de navigation

---

### 📄 [Pages & Sections](./DOCUMENTATION-PAGES-SECTIONS.md)
Architecture des pages et sections modulaires de l'application.

**Contenu :**
- Structure des pages Next.js
- Sections Hero, Steps, Stats, LogoCloud
- Routes spécialisées et SEO
- Patterns de design responsive

---

### 🔐 [Authentification](./DOCUMENTATION-AUTHENTIFICATION.md)
Système complet d'authentification et de gestion des utilisateurs.

**Contenu :**
- Pages de connexion/inscription
- Middleware de protection des routes
- Gestion des sessions JWT
- Validation avec React Hook Form + Zod

---

### 🗃️ [Gestion d'État](./DOCUMENTATION-GESTION-ETAT.md)
Architecture de gestion d'état avec React Query, Context API et hooks personnalisés.

**Contenu :**
- TanStack React Query pour les données serveur
- Context API pour l'état global
- Hooks personnalisés et patterns avancés
- Cache, synchronisation et optimisations

---

### 🎨 [Styles & Design System](./DOCUMENTATION-STYLES-DESIGN.md)
Design system complet avec Tailwind CSS et composants stylés.

**Contenu :**
- Palette de couleurs et typographie
- Effets visuels (glass effect, gradients)
- Dark mode et thème configuration
- Animations et accessibilité

## 🚀 Guide de Démarrage Rapide

### Pré-requis
- Node.js 18+
- npm ou yarn
- Connaissance de React/Next.js

### Installation
```bash
cd frontend-app
npm install
npm run dev
```

### Structure Projet
```
frontend-app/
├── app/                    # Pages Next.js (App Router)
├── components/            # Composants réutilisables
├── lib/                   # Utilitaires et configuration
├── docs/                  # Documentation (ce dossier)
├── styles/                # Styles globaux
└── public/                # Assets statiques
```

## 🎯 Conventions de Code

### Standards
- **TypeScript** pour le typage strict
- **ESLint** pour la qualité du code
- **Prettier** pour le formatage (si configuré)
- **Tailwind CSS** pour les styles

### Nommage
- **PascalCase** pour les composants (`MyComponent.tsx`)
- **camelCase** pour les fonctions et variables
- **kebab-case** pour les fichiers utilitaires

### Organisation
- Un composant par fichier
- Index exports pour les modules
- Colocation des tests avec les composants

## 🔧 Scripts Utiles

```bash
# Développement
npm run dev          # Serveur de développement

# Production
npm run build        # Build de production
npm run start        # Serveur de production

# Qualité
npm run lint         # Vérification ESLint
npm run type-check   # Vérification TypeScript
```

## 📞 Support & Contribution

### Questions
Pour toute question sur l'architecture ou l'implémentation, consultez d'abord cette documentation. Les détails techniques sont disponibles dans chaque section spécifique.

### Contribution
1. Respecter les conventions établies
2. Documenter les nouvelles fonctionnalités
3. Tester les modifications
4. Suivre les patterns existants

---

**Version :** 1.0.0  
**Dernière mise à jour :** Septembre 2025  
**Projet :** Bienvenue à Tous (BAT) - Pharmacie Sociale