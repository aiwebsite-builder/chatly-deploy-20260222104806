import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Bot, PenTool, Globe, Zap, Palette } from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'AI-Powered Content',
    description: 'Generate compelling headlines, body text, and calls-to-action with our smart content engine.',
  },
  {
    icon: LayoutGrid,
    title: 'Dynamic Layouts',
    description: 'Our AI intelligently designs responsive and visually stunning layouts for any device.',
  },
  {
    icon: Palette,
    title: 'Brand Consistency',
    description: 'Maintain your brand\'s unique look and feel across all pages with automated style guides.',
  },
  {
    icon: PenTool,
    title: 'Intuitive Drag & Drop',
    description: 'Fine-tune every detail with our easy-to-use editor. No coding required.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Optimize your site for international audiences with built-in multi-language support.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast Hosting',
    description: 'Deploy your website to our global CDN for blazing-fast load times and reliability.',
  },
];

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="features" className="py-20 md:py-28 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6"
        >
          Unlock the Power of AI Web Creation
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto"
        >
          SiteCrafter provides a comprehensive suite of AI tools to build, manage, and scale your online presence effortlessly.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-left transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <feature.icon className="w-10 h-10 text-indigo-600 mb-5" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
