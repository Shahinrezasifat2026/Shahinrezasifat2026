import type { Metadata } from 'next';
import './globals.css';
import { SiteProvider } from '@/components/SiteContext';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  title: 'SM Shahin Reza Sifat — Software & Full-Stack Developer',
  description:
    'Coding & software engineering portfolio of SM Shahin Reza Sifat (এস এম শাহীন রেজা সিফাত · Sifat). Builder of Echom, PharmaPath, ProfitPal, Sifat’s Play, SOUND BOX, Loop Manager, and production Laravel/Flutter/C++ systems.',
  keywords: [
    'SM Shahin Reza Sifat',
    'Shahin Reza Sifat',
    'এস এম শাহীন রেজা সিফাত',
    'Laravel Developer',
    'Flutter Developer',
    'Python PyQt5',
    'C++ JUCE',
    'Echom',
    'PharmaPath',
    'ProfitPal',
    "Sifat's Play",
    'SOUND BOX',
    'Loop Manager',
    'Gazipur Bangladesh',
  ],
  authors: [{ name: 'SM Shahin Reza Sifat' }],
  openGraph: {
    title: 'SM Shahin Reza Sifat — Software Engineering Portfolio',
    description:
      'Full-Stack Laravel, Flutter, Python (PyQt5), C++ (JUCE), and AI-assisted software engineering portfolio.',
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
    name: 'SM Shahin Reza Sifat',
    alternateName: ['Sifat', 'এস এম শাহীন রেজা সিফাত'],
    jobTitle: 'Full-Stack, Flutter & Desktop Software Developer',
    description:
      'Software engineer building multi-tenant Laravel SaaS platforms, offline-first Flutter & SQLite apps, Python/PyQt5 desktop tools, and C++/JUCE plugins.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Gazipur Chowrasta, Ward 17, Joydebpur Road',
      addressLocality: 'Gazipur',
      addressCountry: 'Bangladesh',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Private University, Rajshahi (LL.B., 2019)',
    },
    sameAs: [
      'https://github.com/Shahinrezasifat2026',
      'https://www.facebook.com/Shahin.Reza.Sifat1997/',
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
        <SiteProvider>
          <AppShell>{children}</AppShell>
        </SiteProvider>
      </body>
    </html>
  );
}
