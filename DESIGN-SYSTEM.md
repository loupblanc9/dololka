# Design System - Plateforme de Personnalisation

## Vue d'ensemble

Design system monochrome (noir, blanc, gris) pour une plateforme de personnalisation de produits en ligne. Style moderne, sobre et professionnel inspiré des outils SaaS et e-commerce haut de gamme.

---

## 1. Palette de Couleurs

### Couleurs de Base

| Nom | Code Hex | Usage |
|-----|----------|-------|
| **Noir** | `#000000` | Texte principal, boutons primaires, accents |
| **Noir 90%** | `#1A1A1A` | Variante noir |
| **Noir 80%** | `#333333` | Variante noir |
| **Noir 70%** | `#4D4D4D` | Variante noir |
| **Blanc** | `#FFFFFF` | Arrière-plans, surfaces |
| **Blanc 95%** | `#F2F2F2` | Arrière-plans alternatifs |
| **Blanc 90%** | `#E6E6E6` | Arrière-plans alternatifs |

### Échelle de Gris

| Nom | Code Hex | Usage |
|-----|----------|-------|
| **Gris 900** | `#1F1F1F` | Texte très foncé |
| **Gris 800** | `#2D2D2D` | Texte foncé, bordures |
| **Gris 700** | `#404040` | Texte secondaire |
| **Gris 600** | `#525252` | Texte tertiaire |
| **Gris 500** | `#737373` | Texte désactivé, placeholders |
| **Gris 400** | `#A3A3A3` | Bordures, séparateurs |
| **Gris 300** | `#D4D4D4` | Bordures légères |
| **Gris 200** | `#E5E5E5` | Bordures très légères |
| **Gris 100** | `#F5F5F5` | Arrière-plans légers |
| **Gris 50** | `#FAFAFA` | Arrière-plans très légers |

### Couleurs Sémantiques

| Rôle | Couleur | Code Hex |
|------|---------|----------|
| **Primaire** | Noir | `#000000` |
| **Primaire Hover** | Gris 800 | `#2D2D2D` |
| **Primaire Active** | Gris 700 | `#404040` |
| **Secondaire** | Gris 600 | `#525252` |
| **Danger** | Gris 800 | `#2D2D2D` |
| **Success** | Gris 700 | `#404040` |
| **Warning** | Gris 600 | `#525252` |
| **Info** | Gris 500 | `#737373` |

### Variables CSS

Toutes les couleurs sont disponibles via des variables CSS dans `design-tokens.css` :

```css
--color-primary: var(--color-black);
--color-secondary: var(--color-gray-600);
--text-primary: var(--color-black);
--bg-primary: var(--color-white);
```

---

## 2. Système Typographique

### Familles de Polices

- **Primaire** : `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif`
- **Titres** : Même famille que primaire (cohérence visuelle)
- **Monospace** : `'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, monospace`

### Échelle Typographique

| Style | Taille | Poids | Hauteur de ligne | Usage |
|-------|--------|-------|------------------|-------|
| **H1** | 48px (3rem) | 700 | 1.25 | Titre principal page |
| **H2** | 36px (2.25rem) | 700 | 1.25 | Titre section |
| **H3** | 30px (1.875rem) | 600 | 1.25 | Titre sous-section |
| **H4** | 24px (1.5rem) | 600 | 1.5 | Titre carte |
| **H5** | 20px (1.25rem) | 600 | 1.5 | Titre formulaire |
| **H6** | 18px (1.125rem) | 600 | 1.5 | Titre petit |
| **Body Large** | 18px (1.125rem) | 400 | 1.75 | Texte important |
| **Body** | 16px (1rem) | 400 | 1.75 | Texte standard |
| **Body Small** | 14px (0.875rem) | 400 | 1.5 | Texte secondaire |
| **Caption** | 12px (0.75rem) | 400 | 1.5 | Légendes, métadonnées |
| **Label** | 14px (0.875rem) | 500 | 1.5 | Labels formulaires (UPPERCASE) |

### Poids de Police

- **Light** : 300
- **Normal** : 400
- **Medium** : 500
- **Semibold** : 600
- **Bold** : 700

### Exemple d'Utilisation

```html
<h1 class="text-5xl font-bold">Titre Principal</h1>
<h2 class="text-4xl font-bold">Titre Section</h2>
<p class="text-base">Texte standard</p>
<label class="text-sm font-medium uppercase">Label</label>
```

---

## 3. Espacements et Mise en Page

### Système d'Espacement (Base 4px)

| Nom | Valeur | Pixels | Usage |
|-----|--------|--------|-------|
| **0** | 0 | 0px | Pas d'espacement |
| **1** | 0.25rem | 4px | Espacement minimal |
| **2** | 0.5rem | 8px | Espacement petit |
| **3** | 0.75rem | 12px | Espacement compact |
| **4** | 1rem | 16px | Espacement standard |
| **5** | 1.25rem | 20px | Espacement moyen |
| **6** | 1.5rem | 24px | Espacement large |
| **8** | 2rem | 32px | Espacement très large |
| **10** | 2.5rem | 40px | Espacement section |
| **12** | 3rem | 48px | Espacement grande section |
| **16** | 4rem | 64px | Espacement page |
| **20** | 5rem | 80px | Espacement très grande section |
| **24** | 6rem | 96px | Espacement hero |
| **32** | 8rem | 128px | Espacement maximum |

### Container

- **Largeur max** : 1280px
- **Padding** : 16px (mobile), 24px (desktop)

### Grille

- **Colonnes** : 12
- **Gap** : 24px

### Breakpoints

| Nom | Taille | Usage |
|-----|--------|-------|
| **xs** | 0px | Mobile |
| **sm** | 640px | Mobile large |
| **md** | 768px | Tablette |
| **lg** | 1024px | Desktop |
| **xl** | 1280px | Desktop large |
| **2xl** | 1536px | Desktop très large |

---

## 4. Boutons

### Styles Disponibles

#### Bouton Primaire
- **Couleur** : Noir (`#000000`)
- **Texte** : Blanc
- **Usage** : Actions principales (commander, valider, payer)

```html
<button class="btn btn-primary">Commander</button>
```

#### Bouton Secondaire
- **Couleur** : Transparent avec bordure
- **Texte** : Noir
- **Usage** : Actions secondaires (annuler, retour)

```html
<button class="btn btn-secondary">Annuler</button>
```

#### Bouton Danger
- **Couleur** : Gris foncé (`#2D2D2D`)
- **Texte** : Blanc
- **Usage** : Actions destructives (supprimer, réinitialiser)

```html
<button class="btn btn-danger">Supprimer</button>
```

#### Bouton Ghost
- **Couleur** : Transparent
- **Texte** : Noir
- **Usage** : Actions discrètes

```html
<button class="btn btn-ghost">Voir plus</button>
```

### Tailles

- **Small** : `btn-sm` (padding réduit, texte 14px)
- **Default** : Taille standard
- **Large** : `btn-lg` (padding augmenté, texte 18px)
- **Full width** : `btn-full` (largeur 100%)

### États

- **Hover** : Transition de couleur (200ms)
- **Active** : Couleur plus foncée
- **Focus** : Outline 2px noir avec offset 2px
- **Disabled** : Opacité 50%, cursor not-allowed

---

## 5. Cartes

### Carte Standard

```html
<div class="card">
  <div class="card-header">
    <h3>Titre de la carte</h3>
  </div>
  <div class="card-body">
    <p>Contenu de la carte</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-primary">Action</button>
  </div>
</div>
```

### Carte Interactive (Cliquable)

```html
<div class="card card-interactive">
  <div class="card-body">
    <p>Contenu cliquable</p>
  </div>
</div>
```

### Carte Produit

```html
<div class="card card-product">
  <div class="card-image-container">
    <img src="..." alt="..." class="card-image">
    <span class="card-product-badge">Nouveau</span>
  </div>
  <div class="card-body">
    <h4>Nom du produit</h4>
    <p>Description</p>
  </div>
</div>
```

### Caractéristiques

- **Border** : 1px gris clair
- **Border-radius** : 12px
- **Shadow** : Ombre légère (hover : ombre moyenne)
- **Padding** : 24px
- **Hover** : Élévation +2px, ombre plus prononcée

---

## 6. Formulaires

### Structure de Base

```html
<div class="form-group">
  <label for="email" class="form-label form-label-required">
    Adresse email
  </label>
  <input 
    type="email" 
    id="email" 
    class="form-input" 
    placeholder="exemple@email.com"
  >
  <span class="form-help">Nous ne partagerons jamais votre email</span>
</div>
```

### Types de Champs

#### Input Standard
```html
<input type="text" class="form-input" placeholder="Texte">
```

#### Textarea
```html
<textarea class="form-textarea" placeholder="Message"></textarea>
```

#### Select
```html
<select class="form-select">
  <option>Option 1</option>
  <option>Option 2</option>
</select>
```

#### Checkbox
```html
<label class="form-checkbox-label">
  <input type="checkbox" class="form-checkbox">
  J'accepte les conditions
</label>
```

#### Radio
```html
<label class="form-radio-label">
  <input type="radio" name="option" class="form-radio">
  Option 1
</label>
```

### États

#### Normal
- Border : 1px gris moyen
- Background : Blanc

#### Hover
- Border : 1px gris foncé

#### Focus
- Border : 1px noir
- Box-shadow : 0 0 0 3px rgba(0, 0, 0, 0.1)

#### Error
- Border : 1px noir
- Background : Gris 50
- Message d'erreur affiché

#### Disabled
- Background : Gris 100
- Opacité : 60%
- Cursor : not-allowed

### Labels

- **Standard** : `form-label`
- **Requis** : `form-label-required` (ajoute *)
- **Optionnel** : `form-label-optional` (ajoute "optionnel")

### Messages

- **Aide** : `form-help` (texte gris)
- **Erreur** : `form-error` (texte noir, gras)
- **Succès** : `form-success` (texte gris, gras)

### Groupes de Champs

```html
<div class="form-row">
  <div class="form-group">
    <label class="form-label">Prénom</label>
    <input type="text" class="form-input">
  </div>
  <div class="form-group">
    <label class="form-label">Nom</label>
    <input type="text" class="form-input">
  </div>
</div>
```

---

## 7. Règles UX (Hover, Focus, Transitions)

### Transitions

| Type | Durée | Courbe | Usage |
|------|-------|--------|-------|
| **Fast** | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Micro-interactions |
| **Base** | 200ms | cubic-bezier(0.4, 0.2, 1) | Standard |
| **Slow** | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Animations visibles |
| **Slower** | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Transitions complexes |

### États Hover

#### Boutons
- **Transition** : Couleurs (200ms)
- **Effet** : Couleur de fond plus foncée

#### Cartes
- **Transition** : All (200ms)
- **Effet** : Élévation +2px, ombre plus prononcée

#### Liens
- **Transition** : Couleur (200ms)
- **Effet** : Couleur gris foncé

#### Inputs
- **Transition** : Border-color (200ms)
- **Effet** : Border plus foncée

### États Focus

#### Règle Générale
- **Outline** : 2px noir
- **Offset** : 2px
- **Utilisation** : `:focus-visible` (clavier uniquement)

#### Inputs/Textareas/Selects
- **Border** : 1px noir
- **Box-shadow** : 0 0 0 3px rgba(0, 0, 0, 0.1)

#### Boutons
- **Outline** : 2px noir avec offset 2px

### États Active

- **Transition** : Couleur (200ms)
- **Effet** : Couleur plus foncée que hover
- **Utilisation** : Feedback tactile lors du clic

### États Disabled

- **Opacité** : 50-60%
- **Cursor** : not-allowed
- **Pointer-events** : none

### Animations

#### Skeleton Loading
```css
.skeleton {
  background: linear-gradient(90deg, ...);
  animation: skeleton-loading 1.5s ease-in-out infinite;
}
```

#### Spinner
```css
.spinner {
  animation: spinner-rotate 0.6s linear infinite;
}
```

---

## 8. Ombres

| Nom | Valeur | Usage |
|-----|--------|-------|
| **xs** | `0 1px 2px 0 rgba(0, 0, 0, 0.05)` | Éléments subtils |
| **sm** | `0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)` | Cartes par défaut |
| **base** | `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)` | Éléments surélevés |
| **md** | `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)` | Cartes hover |
| **lg** | `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)` | Modales |
| **xl** | `0 25px 50px -12px rgba(0, 0, 0, 0.25)` | Overlays |
| **2xl** | `0 30px 60px -12px rgba(0, 0, 0, 0.3)` | Éléments flottants |

---

## 9. Bordures

### Largeurs

- **Thin** : 1px
- **Medium** : 2px
- **Thick** : 3px

### Rayons

| Nom | Valeur | Usage |
|-----|--------|-------|
| **none** | 0 | Pas d'arrondi |
| **sm** | 4px | Petits éléments |
| **base** | 6px | Standard |
| **md** | 8px | Boutons, inputs |
| **lg** | 12px | Cartes |
| **xl** | 16px | Grandes cartes |
| **2xl** | 24px | Sections |
| **full** | 9999px | Pills, badges |

---

## 10. Z-Index

| Nom | Valeur | Usage |
|-----|--------|-------|
| **base** | 0 | Éléments de base |
| **dropdown** | 1000 | Menus déroulants |
| **sticky** | 1020 | Éléments sticky |
| **fixed** | 1030 | Headers/footers fixes |
| **modal-backdrop** | 1040 | Arrière-plan modale |
| **modal** | 1050 | Modales |
| **popover** | 1060 | Popovers |
| **tooltip** | 1070 | Tooltips |

---

## 11. Utilisation

### Import des Fichiers

```html
<link rel="stylesheet" href="design-tokens.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="utilities.css">
```

### Ordre d'Import Recommandé

1. `design-tokens.css` (variables)
2. `components.css` (composants)
3. `utilities.css` (utilitaires)
4. Vos styles personnalisés

### Exemple de Page Complète

Voir `example.html` pour un exemple complet d'utilisation.

---

## 12. Bonnes Pratiques

### Accessibilité

- Toujours utiliser `:focus-visible` pour les états focus
- Contraste minimum 4.5:1 pour le texte
- Labels explicites pour tous les champs
- Messages d'erreur clairs et visibles

### Performance

- Utiliser les transitions CSS (pas JavaScript)
- Éviter les animations sur les éléments non visibles
- Optimiser les ombres (éviter trop d'ombres complexes)

### Cohérence

- Respecter l'échelle d'espacement (multiples de 4px)
- Utiliser les variables CSS pour les couleurs
- Suivre les tailles de police définies
- Maintenir les ratios d'espacement

---

## 13. Checklist de Conception

Avant de créer un nouveau composant :

- [ ] Utilise les variables CSS du design system
- [ ] Respecte l'échelle d'espacement (4px)
- [ ] Inclut les états hover, focus, active, disabled
- [ ] Ajoute les transitions appropriées (200ms standard)
- [ ] Teste l'accessibilité (contraste, focus visible)
- [ ] Vérifie la cohérence avec les composants existants
- [ ] Documente l'utilisation dans ce fichier

---

**Version** : 1.0.0  
**Dernière mise à jour** : 2024
