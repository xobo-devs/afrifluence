'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  SearchIcon, 
  BarChart3Icon, 
  BanknoteIcon,
  MapPinIcon,
  BadgeCheckIcon,
  Users2Icon,
  ArrowRightIcon,
  SparklesIcon
} from 'lucide-react'

const features = [
  {
    icon: SearchIcon,
    title: "Découverte Intelligente",
    description: "Algorithme IA qui identifie les créateurs parfaits selon votre marque, audience cible et budget. Filtrage par pays, langue, niche et engagement authentique.",
    color: "from-red-500 to-red-600",
    metric: "< 30 sec",
    metricLabel: "Temps de recherche"
  },
  {
    icon: BarChart3Icon,
    title: "Analytics Avancés",
    description: "Tableaux de bord temps réel avec métriques d'engagement, ROI calculé, démographie audience et prédictions de performance. Data visualisation interactive.",
    color: "from-pink-500 to-pink-600",
    metric: "97%",
    metricLabel: "Précision des données"
  },
  {
    icon: BanknoteIcon,
    title: "Paiements Panafricains",
    description: "Intégration complète Mobile Money (M-Pesa, Orange Money, MTN), crypto-monnaies, et cartes bancaires. Conversion automatique multi-devises.",
    color: "from-green-500 to-green-600",
    metric: "24/7",
    metricLabel: "Support paiements"
  },
  {
    icon: MapPinIcon,
    title: "Couverture Continentale",
    description: "Base de données exhaustive couvrant les 54 pays africains. Créateurs urbains et ruraux, langues locales, cultures spécifiques par région.",
    color: "from-yellow-500 to-orange-600",
    metric: "54",
    metricLabel: "Pays couverts"
  },
  {
    icon: BadgeCheckIcon,
    title: "Vérification Blockchain",
    description: "Système de certification avancé utilisant la blockchain pour authentifier identités, métriques et historique collaborations. Zero fake followers.",
    color: "from-purple-500 to-purple-600",
    metric: "100%",
    metricLabel: "Profils vérifiés"
  },
  {
    icon: Users2Icon,
    title: "Gestion Collaborative",
    description: "Workspace unifié pour équipes marketing. Gestion multi-campagnes, calendrier éditorial, approbations workflow et reporting consolidé.",
    color: "from-orange-500 to-orange-600",
    metric: "∞",
    metricLabel: "Campagnes simultanées"
  }
]

export default function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    const element = document.getElementById('features-section')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" className="relative py-20 lg:py-32 bg-black overflow-hidden">
      {/* Background sophistiqué */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-red-500/5 via-transparent to-pink-500/5 rounded-full blur-3xl"></div>
        {/* Grid pattern subtil */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] [background-size:50px_50px] opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="features-section">
        {/* Header révolutionnaire */}
        <div className={`text-center mb-16 lg:mb-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="inline-flex items-center bg-red-600/20 border border-red-500/30 backdrop-blur-sm text-red-400 px-6 py-3 rounded-full text-sm font-bold mb-8 animate-pulse">
            <SparklesIcon className="w-4 h-4 mr-2" />
            Technologie de Pointe
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            <span className="block mb-2">La suite complète pour</span>
            <span className="block bg-gradient-to-r from-red-400 via-yellow-400 to-red-500 bg-clip-text text-transparent">
              conquérir l'Afrique digitale
            </span>
          </h2>
          
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
            Des outils révolutionnaires pensés pour l'écosystème africain. 
            Intelligence artificielle, blockchain et analytics avancés au service de votre croissance.
          </p>
        </div>

        {/* Features Grid moderne */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group relative bg-black/40 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl hover:bg-white/5 hover:border-red-500/30 transition-all duration-500 cursor-pointer transform hover:-translate-y-2 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Glow effect au hover */}
              <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${hoveredIndex === index ? 'opacity-20' : 'opacity-0'}`}
                   style={{ 
                     background: `linear-gradient(135deg, ${feature.color.split(' ')[1]}, ${feature.color.split(' ')[3]})`,
                     filter: 'blur(20px)',
                     transform: 'scale(1.1)'
                   }}
              ></div>

              <div className="relative z-10">
                {/* Icon avec métrique */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`bg-gradient-to-r ${feature.color} rounded-xl w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-white group-hover:text-yellow-400 transition-colors">
                      {feature.metric}
                    </div>
                    <div className="text-xs text-white/60 font-medium">
                      {feature.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-white/80 text-sm leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Arrow indicator */}
                <div className={`mt-6 transform transition-all duration-300 ${hoveredIndex === index ? 'translate-x-2 opacity-100' : 'translate-x-0 opacity-0'}`}>
                  <div className="flex items-center text-yellow-400 text-sm font-medium">
                    <span className="mr-2">Explorer cette fonctionnalité</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA révolutionnaire */}
        <div className={`mt-20 text-center transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Prêt à révolutionner votre marketing en Afrique ?
            </h3>
            <p className="text-white/70 text-lg">
              Rejoignez les marques visionnaires qui façonnent l'avenir du continent
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/inscription"
              className="group relative bg-gradient-to-r from-red-600 via-red-500 to-red-400 hover:from-red-700 hover:via-red-600 hover:to-red-500 text-white px-10 py-5 rounded-xl font-bold shadow-2xl shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 cursor-pointer overflow-hidden text-lg min-w-[250px]"
            >
              <span className="relative z-10 flex items-center justify-center">
                Commencer Gratuitement
                <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
            </Link>
            
            <button className="group border-2 border-white/30 hover:border-yellow-400 text-white hover:text-yellow-400 px-10 py-5 rounded-xl font-bold backdrop-blur-sm hover:bg-white/5 transition-all duration-300 cursor-pointer text-lg min-w-[250px]">
              <span className="flex items-center justify-center">
                Voir Démo Interactive
                <SparklesIcon className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              </span>
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 grid grid-cols-3 gap-8 max-w-xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-black text-yellow-400 mb-1">847K+</div>
              <div className="text-white/60 text-xs font-medium">Créateurs Actifs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-green-400 mb-1">2.4M+</div>
              <div className="text-white/60 text-xs font-medium">Campagnes Réussies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-red-400 mb-1">€156M</div>
              <div className="text-white/60 text-xs font-medium">Revenus Générés</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
