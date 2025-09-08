# Bienvenue à Tous - Frontend

Application frontend Next.js pour la pharmacie sociale "Bienvenue à Tous".

## Technologies

- **Next.js 14** avec App Router
- **TypeScript** pour la sécurité des types
- **Tailwind CSS** pour le styling
- **React Query** pour la gestion d'état et les requêtes API
- **React Hook Form + Zod** pour la validation des formulaires
- **Lucide React** pour les icônes

## Installation

```bash
# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000).

## Structure du projet

```
frontend-app/
├── app/                    # Pages et layouts (App Router)
│   ├── auth/              # Pages d'authentification
│   ├── kits/              # Pages des kits
│   ├── dashboard/         # Dashboard protégé
│   └── ...                # Autres pages publiques
├── components/            # Composants réutilisables
│   ├── ui/               # Composants UI de base
│   ├── sections/         # Sections de pages
│   └── Layout/           # Composants de layout
├── lib/                  # Utilitaires et services
│   ├── api.ts           # Client API avec auto-refresh
│   ├── auth.ts          # Service d'authentification
│   ├── types.ts         # Types TypeScript
│   └── utils.ts         # Utilitaires divers
├── styles/              # Styles CSS
└── middleware.ts        # Middleware pour la protection des routes
```

## Fonctionnalités

### Pages publiques
- **/** : Page d'accueil avec hero, steps, stats
- **/kits** : Liste des kits disponibles
- **/kits/[slug]** : Détail d'un kit
- **/comment-ca-marche** : Explication du processus
- **/eligibilite** : Formulaire de vérification d'éligibilité
- **/pharmacie-sociale** : Présentation du concept
- **/partenaires** : Nos partenaires
- **/impact** : Notre impact en chiffres
- **/actualites** : Blog/actualités
- **/faq** : Questions fréquentes
- **/contact** : Formulaire de contact

### Authentification
- **/auth/login** : Connexion
- **/auth/register** : Inscription
- Gestion automatique du refresh token
- Protection des routes via middleware

### Dashboard (protégé)
- **/dashboard** : Tableau de bord personnalisé
- Statistiques utilisateur
- Historique des demandes
- Actions rapides

## API et authentification

L'application utilise un wrapper API (`lib/api.ts`) qui :
- Gère automatiquement les tokens d'accès
- Effectue le refresh automatique en cas de token expiré
- Redirige vers login en cas d'échec d'authentification

Les cookies httpOnly sont utilisés pour le refresh token, l'access token est stocké en mémoire côté client.

## Design

Design "sobriété sociale" avec :
- Fond sombre (dark theme)
- Effet glassmorphism léger
- Couleur accent verte
- Composants accessibles et respectueux

## Commandes

```bash
# Développement
pnpm dev

# Build de production
pnpm build

# Démarrer en production
pnpm start

# Linter
pnpm lint
```

## Variables d'environnement

Créer un fichier `.env.local` :

```bash
NEXT_PUBLIC_API_URL=https://api.bat.td/api
```