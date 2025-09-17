'use client'

import { 
  SearchIcon, 
  BarChart3Icon, 
  BanknoteIcon,
  MapPinIcon,
  BadgeCheckIcon,
  Users2Icon 
} from 'lucide-react'

const features = [
  {
    icon: SearchIcon,
    title: "Recherche Rapide",
    description: "Trouvez l'influenceur parfait en quelques clics selon vos critères.",
    color: "from-red-500 to-red-600"
  },
  {
    icon: BarChart3Icon,
    title: "Analytics Live",
    description: "Suivez les performances en temps réel avec des métriques précises.",
    color: "from-pink-500 to-pink-600"
  },
  {
    icon: BanknoteIcon,
    title: "Paiements Simples",
    description: "Transactions sécurisées avec Mobile Money et cartes bancaires.",
    color: "from-green-500 to-green-600"
  },
  {
    icon: MapPinIcon,
    title: "54 Pays Africains",
    description: "Couverture complète du continent avec talents locaux vérifiés.",
    color: "from-yellow-500 to-orange-600"
  },
  {
    icon: BadgeCheckIcon,
    title: "Profils Authentifiés",
    description: "Identité et métriques vérifiées pour une collaboration de confiance.",
    color: "from-red-400 to-red-700"
  },
  {
    icon: Users2Icon,
    title: "Gestion Facile",
    description: "Gérez toutes vos campagnes depuis un tableau de bord unifié.",
    color: "from-orange-500 to-orange-600"
  }
]

export default function FeaturesSection() {
  return (
    <section className="relative py-16 bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-red-100 border border-red-200 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm cursor-pointer hover:bg-red-200/70 transition-colors">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            Fonctionnalités Essentielles
          </div>
          
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl mb-4">
            Tout ce dont vous avez besoin pour
            <br />
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-700 bg-clip-text text-transparent">
              réussir en Afrique
            </span>
          </h2>
          
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Des outils simples et puissants pour connecter marques et influenceurs africains efficacement.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative bg-white border border-neutral-200 rounded-xl p-6 shadow hover:bg-red-50 hover:border-red-300 transition-all duration-300 cursor-pointer"
            >
              <div className="relative">
                {/* Icon */}
                <div className={`bg-gradient-to-r ${feature.color} rounded-xl w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-red-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-neutral-600 text-sm leading-relaxed group-hover:text-neutral-800 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Simple CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-3">
            <button className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 cursor-pointer">
              Découvrir la Plateforme
            </button>
            <button className="bg-white border border-red-200 hover:border-red-600 text-red-600 hover:text-red-700 px-6 py-3 rounded-xl font-medium transition-all duration-300 cursor-pointer">
              Voir la Démo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
