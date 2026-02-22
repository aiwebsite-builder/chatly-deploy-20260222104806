import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldHalf, Star } from 'lucide-react';

const logos = [
  { name: 'Tech Innovations', icon: Star },
  { name: 'Global Solutions', icon: CheckCircle2 },
  { name: 'Creative Hub', icon: ShieldHalf },
  { name: 'Future Forward', icon: Star },
  { name: 'NextGen Digital', icon: CheckCircle2 },
];

export default function Logos() {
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xl font-semibold text-gray-500 uppercase tracking-wider mb-12">
          Trusted by innovative teams worldwide
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-8 items-center justify-items-center"
        >
          {logos.map((logo, index) => (
            <motion.div key={index} variants={itemVariants} className="flex items-center justify-center">
              <logo.icon className="h-10 w-10 text-gray-400 mr-3" />
              <span className="text-gray-700 font-medium text-xl">{logo.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
