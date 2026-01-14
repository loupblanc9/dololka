/**
 * EXEMPLES D'UTILISATION DES COMPOSANTS UI
 * 
 * Ce fichier montre comment utiliser chaque composant de la bibliothèque.
 * Ne pas importer ce fichier en production.
 */

'use client'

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

export function ComponentExamples() {
  return (
    <div className="container mx-auto space-y-12 p-8">
      <section>
        <h2 className="mb-4 text-2xl font-bold">Boutons</h2>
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
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Champs de saisie</h2>
        <div className="max-w-md space-y-4">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="exemple@email.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium">
              Mot de passe
            </label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label htmlFor="disabled" className="mb-2 block text-sm font-medium">
              Champ désactivé
            </label>
            <Input
              id="disabled"
              type="text"
              placeholder="Non modifiable"
              disabled
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Zone de texte</h2>
        <div className="max-w-md">
          <label htmlFor="message" className="mb-2 block text-sm font-medium">
            Message
          </label>
          <Textarea
            id="message"
            placeholder="Votre message ici..."
            rows={5}
          />
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Sélecteur</h2>
        <div className="max-w-md">
          <label htmlFor="size" className="mb-2 block text-sm font-medium">
            Taille
          </label>
          <Select>
            <SelectTrigger id="size">
              <SelectValue placeholder="Sélectionnez une taille" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="xs">XS</SelectItem>
              <SelectItem value="s">S</SelectItem>
              <SelectItem value="m">M</SelectItem>
              <SelectItem value="l">L</SelectItem>
              <SelectItem value="xl">XL</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Modale / Dialog</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Ouvrir la modale</Button>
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
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Badges</h2>
        <div className="flex flex-wrap gap-2">
          <Badge>Par défaut</Badge>
          <Badge variant="secondary">Secondaire</Badge>
          <Badge variant="outline">Contour</Badge>
          <Badge variant="success">Succès</Badge>
          <Badge variant="warning">Avertissement</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Information</Badge>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Cartes</h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
              <Button variant="outline">Action</Button>
            </CardFooter>
          </Card>

          {/* Carte produit */}
          <CardProduct interactive>
            <div className="aspect-square w-full bg-gray-100" />
            <CardHeader>
              <CardTitle>T-Shirt Personnalisé</CardTitle>
              <CardDescription>En coton bio</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">29,99 €</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Ajouter au panier</Button>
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
    </div>
  )
}
