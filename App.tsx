import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { About } from './pages/About';
import { ProductDetails } from './pages/ProductDetails';
import { MOCK_PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Component to scroll to top on route change
const ScrollToTopHelper = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Router>
      <ScrollToTopHelper />
      <div className="flex flex-col min-h-screen font-sans">
        <Navbar cart={cart} toggleCart={() => setIsCartOpen(true)} />
        
        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cart={cart}
          removeFromCart={removeFromCart}
        />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home products={MOCK_PRODUCTS} onAddToCart={addToCart} />} />
            <Route path="/shop" element={<Shop products={MOCK_PRODUCTS} onAddToCart={addToCart} />} />
            <Route path="/product/:id" element={<ProductDetails products={MOCK_PRODUCTS} onAddToCart={addToCart} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;