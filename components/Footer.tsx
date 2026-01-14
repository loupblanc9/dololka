import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerNavigation = {
    produit: [
      { name: 'Catalogue', href: '/catalogue' },
      { name: 'Personnalisation', href: '/personnalisation' },
      { name: 'Tarifs', href: '/tarifs' },
      { name: 'Exemples', href: '/exemples' },
    ],
    entreprise: [
      { name: 'À propos', href: '/a-propos' },
      { name: 'Comment ça marche', href: '/comment-ca-marche' },
      { name: 'Blog', href: '/blog' },
      { name: 'Carrières', href: '/carrieres' },
    ],
    support: [
      { name: 'Centre d\'aide', href: '/aide' },
      { name: 'Contact', href: '/contact' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Livraison', href: '/livraison' },
    ],
    legal: [
      { name: 'Mentions légales', href: '/mentions-legales' },
      { name: 'Politique de confidentialité', href: '/politique-confidentialite' },
      { name: 'Conditions générales', href: '/conditions-generales' },
      { name: 'CGV', href: '/cgv' },
    ],
  }

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-container px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Logo et description */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold text-black">Personnalisez</span>
            </Link>
            <p className="mt-4 text-sm text-gray-600">
              Personnalisez vos produits textiles, objets et véhicules selon vos envies. 
              Qualité professionnelle, livraison rapide.
            </p>
          </div>

          {/* Navigation Produit */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
              Produit
            </h3>
            <ul role="list" className="mt-4 space-y-3">
              {footerNavigation.produit.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-600 transition-colors hover:text-black"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Entreprise */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
              Entreprise
            </h3>
            <ul role="list" className="mt-4 space-y-3">
              {footerNavigation.entreprise.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-600 transition-colors hover:text-black"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
              Support
            </h3>
            <ul role="list" className="mt-4 space-y-3">
              {footerNavigation.support.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-600 transition-colors hover:text-black"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Légal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
              Légal
            </h3>
            <ul role="list" className="mt-4 space-y-3">
              {footerNavigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-600 transition-colors hover:text-black"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Section Contact */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
                Contact
              </h3>
              <dl className="mt-4 space-y-2 text-sm text-gray-600">
                <div>
                  <dt className="sr-only">Email</dt>
                  <dd>
                    <a
                      href="mailto:contact@personnalisez.fr"
                      className="hover:text-black transition-colors"
                    >
                      contact@personnalisez.fr
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Téléphone</dt>
                  <dd>
                    <a
                      href="tel:+33123456789"
                      className="hover:text-black transition-colors"
                    >
                      +33 1 23 45 67 89
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Adresse</dt>
                  <dd>
                    123 Rue de la Personnalisation<br />
                    75001 Paris, France
                  </dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-black">
                Horaires d'ouverture
              </h3>
              <dl className="mt-4 space-y-2 text-sm text-gray-600">
                <div>
                  <dt>Lundi - Vendredi</dt>
                  <dd>9h00 - 18h00</dd>
                </div>
                <div>
                  <dt>Samedi</dt>
                  <dd>10h00 - 16h00</dd>
                </div>
                <div>
                  <dt>Dimanche</dt>
                  <dd>Fermé</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-600">
            &copy; {currentYear} Personnalisez. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
