import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

const Footer: React.FC = () => {
  const { isDark } = useThemeStore();

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <footer className={`${
      isDark ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'
    } transition-colors duration-300`}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-gold to-yellow-600 rounded-full flex items-center justify-center">
                <Coffee className="w-5 h-5 text-gray-900" />
              </div>
              <span className="text-xl font-bold">LuxeCafé</span>
            </div>
            <p className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            } leading-relaxed`}>
              Crafting exceptional coffee experiences with premium beans and artisanal expertise.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-gold">Quick Links</h3>
            <div className="space-y-2">
              {['Shop', 'About Us', 'Contact', 'Blog', 'FAQ'].map((link) => (
                <motion.a
                  key={link}
                  href="#"
                  className={`block text-sm ${
                    isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  } transition-colors`}
                  whileHover={{ x: 5 }}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-gold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className={`w-4 h-4 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`} />
                <span className={`text-sm ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  123 Coffee Street, Bean City
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className={`w-4 h-4 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`} />
                <span className={`text-sm ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  (555) 123-CAFE
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className={`w-4 h-4 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`} />
                <span className={`text-sm ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  hello@luxecafe.com
                </span>
              </div>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4 text-gold">Stay Connected</h3>
            <p className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            } mb-4`}>
              Subscribe to our newsletter for exclusive offers and coffee tips.
            </p>
            <div className="flex space-x-3 mb-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className={`p-2 rounded-full ${
                    isDark ? 'bg-gray-800 text-gray-400 hover:text-white' : 'bg-white text-gray-600 hover:text-gray-900'
                  } transition-colors`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className={`mt-8 pt-8 border-t ${
            isDark ? 'border-gray-800' : 'border-gray-200'
          } text-center`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className={`text-sm ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            © 2024 LuxeCafé. All rights reserved. Crafted with ❤️ and ☕
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;