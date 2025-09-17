// src/components/signup/SuccessStep.tsx
import Link from 'next/link'
import { CheckCircleIcon, SparklesIcon } from '@heroicons/react/24/solid'

export default function SuccessStep() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm">
          {/* Icône de succès */}
          <div className="relative mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircleIcon className="h-12 w-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-400 rounded-full flex items-center justify-center">
              <SparklesIcon className="h-5 w-5 text-white" />
            </div>
          </div>

          {/* Titre de succès */}
          <h1 className="text-2xl font-bold text-white mb-3">
            Bienvenue dans
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent ml-2">
              AfriFluence !
            </span>
          </h1>

          {/* Message */}
          <p className="text-slate-300 mb-6 leading-relaxed">
            Votre compte influenceur a été créé avec succès ! Vous pouvez maintenant vous connecter 
            et commencer à explorer les opportunités de collaboration.
          </p>

          {/* Prochaines étapes */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-6">
            <h3 className="text-blue-300 font-semibold mb-3 text-sm">Prochaines étapes :</h3>
            <ul className="text-slate-300 text-sm space-y-2">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                Vérifiez votre email pour activer votre compte
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                Complétez votre profil avec plus de détails
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                Explorez les campagnes disponibles
              </li>
            </ul>
          </div>

          {/* Boutons d'action */}
          <div className="space-y-3">
            <Link 
              href="/connexion"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 block cursor-pointer"
            >
              Se connecter maintenant
            </Link>
            <Link 
              href="/"
              className="w-full bg-slate-700/50 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white py-3 rounded-xl font-semibold transition-all duration-300 block cursor-pointer"
            >
              Retour à l'accueil
            </Link>
          </div>

          {/* Contact support */}
          <p className="text-slate-500 text-xs mt-6">
            Besoin d'aide ? {' '}
            <Link href="/contact" className="text-blue-400 hover:text-blue-300 cursor-pointer">
              Contactez notre support
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
