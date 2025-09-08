# Documentation des Composants UI

## 🎨 Système de Composants UI

### Vue d'ensemble
Les composants UI forment la base du design system de l'application BAT. Ils sont réutilisables, accessibles et cohérents avec la charte graphique.

## 📦 Composants Disponibles

### Button Component
**Fichier**: `components/ui/Button.tsx`

**Usage**:
```tsx
import { Button } from '@/components/ui/Button';

<Button variant="solid" size="md">
  Cliquer ici
</Button>
```

**Props**:
- `variant`: `"solid" | "ghost" | "outline"`
- `size`: `"sm" | "md" | "lg"`
- `disabled`: `boolean`
- `children`: `ReactNode`

**Variantes**:
- **Solid**: Bouton plein avec couleur primaire
- **Ghost**: Bouton transparent avec bordure
- **Outline**: Bouton avec bordure visible

### Input Component
**Fichier**: `components/ui/Input.tsx`

**Usage**:
```tsx
import { Input } from '@/components/ui/Input';

<Input 
  type="email"
  placeholder="Votre email"
  value={email}
  onChange={setEmail}
/>
```

**Props**:
- `type`: Types HTML standard
- `placeholder`: Texte d'aide
- `value`: Valeur contrôlée
- `onChange`: Handler de changement
- `error`: Message d'erreur
- `disabled`: État désactivé

### Card Component  
**Fichier**: `components/ui/Card.tsx`

**Usage**:
```tsx
import { Card } from '@/components/ui/Card';

<Card>
  <Card.Header>
    <h3>Titre de la carte</h3>
  </Card.Header>
  <Card.Content>
    Contenu de la carte
  </Card.Content>
</Card>
```

**Sous-composants**:
- `Card.Header`: En-tête de la carte
- `Card.Content`: Contenu principal
- `Card.Footer`: Pied de la carte

## 🎯 Standards de Design

### Couleurs
- **Primary**: Couleur principale du système
- **Secondary**: Couleur secondaire
- **Success**: Vert pour les actions réussies
- **Error**: Rouge pour les erreurs
- **Warning**: Orange pour les avertissements

### Espacement
- **Padding**: `p-2, p-4, p-6, p-8`
- **Margin**: `m-2, m-4, m-6, m-8`
- **Gap**: `gap-2, gap-4, gap-6`

### Typographie
- **Tailles**: `text-sm, text-base, text-lg, text-xl`
- **Poids**: `font-normal, font-medium, font-semibold, font-bold`
- **Famille**: Inter (Google Fonts)

## 🔧 Utilitaires CSS

### cn() Function
Fonction utilitaire pour la gestion conditionnelle des classes CSS:

```tsx
import { cn } from '@/lib/utils';

const buttonClasses = cn(
  'px-4 py-2 rounded',
  variant === 'primary' && 'bg-blue-500',
  disabled && 'opacity-50'
);
```

### Tailwind Merge
Fusion intelligente des classes Tailwind CSS pour éviter les conflits.

## 📱 Responsive Design

### Breakpoints
- **sm**: `640px` - Mobile large
- **md**: `768px` - Tablette
- **lg**: `1024px` - Desktop
- **xl**: `1280px` - Large desktop

### Patterns Responsive
```tsx
// Navigation responsive
<div className="hidden md:block">
  Desktop Navigation
</div>
<div className="md:hidden">
  Mobile Navigation  
</div>
```

## ♿ Accessibilité

### Standards WCAG
- Contraste de couleurs respecté
- Navigation au clavier
- Attributs ARIA appropriés
- Focus visible

### Exemples
```tsx
// Bouton accessible
<Button
  aria-label="Fermer le modal"
  aria-pressed={isPressed}
  role="button"
>
  <X aria-hidden="true" />
</Button>
```

## 🎨 Système de Couleurs

### Palette Primaire
- `primary-50` à `primary-900`
- Variations de la couleur principale

### Couleurs Sémantiques
- `success-*`: Actions réussies
- `error-*`: Erreurs et alertes
- `warning-*`: Avertissements
- `info-*`: Informations

## 🔄 État des Composants

### États Standard
- **Default**: État par défaut
- **Hover**: Survol de la souris
- **Active**: Clic/sélection
- **Focus**: Focus clavier
- **Disabled**: Désactivé

### Gestion d'État
```tsx
const [isLoading, setIsLoading] = useState(false);

<Button disabled={isLoading}>
  {isLoading ? 'Chargement...' : 'Valider'}
</Button>
```

## 🧪 Tests et Qualité

### Guidelines
1. Chaque composant doit être testable
2. Props clairement typées avec TypeScript
3. Documentation des cas d'usage
4. Exemples d'implémentation

### Bonnes Pratiques
- Composants purs quand possible
- Props par défaut définies
- Gestion d'erreur robuste
- Performance optimisée

---

*Cette documentation détaille l'usage et l'implémentation des composants UI de base. Pour les composants métier, consultez la documentation des sections spécifiques.*