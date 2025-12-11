import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Check, BookOpen, User, FileText, ExternalLink } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ products, onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4 bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800">Produit introuvable</h2>
        <button onClick={() => navigate('/shop')} className="text-brainyy-red hover:underline">
          Retour à la boutique
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-brainyy-red mb-6 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Retour
        </button>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Image Section */}
            <div className="md:w-1/2 h-80 md:h-auto relative">
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                 <span className="bg-brainyy-red text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                    {product.category}
                 </span>
              </div>
            </div>

            {/* Info Section */}
            <div className="md:w-1/2 p-8 lg:p-12 flex flex-col">
               <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-yellow-400">
                     {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} fill={i < product.rating ? "currentColor" : "none"} className={i >= product.rating ? "text-gray-300" : ""} />
                     ))}
                  </div>
                  <span className="text-gray-400 text-sm">({product.rating}.0/5 Avis vérifiés)</span>
               </div>

               <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                  {product.title}
               </h1>

               <div className="flex flex-wrap gap-4 mb-6">
                  {product.school && (
                     <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg text-sm">
                        <BookOpen size={16} />
                        <span className="font-semibold">{product.school}</span>
                     </div>
                  )}
                  {product.author && (
                     <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg text-sm">
                        <User size={16} />
                        <span>Par <span className="font-semibold">{product.author}</span></span>
                     </div>
                  )}
                  {product.pages && (
                     <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg text-sm">
                        <FileText size={16} />
                        <span>{product.pages} Pages</span>
                     </div>
                  )}
               </div>

               <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {product.description}
               </p>

               {/* Features List */}
               {product.features && (
                  <div className="mb-8">
                     <h3 className="font-bold text-gray-900 mb-4">Ce que contient ce pack :</h3>
                     <ul className="grid grid-cols-1 gap-3">
                        {product.features.map((feature, idx) => (
                           <li key={idx} className="flex items-start gap-3">
                              <div className="mt-1 bg-green-100 p-1 rounded-full">
                                 <Check size={12} className="text-green-600" />
                              </div>
                              <span className="text-gray-700">{feature}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               )}

               <div className="mt-auto pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-4 justify-between">
                  <div>
                     <span className="text-sm text-gray-500 block">Prix total</span>
                     <span className="text-4xl font-black text-brainyy-red">{product.price.toFixed(3)} <span className="text-lg font-normal text-gray-400">TND</span></span>
                  </div>
                  
                  <div className="flex gap-3 w-full sm:w-auto">
                     {product.previewUrl && (
                        <a 
                           href={product.previewUrl}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="flex-1 sm:flex-none px-6 py-4 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-brainyy-red hover:text-brainyy-red transition-colors flex items-center justify-center gap-2"
                        >
                           <ExternalLink size={20} />
                           Aperçu
                        </a>
                     )}
                     <button 
                        onClick={() => onAddToCart(product)}
                        className="flex-1 sm:flex-none px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-brainyy-red transition-all shadow-lg hover:shadow-red-500/30 flex items-center justify-center gap-2 transform active:scale-95"
                     >
                        <ShoppingCart size={20} />
                        Ajouter au panier
                     </button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};