'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence, type Variants } from 'framer-motion';
import { MagneticButton } from '@/components/ui';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ArrowRight, Download, ChevronDown, FileText } from 'lucide-react';
import { blogPosts } from '@/data/blog';
import { contactInfo } from '@/data';

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const resumeMenuRef = useRef<HTMLDivElement>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (resumeMenuRef.current && !resumeMenuRef.current.contains(event.target as Node)) {
        setResumeOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setResumeOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center grid-bg overflow-hidden"
    >
      {/* ── Background ambient glows ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      {/* ── Full-bleed portrait (right half, absolute) ── */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 md:inset-auto md:right-0 md:top-0 md:h-full md:w-[55%] lg:w-[48%]
          pointer-events-none select-none z-0"
      >
        {/* Mobile: darken + gradient so headline stays readable over full-bleed photo */}
        <div
          className="md:hidden absolute inset-0 z-[2] bg-gradient-to-b from-blue-950 via-blue-950/85 to-blue-950/40 pointer-events-none"
          aria-hidden
        />
        {/* Photo — single mask gradient fades all 4 edges cleanly */}
        <div className="relative z-[1] w-full h-full max-md:opacity-[0.45]">
          {/* Fade overlays — reliable cross-browser alternative to mask-composite */}
          {/* Left fade */}
          <div className="absolute inset-y-0 left-0 w-[32%] z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, #1a2730 0%, transparent 100%)' }} />
          {/* Right fade */}
          <div className="absolute inset-y-0 right-0 w-[20%] z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, #1a2730 0%, transparent 100%)' }} />
          {/* Top fade */}
          <div className="absolute inset-x-0 top-0 h-[18%] z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, #1a2730 0%, transparent 100%)' }} />
          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-[20%] z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to top, #1a2730 0%, transparent 100%)' }} />
          <Image
            src="/profile.png"
            alt="Atharv Ambekar"
            fill
            className="object-cover object-top"
            priority
          />
        </div>

        {/* ── Floating badges (tablet/desktop only — avoids overlap & clipping on narrow viewports) ── */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block pointer-events-auto absolute top-28 right-4 sm:right-8 lg:right-16 max-w-[calc(100vw-2rem)]
            glass neo-raised neon-border px-4 py-3 rounded-2xl z-[3]"
        >
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mb-1">Latest</p>
          <p className="text-sm font-bold text-white">{blogPosts.length}+ Blogs</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block pointer-events-auto absolute bottom-28 sm:bottom-24 right-4 sm:right-8 lg:right-20 max-w-[calc(100vw-2rem)]
            glass neo-raised neon-border px-4 py-3 rounded-2xl z-[3]"
        >
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mb-1">Currently Exploring</p>
          <p className="text-sm font-bold text-white">RAG &amp; Explainable AI</p>
        </motion.div>
      </motion.div>

      {/* ── Main content ── */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-32 md:pb-24"
      >
        {/* Left col — on md+ portrait stays right; on mobile content is full-width over gradient */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start max-w-xl lg:max-w-2xl max-md:mx-auto max-md:max-w-lg"
        >
          {/* Tagline pill */}
          <motion.div variants={itemVariants} className="max-md:w-full max-md:flex max-md:justify-center">
            <span className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full
              text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-center
              bg-[#e95d2c]/10 text-[#e95d2c] neo-badge max-md:max-w-full max-md:flex-wrap max-md:justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e95d2c] animate-pulse shrink-0" />
              AI / ML&nbsp;•&nbsp;DATA ANALYTICS&nbsp;•&nbsp;RESEARCH
            </span>
          </motion.div>

          {/* Mobile: same info as floating badges, inline — no overlap with photo or scroll cue */}
          <motion.div
            variants={itemVariants}
            className="md:hidden flex flex-wrap gap-2 mb-6 w-full justify-center sm:justify-start"
          >
            <div className="glass neo-raised neon-border px-3 py-2 rounded-xl">
              <p className="text-[9px] text-slate-400 font-semibold uppercase tracking-widest">Latest</p>
              <p className="text-xs font-bold text-white">{blogPosts.length}+ Blogs</p>
            </div>
            <div className="glass neo-raised neon-border px-3 py-2 rounded-xl">
              <p className="text-[9px] text-slate-400 font-semibold uppercase tracking-widest">Exploring</p>
              <p className="text-xs font-bold text-white">RAG &amp; Explainable AI</p>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-heading font-bold leading-[1.05] mb-6 max-md:text-center w-full"
          >
            <span className="block text-4xl sm:text-6xl xl:text-7xl text-white">
              Hi, I&apos;m{' '}
              <span className="gradient-text text-glow glitch-text">Atharv Ambekar</span>
            </span>
            <span className="block text-3xl sm:text-5xl xl:text-6xl text-slate-300 mt-2">
              I build, analyze &amp; share.
            </span>
          </motion.h1>

          {/* Intro */}
          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 max-w-lg max-md:mx-auto max-md:text-center"
          >
            Final-year B.Tech (CSE – Honours in AI &amp; DS) student building hybrid RAG pipelines, supervised ML models, and explainable deep learning systems — backed by strong EDA, SQL, and model evaluation. Research presented at COMPUTINCOM 2026.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 max-md:justify-center max-md:w-full"
          >
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm
                btn-primary"
            >
              View My Work
              <ArrowRight size={16} />
            </MagneticButton>
            <div ref={resumeMenuRef} className="relative inline-block z-30">
              <MagneticButton
                onClick={() => setResumeOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm
                  btn-ghost"
              >
                <Download size={16} />
                Download CV
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${resumeOpen ? 'rotate-180' : ''}`}
                />
              </MagneticButton>

              <AnimatePresence>
                {resumeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 max-md:left-1/2 max-md:-translate-x-1/2 mt-3 w-72 p-2 rounded-2xl
                      bg-[#141f27]/95 backdrop-blur-xl border border-[#b0cee2]/15 neo-modal z-50"
                    role="menu"
                    aria-label="Download Resume Options"
                  >
                    {contactInfo.resumes.map((resume) => (
                      <a
                        key={resume.filename}
                        href={resume.href}
                        download={resume.filename}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setResumeOpen(false)}
                        role="menuitem"
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#e95d2c]/12
                          border border-transparent hover:border-[#e95d2c]/25 transition-all group"
                      >
                        <div className="mt-0.5 p-2 rounded-lg bg-[#e95d2c]/15 text-[#e95d2c] shrink-0">
                          <FileText size={16} />
                        </div>
                        <div className="min-w-0 text-left">
                          <p className="text-sm font-semibold text-white group-hover:text-[#b0cee2] transition-colors">
                            {resume.label}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                            {resume.subtitle}
                          </p>
                        </div>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="mt-10 sm:mt-14 flex flex-wrap gap-8 max-md:justify-center"
          >
            {[
              { val: 8, label: 'Projects', suffix: '+' },
              { val: blogPosts.length, label: 'Blog Posts', suffix: '+' },
              { val: 1, label: 'Paper Presented', suffix: '' },
            ].map(({ val, label, suffix }) => (
              <div key={label} className="flex flex-col">
                <span className="font-heading font-bold text-2xl gradient-text">
                  <AnimatedCounter end={val} suffix={suffix} />
                </span>
                <span className="text-slate-500 text-xs mt-0.5">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none"
      >
        <span className="text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-blue-500/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
