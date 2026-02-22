import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="cta" className="relative py-20 md:py-28 bg-indigo-700 overflow-hidden text-center">
      <div className="absolute inset-0 z-0 opacity-10">
        <svg className="w-full h-full" fill="none" viewBox="0 0 1600 800">
          <defs>
            <pattern id="pattern-cta" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M-3 13H43V-3H-3L-3 13ZM15 53H61V37H15L15 53Z" className="text-indigo-600 opacity-20" fill="currentColor"></path>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern-cta)"></rect>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight"
        >
          Ready to Build Your Dream Website?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-xl text-indigo-200 mb-10 max-w-2xl mx-auto"
        >
          Join thousands of creators who are revolutionizing their online presence with SiteCrafter.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center justify-center px-10 py-5 bg-white text-indigo-700 text-xl font-bold rounded-xl shadow-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
        >
          Get Started for Free
          <ArrowRight className="ml-3 w-6 h-6" />
        </motion.button>
      </div>
    </section>
  );
}
