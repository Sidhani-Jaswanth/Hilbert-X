'use client';

import { motion } from 'framer-motion';

const features = [
  {
    title: 'Lightning Fast',
    description: 'Experience unprecedented speed with our optimized AI inference engine.',
    icon: '⚡',
  },
  {
    title: 'Highly Scalable',
    description: 'Handle millions of requests without compromising on performance or reliability.',
    icon: '📈',
  },
  {
    title: 'Enterprise Ready',
    description: 'Bank-grade security and compliance with industry standards and regulations.',
    icon: '🔒',
  },
  {
    title: 'Easy Integration',
    description: 'Simple APIs and comprehensive documentation for seamless integration.',
    icon: '🔧',
  },
  {
    title: '24/7 Support',
    description: 'Dedicated support team ready to help you succeed at every step.',
    icon: '🎯',
  },
  {
    title: 'Real-time Analytics',
    description: 'Gain insights into your AI models with advanced monitoring and analytics.',
    icon: '📊',
  },
];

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
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build, deploy, and scale intelligent applications.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-6 rounded-lg border border-border bg-background/50 hover:bg-background/80 hover:border-primary/20 transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
