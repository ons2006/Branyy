import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product, Category, School } from '../types';
import { ProductCard } from '../components/ProductCard';
import { Filter, Search } from 'lucide-react';

interface ShopProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export const Shop: React.FC<ShopProps> = ({ products, onAddToCart }) => {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSchool, setSelectedSchool] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Initialize filters from URL params if present
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const schoolParam = searchParams.get('school');
    
    if (categoryParam) {
        // Find matching enum value
        const match = Object.values(Category).find(c => c === categoryParam);
        if(match) setSelectedCategory(match);
        else if(categoryParam === 'All') setSelectedCategory('All');
    }
    
    if (schoolParam) {
        const match = Object.values(School).find(s => s === schoolParam);
        if(match) setSelectedSchool(match);
    }
  }, [searchParams]);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSchool = selectedSchool === 'All' || p.school === selectedSchool;
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesSchool && matchesSearch;
  });

  const categories = ['All', ...Object.values(Category)];
  const schools = ['All', ...Object.values(School)];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">La Boutique</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Trouve rapidement le document qu'il te faut parmi notre sélection pour <span className="font-bold text-brainyy-red">Concours</span> et <span className="font-bold text-brainyy-red">Université</span>.
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-12">
            <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-6">
                 {/* Search */}
                 <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        placeholder="Rechercher un module, un cours..." 
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brainyy-red/20 focus:border-brainyy-red"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                 </div>
                 
                 <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Filter size={16} />
                    <span>{filteredProducts.length} résultats</span>
                 </div>
            </div>

            <div className="space-y-4">
                {/* Category Filter */}
                <div className="flex flex-wrap gap-2">
                    <span className="text-sm font-bold text-gray-700 py-2 mr-2">Type :</span>
                    {categories.map((cat) => (
                        <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            selectedCategory === cat
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                        >
                        {cat === 'All' ? 'Tout' : cat}
                        </button>
                    ))}
                </div>

                {/* School Filter */}
                <div className="flex flex-wrap gap-2">
                    <span className="text-sm font-bold text-gray-700 py-2 mr-2">Établissement :</span>
                    {schools.map((school) => (
                        <button
                        key={school}
                        onClick={() => setSelectedSchool(school)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            selectedSchool === school
                            ? 'bg-brainyy-red text-white'
                            : 'bg-red-50 text-brainyy-red hover:bg-red-100'
                        }`}
                        >
                        {school === 'All' ? 'Tout' : school}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <Filter size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Oups, aucun document trouvé.</h3>
            <p className="text-gray-500">Essaie de modifier tes filtres ou ta recherche.</p>
            <button 
                onClick={() => {setSelectedCategory('All'); setSelectedSchool('All'); setSearchTerm('')}}
                className="mt-4 text-brainyy-red font-bold hover:underline"
            >
                Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  );
};