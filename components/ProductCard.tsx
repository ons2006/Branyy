import React from 'react';
import { Plus, Star, ExternalLink, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="relative h-48 overflow-hidden block">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-brainyy-red text-white text-xs font-bold px-2 py-1 rounded-full">
          {product.category}
        </div>
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
             <span className="bg-white text-gray-900 px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <Eye size={16} /> Voir détails
             </span>
        </div>
      </Link>
      
      <div className="p-5 flex-1 flex flex-col">
        <Link to={`/product/${product.id}`}>
            <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
                <Star 
                key={i} 
                size={14} 
                className={`${i < product.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                />
            ))}
            <span className="text-xs text-gray-400 ml-1">({product.rating}.0)</span>
            </div>
            
            <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight hover:text-brainyy-red transition-colors">
            {product.title}
            </h3>
            
            <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
            {product.description}
            </p>
        </Link>
        
        {/* Details badges */}
        <div className="flex gap-2 mb-4 text-xs text-gray-500">
             {product.format && <span className="bg-gray-100 px-2 py-1 rounded">{product.format}</span>}
             {product.pages && <span className="bg-gray-100 px-2 py-1 rounded">{product.pages}p</span>}
        </div>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <span className="text-xl font-extrabold text-brainyy-red">
            {product.price.toFixed(3)} <span className="text-xs text-gray-500 font-normal">TND</span>
          </span>
          
          <button 
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-1 bg-gray-900 hover:bg-brainyy-red text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
          >
            <Plus size={16} />
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
};