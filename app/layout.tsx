import type { Metadata } from 'next';
import { Inter, Syne } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Atharv Ambekar — AI/ML Engineer & Data Analyst',
  description:
    'Portfolio of Atharv Ambekar — final-year B.Tech (CSE – Honours in AI & Data Science) student building hybrid RAG pipelines, supervised ML models, explainable deep learning research, and data analytics workflows.',
  keywords: [
    'AI Engineer',
    'ML Engineer',
    'Data Analyst',
    'Machine Learning',
    'Deep Learning',
    'RAG',
    'LLM',
    'Explainable AI',
    'EDA',
    'SQL',
    'Python',
    'TensorFlow',
    'PyTorch',
    'Portfolio',
  ],
  authors: [{ name: 'Atharv Ambekar' }],
  openGraph: {
    title: 'Atharv Ambekar — AI/ML Engineer & Data Analyst',
    description:
      'Explore my work in RAG/LLMs, Machine Learning, Data Analytics, Explainable AI research (COMPUTINCOM 2026), and technical writing.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atharv Ambekar — AI/ML Engineer & Data Analyst',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Atharv Ambekar',
    jobTitle: 'AI/ML Engineer & Data Analyst',
    url: 'https://atharvai.vercel.app/',
    email: 'mailto:atharvambekar1105@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Silver Oak University',
    },
    sameAs: [
      'https://github.com/Athar1107',
      'https://www.linkedin.com/in/atharv-ambekar-187160297/',
      'https://medium.com/@atharvambekar1105'
    ],
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Retrieval-Augmented Generation',
      'Large Language Models',
      'Data Analytics',
      'Exploratory Data Analysis',
      'Explainable AI',
      'Computer Vision',
      'Natural Language Processing',
      'Python',
      'SQL'
    ]
  };

  return (
    <html lang="en">
      <head>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${syne.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
