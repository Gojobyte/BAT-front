# Documentation Navigation & Layout

## 🧭 Système de Navigation

### Vue d'ensemble
Le système de navigation de BAT utilise Next.js App Router avec un header fixe et une navigation responsive pour une expérience utilisateur optimale.

## 📋 Structure de Navigation

### Navigation Principale
**Fichier**: `components/Layout/Header.tsx`

**Routes disponibles**:
```typescript
const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Kits', href: '/kits' },
  { name: 'Comment ça marche', href: '/comment-ca-marche' },
  { name: 'Éligibilité', href: '/eligibilite' },
  { name: 'Impact', href: '/impact' },
  { name: 'Contact', href: '/contact' },
];
```

### Actions Utilisateur
- **Connexion**: `/auth/login`
- **Inscription**: `/auth/register`
- **Dashboard**: `/dashboard` (après connexion)

## 🎨 Composant Header

### Fonctionnalités
- **Position fixe** en haut de page (`fixed top-0`)
- **Glass effect** avec transparence
- **Navigation responsive** desktop/mobile
- **Indicateur de page active**

### Structure
```tsx
<header className="fixed top-0 w-full z-50 glass-effect">
  <nav className="max-w-7xl mx-auto">
    <div className="flex items-center justify-between h-16">
      {/* Logo & Brand */}
      <Link href="/">
        <div className="w-8 h-8 bg-primary-600 rounded-lg">
          <Heart className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold">BAT</span>
      </Link>
      
      {/* Navigation Desktop */}
      <div className="hidden md:block">
        {/* Menu items */}
      </div>
      
      {/* Auth Buttons */}
      <div className="hidden md:flex">
        <Button variant="ghost">Connexion</Button>
        <Button>Inscription</Button>
      </div>
      
      {/* Mobile Menu Toggle */}
      <button className="md:hidden">
        <Menu />
      </button>
    </div>
  </nav>
</header>
```

### États Visuels
- **Page active**: Couleur `text-primary-400`
- **Hover**: Transition vers `text-primary-400`
- **Mobile ouvert**: Menu déroulant avec fond sombre

## 📱 Navigation Mobile

### Menu Hamburger
- **Icône**: Lucide `Menu` / `X`
- **État**: Contrôlé par `useState`
- **Animation**: Transition CSS

### Menu Déroulant
```tsx
{isOpen && (
  <div className="md:hidden">
    <div className="bg-dark-900/95 rounded-lg mt-2">
      {/* Navigation Items */}
      {/* Auth Buttons */}
    </div>
  </div>
)}
```

## 🏗️ Layout Principal

### Structure Root Layout
**Fichier**: `app/layout.tsx`

```tsx
export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-16">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
```

### Caractéristiques
- **Flexbox layout**: Colonne avec header/main/footer
- **Main padding**: `pt-16` pour compenser le header fixe
- **Min height**: `min-h-screen` pour footer en bas
- **Providers**: React Query et autres contextes

## 🦶 Footer Component

### Contenu
- **Liens utiles**: Pages importantes
- **Informations**: Contact, mentions légales
- **Réseaux sociaux**: Liens externes
- **Copyright**: Informations légales

### Structure
```tsx
<Footer>
  <div className="grid md:grid-cols-4 gap-8">
    <div> {/* Navigation */} </div>
    <div> {/* Services */} </div>
    <div> {/* Contact */} </div>
    <div> {/* Social */} </div>
  </div>
  <div> {/* Copyright */} </div>
</Footer>
```

## 🎯 Gestion d'État Navigation

### Hook usePathname
```tsx
import { usePathname } from 'next/navigation';

const pathname = usePathname();

// Indication de la page active
className={cn(
  'text-white hover:text-primary-400',
  pathname === item.href && 'text-primary-400'
)}
```

### État du Menu Mobile
```tsx
const [isOpen, setIsOpen] = useState(false);

// Toggle menu
<button onClick={() => setIsOpen(!isOpen)}>
  {isOpen ? <X /> : <Menu />}
</button>

// Fermeture sur clic item
<Link onClick={() => setIsOpen(false)}>
```

## 🎨 Styles Navigation

### Glass Effect
```css
.glass-effect {
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Transitions
- **Hover**: `transition-colors`
- **Menu mobile**: Apparition/disparition
- **Active state**: Changement de couleur

## 🔧 Configuration

### Logo BAT
- **Icône**: Cœur (Heart) de Lucide
- **Couleurs**: Fond `primary-600`, icône blanche
- **Taille**: `w-8 h-8` avec icône `w-5 h-5`

### Responsive Breakpoints
- **Desktop**: `md:` (768px+) - Navigation horizontale
- **Mobile**: `<md` - Menu hamburger

## 📐 Espacement & Dimensions

### Header
- **Hauteur**: `h-16` (64px)
- **Z-index**: `z-50` pour être au-dessus du contenu
- **Padding**: `px-4 sm:px-6 lg:px-8`

### Main Content
- **Padding top**: `pt-16` pour compenser header fixe
- **Flex**: `flex-1` pour occuper l'espace disponible

## 🧪 Accessibilité Navigation

### Keyboard Navigation
- **Tab**: Navigation entre liens
- **Enter/Space**: Activation des boutons
- **Escape**: Fermeture du menu mobile

### ARIA Labels
```tsx
<button
  onClick={() => setIsOpen(!isOpen)}
  aria-label="Menu principal"
  aria-expanded={isOpen}
>
```

### Screen Readers
- Navigation sémantique avec `<nav>`
- Liens descriptifs
- États visuels communiqués

---

*Cette documentation couvre l'implémentation complète du système de navigation et layout. Pour les aspects techniques avancés, consultez la documentation des composants UI.*