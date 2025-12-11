import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Brain, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  toggleCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cart, toggleCart }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-brainyy-cream/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section - Enhanced Brain Icon + Clean Text */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
                <div className="w-11 h-11 bg-gradient-to-br from-red-500 to-brainyy-red rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20 group-hover:shadow-red-500/40 transition-all duration-300 transform group-hover:scale-105 group-hover:-rotate-3">
                  <Brain size={24} className="text-white" strokeWidth={2.5} />
                </div>
                <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <Sparkles size={10} className="text-yellow-400 fill-yellow-400" />
                </div>
            </div>
            
            <div className="flex flex-col">
                <span className="text-2xl font-black text-gray-900 leading-none tracking-tight">
                  <span className="text-brainyy-red">B</span>rainyy
                </span>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mt-0.5 group-hover:text-brainyy-red transition-colors">Study Smarter</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-brainyy-red font-medium transition-colors hover:bg-red-50 px-3 py-2 rounded-lg">
              Accueil
            </Link>
            <Link to="/shop" className="text-gray-700 hover:text-brainyy-red font-medium transition-colors hover:bg-red-50 px-3 py-2 rounded-lg">
              Boutique
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-brainyy-red font-medium transition-colors hover:bg-red-50 px-3 py-2 rounded-lg">
              À Propos
            </Link>
            
            <button 
              onClick={toggleCart}
              className="relative p-2.5 text-gray-700 hover:text-brainyy-red hover:bg-red-50 rounded-xl transition-all duration-200 group"
            >
              <ShoppingCart size={24} className="group-hover:fill-red-100" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brainyy-red rounded-full border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button 
              onClick={toggleCart}
              className="relative p-2 text-brainyy-red hover:bg-red-50 rounded-full transition-colors"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brainyy-red rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-brainyy-red focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link 
              to="/" 
              className="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-brainyy-red hover:bg-red-50 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link 
              to="/shop" 
              className="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-brainyy-red hover:bg-red-50 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Boutique
            </Link>
            <Link 
              to="/about" 
              className="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-brainyy-red hover:bg-red-50 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              À Propos
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};