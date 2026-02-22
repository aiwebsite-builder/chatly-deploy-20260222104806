import React from 'react';
import { motion } from 'framer-motion';
import { Sparkle } from 'lucide-react';

export default function Showcase() {
  return (
    <section id="showcase" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-indigo-500/10 rounded-3xl blur-2xl z-0 transform -rotate-3"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 transform rotate-3 hover:rotate-0 transition-transform duration-500 ease-in-out bg-gradient-to-br from-gray-50 to-white">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
              alt="AI-generated website preview"
              className="object-cover w-full h-full"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center mb-4 bg-purple-50 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
            <Sparkle className="w-4 h-4 mr-2" />
            See it in action
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            Your Vision, <span className="text-purple-600">Perfectly Realized</span>.
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            SiteCrafter goes beyond templates, understanding your intent to generate unique, pixel-perfect designs. From e-commerce to portfolios, get a site that truly reflects your brand.
          </p>
          <ul className="space-y-4 text-left text-lg text-gray-700 mb-10">
            <li className="flex items-start">
              <Sparkle className="w-6 h-6 text-purple-500 mr-3 flex-shrink-0 mt-1" />
              <span>AI-driven design engine adapts to your content and brand.</span>
            </li>
            <li className="flex items-start">
              <Sparkle className="w-6 h-6 text-purple-500 mr-3 flex-shrink-0 mt-1" />
              <span>Real-time previews and instant publishing.</span>
            </li>
            <li className="flex items-start">
              <Sparkle className="w-6 h-6 text-purple-500 mr-3 flex-shrink-0 mt-1" />
              <span>SEO optimized out-of-the-box for better visibility.</span>
            </li>
          </ul>
          <button className="px-8 py-4 bg-purple-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-purple-700 transition-all duration-200 transform hover:-translate-y-1 hover:shadow-xl">
            Explore Demos
          </button>
        </motion.div>
      </div>
    </section>
  );
}
