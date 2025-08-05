import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCartStore();
  const { isDark } = useThemeStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        className={`group relative overflow-hidden rounded-xl ${
          isDark ? 'bg-gray-800' : 'bg-white'
        } shadow-lg hover:shadow-xl transition-all duration-300`}
        whileHover={{ y: -5 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden aspect-square">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Actions */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              className="p-2 bg-white rounded-full shadow-lg text-gray-700 hover:text-red-500 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Stock Badge */}
          {!product.inStock && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
              Out of Stock
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              product.category === 'coffee' ? 'bg-amber-100 text-amber-800' :
              product.category === 'tea' ? 'bg-green-100 text-green-800' :
              product.category === 'pastries' ? 'bg-pink-100 text-pink-800' :
              product.category === 'accessories' ? 'bg-purple-100 text-purple-800' :
              product.category === 'gifts' ? 'bg-red-100 text-red-800' :
              product.category === 'subscriptions' ? 'bg-indigo-100 text-indigo-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {product.category}
            </span>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className={`text-sm ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {product.rating}
              </span>
            </div>
          </div>

          <h3 className={`text-lg font-semibold mb-2 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {product.name}
          </h3>

          <p className={`text-sm ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          } mb-4 line-clamp-2`}>
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-gold">
              ${product.price.toFixed(2)}
            </span>

            <motion.button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                product.inStock
                  ? 'bg-gold text-gray-900 hover:bg-yellow-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              whileHover={product.inStock ? { scale: 1.05 } : {}}
              whileTap={product.inStock ? { scale: 0.95 } : {}}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;