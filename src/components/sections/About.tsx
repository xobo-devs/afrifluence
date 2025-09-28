'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const influencerCards = [
  {
    image: "influencer/axel_meryl.jpg",
    name: "Axel Meryl",
    country: "🇨🇮 Bénin",
    category: "Comédie & Music",
    followers: "847K"
  },
  {
    image: "influencer/bovann1.jpg",
    name: "Bovann",
    country: "🇬🇭 Ghana",
    category: "Tech & Innovation",
    followers: "523K"
  },
    {
    image: "influencer/paul.jpg",
    name: "Paul Yves",
    country: "🇨🇮 Côte d'Ivoire",
    category: "Comédie",
    followers: "447K"
  },
]

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    const element = document.getElementById('about-section')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="relative py-20 lg:py-32 bg-black overflow-hidden">
      {/* Background éléments décoratifs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-red-500/5 via-transparent to-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-section">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Section Texte */}
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            {/* Badge */}
            <div className="mb-8">
              <span className="inline-block bg-red-600/20 border border-red-500/30 backdrop-blur-sm text-red-400 px-6 py-3 rounded-full text-sm font-bold">
                🌍 L'Afrique Digitale Révélée
              </span>
            </div>

            {/* Titre principal */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-8">
              <span className="block mb-3">Le cadastre qui</span>
              <span className="block bg-gradient-to-r from-red-500 via-yellow-400 to-red-500 bg-clip-text text-transparent">
                révèle l'Afrique
              </span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl text-white/90 font-light mt-3">
                au monde entier
              </span>
            </h2>

            {/* Description riche */}
            <div className="space-y-6 text-white/90 text-lg leading-relaxed">
              <p>
                <strong className="text-yellow-400">AfriFluence</strong> n'est pas qu'une simple plateforme - 
                c'est le <em className="text-red-400">premier répertoire continental</em> qui cartographie 
                la richesse créative africaine, du Cap au Caire, de Dakar à Mogadiscio.
              </p>
              
              <p>
                Nous catalogons méticuleusement chaque talent authentique, chaque voix singulière, 
                chaque créateur qui porte en lui l'âme de l'Afrique. Notre mission transcende 
                la technologie : nous <span className="text-yellow-400 font-semibold">préservons et valorisons</span> 
                l'héritage créatif de nos 54 nations.
              </p>

              {/* <p>
                Car l'Afrique ne se contente plus d'être spectateur du monde digital. 
                Elle en devient <span className="text-red-400 font-semibold">l'acteur principal</span>, 
                avec ses histoires uniques, ses innovations disruptives et son influence grandissante.
              </p>*/}
            </div>

            {/* Stats significatives */}
            <div className="grid grid-cols-3 gap-6 mt-12 mb-12">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-black text-red-500 mb-2">54</div>
                <div className="text-white/70 text-sm font-medium">Pays Africains</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-black text-yellow-400 mb-2">1.4B</div>
                <div className="text-white/70 text-sm font-medium">Africains Connectés</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-black text-green-400 mb-2">∞</div>
                <div className="text-white/70 text-sm font-medium">Potentiel Créatif</div>
              </div>
            </div>

            {/* Citation africaine */}
            <blockquote className="border-l-4 border-yellow-400 pl-6 py-4 bg-white/5 rounded-r-xl mb-8">
              <p className="text-white/90 italic text-lg mb-3">
                "Quand les racines d'un arbre commencent à pourrir, ce sont les feuilles qui jaunissent les premières."
              </p>
              <footer className="text-yellow-400 text-sm font-medium">
                - Proverbe Akan, Ghana
              </footer>
            </blockquote>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/inscription"
                className="group relative bg-gradient-to-r from-red-600 via-red-500 to-red-400 hover:from-red-700 hover:via-red-600 hover:to-red-500 text-white px-8 py-4 rounded-xl font-bold shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden text-center"
              >
                <span className="relative z-10">Rejoindre la communauté</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
              </Link>
              
              <button className="group border-2 border-yellow-400/50 hover:border-yellow-400 text-yellow-400 hover:text-white px-8 py-4 rounded-xl font-semibold hover:bg-yellow-400/10 transition-all duration-300 text-center">
                Explorer l'écosystème
              </button>
            </div>
          </div>

          {/* Section Images Cards */}
          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="relative">
              {/* Titre des cards */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Nos Créateurs Vedettes</h3>
                <p className="text-white/70">L'excellence africaine en mouvement</p>
              </div>

              {/* Grid des influenceurs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
                {influencerCards.map((influencer, index) => (
                  <div 
                    key={index}
                    className={`group bg-black/30 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-2xl hover:shadow-red-500/20 transition-all duration-500 hover:-translate-y-2 transform delay-${index * 100}`}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={influencer.image}
                        alt={influencer.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h4 className="text-white font-bold text-lg mb-1">{influencer.name}</h4>
                        <p className="text-white/80 text-sm mb-2">{influencer.country}</p>
                        <div className="flex justify-between items-center">
                          <span className="bg-red-500/80 text-white px-3 py-1 rounded-full text-xs font-medium">
                            {influencer.category}
                          </span>
                          <span className="text-yellow-400 font-bold text-sm">
                            {influencer.followers}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                  <a href="/inscription">                
                  {/* Card "Voir plus" */}
                <div className="group bg-gradient-to-br from-red-500/20 to-yellow-500/20 backdrop-blur-lg border border-red-500/30 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:from-red-500/30 hover:to-yellow-500/30 transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                    <span className="text-2xl">+</span>
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2">5000 +</h4>
                  <p className="text-white/80 text-sm mb-4">Autres Créateurs</p>
                  <button className="text-yellow-400 font-medium text-sm border-b border-yellow-400/50 hover:border-yellow-400 transition-colors">
                    Découvrir tous
                  </button>
                </div></a>
              </div>

              {/* Éléments décoratifs */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-500/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-red-500/20 rounded-full blur-2xl animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Section Impact */}
        <div className={`mt-20 lg:mt-32 transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-black text-white mb-4">
              Notre Impact Continental
            </h3>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Chaque jour, nous révélons de nouveaux talents et créons des ponts entre l'Afrique et le monde
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "847K", label: "Créateurs Catalogués", color: "text-red-500" },
              { number: "156", label: "Pays Clients", color: "text-yellow-400" },
              { number: "€47M", label: "Revenus Générés", color: "text-green-400" },
              { number: "98%", label: "Satisfaction", color: "text-blue-400" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`text-3xl lg:text-4xl font-black ${stat.color} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  {stat.number}
                </div>
                <div className="text-white/70 text-sm font-medium leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
