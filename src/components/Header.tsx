import React from 'react';
import { Sparkle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="absolute top-0 left-0 right-0 z-50 py-6"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Sparkle className="w-7 h-7 text-indigo-600" />
          <span className="font-bold text-2xl text-gray-900">SiteCrafter</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-gray-600 text-lg">
          <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
          <a href="#showcase" className="hover:text-indigo-600 transition-colors">Showcase</a>
          <a href="#cta" className="hover:text-indigo-600 transition-colors">Pricing</a>
        </nav>
        <button className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors duration-200 shadow-md hover:shadow-lg">
          Get Started
        </button>
      </div>
    </motion.header>
  );
}
