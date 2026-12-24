'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui';
import {
  SiPython, SiTensorflow, SiPytorch, SiOpencv,
  SiHtml5, SiCss, SiJavascript, SiReact, SiNextdotjs,
  SiTailwindcss, SiMysql, SiGit, SiGithub, SiScikitlearn,
  SiNumpy, SiPandas, SiLangchain, SiFastapi, SiStreamlit,
  SiFigma, SiCanva, SiAffinity, SiDavinciresolve,
} from 'react-icons/si';
import {
  Database,
  FileSpreadsheet,
  BarChart3,
  LineChart,
  Sparkles,
  Search,
  BookOpen,
  FileText,
  FlaskConical,
  Presentation,
  type LucideIcon,
} from 'lucide-react';
import type { IconType } from 'react-icons';

/* ─── Data ─────────────────────────────────────────────────── */

type Skill = { name: string; icon: IconType | LucideIcon; iconColor: string };

const categories: Array<{
  id: string;
  name: string;
  accent: string;
  description: string;
  skills: Skill[];
}> = [
  {
    id: 'ai',
    name: 'AI / ML & GenAI',
    accent: '#e95d2c',
    description: 'Deep learning, LLMs, hybrid RAG & serving',
    skills: [
      { name: 'Python',             icon: SiPython,      iconColor: '#3776AB' },
      { name: 'TensorFlow',         icon: SiTensorflow,  iconColor: '#FF6F00' },
      { name: 'PyTorch',            icon: SiPytorch,     iconColor: '#EE4C2C' },
      { name: 'OpenCV',             icon: SiOpencv,      iconColor: '#5C3EE8' },
      { name: 'Scikit-learn',       icon: SiScikitlearn, iconColor: '#F7931E' },
      { name: 'LangChain',          icon: SiLangchain,   iconColor: '#b0cee2' },
      { name: 'RAG & LLMs',         icon: Sparkles,      iconColor: '#e95d2c' },
      { name: 'FastAPI',            icon: SiFastapi,     iconColor: '#009688' },
      { name: 'ChromaDB & BM25',    icon: Search,        iconColor: '#38BDF8' },
      { name: 'Prompt Engineering', icon: FileText,      iconColor: '#FBBF24' },
    ],
  },
  {
    id: 'data',
    name: 'Data & Analytics',
    accent: '#b0cee2',
    description: 'SQL, EDA, visualisation & model evaluation',
    skills: [
      { name: 'SQL',               icon: Database,        iconColor: '#4DABCF' },
      { name: 'MySQL',             icon: SiMysql,         iconColor: '#4479A1' },
      { name: 'Pandas',            icon: SiPandas,        iconColor: '#7C4DFF' },
      { name: 'NumPy',             icon: SiNumpy,         iconColor: '#4DABCF' },
      { name: 'Microsoft Excel',   icon: FileSpreadsheet, iconColor: '#217346' },
      { name: 'Matplotlib',        icon: LineChart,       iconColor: '#60A5FA' },
      { name: 'Data Cleaning & EDA', icon: BarChart3,     iconColor: '#34D399' },
      { name: 'Model Evaluation',  icon: FlaskConical,    iconColor: '#F59E0B' },
      { name: 'Streamlit',         icon: SiStreamlit,     iconColor: '#FF4B4B' },
    ],
  },
  {
    id: 'web',
    name: 'Web Dev & VCS',
    accent: '#7ba4c2',
    description: 'Frontend development & version control',
    skills: [
      { name: 'HTML',         icon: SiHtml5,       iconColor: '#E34F26' },
      { name: 'CSS',          icon: SiCss,         iconColor: '#1572B6' },
      { name: 'JavaScript',   icon: SiJavascript,  iconColor: '#F7DF1E' },
      { name: 'React',        icon: SiReact,       iconColor: '#61DAFB' },
      { name: 'Next.js',      icon: SiNextdotjs,   iconColor: '#ffffff' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, iconColor: '#06B6D4' },
      { name: 'Git',          icon: SiGit,         iconColor: '#F05032' },
      { name: 'GitHub',       icon: SiGithub,      iconColor: '#e2e8f0' },
    ],
  },
  {
    id: 'creative',
    name: 'Research & Creative',
    accent: '#b0cee2',
    description: 'Research communication & design toolkit',
    skills: [
      { name: 'Literature Review',       icon: BookOpen,         iconColor: '#38BDF8' },
      { name: 'Experiment Docs',         icon: FlaskConical,     iconColor: '#A78BFA' },
      { name: 'Technical Writing',       icon: FileText,         iconColor: '#e95d2c' },
      { name: 'Research Presentation',   icon: Presentation,     iconColor: '#34D399' },
      { name: 'Figma',                   icon: SiFigma,          iconColor: '#F24E1E' },
      { name: 'Canva',                   icon: SiCanva,          iconColor: '#00C4CC' },
      { name: 'Affinity',                icon: SiAffinity,       iconColor: '#8B98C2' },
      { name: 'DaVinci Resolve',         icon: SiDavinciresolve, iconColor: '#b0cee2' },
    ],
  },
];

/* ─── Skill Chip ────────────────────────────────────────────── */

function SkillChip({
  skill,
  accent,
  delay,
}: {
  skill: Skill;
  accent: string;
  delay: number;
}) {
  const Icon = skill.icon;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      className="group relative flex items-center gap-2 px-3 py-2 rounded-xl
        bg-[#1a2730] neo-raised select-none cursor-default"
    >
      <Icon style={{ color: skill.iconColor }} className="w-[18px] h-[18px] flex-shrink-0" />
      <span className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">
        {skill.name}
      </span>
      {/* Hover glow overlay */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `0 0 20px ${accent}30, inset 0 0 12px ${accent}0a` }}
      />
    </motion.div>
  );
}

/* ─── Category Panel ────────────────────────────────────────── */

function CategoryPanel({
  cat,
  index,
  side,
}: {
  cat: (typeof categories)[0];
  index: number;
  side: 'left' | 'right';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === 'left' ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative p-6 lg:p-8"
    >
      {/* Top accent line on the panel */}
      <div
        className="absolute top-0 left-6 lg:left-8 right-6 lg:right-8 h-px"
        style={{ background: `linear-gradient(90deg, ${cat.accent}60, transparent)` }}
      />

      {/* Category label node */}
      <div
        className="inline-flex items-center gap-2.5 mb-5 px-4 py-2 rounded-xl neo-raised"
        style={{
          background: `linear-gradient(135deg, ${cat.accent}18 0%, transparent 100%)`,
          borderColor: `${cat.accent}35`,
        }}
      >
        <div
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ background: cat.accent }}
        />
        <span className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-white">
          {cat.name}
        </span>
      </div>

      {/* Sub-label */}
      <p className="text-[11px] text-slate-500 mb-4 ml-0.5">{cat.description}</p>

      {/* Skill chips */}
      <div className="flex flex-wrap gap-2">
        {cat.skills.map((skill, si) => (
          <SkillChip
            key={skill.name}
            skill={skill}
            accent={cat.accent}
            delay={index * 0.08 + si * 0.045}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Tree Connector ────────────────────────────────────────── */

/**
 * Draws the horizontal bar + two vertical drops that link the trunk
 * line to the two category panels below.
 * The bar spans from the centre of the left column (25%) to the
 * centre of the right column (75%) of the max-w-5xl container,
 * which exactly aligns with the two equal md:grid-cols-2 columns.
 */
function BranchConnector({ accent }: { accent: string }) {
  return (
    <div className="relative h-12 w-full pointer-events-none">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Horizontal bar */}
        <motion.line
          x1="25%"
          y1="0"
          x2="75%"
          y2="0"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.35"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
        />
        {/* Left vertical drop */}
        <motion.line
          x1="25%"
          y1="0"
          x2="25%"
          y2="100%"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.35"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
        />
        {/* Right vertical drop */}
        <motion.line
          x1="75%"
          y1="0"
          x2="75%"
          y2="100%"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.35"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────────── */

export default function TechStack() {
  const row1 = categories.slice(0, 2); // AI/ML + Web Dev
  const row2 = categories.slice(2);   // Database + Creative

  return (
    <section id="techstack" className="section-padding relative overflow-hidden">
      {/* ── Ambient background glows ── */}
      <div className="absolute right-1/4 top-1/3 w-80 h-80 bg-[#e95d2c]/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute left-1/4 bottom-1/3 w-72 h-72 bg-[#b0cee2]/5 rounded-full blur-[110px] pointer-events-none" />

      {/* ── Giant watermark ── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-black tracking-tighter leading-none"
          style={{
            fontSize: 'clamp(7rem, 24vw, 20rem)',
            color: 'rgba(255,255,255,0.017)',
          }}
        >
          TOOLS
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Tools I Work With"
          subtitle="Across AI/ML, Generative AI, Data Analytics, web development, and technical research."
        />

        {/* ── Tree structure ── */}
        <div className="flex flex-col items-center">

          {/* ── Root hub node ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center gap-3 px-8 py-3.5 rounded-2xl neo-raised z-10"
            style={{
              background:
                'linear-gradient(135deg, rgba(233,93,44,0.14) 0%, rgba(26,39,48,0.9) 50%, rgba(176,206,226,0.08) 100%)',
              borderColor: 'rgba(233,93,44,0.40)',
              boxShadow:
                '0 0 30px rgba(233,93,44,0.14), 0 8px 28px rgba(0,0,0,0.55), inset 0 1px 0 rgba(176,206,226,0.09)',
            }}
          >
            {/* Left pulse dots */}
            <div className="flex items-center gap-1">
              <span
                className="block w-1.5 h-1.5 rounded-full bg-[#e95d2c] animate-pulse"
                style={{ animationDelay: '0s' }}
              />
              <span
                className="block w-1.5 h-1.5 rounded-full bg-[#b0cee2] animate-pulse"
                style={{ animationDelay: '0.5s' }}
              />
            </div>

            <span className="font-heading font-bold text-white text-sm uppercase tracking-[0.22em]">
              Tech Toolkit
            </span>

            {/* Right pulse dots */}
            <div className="flex items-center gap-1">
              <span
                className="block w-1.5 h-1.5 rounded-full bg-[#b0cee2] animate-pulse"
                style={{ animationDelay: '1s' }}
              />
              <span
                className="block w-1.5 h-1.5 rounded-full bg-[#e95d2c] animate-pulse"
                style={{ animationDelay: '1.5s' }}
              />
            </div>

            {/* Hub glow ring */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none animate-pulse-glow"
              style={{ boxShadow: '0 0 0 1px rgba(233,93,44,0.25)' }}
            />
          </motion.div>

          {/* ── Trunk line down from hub ── */}
          <div
            className="h-10 border-l-2 border-dashed"
            style={{ borderColor: 'rgba(233,93,44,0.38)' }}
          />

          {/* ── Row 1: AI/ML + Web Dev ── */}
          <div className="w-full max-w-5xl">
            <BranchConnector accent="#e95d2c" />

            {/* Divider card wrapping two panels */}
            <div
              className="grid grid-cols-1 md:grid-cols-2 glass neo-card overflow-hidden"
              style={{ borderColor: 'rgba(176,206,226,0.09)' }}
            >
              {/* Left panel: AI/ML */}
              <div className="md:border-r border-[#e95d2c]/10">
                <CategoryPanel cat={row1[0]} index={0} side="left" />
              </div>
              {/* Right panel: Web Dev */}
              <div>
                <CategoryPanel cat={row1[1]} index={1} side="right" />
              </div>
            </div>
          </div>

          {/* ── Trunk continues down ── */}
          <div
            className="h-10 border-l-2 border-dashed"
            style={{ borderColor: 'rgba(123,164,194,0.38)' }}
          />

          {/* ── Row 2: Database + Creative ── */}
          <div className="w-full max-w-5xl">
            <BranchConnector accent="#7ba4c2" />

            <div
              className="grid grid-cols-1 md:grid-cols-2 glass neo-card overflow-hidden"
              style={{ borderColor: 'rgba(176,206,226,0.09)' }}
            >
              {/* Left panel: Database */}
              <div className="md:border-r border-[#7ba4c2]/10">
                <CategoryPanel cat={row2[0]} index={2} side="left" />
              </div>
              {/* Right panel: Creative */}
              <div>
                <CategoryPanel cat={row2[1]} index={3} side="right" />
              </div>
            </div>
          </div>

          {/* ── Terminal root line ── */}
          <div
            className="h-8 border-l-2 border-dashed"
            style={{ borderColor: 'rgba(123,164,194,0.22)' }}
          />

          {/* ── End node ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="w-3 h-3 rounded-full"
            style={{
              background: '#7ba4c2',
              boxShadow: '0 0 12px rgba(123,164,194,0.5)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
