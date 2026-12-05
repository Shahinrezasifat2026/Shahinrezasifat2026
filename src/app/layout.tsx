import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shahin Reza Sifat — Laravel & Flutter Developer | Creative Producer',
  description:
    'Portfolio of Shahin Reza Sifat (শাহিন রেজা সিফাত) from Gazipur, Bangladesh. Building Laravel web applications, Flutter mobile apps, and business SaaS tools alongside 12+ years of creative production.',
  keywords: [
    'Shahin Reza Sifat',
    'শাহিন রেজা সিফাত',
    'Laravel Developer',
    'Flutter Developer',
    'Cursor AI',
    'PharmaPath',
    'Tally Book',
    'ProfitPal',
    'MM-DHMS',
    'E-commerce SaaS',
    "Sifat's Play",
    'Motionwork Production House',
    'Gazipur Bangladesh',
  ],
  authors: [{ name: 'Shahin Reza Sifat' }],
  openGraph: {
    title: 'Shahin Reza Sifat — Software Developer & Creative Producer',
    description:
      'Building web applications, Flutter mobile apps, and business SaaS tools with 12+ years of creative production experience.',
    url: 'https://shahinrezasifat2026.github.io/Shahinrezasifat2026/',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Shahin Reza Sifat',
    alternateName: 'শাহিন রেজা সিফাত',
    jobTitle: 'Laravel & Flutter Developer, SaaS Builder & Creative Producer',
    description:
      'Builds web applications, mobile apps, and business management tools using Laravel, Flutter, and Cursor AI, alongside 12+ years in creative production and visual storytelling.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gazipur',
      addressCountry: 'Bangladesh',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Motionwork Production House',
    },
    sameAs: [
      'https://github.com/Shahinrezasifat2026',
      'https://open.spotify.com/artist/33JegyKUy1JZO2sZqcv2fq',
      'https://music.apple.com/artist/shahin-reza-sifat/1707159506',
      'https://www.youtube.com/channel/UC43X4H4ZgrEjVfpgfwYxq9w',
      'https://audiomack.com/shahin-reza-sifat',
    ],
  };

  const themeScript = `
    (function() {
      try {
        var saved = localStorage.getItem('theme');
        var theme = saved === 'light' || saved === 'dark'
          ? saved
          : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        document.documentElement.setAttribute('data-theme', theme);
      } catch (e) {}
    })();
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
