import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SM Shahin Reza Sifat — Creative Director, Full-Stack & Flutter Developer',
  description:
    'Portfolio of SM Shahin Reza Sifat (এস এম শাহীন রেজা সিফাত · Sifat) from Gazipur & Kurigram, Bangladesh. Founder & CEO of Motion Work Creative Production House, former Senior Video Editor at GTV, and builder of Echom, PharmaPath, ProfitPal, Sifat’s Play, and SOUND BOX.',
  keywords: [
    'SM Shahin Reza Sifat',
    'Shahin Reza Sifat',
    'এস এম শাহীন রেজা সিফাত',
    'Motion Work Creative Production House',
    'Guardian Event Management and Media Corporation',
    'Gazi TV',
    'Echom',
    'PharmaPath',
    'ProfitPal',
    "Sifat's Play",
    'SOUND BOX',
    'Loop Manager',
    'Laravel Developer',
    'Flutter Developer',
    'C++ JUCE',
    'Gazipur Bangladesh',
  ],
  authors: [{ name: 'SM Shahin Reza Sifat' }],
  openGraph: {
    title: 'SM Shahin Reza Sifat — Creative Director & Software Developer',
    description:
      '12+ years across media production, creative direction, and full-stack / Flutter / C++ software engineering.',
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
    jobTitle: 'Creative Director, Full-Stack & Flutter Developer, Audio/Video Producer',
    description:
      'Founder & CEO of Motion Work Creative Production House, Creative Director at Guardian Event Management & Media Corporation, former Senior Video Editor at Gazi TV (gtv), and developer of Echom, PharmaPath, ProfitPal, Sifat’s Play, and SOUND BOX.',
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
    worksFor: {
      '@type': 'Organization',
      name: 'Motion Work Creative Production House',
    },
    sameAs: [
      'https://github.com/Shahinrezasifat2026',
      'https://www.facebook.com/Shahin.Reza.Sifat1997/',
      'https://www.youtube.com/@SHAHINREZASIFAT2025',
      'https://open.spotify.com/artist/33JegyKUy1JZO2sZqcv2fq',
      'https://music.apple.com/artist/shahin-reza-sifat/1707159506',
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
