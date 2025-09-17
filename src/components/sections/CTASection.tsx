'use client'

import Link from 'next/link'
import { SparklesIcon, ArrowRightIcon, PlayIcon } from '@heroicons/react/24/outline'

export default function CTASection() {
  return (
    <section className="relative py-16 bg-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-red-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="inline-flex items-center bg-red-100 border border-red-200 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm cursor-pointer hover:bg-red-200/70 transition-colors">
          <SparklesIcon className="w-4 h-4 mr-2" />
          Rejoignez l'Écosystème AfriFluence
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl mb-4">
          Prêt à transformer votre 
          <br />
          <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">
            influence en Afrique&nbsp;?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-lg text-neutral-700 mb-8 max-w-2xl mx-auto">
          Que vous soyez créateur ou marque, commencez dès aujourd'hui et 
          découvrez des opportunités uniques sur le continent africain.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link 
            href="/inscription" 
            className="group bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 cursor-pointer flex items-center justify-center"
          >
            <SparklesIcon className="mr-2 h-5 w-5" />
            Créer mon compte gratuit
            <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link 
            href="/demo" 
            className="group bg-white border border-red-200 hover:border-red-600 text-red-600 hover:text-red-700 px-8 py-4 rounded-xl font-semibold transition-all duration-300 cursor-pointer flex items-center justify-center"
          >
            <PlayIcon className="mr-2 h-5 w-5" />
            Voir la démo
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center space-x-2 text-neutral-500">
            <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm">Inscription gratuite</span>
          </div>
          
          <div className="flex items-center justify-center space-x-2 text-neutral-500">
            <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm">100% sécurisé</span>
          </div>
          
          <div className="flex items-center justify-center space-x-2 text-neutral-500">
            <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
              </svg>
            </div>
            <span className="text-sm">Support 24/7</span>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-8 text-center">
          <p className="text-sm text-neutral-400 mb-3">Déjà rejoints par&nbsp;:</p>
          <div className="flex items-center justify-center space-x-6 opacity-60">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-500 rounded-full border-2 border-white"></div>
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full border-2 border-white"></div>
              <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full border-2 border-white"></div>
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-neutral-800">
                +5K
              </div>
            </div>
            <span className="text-neutral-500 text-sm">créateurs africains</span>
          </div>
        </div>
      </div>
    </section>
  )
}
