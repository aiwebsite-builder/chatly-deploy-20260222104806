import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32 bg-white min-h-screen flex items-center justify-center">
      <div className="glow-effect"></div> {/* Subtle background glow */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="inline-flex items-center mb-6 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          AI-Powered Web Design
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 max-w-4xl mx-auto leading-tight"
        >
          Craft Stunning Websites <span className="text-indigo-600">Instantly</span> with AI.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
        >
          From concept to launch, SiteCrafter uses intelligent AI to build beautiful, responsive, and high-performing websites tailored to your vision in minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
        >
          <button className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-indigo-700 transition-all duration-200 transform hover:-translate-y-1 hover:shadow-xl">
            Start Building for Free
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
          <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 text-lg font-semibold rounded-xl border border-indigo-200 shadow-md hover:bg-indigo-50 transition-all duration-200 transform hover:-translate-y-1 hover:shadow-lg">
            Learn More
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.2, 0.7, 0.4, 1] }}
          className="mt-20 relative w-full max-w-6xl mx-auto aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border border-gray-100 transform rotate-x-6 rotate-y-3 translate-z-10 bg-gradient-to-br from-indigo-50 to-white"
          style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
        >
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80"
            alt="AI Website Builder Interface"
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/20 via-transparent to-transparent opacity-70"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        </motion.div>
      </div>
    </section>
  );
}
