# Layout Next.js - Plateforme de Personnalisation

Layout global pour application Next.js (App Router) avec Header et Footer.

## Structure des fichiers

```
app/
  ├── layout.tsx          # Layout principal
  └── globals.css         # Styles globaux Tailwind

components/
  ├── Header.tsx          # En-tête avec navigation
  ├── Footer.tsx          # Pied de page
  └── ui/
      └── button.tsx     # Composant Button shadcn/ui

lib/
  └── utils.ts           # Utilitaires (cn function)
```

## Installation des dépendances

```bash
npm install next react react-dom
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react
npm install -D @types/node @types/react @types/react-dom typescript tailwindcss postcss autoprefixer
```

## Configuration requise

### 1. Tailwind CSS

Le fichier `tailwind.config.js` doit inclure les chemins Next.js :

```js
content: [
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
]
```

### 2. TypeScript

Le fichier `tsconfig.json` doit configurer les alias de chemins :

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### 3. Next.js Config

Créer `next.config.js` si nécessaire :

```js
/** @type {import('next').NextConfig} */
const nextConfig = {}

module.exports = nextConfig
```

## Utilisation

### Layout principal

Le `layout.tsx` inclut automatiquement le Header et Footer :

```tsx
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

### Personnalisation

#### Header

- **Logo** : Modifier le texte "Personnalisez" dans `components/Header.tsx`
- **Navigation** : Modifier le tableau `navigation`
- **Actions** : Modifier les liens de connexion/inscription

#### Footer

- **Liens** : Modifier les objets dans `footerNavigation`
- **Contact** : Modifier les informations de contact
- **Horaires** : Modifier les horaires d'ouverture

## Caractéristiques

✅ **Design monochrome** : Noir, blanc, gris uniquement  
✅ **Responsive** : Menu mobile avec hamburger  
✅ **Accessible** : ARIA labels, focus visible  
✅ **shadcn/ui** : Composants Button intégrés  
✅ **Tailwind CSS** : Utilisation des tokens du design system  
✅ **Contenu français** : Tous les textes en français  

## Composants shadcn/ui utilisés

- **Button** : Variantes default, secondary, ghost, danger

Pour ajouter d'autres composants shadcn/ui :

```bash
npx shadcn-ui@latest add [component-name]
```

## Responsive

- **Mobile** : Menu hamburger, navigation verticale
- **Desktop** : Navigation horizontale, actions visibles

Breakpoints utilisés :
- `md:` : 768px et plus (desktop)
