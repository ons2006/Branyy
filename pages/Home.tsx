import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, TrendingUp, Users, CheckCircle, School as SchoolIcon } from 'lucide-react';
import { Product, School, Category } from '../types';
import { ProductCard } from '../components/ProductCard';
import { TESTIMONIALS } from '../constants';

interface HomeProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({ products, onAddToCart }) => {
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 3);
  const [selectedPath, setSelectedPath] = useState<'concours' | 'fac' | null>(null);

  const handleSchoolSelect = (school: string, category: string) => {
    navigate(`/shop?school=${school}&category=${category}`);
  };

  const scrollToSelection = () => {
    const element = document.getElementById('path-selection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToBenefits = () => {
    const element = document.getElementById('benefits');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-16">
      {/* Hero Section - Restored to Model 1 Style */}
      <section className="relative bg-brainyy-cream overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
            {/* Decorative element resembling Chechia pattern */}
            <svg width="400" height="400" viewBox="0 0 200 200">
                <path fill="#B91C1C" d="M40,0 L160,0 C182,0 200,18 200,40 L200,160 C200,182 182,200 160,200 L40,200 C18,200 0,182 0,160 L0,40 C0,18 18,0 40,0 Z" />
            </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 space-y-8 z-10">
            <div className="inline-block bg-red-100 text-brainyy-red font-bold px-4 py-1 rounded-full text-sm">
              🇹🇳 Fait par des étudiants, pour des étudiants
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight">
              Study <span className="text-brainyy-red">Smarter</span>,<br />
              Not Harder.
            </h1>
            <p className="text-xl text-gray-600 max-w-lg">
              Accédez aux meilleurs résumés, anciens examens et documents drive pour valider votre année avec mention.
              <span className="block mt-2 font-medium italic text-brainyy-red">"Nja7ek madhmoun avec Brainyy"</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToSelection}
                className="bg-brainyy-red hover:bg-red-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-red-500/30 flex items-center justify-center gap-2"
              >
                Commencer <ArrowRight />
              </button>
              <button 
                onClick={scrollToBenefits} 
                className="bg-white border-2 border-gray-200 hover:border-brainyy-red text-gray-700 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
              >
                Comment ça marche ?
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
             <div className="relative z-10 grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                  alt="Groupe d'étudiants travaillant ensemble" 
                  className="rounded-2xl shadow-2xl transform translate-y-8 object-cover h-64 w-full" 
                />
                <img 
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800" 
                  alt="Étudiant concentré" 
                  className="rounded-2xl shadow-2xl transform -translate-y-8 object-cover h-64 w-full" 
                />
             </div>
             {/* Background blob */}
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-red-100 to-transparent rounded-full filter blur-3xl -z-0"></div>
          </div>
        </div>
      </section>

      {/* Path Selection Section */}
      <section id="path-selection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 scroll-mt-28">
         <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
              <div className="text-center mb-10">
                 <h2 className="text-3xl font-bold text-gray-900">Quel est ton objectif ?</h2>
                 <p className="text-gray-500 mt-2">Choisis ton parcours pour trouver les documents adaptés.</p>
              </div>
              
              {!selectedPath ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <button 
                    onClick={() => setSelectedPath('concours')}
                    className="group flex flex-col items-center p-10 border-2 border-gray-50 rounded-2xl hover:border-brainyy-red hover:bg-red-50/50 transition-all duration-300"
                  >
                    <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <TrendingUp size={40} />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-800">Concours Réorientation</h4>
                    <p className="text-gray-500 mt-2 text-center">Médecine, IHEC, TBS, Paramédical...</p>
                  </button>

                  <button 
                    onClick={() => setSelectedPath('fac')}
                    className="group flex flex-col items-center p-10 border-2 border-gray-50 rounded-2xl hover:border-brainyy-red hover:bg-red-50/50 transition-all duration-300"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <SchoolIcon size={40} />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-800">Université & Prépa</h4>
                    <p className="text-gray-500 mt-2 text-center">ISG, IHEC, ESSECT, IPEST, INSAT...</p>
                  </button>
                </div>
              ) : (
                <div className="animate-fade-in max-w-4xl mx-auto">
                  <button 
                    onClick={() => setSelectedPath(null)}
                    className="text-sm text-gray-400 hover:text-brainyy-red mb-6 flex items-center justify-center gap-2 mx-auto"
                  >
                    ← Retour au choix du parcours
                  </button>
                  
                  <h4 className="text-xl font-bold text-center text-brainyy-red mb-8">
                    {selectedPath === 'concours' ? 'Choisis ton concours :' : 'Choisis ton établissement :'}
                  </h4>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedPath === 'concours' ? (
                      <>
                        <button onClick={() => handleSchoolSelect(School.MEDECINE, Category.CONCOURS)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">Médecine</button>
                        <button onClick={() => handleSchoolSelect(School.PARAMEDICAL, Category.CONCOURS)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">Paramédical</button>
                        <button onClick={() => handleSchoolSelect(School.IHEC, Category.CONCOURS)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">IHEC / ISG</button>
                        <button onClick={() => handleSchoolSelect(School.TBS, Category.CONCOURS)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">TBS</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => handleSchoolSelect(School.ISG, Category.UNIVERSITE)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">ISG Tunis</button>
                        <button onClick={() => handleSchoolSelect(School.IHEC, Category.UNIVERSITE)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">IHEC Carthage</button>
                        <button onClick={() => handleSchoolSelect(School.ESSECT, Category.UNIVERSITE)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">ESSECT</button>
                        <button onClick={() => handleSchoolSelect(School.PREPA, Category.PREPA)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">Prépa</button>
                        <button onClick={() => handleSchoolSelect(School.TBS, Category.UNIVERSITE)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">TBS</button>
                        <button onClick={() => handleSchoolSelect(School.INSAT, Category.UNIVERSITE)} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md">INSAT</button>
                        <button onClick={() => handleSchoolSelect('Autre', 'All')} className="p-6 bg-gray-50 hover:bg-brainyy-red hover:text-white rounded-xl font-bold transition-all shadow-sm hover:shadow-md col-span-2">Voir Tout</button>
                      </>
                    )}
                  </div>
                </div>
              )}
         </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-32">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Pourquoi choisir Brainyy ?</h2>
            <p className="text-gray-500 mt-2">La méthode qui a fait ses preuves pour des milliers d'étudiants.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:border-brainyy-red transition-colors group">
            <div className="w-14 h-14 bg-red-100 text-brainyy-red rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <BookOpen size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Documents de Majors</h3>
            <p className="text-gray-500">
              Accède aux résumés et fiches des étudiants qui ont majoré ta promo. Fini les cours incomplets.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:border-brainyy-red transition-colors group">
            <div className="w-14 h-14 bg-red-100 text-brainyy-red rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Booste ta Moyenne</h3>
            <p className="text-gray-500">
              Des séries d'exercices corrigés types examens pour t'entraîner efficacement et sans perdre de temps.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:border-brainyy-red transition-colors group">
            <div className="w-14 h-14 bg-red-100 text-brainyy-red rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <CheckCircle size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Satisfaction Garantie</h3>
            <p className="text-gray-500">
              Une communauté active et des documents mis à jour régulièrement pour coller aux nouveaux programmes.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">Les pépites du moment 🔥</h2>
              <p className="text-gray-500">Les documents les plus arrachés par les étudiants cette semaine.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center text-brainyy-red font-bold hover:underline">
              Voir la boutique <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
           <div className="mt-8 text-center md:hidden">
            <Link to="/shop" className="inline-flex items-center text-brainyy-red font-bold hover:underline">
              Voir tout <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-16">La réussite parle d'elle-même</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm relative transform hover:-translate-y-1 transition-transform duration-300">
                <div className="text-6xl text-red-100 font-serif absolute top-4 left-4">"</div>
                <p className="text-gray-600 mb-6 relative z-10 pt-4 italic">
                  {t.text}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-xs text-brainyy-red font-medium uppercase">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
         <div className="max-w-5xl mx-auto px-4 text-center">
            <div className="bg-brainyy-red rounded-3xl p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
                
                <h2 className="text-3xl lg:text-5xl font-extrabold mb-6 relative z-10">Prêt à majorer ta promo ?</h2>
                <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto relative z-10">
                   Rejoins la communauté Brainyy et assure ta réussite dès aujourd'hui.
                </p>
                <Link to="/shop" className="inline-block bg-white text-brainyy-red px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors relative z-10 shadow-lg transform hover:scale-105 duration-200">
                   Découvrir les cours
                </Link>
            </div>
         </div>
      </section>
    </div>
  );
};