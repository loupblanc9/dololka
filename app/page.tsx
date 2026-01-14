import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Shirt, 
  Watch, 
  Package, 
  Car, 
  CheckCircle2, 
  Users, 
  Sparkles,
  ArrowRight
} from 'lucide-react'

export default function HomePage() {
  const categories = [
    {
      name: 'Textile',
      description: 'T-shirts, sweats, casquettes et vêtements personnalisés',
      icon: Shirt,
      href: '/catalogue/textile',
    },
    {
      name: 'Accessoires',
      description: 'Sacs, montres, bijoux et accessoires de mode',
      icon: Watch,
      href: '/catalogue/accessoires',
    },
    {
      name: 'Objets',
      description: 'Mugs, carnets, gadgets et objets du quotidien',
      icon: Package,
      href: '/catalogue/objets',
    },
    {
      name: 'Véhicules',
      description: 'Personnalisation de voitures, motos et vélos',
      icon: Car,
      href: '/catalogue/vehicules',
    },
  ]

  const steps = [
    {
      number: '01',
      title: 'Choisissez votre produit',
      description: 'Parcourez notre catalogue et sélectionnez le produit que vous souhaitez personnaliser.',
    },
    {
      number: '02',
      title: 'Personnalisez votre design',
      description: 'Utilisez notre outil en ligne pour créer votre design ou téléchargez votre fichier.',
    },
    {
      number: '03',
      title: 'Recevez votre commande',
      description: 'Nous fabriquons et expédions votre produit personnalisé sous 5 à 7 jours ouvrés.',
    },
  ]

  const clientBenefits = [
    {
      icon: CheckCircle2,
      title: 'Qualité professionnelle',
      description: 'Produits de qualité supérieure avec finitions soignées.',
    },
    {
      icon: CheckCircle2,
      title: 'Livraison rapide',
      description: 'Délais de fabrication optimisés pour une réception rapide.',
    },
    {
      icon: CheckCircle2,
      title: 'Support dédié',
      description: 'Équipe disponible pour vous accompagner dans votre projet.',
    },
  ]

  const creatorBenefits = [
    {
      icon: Users,
      title: 'Plateforme créative',
      description: 'Outil de personnalisation intuitif pour donner vie à vos idées.',
    },
    {
      icon: Sparkles,
      title: 'Aucun minimum',
      description: 'Commandez une seule pièce ou des séries, sans contrainte de quantité.',
    },
    {
      icon: Package,
      title: 'Fabrication sur mesure',
      description: 'Chaque produit est fabriqué selon vos spécifications exactes.',
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      {/* Section Héro */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-container px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-6">
              Personnalisation professionnelle
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-black sm:text-5xl lg:text-6xl">
              Personnalisez vos produits selon vos envies
            </h1>
            <p className="mb-8 text-lg text-gray-600 sm:text-xl">
              Textile, accessoires, objets ou véhicules. Créez des produits uniques 
              avec notre plateforme de personnalisation en ligne. Qualité professionnelle, 
              livraison rapide.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg">
                <Link href="/catalogue">
                  Découvrir le catalogue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/comment-ca-marche">Comment ça marche</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Catégories de produits */}
      <section className="border-b border-gray-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">
              Nos catégories de produits
            </h2>
            <p className="mb-12 text-lg text-gray-600">
              Choisissez parmi notre sélection de produits personnalisables
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Link key={category.name} href={category.href}>
                  <Card className="h-full transition-all hover:shadow-md">
                    <CardHeader>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-gray-50">
                        <Icon className="h-6 w-6 text-black" />
                      </div>
                      <CardTitle className="text-xl">{category.name}</CardTitle>
                      <CardDescription className="text-base">
                        {category.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Fonctionnement en 3 étapes */}
      <section className="border-b border-gray-200 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">
              Comment ça fonctionne
            </h2>
            <p className="mb-12 text-lg text-gray-600">
              Un processus simple en trois étapes pour obtenir votre produit personnalisé
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="h-full border-gray-200">
                  <CardHeader>
                    <div className="mb-4 text-4xl font-bold text-gray-300">
                      {step.number}
                    </div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{step.description}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 sm:block">
                    <ArrowRight className="h-6 w-6 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avantages pour les clients */}
      <section className="border-b border-gray-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">
              Pourquoi nous choisir
            </h2>
            <p className="mb-12 text-lg text-gray-600">
              Des avantages concrets pour vos projets de personnalisation
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {clientBenefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="border-gray-200">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-gray-50">
                      <Icon className="h-6 w-6 text-black" />
                    </div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Avantages pour les créateurs */}
      <section className="border-b border-gray-200 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl">
              Pour les créateurs
            </h2>
            <p className="mb-12 text-lg text-gray-600">
              Une plateforme conçue pour faciliter la création et la personnalisation
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {creatorBenefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="border-gray-200">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200 bg-white">
                      <Icon className="h-6 w-6 text-black" />
                    </div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="bg-black py-16 sm:py-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              Prêt à personnaliser votre premier produit ?
            </h2>
            <p className="mb-8 text-lg text-gray-300">
              Découvrez notre catalogue et créez des produits uniques en quelques clics
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button variant="secondary" size="lg" asChild>
                <Link href="/catalogue">
                  Parcourir le catalogue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black" asChild>
                <Link href="/inscription">Créer un compte</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
