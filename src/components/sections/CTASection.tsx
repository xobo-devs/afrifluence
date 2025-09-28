'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { SparklesIcon, ArrowRightIcon, PlayIcon } from '@heroicons/react/24/outline'

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    const element = document.getElementById('cta-section')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="cta" className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-br from-black via-black to-gray-950">
      {/* Background sophistiqué avec dégradé subtil */}
      <div className="absolute inset-0">
        {/* Dégradé blanc à peine perceptible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black to-white/[0.02]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/90"></div>
        
        {/* Éléments décoratifs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-red-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-500/15 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-red-500/8 via-transparent to-pink-500/8 rounded-full blur-3xl"></div>
        
        {/* Pattern subtil */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(255,255,255,0.05)_2px,transparent_0)] [background-size:60px_60px] opacity-30"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8" id="cta-section">
        
        {/* Badge révolutionnaire */}
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center bg-red-600/20 border border-red-500/30 backdrop-blur-sm text-red-400 px-6 py-3 rounded-full text-sm font-bold mb-8 animate-pulse">
            <SparklesIcon className="w-5 h-5 mr-2" />
            Rejoignez la Révolution Digitale Africaine
          </div>
        </div>

        {/* Titre révolutionnaire */}
        <div className={`transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            <span className="block mb-3">L'Afrique n'attend plus</span>
            <span className="block bg-gradient-to-r from-red-400 via-yellow-400 to-red-500 bg-clip-text text-transparent">
              que votre talent
            </span>
          </h2>
        </div>

        {/* Description puissante */}
        <div className={`transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <p className="text-xl lg:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
            Rejoignez l'élite des créateurs africains et des marques visionnaires. 
            Ensemble, nous écrivons le futur de l'influence digitale continentale.
          </p>
        </div>
        
        {/* CTA Transformé */}
        <div className={`transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link 
              href="/inscription" 
              className="group relative bg-gradient-to-r from-red-600 via-red-500 to-red-400 hover:from-red-700 hover:via-red-600 hover:to-red-500 text-white px-10 py-5 rounded-xl font-bold shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300 cursor-pointer overflow-hidden text-lg min-w-[280px] transform hover:scale-105"
            >
              <span className="relative z-10 flex items-center justify-center">
                <SparklesIcon className="mr-3 h-6 w-6" />
                Commencer l'Aventure
                <ArrowRightIcon className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
            </Link>
            
            <button className="group border-2 border-white/30 hover:border-yellow-400 text-white hover:text-yellow-400 px-10 py-5 rounded-xl font-bold backdrop-blur-sm hover:bg-white/5 transition-all duration-300 cursor-pointer text-lg min-w-[280px] transform hover:scale-105">
              <span className="flex items-center justify-center">
                <PlayIcon className="mr-3 h-6 w-6" />
                Démo Interactive
              </span>
            </button>
          </div>
        </div>

        {/* Trust Indicators modernisés */}
        <div className={`transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
            <div className="group flex items-center justify-center space-x-3 text-white/80 hover:text-white transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">Inscription gratuite</div>
                <div className="text-white/60 text-sm">Aucun coût caché</div>
              </div>
            </div>
            
            <div className="group flex items-center justify-center space-x-3 text-white/80 hover:text-white transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">Blockchain sécurisé</div>
                <div className="text-white/60 text-sm">Protection totale</div>
              </div>
            </div>
            
            <div className="group flex items-center justify-center space-x-3 text-white/80 hover:text-white transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                  <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
                </svg>
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">Support premium</div>
                <div className="text-white/60 text-sm">Assistance 24/7</div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof révolutionnaire */}
        <div className={`transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <div className="bg-black/30 backdrop-blur-lg border border-white/10 rounded-2xl p-8 max-w-4xl mx-auto">
            <p className="text-white/60 text-sm mb-6 font-medium">Ils nous font déjà confiance :</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div className="group">
                <div className="flex justify-center items-center mb-4">
                  <div className="flex -space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-full border-3 border-black shadow-lg"></div>
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full border-3 border-black shadow-lg"></div>
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full border-3 border-black shadow-lg"></div>
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full border-3 border-black flex items-center justify-center text-sm font-black text-white shadow-lg">
                      +8K
                    </div>
                  </div>
                </div>
                <div className="text-white font-bold text-xl mb-1">8,000+</div>
                <div className="text-white/60 text-sm">Créateurs Actifs</div>
              </div>

              <div className="group">
                <div className="text-3xl mb-3">🌍</div>
                <div className="text-white font-bold text-xl mb-1">54</div>
                <div className="text-white/60 text-sm">Pays Africains</div>
              </div>

              <div className="group">
                <div className="text-3xl mb-3">💎</div>
                <div className="text-white font-bold text-xl mb-1">97%</div>
                <div className="text-white/60 text-sm">Taux de Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>  
  )
}
