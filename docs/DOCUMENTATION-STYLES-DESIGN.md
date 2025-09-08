# Documentation Styles & Design System

## 🎨 Design System BAT

### Vue d'ensemble
Le design system de BAT (Bienvenue à Tous) repose sur Tailwind CSS avec des composants cohérents et une identité visuelle forte centrée sur l'accessibilité et la solidarité.

## 🌈 Palette de Couleurs

### Couleurs Principales
```css
/* Couleurs primaires - Bleus/Violets */
:root {
  --primary-50: #f0f9ff;
  --primary-100: #e0f2fe;
  --primary-200: #bae6fd;
  --primary-300: #7dd3fc;
  --primary-400: #38bdf8;
  --primary-500: #0ea5e9;
  --primary-600: #0284c7;
  --primary-700: #0369a1;
  --primary-800: #075985;
  --primary-900: #0c4a6e;
}
```

### Couleurs Sémantiques
```css
/* Système de couleurs sémantiques */
:root {
  /* Succès - Verts */
  --success-50: #f0fdf4;
  --success-500: #22c55e;
  --success-600: #16a34a;

  /* Erreurs - Rouges */
  --error-50: #fef2f2;
  --error-500: #ef4444;
  --error-600: #dc2626;

  /* Avertissements - Oranges */
  --warning-50: #fffbeb;
  --warning-500: #f59e0b;
  --warning-600: #d97706;

  /* Information - Bleus */
  --info-50: #eff6ff;
  --info-500: #3b82f6;
  --info-600: #2563eb;
}
```

### Couleurs Neutres
```css
/* Échelle de gris */
:root {
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-400: #9ca3af;
  --gray-500: #6b7280;
  --gray-600: #4b5563;
  --gray-700: #374151;
  --gray-800: #1f2937;
  --gray-900: #111827;

  /* Dark mode */
  --dark-900: #0f0f23;
  --dark-800: #1a1a2e;
  --dark-700: #16213e;
}
```

## ✍️ Typographie

### Police Principale
```css
/* Inter Font - Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-feature-settings: 'cv03', 'cv04', 'cv11';
}
```

### Échelle Typographique
```css
/* Titres */
.text-6xl { font-size: 3.75rem; line-height: 1; }      /* 60px */
.text-5xl { font-size: 3rem; line-height: 1; }        /* 48px */
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; } /* 36px */
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; } /* 30px */
.text-2xl { font-size: 1.5rem; line-height: 2rem; }   /* 24px */
.text-xl { font-size: 1.25rem; line-height: 1.75rem; } /* 20px */

/* Corps de texte */
.text-lg { font-size: 1.125rem; line-height: 1.75rem; } /* 18px */
.text-base { font-size: 1rem; line-height: 1.5rem; }   /* 16px */
.text-sm { font-size: 0.875rem; line-height: 1.25rem; } /* 14px */
.text-xs { font-size: 0.75rem; line-height: 1rem; }    /* 12px */
```

### Poids des Polices
```css
.font-light { font-weight: 300; }
.font-normal { font-weight: 400; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
.font-extrabold { font-weight: 800; }
```

## 📐 Espacement & Layout

### Échelle d'Espacement
```css
/* Système d'espacement basé sur rem */
.space-1 { margin: 0.25rem; }  /* 4px */
.space-2 { margin: 0.5rem; }   /* 8px */
.space-3 { margin: 0.75rem; }  /* 12px */
.space-4 { margin: 1rem; }     /* 16px */
.space-6 { margin: 1.5rem; }   /* 24px */
.space-8 { margin: 2rem; }     /* 32px */
.space-12 { margin: 3rem; }    /* 48px */
.space-16 { margin: 4rem; }    /* 64px */
.space-20 { margin: 5rem; }    /* 80px */
```

### Conteneurs
```css
/* Largeurs maximales */
.max-w-xs { max-width: 20rem; }     /* 320px */
.max-w-sm { max-width: 24rem; }     /* 384px */
.max-w-md { max-width: 28rem; }     /* 448px */
.max-w-lg { max-width: 32rem; }     /* 512px */
.max-w-xl { max-width: 36rem; }     /* 576px */
.max-w-2xl { max-width: 42rem; }    /* 672px */
.max-w-4xl { max-width: 56rem; }    /* 896px */
.max-w-7xl { max-width: 80rem; }    /* 1280px */
```

## 🎭 Effets Visuels

### Glass Effect
```css
.glass-effect {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* Version sombre */
.glass-effect-dark {
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Gradients
```css
/* Gradient héroïque */
.hero-gradient {
  background: linear-gradient(
    135deg,
    #667eea 0%,
    #764ba2 100%
  );
}

/* Gradient de cards */
.card-gradient {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(255, 255, 255, 0.05) 100%
  );
}
```

### Ombres
```css
.shadow-sm { box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.shadow { box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06); }
.shadow-md { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
.shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
.shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
```

## 🔘 Composants Stylés

### Boutons
```css
/* Bouton primaire */
.btn-primary {
  @apply px-6 py-3 bg-primary-600 text-white font-medium rounded-lg;
  @apply hover:bg-primary-700 focus:ring-4 focus:ring-primary-200;
  @apply transition-all duration-200 ease-in-out;
  @apply disabled:opacity-50 disabled:cursor-not-allowed;
}

/* Bouton ghost */
.btn-ghost {
  @apply px-6 py-3 bg-transparent text-primary-600 font-medium rounded-lg;
  @apply border border-primary-600 hover:bg-primary-50;
  @apply focus:ring-4 focus:ring-primary-200;
  @apply transition-all duration-200 ease-in-out;
}

/* Bouton danger */
.btn-danger {
  @apply px-6 py-3 bg-red-600 text-white font-medium rounded-lg;
  @apply hover:bg-red-700 focus:ring-4 focus:ring-red-200;
  @apply transition-all duration-200 ease-in-out;
}
```

### Cartes
```css
.card {
  @apply bg-white rounded-xl shadow-lg border border-gray-100;
  @apply hover:shadow-xl transition-all duration-300 ease-in-out;
  @apply overflow-hidden;
}

.card-header {
  @apply px-6 py-4 border-b border-gray-100;
}

.card-content {
  @apply px-6 py-4;
}

.card-footer {
  @apply px-6 py-4 bg-gray-50 border-t border-gray-100;
}
```

### Formulaires
```css
.form-input {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg;
  @apply focus:ring-4 focus:ring-primary-200 focus:border-primary-500;
  @apply transition-all duration-200 ease-in-out;
  @apply placeholder-gray-400;
}

.form-input--error {
  @apply border-red-500 focus:ring-red-200 focus:border-red-500;
}

.form-label {
  @apply block text-sm font-medium text-gray-700 mb-2;
}

.form-error {
  @apply text-sm text-red-600 mt-1;
}
```

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile first approach */
/* sm: 640px */
@media (min-width: 640px) { /* Styles mobile large */ }

/* md: 768px */
@media (min-width: 768px) { /* Styles tablette */ }

/* lg: 1024px */
@media (min-width: 1024px) { /* Styles desktop */ }

/* xl: 1280px */
@media (min-width: 1280px) { /* Styles large desktop */ }

/* 2xl: 1536px */
@media (min-width: 1536px) { /* Styles très large écran */ }
```

### Patterns Responsifs
```css
/* Navigation responsive */
.nav-desktop {
  @apply hidden md:flex items-center space-x-8;
}

.nav-mobile {
  @apply md:hidden;
}

/* Grid responsive */
.responsive-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6;
}

/* Text responsive */
.hero-title {
  @apply text-3xl md:text-4xl lg:text-6xl font-bold;
}
```

## 🌙 Dark Mode

### Configuration
```css
/* Variables CSS pour dark mode */
:root {
  --bg-primary: #ffffff;
  --text-primary: #111827;
  --border-primary: #e5e7eb;
}

[data-theme="dark"] {
  --bg-primary: #111827;
  --text-primary: #f9fafb;
  --border-primary: #374151;
}

/* Classes utilitaires */
.bg-primary { background-color: var(--bg-primary); }
.text-primary { color: var(--text-primary); }
.border-primary { border-color: var(--border-primary); }
```

### Implementation
```tsx
// Hook pour dark mode
export const useDarkMode = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    setIsDark(theme === 'dark');
    document.documentElement.setAttribute('data-theme', theme || 'light');
  }, []);

  const toggleDarkMode = () => {
    const newTheme = isDark ? 'light' : 'dark';
    setIsDark(!isDark);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return { isDark, toggleDarkMode };
};
```

## 🎯 Animations

### Transitions
```css
/* Transitions standard */
.transition-base {
  @apply transition-all duration-200 ease-in-out;
}

.transition-slow {
  @apply transition-all duration-300 ease-in-out;
}

.transition-fast {
  @apply transition-all duration-150 ease-in-out;
}
```

### Animations Keyframes
```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-fadeIn { animation: fadeIn 0.3s ease-out; }
.animate-slideIn { animation: slideIn 0.3s ease-out; }
.animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
```

## ♿ Accessibilité

### Focus States
```css
.focus-visible {
  @apply focus:outline-none focus:ring-4 focus:ring-primary-200;
  @apply focus:border-primary-500;
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .btn-primary {
    @apply border-2 border-black;
  }
}
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 🎨 Thème Configuration

### Tailwind Config
```javascript
// tailwind.config.js
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          // ... autres couleurs
          900: '#0c4a6e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
```

---

*Cette documentation définit le système de design complet de BAT. Pour l'implémentation dans les composants, consultez la documentation des composants UI.*