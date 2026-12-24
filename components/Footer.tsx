'use client';

import { motion } from 'framer-motion';
import { socialLinks, navLinks, contactInfo } from '@/data';
import { SocialIcon } from '@/components/ui';



// Split nav links into two balanced columns
const navCol1 = navLinks.slice(0, Math.ceil(navLinks.length / 2));
const navCol2 = navLinks.slice(Math.ceil(navLinks.length / 2));

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    if (el) {
      if (window.lenis) {
        window.lenis.scrollTo(el);
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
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
              AI / ML · Data Analytics · Technical Blogger. Building LLM &amp; ML systems, extracting insights from data, and sharing the journey.
            </p>
            <p className="text-xs text-slate-500">{contactInfo.location}</p>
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
            <ul className="flex flex-col gap-3 lg:pt-[1.875rem]">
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
                      <SocialIcon platform={social.icon} className="w-4 h-4" />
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
