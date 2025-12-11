import React from 'react';
import { Heart, Instagram, Facebook, Brain } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
               {/* Enhanced Logo in Footer */}
               <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl flex items-center justify-center border border-gray-700 shadow-inner">
                  <Brain size={22} className="text-brainyy-red" strokeWidth={2.5} />
               </div>
               <span className="text-2xl font-black tracking-tight text-white">
                 <span className="text-brainyy-red">B</span>rainyy
               </span>
            </div>
            <p className="text-gray-400 mb-6 text-lg leading-relaxed max-w-sm">
              La première plateforme faite par des étudiants, pour les étudiants tunisiens. 
              Partagez le savoir, réussissez ensemble.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brainyy-red transition-all duration-300 transform hover:-translate-y-1">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brainyy-red transition-all duration-300 transform hover:-translate-y-1">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Liens Rapides</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-brainyy-red transition-colors flex items-center gap-2">Accueil</a></li>
              <li><a href="#/shop" className="hover:text-brainyy-red transition-colors flex items-center gap-2">Documents</a></li>
              <li><a href="#/about" className="hover:text-brainyy-red transition-colors flex items-center gap-2">À Propos</a></li>
              <li><a href="#" className="hover:text-brainyy-red transition-colors flex items-center gap-2">Devenir Vendeur</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact</h4>
            <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                    <span className="block w-1.5 h-1.5 mt-2 rounded-full bg-brainyy-red"></span>
                    Tunis, Tunisie
                </li>
                <li className="flex items-start gap-3">
                    <span className="block w-1.5 h-1.5 mt-2 rounded-full bg-brainyy-red"></span>
                    contact@brainyy.tn
                </li>
                <li className="flex items-start gap-3">
                    <span className="block w-1.5 h-1.5 mt-2 rounded-full bg-brainyy-red"></span>
                    +216 50 853 091
                </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Brainyy. Tous droits réservés.
          </p>
          <p className="flex items-center gap-2 text-gray-500 text-sm font-medium">
            Fait avec <Heart size={16} className="text-brainyy-red fill-brainyy-red animate-pulse" /> en Tunisie
          </p>
        </div>
      </div>
    </footer>
  );
};