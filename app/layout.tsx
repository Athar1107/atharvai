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
  title: 'Atharv Ambekar — AI Engineer & Blogger',
  description:
    'Portfolio of Atharv Ambekar — an AI Engineer and technical blogger passionate about Deep Learning, Agentic AI, and building intelligent systems.',
  keywords: [
    'AI Engineer',
    'Machine Learning',
    'Deep Learning',
    'Portfolio',
    'Blogger',
    'Python',
    'TensorFlow',
    'PyTorch',
  ],
  authors: [{ name: 'Atharv Ambekar' }],
  openGraph: {
    title: 'Atharv Ambekar — AI Engineer & Blogger',
    description: 'I build, learn & share. Explore my work in AI, ML, and community tech.',
    type: 'website',
    },
  twitter: {
    card: 'summary_large_image',
    title: 'Atharv Ambekar — AI Engineer & Blogger',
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
    jobTitle: 'AI Engineer',
    url: 'https://atharvai.vercel.app/',
    sameAs: [
      'https://github.com/Athar1107',
      'https://www.linkedin.com/in/atharv-ambekar-187160297/',
      'https://medium.com/@atharvambekar1105'
    ],
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Natural Language Processing',
      'Python',
      'Next.js'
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
