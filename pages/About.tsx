import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-brainyy-red mb-8 text-center">À Propos de Brainyy</h1>
        
        <div className="prose prose-lg mx-auto text-gray-600">
          <p className="lead text-xl text-gray-800 font-medium mb-6">
            Brainyy est né d'une simple observation : trouver des documents de qualité en Tunisie est un vrai parcours du combattant.
          </p>
          
          <p className="mb-6">
            Nous sommes un groupe d'étudiants (Médecine, Insat, IPEST) qui avons décidé de rassembler nos meilleurs fiches, résumés et drives en un seul endroit.
          </p>
          
          <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Notre Mission</h3>
          <p className="mb-6">
            Démocratiser l'accès à l'excellence. On croit que la réussite ne doit pas dépendre de qui tu connais, mais de ta volonté de travailler. Avec les bons outils, <span className="text-brainyy-red font-bold">tout le monde peut majorer.</span>
          </p>

          <div className="bg-brainyy-cream p-6 rounded-xl border border-red-100 my-8">
            <h4 className="font-bold text-brainyy-red mb-2">Pourquoi le nom Brainyy ?</h4>
            <p className="text-sm">
              Le cerveau (Brain) symbolise l'intelligence, et le double 'y' ajoute cette touche moderne et dynamique. Le logo avec la Chechia rappelle fièrement nos origines tunisiennes. On bosse dur, mais on reste authentiques.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};