'use client';

import { motion } from 'framer-motion';
import Header from '@/components/header';
import HeroSection from '@/components/sections/hero';
import FeaturesSection from '@/components/sections/features';
import CapabilitiesSection from '@/components/sections/capabilities';
import CTASection from '@/components/sections/cta';
import Footer from '@/components/footer';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export default function Home() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-background"
    >
      <Header />
      <main className="relative">
        <HeroSection />
        <FeaturesSection />
        <CapabilitiesSection />
        <CTASection />
      </main>
      <Footer />
    </motion.div>
  );
}
