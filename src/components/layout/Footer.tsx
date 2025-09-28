import Link from 'next/link'
import { SparklesIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline'
import { MailIcon } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-black overflow-hidden">
      {/* Background image subtile */}
      <div className="absolute inset-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat opacity-20"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&h=1080&q=85&fit=crop')",
          }}
        />
        {/* Overlay sophistiqué */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/90" />
        {/* Éléments décoratifs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Logo et description moderne */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 group mb-8 cursor-pointer">
              <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-400 text-white px-4 py-3 rounded-xl font-black text-xl tracking-tight shadow-2xl hover:shadow-red-500/30 transition-all duration-300 flex items-center space-x-2 group-hover:scale-105">
                <SparklesIcon className="h-6 w-6" />
                <span>AfriFluence</span>
              </div>
            </Link>
            
            <p className="text-white/90 text-lg leading-relaxed mb-8 max-w-lg font-light">
              La première plateforme centralisée dédiée aux influenceurs africains. 
              Connectons les talents authentiques du continent avec les marques du monde entier.
            </p>

            {/* Contact Info stylé */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-white/80 group hover:text-white transition-colors duration-300">
                <div className="w-10 h-10 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
                  <MapPinIcon className="h-5 w-5 text-red-400" />
                </div>
                <span className="text-sm font-medium">Hedzranawoé, Lomé - Togo</span>
              </div>
              
              <div className="flex items-center space-x-4 text-white/80 group hover:text-white transition-colors duration-300">
                <div className="w-10 h-10 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
                  <PhoneIcon className="h-5 w-5 text-red-400" />
                </div>
                <span className="text-sm font-medium">+228 70 25 65 65 / 97 19 65 65</span>
              </div>
              
              <div className="flex items-center space-x-4 text-white/80 group hover:text-white transition-colors duration-300">
                <div className="w-10 h-10 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center group-hover:bg-red-500/30 transition-colors">
                  <MailIcon className="h-5 w-5 text-red-400" />
                </div>
                <Link 
                  href="mailto:contact@bovanngroup.com" 
                  className="text-sm font-medium hover:text-red-400 transition-colors cursor-pointer"
                >
                  contact@bovanngroup.com
                </Link>
              </div>
            </div>
          </div>

          {/* Navigation moderne */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-xl mb-6 relative">
              Plateforme
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              {[
                { href: "/influenceurs", label: "Découvrir les Influenceurs" },
                { href: "/marques", label: "Solutions Marques" },
                { href: "/tarifs", label: "Plans & Tarifs" },
                { href: "/api", label: "API Développeurs" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-white/70 hover:text-white transition-all duration-300 text-sm font-medium group flex items-center cursor-pointer"
                  >
                    <span className="w-2 h-2 bg-red-500/50 rounded-full mr-3 group-hover:bg-red-500 transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support moderne */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-xl mb-6 relative">
              Support
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              {[
                { href: "/aide", label: "Centre d'Aide" },
                { href: "/contact", label: "Nous Contacter" },
                { href: "/blog", label: "Blog & Actualités" },
                { href: "/ressources", label: "Guides & Ressources" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href} 
                    className="text-white/70 hover:text-white transition-all duration-300 text-sm font-medium group flex items-center cursor-pointer"
                  >
                    <span className="w-2 h-2 bg-red-500/50 rounded-full mr-3 group-hover:bg-red-500 transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section ultra-moderne */}
        <div className="border-t border-white/10 mt-16 pt-12">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-8 lg:space-y-0">
            
            {/* Copyright stylé */}
            <div className="text-center lg:text-left">
              <p className="text-white/60 text-sm mb-2">
                © 2025 <span className="text-white font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">BOVANN GROUP SAS</span>
              </p>
              <p className="text-white/40 text-xs">Tous droits réservés</p>
            </div>

            {/* Legal Links modernes */}
            <div className="flex items-center space-x-8">
              {[
                { href: "/confidentialite", label: "Confidentialité" },
                { href: "/conditions", label: "CGU" },
                { href: "/mentions-legales", label: "Mentions Légales" }
              ].map((link, index) => (
                <Link 
                  key={index}
                  href={link.href} 
                  className="text-white/50 hover:text-white transition-all duration-300 text-sm font-medium relative group cursor-pointer"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-pink-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
            </div>

            {/* Social Links ultra-stylés */}
            <div className="flex items-center space-x-4">
              {[
                {
                  name: "Twitter",
                  path: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"
                },
                {
                  name: "Facebook",
                  path: "M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"
                },
                {
                  name: "LinkedIn",
                  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                }
              ].map((social, index) => (
                <Link 
                  key={index}
                  href="#" 
                  className="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center text-white/60 hover:text-white hover:bg-red-500/20 hover:border-red-500/30 transition-all duration-300 cursor-pointer group"
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path}/>
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Made with love ultra-stylé */}
          <div className="text-center mt-12 pt-8 border-t border-white/5">
            <p className="text-white/60 text-sm font-light">
              Développé avec <span className="text-red-500 animate-pulse">💙</span> pour l'écosystème digital africain
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
