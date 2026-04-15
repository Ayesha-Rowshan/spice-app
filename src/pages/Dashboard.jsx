import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import FloatingSpices from '../components/FloatingSpices';

const products = [
  { id: 1, name: 'Saffron Threads', category: 'Whole', price: 25, description: 'Premium grade-A saffron harvested from the fields of Kashmir.' },
  { id: 2, name: 'Smoked Paprika', category: 'Ground', price: 12, description: 'Deeply aromatic paprika smoked over oak wood fires.' },
  { id: 3, name: 'Garam Masala', category: 'Blends', price: 15, description: 'A heritage blend of 12 hand-roasted spices.' },
  { id: 4, name: 'Turmeric Powder', category: 'Ground', price: 10, description: 'High-curcumin turmeric sourced from Alleppey.' },
  { id: 5, name: 'Cardamom Pods', category: 'Whole', price: 18, description: 'Intense and sweet green cardamom from Kerala.' },
  { id: 6, name: 'Star Anise', category: 'Whole', price: 14, description: 'Whole star-shaped pods with a distinct liquorice flavor.' },
  { id: 7, name: 'Truffle Salt', category: 'Blends', price: 30, description: 'Exquisite sea salt infused with black winter truffles.' },
  { id: 8, name: 'Cinnamon Bark', category: 'Whole', price: 16, description: 'Ceylon cinnamon sticks with a delicate, sweet profile.' },
];

const Dashboard = () => {
  const [filter, setFilter] = useState('All');

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(p => p.category === filter);

  const categories = ['All', 'Whole', 'Ground', 'Blends'];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
      <FloatingSpices />

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Discover Our <span className="text-gradient">Collection</span></h1>
          <p className="text-gray-400 max-w-2xl">Explore our curated selection of the finest spices from around the world, processed with care to preserve their natural essence.</p>
        </header>

        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2 rounded-full border transition-all ${
                filter === cat
                ? 'bg-spice-saffron text-spice-dark border-spice-saffron font-bold'
                : 'border-white/10 text-gray-400 hover:border-spice-saffron/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
