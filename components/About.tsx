'use client';

import { motion } from 'framer-motion';
import { SectionHeader, GlassCard } from '@/components/ui';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { stats, exploringItems, education, certifications } from '@/data';
import { blogPosts } from '@/data/blog';
import { Rocket, PenTool, Trophy, Brain, Cpu, GitBranch, Zap, Compass, GraduationCap, Award } from 'lucide-react';

const statIconMap: Record<string, React.ReactNode> = {
  'Projects Built': <Rocket size={32} className="text-blue-400" />,
  'Blog Posts': <PenTool size={32} className="text-cyan-400" />,
  'Achievements': <Trophy size={32} className="text-amber-400" />,
};

const exploringIconMap: Record<string, React.ReactNode> = {
  brain: <Brain size={24} className="text-cyan-400" />,
  cpu: <Cpu size={24} className="text-blue-500" />,
  gear: <GitBranch size={24} className="text-cyan-400" />,
  zap: <Zap size={24} className="text-blue-500" />,
};

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Builder. Learner. Storyteller."
          subtitle="Final-year AI & Data Science undergraduate building LLM retrieval systems, data-driven ML pipelines, and explainable deep learning research."
        />

        {/* Stats Grid */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {stats.map((stat) => {
            const val = stat.label === 'Blog Posts' ? blogPosts.length : stat.value;
            return { ...stat, value: val };
          }).map((stat, i) => (
            <GlassCard key={stat.label} delay={i * 0.08} className="p-6 text-center flex-1 min-w-[150px] lg:flex-none lg:w-64">
              <div className="flex justify-center mb-3">{statIconMap[stat.label]}</div>
              <div className="font-heading font-bold text-4xl gradient-text mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* About text + Currently Exploring */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8 items-stretch">
          {/* Bio */}
          <GlassCard className="p-8">
            <h3 className="font-heading font-bold text-xl text-white mb-4">Who I Am</h3>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I&apos;m Atharv Ambekar — a final-year B.Tech student in Computer Science &amp; Engineering (Honours in AI and Data Science) at Silver Oak University, graduating in 2027. I work across both <span className="text-slate-200 font-medium">AI/ML Engineering</span> and <span className="text-slate-200 font-medium">Data Analytics</span>.
              </p>
              <p>
                I build LLM-based retrieval systems in Python — including a hybrid BM25 and dense RAG pipeline with stage-isolated evaluation — alongside end-to-end supervised ML models, EDA, data visualisation, SQL analytics, and F1-based model evaluation.
              </p>
              <p>
                I presented my explainable deep learning research at <span className="text-slate-200 font-medium">COMPUTINCOM 2026</span> in Pune, serve as Secretary of the Silver Oak University IEEE Student Branch (225 members), and publish technical articles on Medium.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Python', 'RAG & LLMs', 'Deep Learning', 'Data Analysis & EDA', 'SQL', 'Explainable AI'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#e95d2c]/10 text-[#e95d2c] neo-badge"
                >
                  {tag}
                </span>
              ))}
            </div>
          </GlassCard>

          {/* Currently Exploring */}
          <GlassCard className="p-8 justify-center">
            <h3 className="font-heading font-bold text-xl text-white mb-6 flex items-center gap-2">
              <Compass size={22} className="text-cyan-400" />
              Currently Exploring
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {exploringItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.03 }}
                  className={`flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r ${item.color}
                    neo-raised cursor-default`}
                >
                  <div className="flex-shrink-0">{exploringIconMap[item.icon]}</div>
                  <span className="text-sm font-semibold text-white">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Education & Certifications */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <GlassCard className="p-8" delay={0.1}>
            <h3 className="font-heading font-bold text-xl text-white mb-5 flex items-center gap-2">
              <GraduationCap size={22} className="text-[#e95d2c]" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-4 rounded-xl bg-[#1a2730]/70 neo-raised"
                >
                  <h4 className="text-white font-semibold text-sm sm:text-base leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="text-[#e95d2c] text-sm font-medium mt-1">
                    {edu.institution}
                    {edu.location ? `, ${edu.location}` : ''}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <span className="px-2.5 py-0.5 rounded-full text-xs text-slate-300 bg-[#1a2730] neo-badge">
                      {edu.period}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-[#b0cee2] bg-[#e95d2c]/10 neo-badge">
                      {edu.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-8" delay={0.18}>
            <h3 className="font-heading font-bold text-xl text-white mb-5 flex items-center gap-2">
              <Award size={22} className="text-cyan-400" />
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="p-3.5 rounded-xl bg-[#1a2730]/70 neo-raised flex flex-col justify-between"
                >
                  <p className="text-sm font-semibold text-white leading-snug">
                    {cert.title}
                  </p>
                  <div className="flex items-center justify-between gap-2 mt-2">
                    <span className="text-xs text-slate-400">{cert.issuer}</span>
                    {cert.date && (
                      <span className="text-[10px] font-medium text-[#b0cee2] bg-[#1a2730] neo-badge px-2 py-0.5 rounded-full">
                        {cert.date}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
