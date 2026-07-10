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
  return (
    <main className="relative min-h-screen bg-blue-950 overflow-x-hidden grid-bg">
      <SplashScreen />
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
    </main>
  );
}
