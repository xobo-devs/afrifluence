import Link from 'next/link'
import { SparklesIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline'
import { MailIcon } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-red-700 via-red-600 to-red-500 border-t border-red-400">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-100/20 rounded-full blur-3xl"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 group mb-6 cursor-pointer">
              <div className="bg-gradient-to-r from-white via-white/70 to-white/40 text-red-700 px-3 py-2 rounded-xl font-bold text-lg tracking-tight shadow-lg flex items-center space-x-2">
                <SparklesIcon className="h-5 w-5" />
                <span>AfriFluence</span>
              </div>
            </Link>
            <p className="text-white/90 mb-6 max-w-md leading-relaxed">
              La première plateforme centralisée dédiée aux influenceurs africains. 
              Connectons les talents authentiques du continent avec les marques du monde entier.
            </p>
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-white/80">
                <MapPinIcon className="h-4 w-4 text-white" />
                <span className="text-sm">Hedzranawoé, Lomé - Togo</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <PhoneIcon className="h-4 w-4 text-white" />
                <span className="text-sm">+228 70 25 65 65 / 97 19 65 65</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <MailIcon className="h-4 w-4 text-white" />
                <Link href="mailto:contact@bovanngroup.com" className="text-sm underline hover:text-white transition-colors cursor-pointer">
                  contact@bovanngroup.com
                </Link>
              </div>
            </div>
          </div>
          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Plateforme</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/influenceurs" className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer text-sm">
                  Découvrir les Influenceurs
                </Link>
              </li>
              <li>
                <Link href="/marques" className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer text-sm">
                  Solutions Marques
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer text-sm">
                  Plans & Tarifs
                </Link>
              </li>
              <li>
                <Link href="/api" className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer text-sm">
                  API Développeurs
                </Link>
              </li>
            </ul>
          </div>
          {/* Support & Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/aide" className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer text-sm">
                  Centre d'Aide
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer text-sm">
                  Nous Contacter
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer text-sm">
                  Blog & Actualités
                </Link>
              </li>
              <li>
                <Link href="/ressources" className="text-white/80 hover:text-white transition-colors duration-200 cursor-pointer text-sm">
                  Guides & Ressources
                </Link>
              </li>
            </ul>
          </div>
        </div>
        {/* Bottom Section */}
        <div className="border-t border-white/30 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-white/70 text-sm">
              © 2025 <span className="text-white font-medium">BOVANN GROUP SAS</span> - Tous droits réservés
            </div>
            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/confidentialite" className="text-white/70 hover:text-white transition-colors cursor-pointer">
                Confidentialité
              </Link>
              <Link href="/conditions" className="text-white/70 hover:text-white transition-colors cursor-pointer">
                CGU
              </Link>
              <Link href="/mentions-legales" className="text-white/70 hover:text-white transition-colors cursor-pointer">
                Mentions Légales
              </Link>
            </div>
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <Link href="#" className="w-8 h-8 bg-white/10 border border-white/30 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 hover:border-white transition-all duration-200 cursor-pointer">
                {/* Twitter */}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </Link>
              <Link href="#" className="w-8 h-8 bg-white/10 border border-white/30 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 hover:border-white transition-all duration-200 cursor-pointer">
                {/* Facebook */}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </Link>
              <Link href="#" className="w-8 h-8 bg-white/10 border border-white/30 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 hover:border-white transition-all duration-200 cursor-pointer">
                {/* LinkedIn */}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </Link>
            </div>
          </div>
          {/* Made with love */}
          <div className="text-center mt-8 pt-6 border-t border-white/20">
            <p className="text-white/80 text-sm">
              Développé avec 💙 pour l'écosystème digital africain
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
