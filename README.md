# Design System - Plateforme de Personnalisation

Design system monochrome complet pour une plateforme de personnalisation de produits en ligne.

## 🎨 Caractéristiques

- **Palette monochrome** : Noir, Blanc, Gris uniquement
- **Style moderne et professionnel** : Inspiré des outils SaaS et e-commerce haut de gamme
- **Entièrement en français** : Documentation et exemples en français
- **Prêt à l'emploi** : Fichiers CSS directement exploitables
- **Accessible** : Respect des standards d'accessibilité web

## 📁 Structure des Fichiers

```
.
├── design-tokens.css    # Variables CSS (couleurs, typographie, espacements)
├── base.css             # Styles de base et reset
├── components.css       # Composants (boutons, cartes, formulaires)
├── utilities.css        # Classes utilitaires
├── DESIGN-SYSTEM.md     # Documentation complète
├── example.html         # Page d'exemple interactive
└── README.md           # Ce fichier
```

## 🚀 Démarrage Rapide

### 1. Inclure les fichiers CSS

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ma Plateforme</title>
  
  <!-- Design System -->
  <link rel="stylesheet" href="design-tokens.css">
  <link rel="stylesheet" href="base.css">
  <link rel="stylesheet" href="components.css">
  <link rel="stylesheet" href="utilities.css">
</head>
<body>
  <!-- Votre contenu -->
</body>
</html>
```

### 2. Utiliser les composants

```html
<!-- Bouton -->
<button class="btn btn-primary">Commander</button>

<!-- Carte -->
<div class="card">
  <div class="card-body">
    <h4>Titre</h4>
    <p>Contenu</p>
  </div>
</div>

<!-- Formulaire -->
<div class="form-group">
  <label for="email" class="form-label">Email</label>
  <input type="email" id="email" class="form-input">
</div>
```

### 3. Utiliser les variables CSS

```css
.mon-composant {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  padding: var(--spacing-6);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
}
```

## 📖 Documentation Complète

Consultez [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) pour la documentation complète incluant :

- Palette de couleurs détaillée
- Système typographique
- Règles d'espacement
- Styles de composants
- Règles UX (hover, focus, transitions)
- Bonnes pratiques

## 🎯 Exemple Visuel

Ouvrez `example.html` dans votre navigateur pour voir tous les composants en action.

## 🎨 Palette de Couleurs

### Couleurs Principales

- **Noir** : `#000000` - Actions principales, texte
- **Blanc** : `#FFFFFF` - Arrière-plans
- **Gris** : Échelle complète de `#1F1F1F` à `#FAFAFA`

Toutes les couleurs sont disponibles via des variables CSS.

## 🔧 Personnalisation

Le design system utilise des variables CSS, vous pouvez facilement les surcharger :

```css
:root {
  --color-primary: #000000; /* Votre couleur primaire */
  --spacing-4: 1.5rem;      /* Vos espacements */
}
```

## 📱 Responsive

Le design system est responsive par défaut avec des breakpoints définis :

- **xs** : 0px (Mobile)
- **sm** : 640px (Mobile large)
- **md** : 768px (Tablette)
- **lg** : 1024px (Desktop)
- **xl** : 1280px (Desktop large)
- **2xl** : 1536px (Desktop très large)

## ♿ Accessibilité

- Contraste minimum 4.5:1 pour le texte
- États focus visibles avec `:focus-visible`
- Labels explicites pour tous les champs
- Support clavier complet

## 📝 Licence

Ce design system est fourni tel quel pour utilisation dans votre projet.

## 🤝 Contribution

Pour modifier le design system :

1. Modifiez les fichiers CSS correspondants
2. Mettez à jour `DESIGN-SYSTEM.md` si nécessaire
3. Testez avec `example.html`
4. Vérifiez l'accessibilité

---

**Version** : 1.0.0
