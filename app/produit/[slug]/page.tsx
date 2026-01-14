import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import TrustIndicators from '@/components/TrustIndicators'
import { 
  ArrowLeft, 
  ArrowRight,
  Package,
  Truck,
  Shield,
  HeadphonesIcon
} from 'lucide-react'

// Données exemple - À remplacer par une vraie source de données
const products: Record<string, {
  name: string
  slug: string
  price: number
  description: string
  category: string
  images: string[]
  inStock: boolean
}> = {
  't-shirt-personnalise': {
    name: 'T-Shirt Personnalisé',
    slug: 't-shirt-personnalise',
    price: 24.99,
    description: 'T-shirt en coton bio de qualité supérieure, idéal pour la personnalisation. Matière douce et résistante, disponible en plusieurs couleurs. Parfait pour créer des vêtements uniques avec votre design ou votre texte.',
    category: 'Textile',
    images: ['/images/products/t-shirt.jpg'],
    inStock: true,
  },
  'casquette-personnalisee': {
    name: 'Casquette Personnalisée',
    slug: 'casquette-personnalisee',
    price: 19.99,
    description: 'Casquette ajustable en coton avec visière courbée. Personnalisable sur le devant et les côtés. Confortable et durable, parfaite pour les événements, équipes ou usage personnel.',
    category: 'Accessoires',
    images: ['/images/products/casquette.jpg'],
    inStock: true,
  },
}

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products[params.slug]

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-container px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Bouton retour */}
        <Link 
          href="/catalogue" 
          className="mb-8 inline-flex items-center text-sm text-gray-600 transition-colors hover:text-black"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour au catalogue
        </Link>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Zone image produit */}
          <div className="space-y-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
              {/* Placeholder image - À remplacer par une vraie image */}
              <div className="flex h-full w-full items-center justify-center">
                <div className="text-center">
                  <Package className="mx-auto h-24 w-24 text-gray-300" />
                  <p className="mt-4 text-sm text-gray-500">
                    Image du produit
                  </p>
                </div>
              </div>
              {/* 
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              */}
            </div>
            
            {/* Badge stock */}
            {product.inStock && (
              <div className="flex items-center justify-center">
                <Badge variant="success" className="text-xs">
                  En stock
                </Badge>
              </div>
            )}
          </div>

          {/* Informations produit */}
          <div className="space-y-6">
            {/* Catégorie */}
            <div>
              <Badge variant="outline">{product.category}</Badge>
            </div>

            {/* Nom du produit */}
            <div>
              <h1 className="text-3xl font-bold text-black sm:text-4xl">
                {product.name}
              </h1>
            </div>

            {/* Prix */}
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-black">
                {product.price.toFixed(2)} €
              </span>
              <span className="text-sm text-gray-600">TTC</span>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-black">
                Description
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Indicateurs de confiance */}
            <TrustIndicators />

            {/* Bouton Personnaliser */}
            <div className="pt-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto"
                asChild
              >
                <Link href={`/personnalisation/${product.slug}`}>
                  Personnaliser le produit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            {/* Informations supplémentaires */}
            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Truck className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-600" />
                    <div>
                      <p className="font-medium text-black">Livraison</p>
                      <p className="text-gray-600">
                        Délai de fabrication : 5 à 7 jours ouvrés<br />
                        Livraison standard : 3 à 5 jours ouvrés
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-600" />
                    <div>
                      <p className="font-medium text-black">Garantie qualité</p>
                      <p className="text-gray-600">
                        Produit de qualité professionnelle avec garantie satisfait ou remboursé
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <HeadphonesIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-600" />
                    <div>
                      <p className="font-medium text-black">Support client</p>
                      <p className="text-gray-600">
                        Équipe disponible pour vous accompagner dans votre projet
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Génération des métadonnées pour le SEO
export async function generateMetadata({ params }: ProductPageProps) {
  const product = products[params.slug]

  if (!product) {
    return {
      title: 'Produit non trouvé',
    }
  }

  return {
    title: `${product.name} - Personnalisez`,
    description: product.description,
  }
}

// Génération des slugs statiques (optionnel, pour SSG)
export async function generateStaticParams() {
  return Object.keys(products).map((slug) => ({
    slug,
  }))
}
