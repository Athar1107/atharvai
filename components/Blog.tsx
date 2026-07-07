'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { SectionHeader, GlassCard } from '@/components/ui';
import { blogPosts } from '@/data/blog';
import { Terminal, Cpu, Settings, Clock, ExternalLink } from 'lucide-react';

const blogGradients = [
  'from-blue-600/30 to-indigo-600/30',
  'from-cyan-600/30 to-teal-600/30',
  'from-purple-600/30 to-pink-600/30',
];

const blogIcons = [
  <Terminal key="terminal" size={48} className="text-cyan-400" />,
  <Cpu key="cpu" size={48} className="text-blue-500" />,
  <Settings key="settings" size={48} className="text-cyan-400" />,
];

export default function Blog() {
  return (
    <section id="blog" className="section-padding relative overflow-hidden">
      {/* glow */}
      <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-purple-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Blog"
          title="Thoughts & Tutorials"
          subtitle="I write to learn and share. Here are some articles on AI, ML, and the builder mindset."
        />

        <div className={`grid gap-6 items-stretch ${
          blogPosts.length === 1 ? 'max-w-md mx-auto' :
          blogPosts.length === 2 ? 'max-w-3xl mx-auto md:grid-cols-2' :
          'md:grid-cols-3'
        }`}>
          {blogPosts.map((post, i) => (
            <GlassCard key={post.id} delay={i * 0.1} className="group overflow-hidden p-0">
              {/* Cover */}
              <div className={`relative h-48 flex-shrink-0 bg-gradient-to-br ${blogGradients[i % blogGradients.length]} overflow-hidden`}>
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 grid-bg opacity-30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0.8 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.3 }}
                        className="select-none"
                      >
                        {blogIcons[i % blogIcons.length]}
                      </motion.div>
                    </div>
                  </>
                )}
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {/* Date badge */}
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium
                    bg-black/60 backdrop-blur-sm border border-white/10 text-white tracking-wide">
                    {post.date}
                  </span>
                </div>
                <div className="absolute inset-0 bg-[#e95d2c]/0 group-hover:bg-[#e95d2c]/5 transition-colors duration-300" />
              </div>

              {/* Content — flex-1 so all cards same height, footer pinned to bottom */}
              <div className="p-6 flex flex-col flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3 min-h-[28px]">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-md text-xs font-medium
                      bg-slate-800/80 border border-slate-700/80 text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-heading font-bold text-white text-base leading-snug mb-3
                  group-hover:text-[#b0cee2] transition-colors duration-200 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
                  {post.excerpt}
                </p>

                {/* Footer — always at bottom */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-auto">
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Clock size={13} className="text-slate-600" />
                    {post.readTime}
                  </span>
                  <motion.a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 3 }}
                    className="text-xs font-semibold text-[#b0cee2] hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    Read Article
                    <ExternalLink size={12} />
                  </motion.a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* View all blogs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <motion.a
            href="https://medium.com/@atharvambekar1105"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold
              border border-[#b0cee2]/30 text-[#b0cee2] hover:bg-[#b0cee2]/8 transition-all duration-200"
          >
            Read All Articles
            <ExternalLink size={14} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
