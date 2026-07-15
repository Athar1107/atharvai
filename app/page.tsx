'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SplashScreen from '@/components/SplashScreen';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import TechStack from '@/components/TechStack';
import Blog from '@/components/Blog';
import Experience from '@/components/Experience';
import ContactClient from '@/components/ContactClient';
import Footer from '@/components/Footer';
import { ScrollReveal } from '@/components/ui';

export default function Home() {
  const [splashComplete, setSplashComplete] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#1a2730] overflow-x-hidden grid-bg">
      {/* Cinematic anti-gravity splash screen */}
      <AnimatePresence>
        {!splashComplete && (
          <SplashScreen 
            onComplete={() => setSplashComplete(true)} 
          />
        )}
      </AnimatePresence>

      {/* Main Website Wrapper with continuous reveal scale animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={splashComplete ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="origin-center"
      >
        <Navbar />
        <Hero />
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        <ScrollReveal>
          <TechStack />
        </ScrollReveal>
        <ScrollReveal>
          <Blog />
        </ScrollReveal>
        <ScrollReveal>
          <Experience />
        </ScrollReveal>
        <ScrollReveal>
          <ContactClient />
        </ScrollReveal>
        <ScrollReveal>
          <Footer />
        </ScrollReveal>
      </motion.div>
    </main>
  );
}
