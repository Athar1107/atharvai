import {
  TechItem,
  Stat,
  NavLink,
  SocialLink,
  ExploringItem,
  EducationItem,
  CertificationItem,
} from '@/types';

export const techStack: TechItem[] = [
  { name: 'Python', category: 'ai' },
  { name: 'TensorFlow', category: 'ai' },
  { name: 'PyTorch', category: 'ai' },
  { name: 'OpenCV', category: 'ai' },
  { name: 'Scikit-learn', category: 'ai' },
  { name: 'LangChain', category: 'ai' },
  { name: 'RAG & LLMs', category: 'ai' },
  { name: 'FastAPI', category: 'ai' },
  { name: 'ChromaDB', category: 'ai' },
  { name: 'SQL', category: 'data' },
  { name: 'MySQL', category: 'database' },
  { name: 'Pandas', category: 'data' },
  { name: 'NumPy', category: 'data' },
  { name: 'Microsoft Excel', category: 'data' },
  { name: 'Matplotlib', category: 'data' },
  { name: 'Streamlit', category: 'data' },
  { name: 'HTML', category: 'web' },
  { name: 'CSS', category: 'web' },
  { name: 'JavaScript', category: 'web' },
  { name: 'React', category: 'web' },
  { name: 'Next.js', category: 'web' },
  { name: 'Tailwind CSS', category: 'web' },
  { name: 'Git', category: 'tool' },
  { name: 'GitHub', category: 'tool' },
  { name: 'Figma', category: 'tool' },
  { name: 'Canva', category: 'tool' },
  { name: 'Affinity', category: 'tool' },
  { name: 'DaVinci Resolve', category: 'tool' },
];

export const stats: Stat[] = [
  { label: 'Projects Built', value: 8, suffix: '+' },
  { label: 'Blog Posts', value: 2, suffix: '+' },
  { label: 'Achievements', value: 5, suffix: '+' },
];

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Blog', href: '#blog' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const contactInfo = {
  location: 'Ahmedabad, Gujarat',
  phone: '+91 8758310164',
  phoneHref: 'tel:+918758310164',
  email: 'atharvambekar1105@gmail.com',
  resumes: [
    {
      label: 'AI / ML Resume',
      subtitle: 'LLMs, RAG, Deep Learning & Evaluation',
      href: '/Atharv_Ambekar_AIML_Resume.pdf',
      filename: 'Atharv_Ambekar_AIML_Resume.pdf',
    },
    {
      label: 'Data Analyst Resume',
      subtitle: 'Python, SQL, EDA & Model Evaluation',
      href: '/Atharv_Ambekar_Data_Analyst_Resume.pdf',
      filename: 'Atharv_Ambekar_Data_Analyst_Resume.pdf',
    },
  ],
};

export const socialLinks: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/Athar1107', icon: 'github', handle: 'github.com/Athar1107' },
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/atharv-ambekar-187160297/', icon: 'linkedin', handle: 'linkedin.com/in/atharv-ambekar' },
  { platform: 'Gmail', url: 'mailto:atharvambekar1105@gmail.com', icon: 'mail', handle: 'atharvambekar1105@gmail.com' },
  { platform: 'Medium', url: 'https://medium.com/@atharvambekar1105', icon: 'medium', handle: '@atharvambekar1105' },
];

export const exploringItems: ExploringItem[] = [
  { label: 'Hybrid RAG & LLMs', icon: 'cpu', color: 'from-purple-500/20 to-pink-500/20' },
  { label: 'Explainable AI (XAI)', icon: 'brain', color: 'from-blue-500/20 to-cyan-500/20' },
  { label: 'Data Analysis & EDA', icon: 'gear', color: 'from-emerald-500/20 to-teal-500/20' },
  { label: 'Computer Vision', icon: 'zap', color: 'from-orange-500/20 to-amber-500/20' },
];

export const education: EducationItem[] = [
  {
    degree: 'B.Tech, Computer Science & Engineering (Honours in AI & Data Science)',
    institution: 'Silver Oak University',
    period: '2023 – 2027',
    score: 'CGPA: 8.32 / 10',
    location: 'Ahmedabad, Gujarat',
  },
];

export const certifications: CertificationItem[] = [
  { title: 'Mastering Computer Vision', issuer: 'Udemy' },
  { title: 'AI LLM Mechanisms', issuer: 'Udemy', date: '05/2026' },
  { title: 'Postman API Student Expert', issuer: 'Postman' },
  { title: 'Google Cloud Study Jams', issuer: 'Google Cloud' },
];