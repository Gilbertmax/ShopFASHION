import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import HeroSlider from './components/home/HeroSlider';
import ProductGrid from './components/products/ProductGrid';
import ProductFilters from './components/products/ProductFilters';
import CartDrawer from './components/cart/CartDrawer';
import NewsletterPopup from './components/newsletter/NewsletterPopup';
import LiveChat from './components/chat/LiveChat';
import { useCart } from './hooks/useCart';
import { useFilters } from './hooks/useFilters';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items, addToCart, removeFromCart, updateQuantity } = useCart();
  const { filters, updateFilter, clearFilters } = useFilters();
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="pt-16">
        <HeroSlider />
        
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          {/* Mobile Filter Toggle */}
          <button
            className="md:hidden w-full mb-4 px-4 py-2 bg-gray-900 text-white rounded-lg"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
          </button>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0`}>
              <ProductFilters
                filters={filters}
                onFilterChange={updateFilter}
                onClear={clearFilters}
              />
            </aside>
            
            {/* Product Grid */}
            <div className="flex-1">
              <ProductGrid
                filters={filters}
                onAddToCart={addToCart}
              />
            </div>
          </div>
        </div>
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
      
      <NewsletterPopup />
      <LiveChat />
    </div>
  );
}