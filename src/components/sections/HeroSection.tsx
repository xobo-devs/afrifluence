'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

const heroData = [
  {
    id: 1,
    backgroundImage: "/hero/hero1.jpg",
    badge: "🌍 Révolution Digitale Africaine", 
    title: "L'Afrique au cœur de l'",
    typingWords: ["influence mondiale", "économie créative", "innovation digitale"],
    subtitle: "AfriFluence",
    description: "Nous connectons 54 pays africains à travers une plateforme unique qui transforme les créateurs locaux en ambassadeurs globaux de la culture africaine.",
    cta: { primary: "Rejoindre la révolution",  }
  },
  {
    id: 2,
    backgroundImage: "/hero/hero2.jpg",
    badge: "🚀 Écosystème d'Excellence",
    title: "Nous bâtissons l'écosystème ",
    typingWords: ["du futur", "de l'excellence africaine", "de la créativité sans limites"],
    subtitle: "pour l'Afrique",
    description: "Une infrastructure technologique de pointe qui permet aux marques internationales de découvrir et collaborer avec les talents les plus authentiques du continent.",
    cta: { primary: "Explorer la plateforme",  }
  },
  {
    id: 3,
    backgroundImage: "/hero/hero3.jpg",
    badge: "💎 Excellence & Authenticité",
    title: "Votre talent mérite une ",
    typingWords: ["reconnaissance mondiale", "valorisation exceptionnelle", "plateforme d'élite"],
    subtitle: "digne de l'Afrique",
    description: "Rejoignez l'élite des créateurs africains et transformez votre passion en empire numérique grâce à nos outils d'intelligence artificielle et notre réseau premium.",
    cta: { primary: "Devenir créateur d'élite", }
  }
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const typingRef = useRef<NodeJS.Timeout | null>(null)

  const currentData = heroData[currentSlide]
  const words = currentData.typingWords

  // Animation de chargement
  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 300)
  }, [])

  // Auto-slide
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroData.length)
    }, 8000)
    return () => clearInterval(slideTimer)
  }, [])

  // Animation typing sophistiquée
  useEffect(() => {
    const currentWord = words[wordIndex]
    const typingSpeed = isDeleting ? 30 : 80
    const pauseTime = isDeleting ? 500 : 2500

    if (!isDeleting && displayText === currentWord) {
      typingRef.current = setTimeout(() => setIsDeleting(true), pauseTime)
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setWordIndex((prev) => (prev + 1) % words.length)
    } else {
      typingRef.current = setTimeout(() => {
        setDisplayText(prev => 
          isDeleting ? prev.slice(0, -1) : currentWord.slice(0, prev.length + 1)
        )
      }, typingSpeed)
    }

    return () => {
      if (typingRef.current) {
        clearTimeout(typingRef.current)
      }
    }
  }, [displayText, isDeleting, wordIndex, words])

  // Reset typing quand slide change
  useEffect(() => {
    setDisplayText("")
    setWordIndex(0)
    setIsDeleting(false)
  }, [currentSlide])

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* Background avec image parfaitement centrée */}
      <div className="absolute inset-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-[1500ms] ease-out object-cover"
          style={{ 
            backgroundImage: `url(${currentData.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
            transform: `scale(${isLoaded ? 1 : 1.02})`,
          }}
        />
        {/* Overlay optimisé pour lisibilité parfaite */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
      </div>

      {/* Contenu principal parfaitement centré */}
      <div className="relative z-20 h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto lg:mx-0">
            
            {/* Badge centré et aligné */}
            <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="text-center lg:text-left mb-6 lg:mb-8">
                <span className="inline-block bg-red-600/20 border border-red-500/30 backdrop-blur-sm text-red-400 px-5 py-2.5 lg:px-6 lg:py-3 rounded-full text-sm font-bold animate-pulse">
                  {currentData.badge}
                </span>
              </div>
            </div>

            {/* Titre principal parfaitement aligné */}
            <div className={`transform transition-all duration-1200 delay-300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
              <div className="text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.1] mb-6 lg:mb-8">
                  <span className="block mb-3">
                    {currentData.title}
                  </span>
                  <span className="block text-red-500 mb-3 min-h-[1.2em]">
                    <span>{displayText}</span>
                    <span className="animate-pulse text-red-400 ml-1">|</span>
                  </span>
                  <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 bg-clip-text text-transparent font-extrabold">
                    {currentData.subtitle}
                  </span>
                </h1>
              </div>
            </div>

            {/* Description parfaitement centrée */}
            <div className={`transform transition-all duration-1000 delay-600 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="text-center lg:text-left">
                <p className="text-lg sm:text-xl lg:text-2xl text-white/95 leading-relaxed mb-10 lg:mb-12 max-w-4xl mx-auto lg:mx-0 font-light">
                  {currentData.description}
                </p>
              </div>
            </div>

            {/* CTA avec 3 boutons parfaitement alignés */}
            <div className={`transform transition-all duration-1000 delay-1200 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-5 justify-center lg:justify-start items-center">
                
                {/* Bouton principal */}
                <Link 
                  href="/inscription"
                  className="group relative bg-gradient-to-r from-red-600 via-red-500 to-pink-600 hover:from-red-700 hover:via-red-600 hover:to-pink-700 text-white px-7 py-3.5 sm:px-8 sm:py-4 lg:px-10 lg:py-5 rounded-xl font-bold shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden text-center min-w-[220px] text-base lg:text-lg"
                >
                  <span className="relative z-10">{currentData.cta.primary}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                </Link>
              

                {/* Nouveau bouton Login */}
                <Link 
                  href="/connexion"
                  className="group border-2 border-red-500/50 hover:border-red-500 text-red-400 hover:text-white px-7 py-3.5 sm:px-8 sm:py-4 lg:px-10 lg:py-5 rounded-xl font-semibold hover:bg-red-500/10 transition-all duration-300 text-center min-w-[220px] text-base lg:text-lg"
                >
                  Se connecter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation slides */}
      <div className="absolute bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex space-x-3 lg:space-x-4">
          {heroData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`relative w-10 lg:w-12 h-1.5 lg:h-2 rounded-full transition-all duration-500 ${
                index === currentSlide 
                  ? 'bg-red-500 shadow-lg shadow-red-500/50' 
                  : 'bg-white/20 hover:bg-white/40'
              }`}
            >
              {index === currentSlide && (
                <div className="absolute inset-0 bg-red-400 rounded-full animate-pulse" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Indicateur de scroll */}
      <div className="absolute bottom-6 lg:bottom-8 right-4 lg:right-8 z-30 hidden sm:block">
        <div className="flex flex-col items-center text-white/60 hover:text-white transition-colors group cursor-pointer">
          <div className="text-xs font-medium mb-2 transform group-hover:translate-y-1 transition-transform">SCROLL</div>
          <div className="w-[1px] h-14 lg:h-16 bg-gradient-to-b from-transparent via-white/40 to-transparent relative overflow-hidden">
            <div className="absolute w-full h-4 bg-gradient-to-b from-red-500 to-transparent animate-pulse transform translate-y-0 group-hover:translate-y-10 lg:group-hover:translate-y-12 transition-transform duration-1000" />
          </div>
        </div>
      </div>
    </section>
  )
}
