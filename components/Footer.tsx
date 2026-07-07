'use client';

import type { ReactElement } from 'react';
import { motion } from 'framer-motion';
import { socialLinks, navLinks } from '@/data';

const iconMap: Record<string, ReactElement> = {
  github: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  ),
  linkedin: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  mail: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
  ),
  medium: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.11-.53 5.62-1.18 5.62-.66 0-1.18-2.51-1.18-5.62 0-3.11.53-5.62 1.18-5.62.66 0 1.18 2.51 1.18 5.62"/>
    </svg>
  ),
};

// Split nav links into two balanced columns
const navCol1 = navLinks.slice(0, Math.ceil(navLinks.length / 2));
const navCol2 = navLinks.slice(Math.ceil(navLinks.length / 2));

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/8">
      {/* Animated glow top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#e95d2c]/40 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-[#e95d2c]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Main grid: brand | nav-col-1 | nav-col-2 | connect */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-10 mb-10">

          {/* Brand */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => scrollTo('#home')}
              className="font-heading font-bold text-2xl text-white text-left w-fit"
            >
              <span className="gradient-text">Atharv Ambekar</span>
            </button>
            <p className="text-slate-400 text-sm leading-relaxed max-w-[260px]">
              AI Engineer · Blogger. Building intelligent systems and sharing the journey.
            </p>
          </div>

          {/* Navigate — column 1 */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] mb-5">
              Navigate
            </h4>
            <ul className="flex flex-col gap-3">
              {navCol1.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-slate-400 hover:text-white transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigate — column 2 */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] mb-5 invisible">
              &nbsp;
            </h4>
            <ul className="flex flex-col gap-3">
              {navCol2.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-slate-400 hover:text-white transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] mb-5">
              Connect
            </h4>
            <ul className="flex flex-col gap-3">
              {socialLinks.map((social) => (
                <li key={social.platform}>
                  <motion.a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-[#b0cee2] transition-colors group"
                  >
                    <span className="text-slate-600 group-hover:text-[#e95d2c] transition-colors flex-shrink-0">
                      {iconMap[social.icon]}
                    </span>
                    {social.platform}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent mb-6" />

        {/* Bottom bar */}
        <div className="flex items-center justify-center gap-2 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} Atharv Ambekar. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
