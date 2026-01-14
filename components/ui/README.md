# Bibliothèque de Composants UI

Bibliothèque complète de composants UI réutilisables pour la plateforme de personnalisation. Tous les composants sont basés sur **shadcn/ui** et **Tailwind CSS**, avec un design monochrome (noir, blanc, gris).

## 📦 Installation des dépendances

```bash
# Dépendances principales
npm install @radix-ui/react-slot
npm install @radix-ui/react-select
npm install @radix-ui/react-dialog
npm install class-variance-authority
npm install clsx tailwind-merge
npm install lucide-react
```

## 🎨 Composants disponibles

### 1. Button

Bouton avec plusieurs variantes et tailles.

**Variantes :**
- `default` : Bouton principal (noir)
- `secondary` : Bouton secondaire (contour)
- `outline` : Bouton avec bordure
- `danger` : Bouton danger (gris foncé)
- `ghost` : Bouton transparent

**Tailles :**
- `default` : Taille standard
- `sm` : Petit
- `lg` : Grand
- `icon` : Carré pour icônes

**Exemple :**
```tsx
import { Button } from '@/components/ui/button'

<Button>Cliquer</Button>
<Button variant="secondary">Secondaire</Button>
<Button variant="outline">Contour</Button>
<Button variant="danger">Supprimer</Button>
<Button size="sm">Petit</Button>
```

---

### 2. Input

Champ de saisie texte avec états hover, focus et disabled.

**Caractéristiques :**
- Focus visible avec ring noir
- Hover avec bordure plus foncée
- Placeholder en gris
- États disabled

**Exemple :**
```tsx
import { Input } from '@/components/ui/input'

<Input type="email" placeholder="exemple@email.com" />
<Input type="password" placeholder="••••••••" />
<Input disabled placeholder="Désactivé" />
```

---

### 3. Textarea

Zone de texte multi-lignes.

**Caractéristiques :**
- Hauteur minimale de 120px
- Redimensionnable verticalement
- Mêmes états que Input

**Exemple :**
```tsx
import { Textarea } from '@/components/ui/textarea'

<Textarea placeholder="Votre message..." rows={5} />
```

---

### 4. Select

Sélecteur déroulant basé sur Radix UI.

**Composants :**
- `Select` : Racine
- `SelectTrigger` : Déclencheur
- `SelectValue` : Valeur affichée
- `SelectContent` : Contenu du menu
- `SelectItem` : Option
- `SelectLabel` : Label de groupe
- `SelectSeparator` : Séparateur

**Exemple :**
```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Sélectionnez..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

---

### 5. Dialog / Modal

Modale accessible avec overlay.

**Composants :**
- `Dialog` : Racine
- `DialogTrigger` : Déclencheur
- `DialogContent` : Contenu de la modale
- `DialogHeader` : En-tête
- `DialogTitle` : Titre
- `DialogDescription` : Description
- `DialogFooter` : Pied de page
- `DialogClose` : Bouton de fermeture

**Exemple :**
```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

<Dialog>
  <DialogTrigger asChild>
    <Button>Ouvrir</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirmer</DialogTitle>
      <DialogDescription>
        Êtes-vous sûr ?
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="secondary">Annuler</Button>
      <Button>Confirmer</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

---

### 6. Badge

Badge pour afficher des statuts ou labels.

**Variantes :**
- `default` : Noir
- `secondary` : Gris clair
- `outline` : Contour
- `success` : Gris foncé (succès)
- `warning` : Gris moyen (avertissement)
- `danger` : Gris très foncé (danger)
- `info` : Gris (information)

**Exemple :**
```tsx
import { Badge } from '@/components/ui/badge'

<Badge>Nouveau</Badge>
<Badge variant="success">En stock</Badge>
<Badge variant="danger">Rupture</Badge>
<Badge variant="outline">Optionnel</Badge>
```

---

### 7. Card

Cartes pour afficher du contenu structuré.

**Composants :**
- `Card` : Carte standard
- `CardHeader` : En-tête
- `CardTitle` : Titre
- `CardDescription` : Description
- `CardContent` : Contenu
- `CardFooter` : Pied de page
- `CardProduct` : Variante produit (avec hover)
- `CardDashboard` : Variante tableau de bord

**Exemple - Carte standard :**
```tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

<Card>
  <CardHeader>
    <CardTitle>Titre</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Contenu</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

**Exemple - Carte produit :**
```tsx
import { CardProduct } from '@/components/ui/card'

<CardProduct interactive>
  <div className="aspect-square bg-gray-100" />
  <CardHeader>
    <CardTitle>Produit</CardTitle>
  </CardHeader>
  <CardContent>
    <p className="font-semibold">29,99 €</p>
  </CardContent>
</CardProduct>
```

**Exemple - Carte tableau de bord :**
```tsx
import { CardDashboard } from '@/components/ui/card'

<CardDashboard>
  <h3 className="text-lg font-semibold">Statistique</h3>
  <p className="text-3xl font-bold">127</p>
</CardDashboard>
```

---

## 🎯 Caractéristiques communes

Tous les composants partagent :

- ✅ **Design monochrome** : Noir, blanc, gris uniquement
- ✅ **États hover** : Transitions visibles (200ms)
- ✅ **États focus** : Ring noir visible pour l'accessibilité
- ✅ **États disabled** : Opacité réduite, cursor not-allowed
- ✅ **Accessibilité** : ARIA labels, navigation clavier
- ✅ **Transitions** : Animations sobres (150-200ms)
- ✅ **Responsive** : Adapté mobile et desktop

## 🔧 Personnalisation

Tous les composants acceptent la prop `className` pour personnalisation :

```tsx
<Button className="w-full">Pleine largeur</Button>
<Input className="max-w-md" />
<Card className="shadow-lg" />
```

## 📚 Exemples complets

Consultez `components/ui/examples.tsx` pour des exemples d'utilisation de tous les composants.

## 🚀 Utilisation dans Next.js

```tsx
'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function MyComponent() {
  return (
    <div>
      <Input placeholder="Email" />
      <Button>Envoyer</Button>
    </div>
  )
}
```

## 📝 Notes

- Tous les composants utilisent `forwardRef` pour la compatibilité avec les refs
- Les composants Radix UI sont entièrement accessibles
- Les transitions sont optimisées pour les performances
- Le design respecte le design system monochrome
