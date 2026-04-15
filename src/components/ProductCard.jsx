import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="relative group glass rounded-2xl overflow-hidden p-4 flex flex-col h-full transition-all hover:border-spice-saffron/30"
    >
      <div className="relative h-48 mb-6 overflow-hidden rounded-xl bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center">
        {/* Mock Jar / Product Image */}
        <motion.div
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-32 h-32 relative"
        >
          <div className="absolute inset-0 bg-spice-saffron/20 rounded-full blur-2xl" />
          <div className="w-full h-full bg-gradient-to-b from-spice-saffron to-spice-red rounded-lg shadow-2xl flex items-center justify-center text-4xl transform -rotate-12 group-hover:rotate-0 transition-transform duration-500">
             🏺
          </div>
        </motion.div>

        {/* Floating powder effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-spice-saffron rounded-full"
              animate={{
                y: [0, -40],
                x: [0, (i - 3) * 10],
                opacity: [1, 0],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.1,
              }}
              style={{ top: '70%', left: '50%' }}
            />
          ))}
        </div>
      </div>

      <div className="flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white group-hover:text-spice-saffron transition-colors">
            {product.name}
          </h3>
          <span className="text-spice-saffron font-bold">${product.price}</span>
        </div>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-spice-red to-spice-brown flex items-center justify-center space-x-2 font-medium hover:brightness-110 transition-all active:scale-95"
      >
        <Plus size={18} />
        <span>Add to Cart</span>
      </button>
    </motion.div>
  );
};

export default ProductCard;
