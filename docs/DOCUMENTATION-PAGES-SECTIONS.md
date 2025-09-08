# Documentation Pages & Sections

## 📄 Architecture des Pages

### Vue d'ensemble
L'application BAT utilise Next.js App Router avec des pages modulaires composées de sections réutilisables pour une maintenance optimale.

## 🏠 Page d'Accueil

### Structure
**Fichier**: `app/page.tsx`

```tsx
export default function HomePage() {
  return (
    <>
      <Hero />      {/* Section héroïque */}
      <Steps />     {/* Étapes du processus */}
      <Stats />     {/* Statistiques d'impact */}
      <LogoCloud /> {/* Partenaires */}
    </>
  );
}
```

### Métadonnées SEO
```tsx
export const metadata: Metadata = {
  title: 'Accueil',
  description: 'Bienvenue sur la pharmacie sociale accessible à tous. Découvrez nos kits de produits essentiels et notre mission de solidarité.',
};
```

## 🦸 Section Hero

### Fonctionnalités
**Fichier**: `components/sections/Hero.tsx`

- **Call-to-Action principal**: Mise en avant de l'action prioritaire
- **Message de bienvenue**: Présentation claire de la mission
- **Visual impactant**: Design attractif et professionnel
- **Navigation vers les kits**: Redirection vers le catalogue

### Structure typique
```tsx
<section className="hero-gradient pt-20 pb-16">
  <div className="max-w-7xl mx-auto px-4">
    <div className="text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Bienvenue à Tous
      </h1>
      <p className="text-xl mb-8">
        Une pharmacie sociale accessible
      </p>
      <Button size="lg">
        Découvrir nos kits
      </Button>
    </div>
  </div>
</section>
```

## 👣 Section Steps

### Objectif
**Fichier**: `components/sections/Steps.tsx`

Explique le processus d'utilisation de la pharmacie sociale en étapes claires et visuelles.

### Contenu typique
1. **Étape 1**: Vérification d'éligibilité
2. **Étape 2**: Sélection des kits
3. **Étape 3**: Retrait en point relais
4. **Étape 4**: Utilisation des produits

### Structure
```tsx
<section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-3xl font-bold text-center mb-12">
      Comment ça marche
    </h2>
    <div className="grid md:grid-cols-4 gap-8">
      {steps.map((step) => (
        <div key={step.id} className="text-center">
          <div className="w-16 h-16 bg-primary-600 rounded-full mb-4">
            <step.icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-semibold mb-2">{step.title}</h3>
          <p className="text-gray-600">{step.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

## 📊 Section Stats

### Métriques d'Impact
**Fichier**: `components/sections/Stats.tsx`

Présente les statistiques d'impact social de BAT pour renforcer la crédibilité.

### Données typiques
- **Familles aidées**: Nombre de bénéficiaires
- **Kits distribués**: Volume d'aide
- **Partenaires**: Réseau de soutien
- **Économies réalisées**: Impact financier

### Implémentation
```tsx
<section className="py-16 bg-gray-50">
  <div className="max-w-7xl mx-auto">
    <div className="grid md:grid-cols-4 gap-8">
      {stats.map((stat) => (
        <div key={stat.id} className="text-center">
          <div className="text-4xl font-bold text-primary-600 mb-2">
            {stat.value}
          </div>
          <div className="text-gray-600">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
```

## 🏢 Section LogoCloud

### Partenaires
**Fichier**: `components/sections/LogoCloud.tsx`

Affiche les logos des partenaires pour établir la confiance et la légitimité.

### Caractéristiques
- **Logos adaptatifs**: Tailles responsives
- **Grid layout**: Organisation en grille
- **Filtres CSS**: Harmonisation visuelle
- **Hover effects**: Interactions subtiles

## 📋 Pages Spécialisées

### Page Kits
**Route**: `/kits`
- Catalogue des kits disponibles
- Filtres par catégorie
- Cartes produits détaillées
- Système de recherche

### Page Éligibilité  
**Route**: `/eligibilite`
- Critères d'éligibilité
- Formulaire de vérification
- Documentation requise
- Contact pour questions

### Page Comment ça marche
**Route**: `/comment-ca-marche`
- Processus détaillé
- FAQ
- Témoignages utilisateurs
- Support visuel

### Page Impact
**Route**: `/impact`
- Rapports d'activité
- Témoignages bénéficiaires
- Métriques sociales
- Objectifs futurs

### Page Contact
**Route**: `/contact`
- Formulaire de contact
- Informations pratiques
- Localisation points relais
- Heures d'ouverture

### Page Dashboard
**Route**: `/dashboard`
- Profil utilisateur
- Historique des commandes
- Kits réservés
- Notifications

## 🎨 Design Patterns

### Sections Standard
```tsx
<section className="py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold">Titre Section</h2>
      <p className="text-gray-600 mt-4">Description</p>
    </div>
    {/* Contenu de la section */}
  </div>
</section>
```

### Grilles Responsives
```tsx
{/* 4 colonnes desktop, 2 tablette, 1 mobile */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  {items.map((item) => (
    <div key={item.id}>
      {/* Contenu item */}
    </div>
  ))}
</div>
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: `grid-cols-1`
- **Tablette**: `md:grid-cols-2` 
- **Desktop**: `lg:grid-cols-4`

### Typographie Responsive
- **H1**: `text-3xl md:text-4xl lg:text-6xl`
- **H2**: `text-2xl md:text-3xl`
- **Body**: `text-base md:text-lg`

## 🔧 Optimisations

### Performance
- **Lazy loading**: Images et sections lourdes
- **Code splitting**: Composants par route
- **Prefetch**: Liens de navigation
- **Image optimization**: Next.js Image component

### SEO
- **Métadonnées spécifiques**: Chaque page optimisée
- **Schema.org**: Données structurées
- **Sitemap**: Génération automatique
- **Performance**: Core Web Vitals

## 🎯 Métriques UX

### Objectifs
- **Time to Interactive**: < 3 secondes
- **First Contentful Paint**: < 1 seconde  
- **Cumulative Layout Shift**: < 0.1
- **Accessibility Score**: > 90

### Outils de Mesure
- **Google PageSpeed Insights**
- **Lighthouse CI**
- **Web Vitals Extension**
- **Google Analytics**

---

*Cette documentation détaille l'architecture des pages et sections. Pour l'implémentation des composants spécifiques, consultez la documentation des composants UI.*