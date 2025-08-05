import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useThemeStore } from '../store/themeStore';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  const { items, isOpen, toggleCart, updateQuantity, removeItem, getTotalPrice } = useCartStore();
  const { isDark } = useThemeStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
          />

          {/* Cart Panel */}
          <motion.div
            className={`fixed top-0 right-0 h-full w-full max-w-md ${
              isDark ? 'bg-gray-900' : 'bg-white'
            } shadow-xl z-50 overflow-hidden`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            {/* Header */}
            <div className={`flex items-center justify-between p-6 border-b ${
              isDark ? 'border-gray-800' : 'border-gray-200'
            }`}>
              <h2 className={`text-xl font-semibold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Shopping Cart ({items.length})
              </h2>
              <motion.button
                onClick={toggleCart}
                className={`p-2 rounded-full ${
                  isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                } transition-colors`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className={`w-5 h-5 ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`} />
              </motion.button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    className="flex flex-col items-center justify-center h-64"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <ShoppingBag className={`w-16 h-16 ${
                      isDark ? 'text-gray-600' : 'text-gray-400'
                    } mb-4`} />
                    <p className={`text-lg font-medium ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    } mb-2`}>
                      Your cart is empty
                    </p>
                    <p className={`text-sm ${
                      isDark ? 'text-gray-500' : 'text-gray-500'
                    } text-center`}>
                      Add some delicious items to get started
                    </p>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        className={`flex items-center space-x-4 p-4 rounded-lg ${
                          isDark ? 'bg-gray-800' : 'bg-gray-50'
                        }`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        layout
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1">
                          <h3 className={`font-medium ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            {item.product.name}
                          </h3>
                          <p className="text-gold font-semibold">
                            ${item.product.price.toFixed(2)}
                          </p>
                        </div>

                        <div className="flex items-center space-x-2">
                          <motion.button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className={`p-1 rounded ${
                              isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
                            } transition-colors`}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Minus className={`w-4 h-4 ${
                              isDark ? 'text-gray-300' : 'text-gray-600'
                            }`} />
                          </motion.button>
                          
                          <span className={`w-8 text-center ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            {item.quantity}
                          </span>
                          
                          <motion.button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className={`p-1 rounded ${
                              isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
                            } transition-colors`}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Plus className={`w-4 h-4 ${
                              isDark ? 'text-gray-300' : 'text-gray-600'
                            }`} />
                          </motion.button>
                        </div>

                        <motion.button
                          onClick={() => removeItem(item.product.id)}
                          className="p-1 text-red-500 hover:text-red-600 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <X className="w-4 h-4" />
                        </motion.button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <motion.div
                className={`p-6 border-t ${
                  isDark ? 'border-gray-800' : 'border-gray-200'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-lg font-semibold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    Total:
                  </span>
                  <span className="text-xl font-bold text-gold">
                    ${getTotalPrice().toFixed(2)}
                  </span>
                </div>

                <Link to="/checkout" onClick={toggleCart}>
                  <motion.button
                    className="w-full bg-gold text-gray-900 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Proceed to Checkout
                  </motion.button>
                </Link>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;