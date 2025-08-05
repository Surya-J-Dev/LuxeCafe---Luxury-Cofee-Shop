import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Coffee Cup */}
        <motion.div
          className="w-16 h-16 border-2 border-gold rounded-full flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          {/* Steam Animation */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1 h-4 bg-gold rounded-full opacity-60"
                style={{ marginLeft: i * 4 }}
                animate={{
                  y: [-10, -20, -10],
                  opacity: [0.6, 0.3, 0.6]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </motion.div>
        
        <motion.p
          className="text-gold text-sm mt-4 text-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Brewing your experience...
        </motion.p>
      </motion.div>
    </div>
  );
};

export default LoadingSpinner;