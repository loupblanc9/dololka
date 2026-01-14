import { CheckCircle2, Truck, Shield, HeadphonesIcon } from 'lucide-react'

export default function TrustIndicators() {
  const indicators = [
    {
      icon: Truck,
      label: 'Livraison rapide',
      description: '5-7 jours',
    },
    {
      icon: Shield,
      label: 'Qualité garantie',
      description: 'Satisfait ou remboursé',
    },
    {
      icon: HeadphonesIcon,
      label: 'Support dédié',
      description: 'Assistance 7j/7',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {indicators.map((indicator, index) => {
        const Icon = indicator.icon
        return (
          <div
            key={index}
            className="flex flex-col items-center rounded-lg border border-gray-200 bg-gray-50 p-4 text-center"
          >
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white">
              <Icon className="h-5 w-5 text-black" />
            </div>
            <p className="mb-1 text-sm font-semibold text-black">
              {indicator.label}
            </p>
            <p className="text-xs text-gray-600">{indicator.description}</p>
          </div>
        )
      })}
    </div>
  )
}
