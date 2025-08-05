import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, Navigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Share2, Plus, Minus } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { products } from '../data/products';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const { addItem } = useCartStore();
  const { isDark } = useThemeStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Regular');

  const product = products.find(p => p.id === id);

  if (!product) {
    return <Navigate to="/shop" replace />;
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const sizes = ['Small', 'Regular', 'Large'];

  return (
    <div className={`pt-24 min-h-screen ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <motion.img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </div>
            
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <motion.button
                className={`p-3 ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                } rounded-full shadow-lg hover:bg-red-50 transition-colors`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
              </motion.button>
              <motion.button
                className={`p-3 ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                } rounded-full shadow-lg hover:bg-blue-50 transition-colors`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Share2 className="w-5 h-5 text-gray-600 hover:text-blue-500" />
              </motion.button>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Category Badge */}
            <motion.span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
                product.category === 'coffee' ? 'bg-amber-100 text-amber-800' :
                product.category === 'tea' ? 'bg-green-100 text-green-800' :
                product.category === 'pastries' ? 'bg-pink-100 text-pink-800' :
                product.category === 'accessories' ? 'bg-purple-100 text-purple-800' :
                product.category === 'gifts' ? 'bg-red-100 text-red-800' :
                product.category === 'subscriptions' ? 'bg-indigo-100 text-indigo-800' :
                'bg-blue-100 text-blue-800'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {product.category}
            </motion.span>

            {/* Product Name */}
            <motion.h1
              className={`text-4xl font-bold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {product.name}
            </motion.h1>

            {/* Rating */}
            <motion.div
              className="flex items-center space-x-4 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className={`text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {product.rating} ({product.reviews.length} reviews)
              </span>
            </motion.div>

            {/* Price */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <span className="text-4xl font-bold text-gold">
                ${product.price.toFixed(2)}
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              className={`text-lg mb-8 leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {product.description}
            </motion.p>

            {/* Size Selection (for coffee and tea) */}
            {(product.category === 'coffee' || product.category === 'tea') && (
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <h3 className={`text-lg font-semibold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Size
                </h3>
                <div className="flex space-x-3">
                  {sizes.map((size) => (
                    <motion.button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        selectedSize === size
                          ? 'bg-gold text-gray-900'
                          : isDark 
                            ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' 
                            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Quantity */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <h3 className={`text-lg font-semibold mb-3 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Quantity
              </h3>
              <div className="flex items-center space-x-4">
                <div className={`flex items-center border rounded-lg ${
                  isDark ? 'border-gray-700' : 'border-gray-300'
                }`}>
                  <motion.button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className={`p-3 ${
                      isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                    } transition-colors`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Minus className={`w-4 h-4 ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`} />
                  </motion.button>
                  <span className={`px-6 py-3 font-semibold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {quantity}
                  </span>
                  <motion.button
                    onClick={() => setQuantity(quantity + 1)}
                    className={`p-3 ${
                      isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                    } transition-colors`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Plus className={`w-4 h-4 ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`} />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Add to Cart */}
            <motion.div
              className="flex space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <motion.button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center space-x-2 py-4 rounded-lg font-semibold transition-colors ${
                  product.inStock
                    ? 'bg-gold text-gray-900 hover:bg-yellow-600'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                whileHover={product.inStock ? { scale: 1.02 } : {}}
                whileTap={product.inStock ? { scale: 0.98 } : {}}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </span>
              </motion.button>
            </motion.div>

            {/* Product Details */}
            {(product.ingredients || product.nutrition) && (
              <motion.div
                className={`mt-12 p-6 ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                } rounded-xl shadow-lg`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                {product.ingredients && (
                  <div className="mb-6">
                    <h3 className={`text-lg font-semibold mb-3 ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      Ingredients
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.ingredients.map((ingredient, index) => (
                        <span
                          key={index}
                          className={`px-3 py-1 rounded-full text-sm ${
                            isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {product.nutrition && (
                  <div>
                    <h3 className={`text-lg font-semibold mb-3 ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                      Nutrition Information
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gold">
                          {product.nutrition.calories}
                        </div>
                        <div className={`text-sm ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Calories
                        </div>
                      </div>
                      {product.nutrition.caffeine && (
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gold">
                            {product.nutrition.caffeine}mg
                          </div>
                          <div className={`text-sm ${
                            isDark ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            Caffeine
                          </div>
                        </div>
                      )}
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gold">
                          {product.nutrition.sugar}g
                        </div>
                        <div className={`text-sm ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Sugar
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;