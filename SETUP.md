# Guide de démarrage - Visualiser le design

Ce guide vous explique comment lancer le projet et visualiser le design system complet.

## 🚀 Installation rapide

### 1. Installer les dépendances

```bash
npm install
```

Ou si vous n'avez pas encore de `package.json`, installez les dépendances manuellement :

```bash
npm install next@latest react@latest react-dom@latest
npm install @radix-ui/react-slot @radix-ui/react-select @radix-ui/react-dialog
npm install class-variance-authority clsx tailwind-merge lucide-react
npm install -D typescript @types/node @types/react @types/react-dom tailwindcss postcss autoprefixer
```

### 2. Initialiser Tailwind CSS (si nécessaire)

```bash
npx tailwindcss init -p
```

Assurez-vous que votre `tailwind.config.js` contient bien tous les tokens du design system.

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Le projet sera accessible sur : **http://localhost:3000**

## 📄 Pages disponibles

### Page de démonstration (recommandé pour commencer)
**URL :** http://localhost:3000/demo

Cette page regroupe tous les composants et aperçus des pages principales en un seul endroit.

### Page d'accueil
**URL :** http://localhost:3000

Page d'accueil complète avec :
- Section héro
- Catégories de produits
- Fonctionnement en 3 étapes
- Avantages clients et créateurs
- Appel à l'action

### Page produit
**URL :** http://localhost:3000/produit/t-shirt-personnalise

Page produit avec :
- Zone image
- Informations produit
- Prix et description
- Bouton personnalisation
- Indicateurs de confiance

### Exemples de composants
**URL :** http://localhost:3000/components/ui/examples

Tous les composants UI avec exemples d'utilisation.

## 🎨 Visualiser le design system

### Option 1 : Page de démonstration (recommandé)
Accédez à `/demo` pour voir tous les composants et pages en un seul endroit.

### Option 2 : Navigation entre les pages
- `/` - Page d'accueil
- `/produit/t-shirt-personnalise` - Page produit
- `/demo` - Démonstration complète

### Option 3 : Composants individuels
Tous les composants sont dans `components/ui/` :
- `button.tsx` - Boutons
- `input.tsx` - Champs de saisie
- `card.tsx` - Cartes
- `badge.tsx` - Badges
- `dialog.tsx` - Modales
- `select.tsx` - Sélecteurs
- `textarea.tsx` - Zones de texte

## 🔧 Configuration requise

### Fichiers essentiels

Assurez-vous d'avoir ces fichiers :

```
app/
  ├── layout.tsx          ✅ Layout principal
  ├── page.tsx           ✅ Page d'accueil
  ├── globals.css        ✅ Styles globaux
  └── produit/
      └── [slug]/
          └── page.tsx   ✅ Page produit

components/
  ├── Header.tsx         ✅ En-tête
  ├── Footer.tsx         ✅ Pied de page
  ├── TrustIndicators.tsx ✅ Indicateurs
  └── ui/                ✅ Composants UI

tailwind.config.js       ✅ Configuration Tailwind
tsconfig.json            ✅ Configuration TypeScript
```

## 🐛 Résolution de problèmes

### Erreur "Module not found"
Vérifiez que toutes les dépendances sont installées :
```bash
npm install
```

### Erreur Tailwind
Vérifiez que `tailwind.config.js` contient bien les chemins :
```js
content: [
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
]
```

### Styles non appliqués
Vérifiez que `app/globals.css` contient :
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 📱 Tester le responsive

Le design est responsive. Pour tester :
1. Ouvrez les outils de développement (F12)
2. Activez le mode responsive
3. Testez différentes tailles d'écran

Breakpoints :
- Mobile : < 640px
- Tablette : 640px - 1024px
- Desktop : > 1024px

## 🎯 Prochaines étapes

1. **Voir la démo complète** : `/demo`
2. **Explorer les pages** : `/` et `/produit/t-shirt-personnalise`
3. **Personnaliser** : Modifiez les composants selon vos besoins
4. **Ajouter du contenu** : Remplacez les données exemple par vos vraies données

## 💡 Astuce

Pour voir rapidement tous les composants, commencez par la page `/demo` qui regroupe tout en un seul endroit.
