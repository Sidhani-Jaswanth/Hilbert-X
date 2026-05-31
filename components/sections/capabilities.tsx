'use client';

import { motion } from 'framer-motion';

const capabilities = [
  {
    title: 'Natural Language Processing',
    description: 'Advanced NLP models for understanding and generating human language.',
    stats: '98.5% Accuracy',
  },
  {
    title: 'Computer Vision',
    description: 'State-of-the-art vision models for image and video analysis.',
    stats: '99.2% Accuracy',
  },
  {
    title: 'Predictive Analytics',
    description: 'Machine learning models for forecasting and trend analysis.',
    stats: '94.8% Accuracy',
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-20 md:py-32 relative border-t border-border">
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
            Advanced Capabilities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Leverage cutting-edge AI technologies to solve complex problems.
          </p>
        </motion.div>

        {/* Capabilities grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Card background with gradient border effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative p-8 rounded-lg border border-border bg-background/50 h-full">
                <div className="mb-4 inline-block px-3 py-1 bg-primary/10 rounded-full">
                  <span className="text-sm font-medium text-primary">
                    {capability.stats}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold mb-3">
                  {capability.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {capability.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
