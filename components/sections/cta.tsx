'use client';

import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section id="contact" className="py-20 md:py-32 relative border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of companies using Hilbert-X to build intelligent applications and drive innovation at scale.
          </p>

          {/* Input and CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
            <button className="btn btn-primary whitespace-nowrap px-6 py-3">
              Get Access
            </button>
          </motion.div>

          {/* Subtext */}
          <p className="mt-4 text-sm text-muted-foreground">
            Free for 30 days. No credit card required.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
