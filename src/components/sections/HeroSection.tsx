'use client'

import Link from 'next/link'
import { 
  ChevronRightIcon, 
  SparklesIcon, 
  StarIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline'
import { 
  CheckCircleIcon as CheckCircleSolid,
  StarIcon as StarSolid
} from '@heroicons/react/24/solid'
import { TrendingUpIcon } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-red-400/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-red-600/10 rounded-full blur-2xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
          {/* Contenu principal */}
          <div className="lg:col-span-7">
            {/* Badge de statut */}
            <div className="inline-flex items-center bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20 text-red-500 px-4 py-2 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
              <SparklesIcon className="w-4 h-4 mr-2" />
              <span>Plateforme Officielle • 54 Pays Africains</span>
              <span className="ml-2 flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                <span className="absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
              </span>
            </div>

            {/* Titre principal */}
            <h1 className="text-5xl font-bold text-neutral-950 sm:text-6xl lg:text-7xl leading-tight mb-8">
              Votre Gateway vers
              <br />
              <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
                l'Influence Africaine
              </span>
            </h1>

            {/* Description élargie */}
            <div className="space-y-4 mb-10">
              <p className="text-xl text-neutral-700 leading-relaxed">
                AfriFluence est la première plateforme centralisée connectant marques et créateurs 
                de contenu à travers l'Afrique. Découvrez, collaborez et valorisez les talents 
                authentiques du continent.
              </p>
              
              {/* Points forts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                <div className="flex items-center space-x-3">
                  <CheckCircleSolid className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-neutral-700">Influenceurs vérifiés</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleSolid className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-neutral-700">Paiements sécurisés</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleSolid className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-neutral-700">Analytics en temps réel</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleSolid className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-neutral-700">Support 24/7</span>
                </div>
              </div>
            </div>

            {/* Boutons d'action améliorés */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link 
                href="/inscription-influenceur" 
                className="group bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 flex items-center justify-center"
              >
                <SparklesIcon className="mr-2 h-5 w-5" />
                Devenir Influenceur
                <ChevronRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/inscription-marque" 
                className="group bg-white border border-red-500 hover:bg-red-50 text-red-600 hover:text-red-700 px-8 py-4 rounded-xl font-semibold backdrop-blur-sm transition-all duration-300 flex items-center justify-center"
              >
                <TrendingUpIcon className="mr-2 h-5 w-5" />
                Explorer les Talents
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center space-x-6 text-sm text-neutral-500">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-neutral-700">
                    +5K
                  </div>
                </div>
                <span>Rejoignez 5000+ créateurs</span>
              </div>
            </div>
          </div>

          {/* Panneau visuel enrichi */}
          <div className="mt-16 lg:mt-0 lg:col-span-5">
            <div className="space-y-6">
              {/* Carte principale */}
              <div className="relative bg-gradient-to-br from-neutral-100 via-neutral-50 to-white border border-neutral-200 rounded-2xl p-8 backdrop-blur-sm shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5 rounded-2xl"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                        <SparklesIcon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-neutral-800">Tableau de Bord</h3>
                        <p className="text-sm text-neutral-500">Vue d'ensemble</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                  </div>

                  {/* Métriques simulées */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                          <TrendingUpIcon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-neutral-950">Engagement Rate</div>
                          <div className="text-xs text-neutral-500">Cette semaine</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-500">8.7%</div>
                        <div className="text-xs text-green-500">+2.1%</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                          <GlobeAltIcon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-neutral-950">Portée Totale</div>
                          <div className="text-xs text-neutral-500">Ce mois</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-red-500">2.4M</div>
                        <div className="text-xs text-red-500">+15%</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                          <CurrencyDollarIcon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-neutral-950">Revenus</div>
                          <div className="text-xs text-neutral-500">Ce mois</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-purple-500">$12,450</div>
                        <div className="text-xs text-purple-500">+28%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cartes secondaires */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow">
                  <div className="flex items-center space-x-2 mb-3">
                    <ShieldCheckIcon className="h-5 w-5 text-green-500" />
                    <span className="text-sm font-medium text-neutral-950">Vérification</span>
                  </div>
                  <div className="text-xs text-neutral-500">Profil 100% vérifié</div>
                  <div className="flex items-center space-x-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <StarSolid key={i} className="h-3 w-3 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow">
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingUpIcon className="h-5 w-5 text-red-500" />
                    <span className="text-sm font-medium text-neutral-950">Performance</span>
                  </div>
                  <div className="text-xs text-neutral-500">Top 5% créateurs</div>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="w-12 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                      <div className="h-full w-4/5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full"></div>
                    </div>
                    <span className="text-xs text-red-500">95%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Section partenaires/logos */}
        <div className="mt-20 pt-12 border-t border-neutral-200">
          <div className="text-center mb-8">
            <p className="text-neutral-400 text-sm">Ils nous font confiance</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-70">
            <div className="bg-neutral-100 rounded-lg h-12 flex items-center justify-center">
              {/* MTN logo */}
              <img src="https://www.google.com/s2/favicons?domain=airtable.com&sz=128" alt="MTN" className="h-8 object-contain" />
            </div>
            <div className="bg-neutral-100 rounded-lg h-12 flex items-center justify-center">
              {/* Dangote logo */}
              <img src="https://www.google.com/s2/favicons?domain=www.eskom.co.za&sz=128" alt="Dangote" className="h-8 object-contain" />
            </div>
            <div className="bg-neutral-100 rounded-lg h-12 flex items-center justify-center">
              {/* Jumia logo */}
              <img src="https://www.google.com/s2/favicons?domain=sonatrach.com&sz=128" alt="Jumia" className="h-7 object-contain" />
            </div>
            <div className="bg-neutral-100 rounded-lg h-12 flex items-center justify-center">
              {/* Airtel logo */}
              <img src="https://www.google.com/s2/favicons?domain=airtable.com&sz=128" alt="Airtel" className="h-8 object-contain" />
            </div>
            <div className="bg-neutral-100 rounded-lg h-12 flex items-center justify-center">
              {/* Zenith Bank logo */}
              <img src="https://www.google.com/s2/favicons?domain=mtn.bj&sz=128" alt="Zenith Bank" className="h-8 object-contain" />
            </div>
            <div className="bg-neutral-100 rounded-lg h-12 flex items-center justify-center">
              {/* Ecobank logo */}
              <img src="https://www.google.com/s2/favicons?domain=ecobank.com&sz=128" alt="Ecobank" className="h-8 object-contain" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
