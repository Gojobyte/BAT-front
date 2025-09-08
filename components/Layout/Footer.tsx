import Link from 'next/link';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Bienvenue à Tous</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Une pharmacie sociale qui rend accessible les produits de première nécessité 
              pour tous, sans discrimination ni jugement.
            </p>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contact@bat.td</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>01 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Paris, France</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Liens utiles</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/kits" className="hover:text-primary-400 transition-colors">Nos kits</Link></li>
              <li><Link href="/eligibilite" className="hover:text-primary-400 transition-colors">Éligibilité</Link></li>
              <li><Link href="/pharmacie-sociale" className="hover:text-primary-400 transition-colors">Pharmacie sociale</Link></li>
              <li><Link href="/partenaires" className="hover:text-primary-400 transition-colors">Partenaires</Link></li>
              <li><Link href="/impact" className="hover:text-primary-400 transition-colors">Notre impact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/faq" className="hover:text-primary-400 transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
              <li><Link href="/actualites" className="hover:text-primary-400 transition-colors">Actualités</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Bienvenue à Tous. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}