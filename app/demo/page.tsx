/**
 * PAGE DE DÉMONSTRATION - DESIGN SYSTEM
 * 
 * Cette page permet de visualiser tous les composants et pages
 * du design system en un seul endroit.
 */

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardProduct,
  CardDashboard,
} from '@/components/ui/card'
import TrustIndicators from '@/components/TrustIndicators'
import { 
  ArrowRight, 
  Package,
  Shirt,
  CheckCircle2
} from 'lucide-react'

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-container px-4 py-12 sm:px-6 lg:px-8">
        {/* En-tête de la page de démo */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-black">
            Design System - Démonstration
          </h1>
          <p className="text-lg text-gray-600">
            Visualisation de tous les composants et pages de la plateforme
          </p>
        </div>

        {/* Navigation rapide */}
        <div className="mb-12 rounded-lg border border-gray-200 bg-gray-50 p-6">
          <h2 className="mb-4 text-xl font-semibold text-black">
            Navigation rapide
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" asChild>
              <Link href="/">Page d'accueil</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/produit/t-shirt-personnalise">Page produit</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/components/ui/examples">Exemples composants</Link>
            </Button>
          </div>
        </div>

        {/* Section : Composants UI */}
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-bold text-black">
            Composants UI
          </h2>

          {/* Boutons */}
          <div className="mb-12">
            <h3 className="mb-4 text-lg font-semibold text-black">Boutons</h3>
            <div className="flex flex-wrap gap-4">
              <Button>Principal</Button>
              <Button variant="secondary">Secondaire</Button>
              <Button variant="outline">Contour</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="ghost">Ghost</Button>
              <Button size="sm">Petit</Button>
              <Button size="lg">Grand</Button>
              <Button disabled>Désactivé</Button>
            </div>
          </div>

          {/* Badges */}
          <div className="mb-12">
            <h3 className="mb-4 text-lg font-semibold text-black">Badges</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Par défaut</Badge>
              <Badge variant="secondary">Secondaire</Badge>
              <Badge variant="outline">Contour</Badge>
              <Badge variant="success">Succès</Badge>
              <Badge variant="warning">Avertissement</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Information</Badge>
            </div>
          </div>

          {/* Formulaires */}
          <div className="mb-12">
            <h3 className="mb-4 text-lg font-semibold text-black">Formulaires</h3>
            <div className="max-w-md space-y-4">
              <div>
                <label htmlFor="demo-email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <Input id="demo-email" type="email" placeholder="exemple@email.com" />
              </div>
              <div>
                <label htmlFor="demo-select" className="mb-2 block text-sm font-medium">
                  Sélection
                </label>
                <Select>
                  <SelectTrigger id="demo-select">
                    <SelectValue placeholder="Choisissez une option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="option1">Option 1</SelectItem>
                    <SelectItem value="option2">Option 2</SelectItem>
                    <SelectItem value="option3">Option 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label htmlFor="demo-textarea" className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <Textarea id="demo-textarea" placeholder="Votre message..." rows={4} />
              </div>
            </div>
          </div>

          {/* Modale */}
          <div className="mb-12">
            <h3 className="mb-4 text-lg font-semibold text-black">Modale / Dialog</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Ouvrir la modale</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirmer l'action</DialogTitle>
                  <DialogDescription>
                    Êtes-vous sûr de vouloir continuer ? Cette action est irréversible.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="secondary">Annuler</Button>
                  <Button>Confirmer</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </section>

        {/* Section : Cartes */}
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-bold text-black">Cartes</h2>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Carte standard */}
            <Card>
              <CardHeader>
                <CardTitle>Carte Standard</CardTitle>
                <CardDescription>
                  Description de la carte avec du contenu informatif.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Contenu de la carte. Vous pouvez y mettre n'importe quel contenu.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">Action</Button>
              </CardFooter>
            </Card>

            {/* Carte produit */}
            <CardProduct interactive>
              <div className="aspect-square w-full bg-gray-100 flex items-center justify-center">
                <Package className="h-16 w-16 text-gray-400" />
              </div>
              <CardHeader>
                <CardTitle>T-Shirt Personnalisé</CardTitle>
                <CardDescription>En coton bio</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">29,99 €</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="sm">Ajouter au panier</Button>
              </CardFooter>
            </CardProduct>

            {/* Carte tableau de bord */}
            <CardDashboard>
              <h3 className="mb-2 text-lg font-semibold">Commandes</h3>
              <p className="text-3xl font-bold">127</p>
              <p className="mt-2 text-sm text-gray-600">+12% ce mois</p>
            </CardDashboard>
          </div>
        </section>

        {/* Section : Indicateurs de confiance */}
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-bold text-black">
            Indicateurs de confiance
          </h2>
          <TrustIndicators />
        </section>

        {/* Section : Aperçu page d'accueil */}
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-bold text-black">
            Aperçu - Section Héro (Page d'accueil)
          </h2>
          <div className="rounded-lg border border-gray-200 bg-white p-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-6">
                Personnalisation professionnelle
              </Badge>
              <h1 className="mb-6 text-4xl font-bold tracking-tight text-black sm:text-5xl">
                Personnalisez vos produits selon vos envies
              </h1>
              <p className="mb-8 text-lg text-gray-600 sm:text-xl">
                Textile, accessoires, objets ou véhicules. Créez des produits uniques 
                avec notre plateforme de personnalisation en ligne.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button size="lg">
                  Découvrir le catalogue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg">
                  Comment ça marche
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Section : Aperçu page produit */}
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-bold text-black">
            Aperçu - Page Produit
          </h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Zone image */}
            <div className="space-y-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                <div className="flex h-full w-full items-center justify-center">
                  <Package className="h-24 w-24 text-gray-300" />
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Badge variant="success">En stock</Badge>
              </div>
            </div>

            {/* Informations */}
            <div className="space-y-6">
              <div>
                <Badge variant="outline" className="mb-4">Textile</Badge>
                <h1 className="text-3xl font-bold text-black">
                  T-Shirt Personnalisé
                </h1>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-black">24,99 €</span>
                <span className="text-sm text-gray-600">TTC</span>
              </div>
              <div>
                <h2 className="mb-2 text-lg font-semibold text-black">
                  Description
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  T-shirt en coton bio de qualité supérieure, idéal pour la personnalisation. 
                  Matière douce et résistante, disponible en plusieurs couleurs.
                </p>
              </div>
              <TrustIndicators />
              <Button size="lg" className="w-full sm:w-auto">
                Personnaliser le produit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Section : Palette de couleurs */}
        <section className="mb-16">
          <h2 className="mb-8 text-2xl font-bold text-black">
            Palette de couleurs
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-2 h-24 w-full rounded-lg bg-black"></div>
              <p className="text-sm font-medium">Noir</p>
              <p className="text-xs text-gray-600">#000000</p>
            </div>
            <div>
              <div className="mb-2 h-24 w-full rounded-lg border border-gray-200 bg-white"></div>
              <p className="text-sm font-medium">Blanc</p>
              <p className="text-xs text-gray-600">#FFFFFF</p>
            </div>
            <div>
              <div className="mb-2 h-24 w-full rounded-lg bg-gray-700"></div>
              <p className="text-sm font-medium">Gris 700</p>
              <p className="text-xs text-gray-600">#404040</p>
            </div>
            <div>
              <div className="mb-2 h-24 w-full rounded-lg bg-gray-300"></div>
              <p className="text-sm font-medium">Gris 300</p>
              <p className="text-xs text-gray-600">#D4D4D4</p>
            </div>
          </div>
        </section>

        {/* Lien vers la page d'accueil complète */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center">
          <h3 className="mb-4 text-lg font-semibold text-black">
            Voir les pages complètes
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild>
              <Link href="/">
                Page d'accueil complète
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/produit/t-shirt-personnalise">
                Page produit complète
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
