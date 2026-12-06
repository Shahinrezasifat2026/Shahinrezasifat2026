'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Check,
  Code2,
  Command,
  Cpu,
  Disc3,
  Film,
  Github,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Menu,
  Moon,
  Music2,
  Play,
  ShoppingBag,
  Sliders,
  Smartphone,
  Stethoscope,
  Sun,
  TrendingUp,
  Tv,
  User,
  X,
  Youtube,
} from 'lucide-react';

type Category = 'all' | 'saas' | 'mobile' | 'audio' | 'media';
type SectionId = 'top' | 'experience' | 'projects' | 'capabilities' | 'studio';

interface Project {
  id: string;
  index: string;
  name: string;
  category: Exclude<Category, 'all'>;
  categoryLabel: string;
  summary: string;
  summaryBn: string;
  details: string;
  detailsBn: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
  icon: React.ReactNode;
}

const PROJECTS: Project[] = [
  {
    id: 'echom',
    index: '01',
    name: 'Echom',
    category: 'saas',
    categoryLabel: 'SaaS Commerce',
    summary:
      'Multi-tenant Laravel & MySQL e-commerce platform featuring POS billing, order tracking, customer live chat, and employee management.',
    summaryBn:
      'POS বিলিং, অর্ডার ট্র্যাকিং, কাস্টমার চ্যাট এবং এমপ্লয়ি ম্যানেজমেন্টসহ মাল্টি-টেন্যান্ট Laravel ও MySQL ই-কমার্স প্ল্যাটফর্ম।',
    details:
      'Engineered as a scalable multi-tenant SaaS commerce system uniting merchant storefronts, point-of-sale counter operations, real-time order pipelines, integrated customer support chat, and staff role controls.',
    detailsBn:
      'মার্চেন্ট স্টোরফ্রন্ট, POS কাউন্টার অপারেশন, অর্ডার ট্র্যাকিং, কাস্টমার লাইভ চ্যাট এবং এমপ্লয়ি ম্যানেজমেন্ট একসাথে পরিচালনার জন্য নির্মিত মাল্টি-টেন্যান্ট Laravel ও MySQL প্ল্যাটফর্ম।',
    highlights: [
      'Multi-tenant storefront & merchant architecture',
      'Integrated POS counter, order tracking & inventory',
      'Built-in customer chat and employee role management',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'Multi-Tenant', 'POS'],
    featured: true,
    icon: <ShoppingBag size={18} strokeWidth={1.6} />,
  },
  {
    id: 'pharmapath',
    index: '02',
    name: 'PharmaPath',
    category: 'mobile',
    categoryLabel: 'Healthcare AI',
    summary:
      'Offline-first Flutter & SQLite medicine reference and pharmaceutical learning app for Bangladesh with OpenRouter AI prescription analysis and Bangla–English search.',
    summaryBn:
      'বাংলাদেশ মার্কেটের জন্য OpenRouter AI প্রেসক্রিপশন অ্যানালাইসিস এবং বাংলা-ইংরেজি সার্চসহ অফলাইন-ফার্স্ট Flutter ও SQLite মেডিসিন রেফারেন্স অ্যাপ।',
    details:
      'Built specifically for the Bangladesh healthcare ecosystem with instant offline SQLite drug reference lookup, bilingual Bangla–English search, and OpenRouter AI-assisted prescription analysis.',
    detailsBn:
      'বাংলাদেশের ফার্মেসি ও মেডিকেল লার্নিংয়ের জন্য অফলাইন SQLite ড্রাগ ডেটাবেজ, বাংলা-ইংরেজি সার্চ এবং OpenRouter AI প্রেসক্রিপশন অ্যানালাইসিস সুবিধাযুক্ত Flutter অ্যাপ।',
    highlights: [
      'Offline-first SQLite medicine & brand database',
      'OpenRouter AI prescription analysis workflow',
      'Fast bilingual Bangla & English drug search',
    ],
    tags: ['Flutter', 'Dart', 'SQLite', 'OpenRouter AI'],
    icon: <Stethoscope size={18} strokeWidth={1.6} />,
  },
  {
    id: 'profitpal',
    index: '03',
    name: 'ProfitPal (আমার খরচ)',
    category: 'mobile',
    categoryLabel: 'Finance & POS',
    summary:
      'Offline-first Flutter app for personal finance tracking, POS billing, customer due (baki) management, and daily inventory control.',
    summaryBn:
      'পার্সোনাল ফাইন্যান্স, POS বিলিং, বাকি (Due) ট্র্যাকিং এবং ইনভেন্টরি ম্যানেজমেন্টের জন্য অফলাইন-ফার্স্ট Flutter অ্যাপ।',
    details:
      'Designed for shop owners and personal budgeting—combining expense ledgers, quick POS invoicing, supplier/customer baki tracking, and offline inventory monitoring.',
    detailsBn:
      'ব্যক্তিগত খরচ এবং ছোট ব্যবসার প্রতিদিনের হিসাব, POS বিলিং, বাকি ট্র্যাকিং ও স্টক ম্যানেজমেন্টের জন্য অফলাইন-ফার্স্ট মোবাইল সমাধান।',
    highlights: [
      'Personal finance & daily business cash-flow ledger',
      'Offline POS billing & due/baki customer tracking',
      'Local SQLite inventory & margin reporting',
    ],
    tags: ['Flutter', 'SQLite', 'POS', 'Finance'],
    icon: <TrendingUp size={18} strokeWidth={1.6} />,
  },
  {
    id: 'sifats-play',
    index: '04',
    name: "Sifat's Play (All in One)",
    category: 'mobile',
    categoryLabel: 'Media App',
    summary:
      'All-in-One Flutter media player and video downloader crafted for smooth playback and everyday media utility.',
    summaryBn:
      'দৈনন্দিন ব্যবহারের জন্য দ্রুতগতির Flutter মিডিয়া প্লেয়ার ও ভিডিও ডাউনলোডার অ্যাপ।',
    details:
      'Unites responsive Flutter video/audio playback controls with built-in media downloading and clean audio-visual studio ergonomics.',
    detailsBn:
      'অডিও-ভিজ্যুয়াল প্রোডাকশন অভিজ্ঞতা ও Flutter ইঞ্জিনিয়ারিংয়ের সমন্বয়ে তৈরি অল-ইন-ওয়ান মিডিয়া প্লেয়ার এবং ভিডিও ডাউনলোডার অ্যাপ।',
    highlights: [
      'Unified audio & video playback experience',
      'Built-in video downloader workflow',
      'Designed with 12+ years of media UX craft',
    ],
    tags: ['Flutter', 'Dart', 'Media Player', 'Downloader'],
    icon: <Play size={18} strokeWidth={1.6} />,
  },
  {
    id: 'sound-box-loop',
    index: '05',
    name: 'SOUND BOX & Loop Manager',
    category: 'audio',
    categoryLabel: 'Audio & VST3',
    summary:
      'Python & PyQt5 sound effects manager built for DaVinci Resolve workflows alongside a C++ & JUCE VST3 audio loop plugin.',
    summaryBn:
      'DaVinci Resolve-এর জন্য Python ও PyQt5 সাউন্ড ইফেক্টস ম্যানেজার এবং C++ ও JUCE ভিত্তিক VST3 অডিও লুপ প্লাগইন।',
    details:
      'Custom studio tooling engineered to solve real post-production bottlenecks: instant SFX auditioning/import for DaVinci Resolve (Python/PyQt5) and DAW-ready loop management in C++ & JUCE (VST3).',
    detailsBn:
      'পোস্ট-প্রোডাকশন ও মিউজিক প্রোডাকশনের গতি বাড়াতে তৈরি ডেডিকেটেড টুল—DaVinci Resolve-এর জন্য Python/PyQt5 SFX ম্যানেজার এবং DAW-এর জন্য C++/JUCE VST3 প্লাগইন।',
    highlights: [
      'SOUND BOX: PyQt5 desktop SFX browser for DaVinci Resolve',
      'Loop Manager: Native C++ & JUCE VST3 audio plugin',
      'Built directly for Cubase, Studio One & Resolve workflows',
    ],
    tags: ['Python', 'PyQt5', 'C++', 'JUCE', 'VST3'],
    icon: <Sliders size={18} strokeWidth={1.6} />,
  },
  {
    id: 'web-deployments',
    index: '06',
    name: 'Web, E-Commerce & ISP Portals',
    category: 'saas',
    categoryLabel: 'Production Web',
    summary:
      'Live client platforms including cavalier.bd, desherbazar.bd (official Faizan products), ecommerce.truegentfashion.com, motionwork-tali.top, and GH Network ISP Portal.',
    summaryBn:
      'cavalier.bd, desherbazar.bd (ফাইজান-এর অফিসিয়াল পণ্য), ecommerce.truegentfashion.com, motionwork-tali.top এবং GH Network ISP ম্যানেজমেন্ট পোর্টাল।',
    details:
      'Production web deployments spanning brand e-commerce storefronts (Cavalier BD, Desher Bazar BD, TrueGent Fashion), Motion Work digital ledger/web tools, and ISP subscriber/billing management.',
    detailsBn:
      'লাইভ ই-কমার্স স্টোরফ্রন্ট (cavalier.bd, desherbazar.bd, truegentfashion), motionwork-tali.top এবং GH Network ISP ম্যানেজমেন্ট সিস্টেম।',
    highlights: [
      'cavalier.bd & ecommerce.truegentfashion.com storefronts',
      'desherbazar.bd featuring official Faizan product catalog',
      'motionwork-tali.top & GH Network ISP Management Portal',
    ],
    tags: ['Laravel', 'PHP', 'Tailwind CSS', 'E-Commerce', 'ISP'],
    icon: <Globe size={18} strokeWidth={1.6} />,
  },
  {
    id: 'media-productions',
    index: '07',
    name: 'Music Videos & Studio Productions',
    category: 'media',
    categoryLabel: 'Cinema & Audio',
    summary:
      'Directed and produced music videos including "দূর আরব", "স্বপ্ন গুলো স্বপ্নই থেকে যায়", "ও মাঝি ভাই", "এশকের প্রদীপ", plus corporate event & broadcast coverage.',
    summaryBn:
      '"দূর আরব", "স্বপ্ন গুলো স্বপ্নই থেকে যায়", "ও মাঝি ভাই", "এশকের প্রদীপ"সহ বিভিন্ন মিউজিক ভিডিও, অডিও প্রোডাকশন ও কর্পোরেট ইভেন্ট কভারেজ।',
    details:
      'End-to-end direction, cinematography, color grading, VFX/motion graphics, sound design, and mastering delivered across music videos, TV broadcast, and commercial brand events.',
    detailsBn:
      'স্ক্রিপ্টিং, ডিরেকশন, সিনেমাটোগ্রাফি, কালার গ্রেডিং, মোশন গ্রাফিক্স এবং সাউন্ড ডিজাইনসহ পূর্ণাঙ্গ মিউজিক ভিডিও ও কর্পোরেট প্রোডাকশন।',
    highlights: [
      'Music Videos: দূর আরব, স্বপ্ন গুলো স্বপ্নই থেকে যায়, ও মাঝি ভাই, এশকের প্রদীপ',
      'Video Direction: নাইওরের পালকি (2025), মাঝে মাঝে মাঝ রাতে (2026)',
      'Singles & EPs: Durjog, Surah Al-Waqiah, Ar-Rahman, Hashr & more',
    ],
    tags: ['DaVinci Studio', 'After Effects', 'Cubase 15', 'Sony A7 IV'],
    icon: <Film size={18} strokeWidth={1.6} />,
  },
];

const FILTERS: { id: Category; labelEn: string; labelBn: string }[] = [
  { id: 'all', labelEn: 'All (7)', labelBn: 'সবগুলো (৭)' },
  { id: 'saas', labelEn: 'SaaS & Web', labelBn: 'SaaS ও ওয়েব' },
  { id: 'mobile', labelEn: 'Mobile & AI', labelBn: 'মোবাইল ও AI' },
  { id: 'audio', labelEn: 'Audio & C++', labelBn: 'অডিও ও C++' },
  { id: 'media', labelEn: 'Cinema & Media', labelBn: 'মিডিয়া ও ভিডিও' },
];

const NAV_ITEMS: { id: SectionId; href: string; labelEn: string; labelBn: string }[] = [
  { id: 'top', href: '#top', labelEn: 'Overview', labelBn: 'পরিচিতি' },
  { id: 'experience', href: '#experience', labelEn: 'Experience', labelBn: 'অভিজ্ঞতা' },
  { id: 'projects', href: '#projects', labelEn: 'Projects', labelBn: 'প্রজেক্ট' },
  { id: 'capabilities', href: '#capabilities', labelEn: 'Stack', labelBn: 'টেক' },
  { id: 'studio', href: '#studio', labelEn: 'Studio', labelBn: 'স্টুডিও' },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bdTime, setBdTime] = useState<string>('00:00 BDT');

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'light' || current === 'dark') {
      setTheme(current);
    }

    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setBdTime(`${formatted} · UTC+6`);
      } catch {
        setBdTime('UTC+6');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);

    const onScroll = () => {
      const y = window.scrollY;
      if (y < 220) {
        setActiveSection('top');
        return;
      }
      const ids: SectionId[] = ['experience', 'projects', 'capabilities', 'studio'];
      let currentActive: SectionId = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            currentActive = id;
          }
        }
      }
      setActiveSection(currentActive);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSelectedProject(null);
        setCmdOpen(false);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const isBn = lang === 'bn';

  return (
    <div id="top">
      {/* Upgraded Floating Frosted-Glass Navigation Dock */}
      <div className="nav-wrap">
        <header className="navbar">
          <a href="#top" className="brand" onClick={() => setMobileMenuOpen(false)}>
            <span className="brand-mark">SR</span>
            <span className="brand-meta">
              <span>{isBn ? 'এস এম শাহীন রেজা সিফাত' : 'SM Shahin Reza Sifat'}</span>
              <span className="brand-sub">Motion Work · Gazipur &amp; Dhaka</span>
            </span>
          </a>

          <div className="nav-track">
            <nav className="nav-links" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={activeSection === item.id ? 'active' : ''}
                >
                  {isBn ? item.labelBn : item.labelEn}
                </a>
              ))}
            </nav>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick menu"
            >
              <Command size={13} strokeWidth={1.8} />
              <span>{isBn ? 'মেনু' : 'Quick'}</span>
              <span className="kbd-hint mono">⌘K</span>
            </button>

            <div className="lang-segmented" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`lang-seg-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-seg-btn ${lang === 'bn' ? 'active' : ''}`}
                onClick={() => setLang('bn')}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            >
              {theme === 'dark' ? (
                <Sun size={15} strokeWidth={1.7} />
              ) : (
                <Moon size={15} strokeWidth={1.7} />
              )}
            </button>

            <a
              href="https://github.com/Shahinrezasifat2026"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-github"
            >
              <Github size={14} strokeWidth={2} />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="mobile-nav-drawer" role="region" aria-label="Mobile navigation">
            <div className="mobile-nav-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {isBn ? item.labelBn : item.labelEn}
                </a>
              ))}
              <button
                type="button"
                className="cmd-item"
                style={{
                  background: 'var(--surface-subtle)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: '12px',
                  padding: '10px 12px',
                }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCmdOpen(true);
                }}
              >
                <span>{isBn ? 'কুইক মেনু (⌘K)' : 'Quick Menu (⌘K)'}</span>
                <Command size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      <main className="container">
        {/* Split Editorial Hero */}
        <section className="hero">
          <div className="hero-split">
            <div className="hero-main">
              <div className="meta-pill">
                <MapPin size={13} strokeWidth={1.7} />
                <span>
                  {isBn
                    ? 'গাজীপুর চৌরাস্তা · মূল নিবাস: কুড়িগ্রাম, বাংলাদেশ'
                    : 'Gazipur Chowrasta · Hometown: Kurigram, Bangladesh'}
                </span>
              </div>

              <h1 className="hero-title">
                {isBn ? 'এস এম শাহীন রেজা সিফাত' : 'SM Shahin Reza Sifat'}
              </h1>
              <p className="hero-subtitle">
                {isBn
                  ? 'ডাক নাম: সিফাত · ক্রিয়েটিভ ডিরেক্টর, ফুল-স্ট্যাক ও Flutter ডেভেলপার'
                  : 'Sifat · Creative Director, Full-Stack & Flutter Developer, Audio/Video Producer'}
              </p>

              <p className="hero-copy">
                {isBn
                  ? 'মিডিয়া প্রোডাকশন, ক্রিয়েটিভ ডিরেকশন ও সফটওয়্যার ডেভেলপমেন্টে আমার রয়েছে প্রায় ১২ বছরের বাস্তব অভিজ্ঞতা। Motion Work Creative Production House-এর প্রতিষ্ঠাতা ও সিইও, Guardian Event Management & Media Corporation-এর ক্রিয়েটিভ ডিরেক্টর এবং গাজী টিভি (gtv)-এর সাবেক সিনিয়র ভিডিও এডিটর হিসেবে কাজের পাশাপাশি Laravel, Flutter, Python (PyQt5) এবং C++ (JUCE) দিয়ে SaaS, মোবাইল অ্যাপ ও স্টুডিও টুল তৈরি করছি।'
                  : 'With ~12 years across media production, creative direction, and software engineering, I serve as Founder & CEO of Motion Work Creative Production House (Gazipur & Moghbazar, Dhaka), Creative Director at Guardian Event Management & Media Corporation, and former Senior Video Editor at Gazi TV (gtv)—building Laravel SaaS, Flutter apps, PyQt5 utilities, and C++ JUCE audio plugins.'}
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn-primary">
                  <span>{isBn ? 'প্রজেক্ট দেখুন' : 'Explore Projects'}</span>
                  <ArrowUpRight size={16} strokeWidth={2} />
                </a>
                <a
                  href="https://github.com/Shahinrezasifat2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <Github size={16} strokeWidth={1.7} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.youtube.com/@SHAHINREZASIFAT2025"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <Youtube size={16} strokeWidth={1.7} />
                  <span>YouTube</span>
                </a>
              </div>
            </div>

            {/* Minimal Frosted Glass Identity Console */}
            <aside
              className="glass glass-spotlight identity-card"
              onMouseMove={handleSpotlight}
            >
              <div className="identity-top">
                <div className="identity-avatar">
                  <div className="avatar-circle">SR</div>
                  <div>
                    <div className="identity-name">SM Shahin Reza Sifat</div>
                    <div className="identity-handle mono">Sifat · @Shahinrezasifat2026</div>
                  </div>
                </div>
                <div className="clock-pill mono">{bdTime}</div>
              </div>

              <div className="identity-rows">
                <div className="identity-row">
                  <span className="identity-key">{isBn ? 'অবস্থান' : 'Location'}</span>
                  <span className="identity-val">Gazipur Chowrasta (Ward 17)</span>
                </div>
                <div className="identity-row">
                  <span className="identity-key">{isBn ? 'মূল নিবাস' : 'Hometown'}</span>
                  <span className="identity-val">Andharijhar, Kurigram</span>
                </div>
                <div className="identity-row">
                  <span className="identity-key">{isBn ? 'শিক্ষা' : 'Education'}</span>
                  <span className="identity-val">LL.B. (2019, Rajshahi) · SSC 2009</span>
                </div>
                <div className="identity-row">
                  <span className="identity-key">{isBn ? 'প্রতিষ্ঠান' : 'Studio'}</span>
                  <span className="identity-val">Motion Work (CEO &amp; Director)</span>
                </div>
                <div className="identity-row">
                  <span className="identity-key">{isBn ? 'মূল স্ট্যাক' : 'Core Stack'}</span>
                  <span className="identity-val">Laravel · Flutter · PyQt5 · JUCE</span>
                </div>
              </div>

              <div className="identity-footer">
                <span>12+ Years Media &amp; Software</span>
                <span className="mono">Gazipur · Dhaka</span>
              </div>
            </aside>
          </div>

          {/* Minimal Glass Metrics Strip */}
          <div className="metrics-grid">
            <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
              <div className="metric-icon-wrap">
                <Code2 size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="metric-value">Laravel · PHP · Electron</div>
                <div className="metric-label">{isBn ? 'ই-কমার্স ও SaaS সিস্টেম' : 'Full-Stack & Desktop'}</div>
              </div>
            </div>

            <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
              <div className="metric-icon-wrap">
                <Smartphone size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="metric-value">Flutter · PyQt5 · JUCE</div>
                <div className="metric-label">{isBn ? 'অ্যাপ ও VST3 প্লাগইন' : 'Mobile & Audio DSP'}</div>
              </div>
            </div>

            <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
              <div className="metric-icon-wrap">
                <Film size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="metric-value">~12 Years Studio</div>
                <div className="metric-label">{isBn ? 'Motion Work ও GTV' : 'Direction, Color & Sound'}</div>
              </div>
            </div>

            <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
              <div className="metric-icon-wrap">
                <GraduationCap size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="metric-value">LL.B. (2019)</div>
                <div className="metric-label">{isBn ? 'আইন স্নাতক · এসএসসি ২০০৯' : 'Bachelor of Laws · SSC 09'}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Creative Leadership */}
        <section id="experience" className="section">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">{isBn ? 'কর্মজীবন ও নেতৃত্ব' : 'Background & Roles'}</div>
              <h2 className="section-title">
                {isBn ? 'পেশাগত অভিজ্ঞতা ও ভূমিকা (~১২ বছর)' : 'Experience & Creative Leadership (~12 Years)'}
              </h2>
            </div>
          </div>

          <div className="exp-grid">
            <article className="glass glass-spotlight exp-card" onMouseMove={handleSpotlight}>
              <div>
                <div className="exp-head">
                  <div>
                    <h3 className="exp-org">Motion Work Creative Production House</h3>
                    <div className="exp-role">
                      {isBn
                        ? 'প্রতিষ্ঠাতা, একক মালিক, সিইও এবং ডিরেক্টর'
                        : 'Founder, Sole Proprietor, CEO & Director'}
                    </div>
                  </div>
                  <span className="project-category">Gazipur &amp; Dhaka</span>
                </div>
                <p className="exp-desc" style={{ marginTop: '12px' }}>
                  {isBn
                    ? 'গাজীপুর চৌরাস্তা ও মগবাজার, ঢাকা শাখার মাধ্যমে ক্রিয়েটিভ ডিরেকশন, মিউজিক ভিডিও, কর্পোরেট ফিল্ম, অডিও প্রোডাকশন ও ডিজিটাল সিস্টেম পরিচালনা।'
                    : 'Leading full-service creative direction, music videos, audio production, post-production, and digital builds across Gazipur Chowrasta and Moghbazar, Dhaka branches.'}
                </p>
              </div>
              <div className="tag-row">
                <span className="tag-pill">Founder &amp; CEO</span>
                <span className="tag-pill">Gazipur Chowrasta</span>
                <span className="tag-pill">Moghbazar, Dhaka</span>
              </div>
            </article>

            <article className="glass glass-spotlight exp-card" onMouseMove={handleSpotlight}>
              <div>
                <div className="exp-head">
                  <div>
                    <h3 className="exp-org">Guardian Event Management &amp; Media Corp.</h3>
                    <div className="exp-role">
                      {isBn
                        ? 'ক্রিয়েটিভ ডিরেক্টর, ভিডিও/অডিও প্রডিউসার ও সফটওয়্যার ডেভেলপার'
                        : 'Creative Director, Designer, Video/Audio Producer & Software Dev'}
                    </div>
                  </div>
                  <div className="project-icon-box">
                    <Briefcase size={16} strokeWidth={1.6} />
                  </div>
                </div>
                <p className="exp-desc" style={{ marginTop: '12px' }}>
                  {isBn
                    ? 'ইভেন্ট ও কর্পোরেট মিডিয়ার ক্রিয়েটিভ ডিরেকশন, গ্রাফিক ডিজাইন, ভিডিও এডিটিং, অডিও প্রোডাকশন এবং সফটওয়্যার সমাধান উন্নয়ন।'
                    : 'Overseeing creative direction, graphic design, multi-camera event video editing, audio production, and custom software engineering.'}
                </p>
              </div>
              <div className="tag-row">
                <span className="tag-pill">Creative Director</span>
                <span className="tag-pill">Audio &amp; Video</span>
                <span className="tag-pill">Software Dev</span>
              </div>
            </article>

            <article className="glass glass-spotlight exp-card" onMouseMove={handleSpotlight}>
              <div>
                <div className="exp-head">
                  <div>
                    <h3 className="exp-org">Gazi TV (gtv)</h3>
                    <div className="exp-role">
                      {isBn ? 'সাবেক সিনিয়র ভিডিও এডিটর' : 'Former Senior Video Editor'}
                    </div>
                  </div>
                  <div className="project-icon-box">
                    <Tv size={16} strokeWidth={1.6} />
                  </div>
                </div>
                <p className="exp-desc" style={{ marginTop: '12px' }}>
                  {isBn
                    ? 'জাতীয় টেলিভিশন সম্প্রচারে হাই-স্পিড পোস্ট-প্রোডাকশন, প্রোগ্রাম এডিটিং, কালার ও ব্রডকাস্ট স্ট্যান্ডার্ড ফিনিশিং।'
                    : 'Delivered broadcast television post-production, high-turnaround program editing, finishing, and visual storytelling at national scale.'}
                </p>
              </div>
              <div className="tag-row">
                <span className="tag-pill">Broadcast TV</span>
                <span className="tag-pill">Senior Editor</span>
                <span className="tag-pill">Post-Production</span>
              </div>
            </article>

            <article className="glass glass-spotlight exp-card" onMouseMove={handleSpotlight}>
              <div>
                <div className="exp-head">
                  <div>
                    <h3 className="exp-org">
                      {isBn ? 'অন্যান্য উদ্যোগ ও সহযোগিতা' : 'Ventures, Studios & Collaborations'}
                    </h3>
                    <div className="exp-role">
                      B Creation · The Creative Team Bangladesh · Sound Place
                    </div>
                  </div>
                  <div className="project-icon-box">
                    <Layers size={16} strokeWidth={1.6} />
                  </div>
                </div>
                <p className="exp-desc" style={{ marginTop: '12px' }}>
                  {isBn
                    ? 'বি ক্রিয়েশন (আলাদা প্রতিষ্ঠান), দা ক্রিয়েটিভ টিম বাংলাদেশ, Sound Place (ভোকাল ও অডিও প্রোডাকশন স্টুডিও), গান বাক্স মিউজিক এবং PosterMyWall-এ টেমপ্লেট প্রকাশনা।'
                    : 'Collaborating across B Creation (independent entity), The Creative Team Bangladesh, Sound Place (vocal & audio studio), Gaan Baksho Music, and template publishing on PosterMyWall.'}
                </p>
              </div>
              <div className="tag-row">
                <span className="tag-pill">Sound Place</span>
                <span className="tag-pill">Gaan Baksho Music</span>
                <span className="tag-pill">PosterMyWall</span>
              </div>
            </article>
          </div>
        </section>

        {/* Interactive Projects Bento */}
        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">{isBn ? 'নির্বাচিত কাজ' : 'Selected Work'}</div>
              <h2 className="section-title">
                {isBn ? 'উল্লেখযোগ্য প্রজেক্ট ও লাইভ কাজ' : 'Featured Projects & Live Deployments'}
              </h2>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`filter-pill ${activeFilter === filter.id ? 'active' : ''}`}
                >
                  {isBn ? filter.labelBn : filter.labelEn}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                onMouseMove={handleSpotlight}
                className={`glass glass-interactive glass-spotlight project-card ${
                  project.featured && activeFilter === 'all' ? 'featured' : ''
                }`}
              >
                <div>
                  <div className="project-head">
                    <div className="project-head-left">
                      <div className="project-icon-box">{project.icon}</div>
                      <span className="project-index mono">{project.index}</span>
                    </div>
                    <div className="project-head-right">
                      <span className="project-category">{project.categoryLabel}</span>
                      <ArrowUpRight size={16} className="project-open-icon" />
                    </div>
                  </div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-desc">{isBn ? project.summaryBn : project.summary}</p>
                </div>

                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Tech Stack, AI Workflow & Creative Studio + Hardware */}
        <section id="capabilities" className="section">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">{isBn ? 'দক্ষতা ও প্রযুক্তি' : 'Capabilities & Gear'}</div>
              <h2 className="section-title">
                {isBn ? 'টেকনোলজি, AI ও স্টুডিও স্ট্যাক' : 'Tech Stack, AI Workflow & Studio Rig'}
              </h2>
            </div>
          </div>

          <div className="bento-two">
            <div className="glass glass-spotlight panel-card" onMouseMove={handleSpotlight}>
              <h3 className="panel-title">
                <Code2 size={18} strokeWidth={1.6} />
                <span>{isBn ? 'সফটওয়্যার ও ফুল-স্ট্যাক ডেভেলপমেন্ট' : 'Software, Desktop & AI Workflow'}</span>
              </h3>

              <div className="stack-row">
                <div className="stack-label">{isBn ? 'ওয়েব, অ্যাপ ও ডেস্কটপ' : 'Web, Mobile & Desktop'}</div>
                <div className="tag-row">
                  {[
                    'PHP',
                    'Laravel',
                    'MySQL',
                    'Flutter',
                    'Dart',
                    'SQLite',
                    'Python (PyQt5)',
                    'C++ (JUCE)',
                    'Electron.js',
                    'Tailwind CSS',
                  ].map((item) => (
                    <span key={item} className="tag-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="stack-row">
                <div className="stack-label">{isBn ? 'AI টুলস ও ওয়ার্কফ্লো' : 'AI Tools & Agentic Workflow'}</div>
                <div className="tag-row">
                  {[
                    'Google Antigravity',
                    'Cursor',
                    'Windsurf',
                    'Qoder',
                    'Claude Code',
                    'OpenAI Codex',
                    'Suno AI',
                    'Google Flow',
                    'ElevenLabs',
                    'Higgsfield AI',
                  ].map((item) => (
                    <span key={item} className="tag-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="divider-list">
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>
                    {isBn
                      ? 'cavalier.bd, desherbazar.bd (ফাইজান-এর অফিসিয়াল পণ্য), ecommerce.truegentfashion.com এবং motionwork-tali.top ডেভেলপমেন্ট।'
                      : 'Production web builds: cavalier.bd, desherbazar.bd (official Faizan products), ecommerce.truegentfashion.com & motionwork-tali.top.'}
                  </span>
                </li>
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>
                    {isBn
                      ? 'GH Network ISP ম্যানেজমেন্ট পোর্টাল, Echom মাল্টি-টেন্যান্ট SaaS এবং অফলাইন-ফার্স্ট Flutter + SQLite অ্যাপ।'
                      : 'GH Network ISP Management Portal, Echom multi-tenant SaaS, and offline-first Flutter + SQLite apps.'}
                  </span>
                </li>
              </ul>
            </div>

            <div
              className="glass glass-spotlight panel-card"
              id="studio"
              onMouseMove={handleSpotlight}
            >
              <h3 className="panel-title">
                <Camera size={18} strokeWidth={1.6} />
                <span>{isBn ? 'ভিডিও, অডিও ও হার্ডওয়্যার গিয়ার' : 'Video, Audio & Cinema Hardware'}</span>
              </h3>

              <div className="stack-row">
                <div className="stack-label">{isBn ? 'ক্রিয়েটিভ ভূমিকা' : 'Creative Disciplines'}</div>
                <div className="tag-row">
                  {[
                    'Creative Director',
                    'Video Director',
                    'Video Editor',
                    'Colorist',
                    '2D Motion Graphics',
                    'Sound Designer',
                    'Graphic Designer',
                    'Camera & Drone Operator',
                    'Scriptwriter',
                  ].map((item) => (
                    <span key={item} className="tag-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="stack-row">
                <div className="stack-label">{isBn ? 'সফটওয়্যার ও প্লাগইন' : 'Post-Production & DAWs'}</div>
                <div className="tag-row">
                  {[
                    'DaVinci Resolve Studio',
                    'Adobe Premiere Pro',
                    'After Effects (Element 3D, Saber)',
                    'Remotion',
                    'Photoshop',
                    'Illustrator',
                    'Cubase Pro 15',
                    'Studio One Pro 7',
                    'Fender Studio Pro',
                    'Omnisphere 2',
                    'iZotope Ozone 9',
                  ].map((item) => (
                    <span key={item} className="tag-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="stack-row">
                <div className="stack-label">{isBn ? 'ক্যামেরা, ড্রোন ও অডিও গিয়ার' : 'Hardware & Studio Rig'}</div>
                <div className="tag-row">
                  {[
                    'Sony A7 IV',
                    'Sony ZV-E10 Mark II (24 / 50 / 85mm)',
                    'DJI RS 5 Pro',
                    'DJI Ronin SC 2',
                    'DJI Mavic Air 2',
                    'Universal Audio Volt 1',
                    'Audient Interface',
                  ].map((item) => (
                    <span key={item} className="tag-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="links-grid">
            <a
              href="https://github.com/Shahinrezasifat2026"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive glass-spotlight link-tile"
              onMouseMove={handleSpotlight}
            >
              <span className="link-tile-left">
                <Github size={16} strokeWidth={1.6} />
                <span>GitHub (@Shahinrezasifat2026)</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>

            <a
              href="https://www.facebook.com/Shahin.Reza.Sifat1997/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive glass-spotlight link-tile"
              onMouseMove={handleSpotlight}
            >
              <span className="link-tile-left">
                <Globe size={16} strokeWidth={1.6} />
                <span>Facebook (Shahin.Reza.Sifat1997)</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>

            <a
              href="https://www.youtube.com/@SHAHINREZASIFAT2025"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive glass-spotlight link-tile"
              onMouseMove={handleSpotlight}
            >
              <span className="link-tile-left">
                <Youtube size={16} strokeWidth={1.6} />
                <span>YouTube (@SHAHINREZASIFAT2025)</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>

            <a
              href="https://open.spotify.com/artist/33JegyKUy1JZO2sZqcv2fq"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive glass-spotlight link-tile"
              onMouseMove={handleSpotlight}
            >
              <span className="link-tile-left">
                <Disc3 size={16} strokeWidth={1.6} />
                <span>Spotify</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>

            <a
              href="https://music.apple.com/artist/shahin-reza-sifat/1707159506"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive glass-spotlight link-tile"
              onMouseMove={handleSpotlight}
            >
              <span className="link-tile-left">
                <Music2 size={16} strokeWidth={1.6} />
                <span>Apple Music</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>

            <a
              href="https://audiomack.com/shahin-reza-sifat"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive glass-spotlight link-tile"
              onMouseMove={handleSpotlight}
            >
              <span className="link-tile-left">
                <Cpu size={16} strokeWidth={1.6} />
                <span>Audiomack</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>
          </div>
        </section>

        <footer className="footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <MapPin size={15} strokeWidth={1.6} />
            <span className="footer-strong">SM Shahin Reza Sifat (Sifat)</span>
            <span>· Gazipur Chowrasta &amp; Moghbazar, Dhaka · Hometown: Kurigram</span>
          </div>
          <div>Motion Work · Laravel · Flutter · DaVinci Studio · Cubase 15</div>
        </footer>
      </main>

      {/* Mobile-only Bottom Navigation Dock (Top header hidden on mobile) */}
      <nav className="mobile-bottom-nav" aria-label="Mobile bottom navigation">
        <a
          href="#top"
          className={`mobile-bottom-item ${activeSection === 'top' ? 'active' : ''}`}
        >
          <User size={17} strokeWidth={1.7} />
          <span>{isBn ? 'পরিচিতি' : 'About'}</span>
        </a>
        <a
          href="#experience"
          className={`mobile-bottom-item ${activeSection === 'experience' ? 'active' : ''}`}
        >
          <Briefcase size={17} strokeWidth={1.7} />
          <span>{isBn ? 'অভিজ্ঞতা' : 'Roles'}</span>
        </a>
        <a
          href="#projects"
          className={`mobile-bottom-item ${activeSection === 'projects' ? 'active' : ''}`}
        >
          <Layers size={17} strokeWidth={1.7} />
          <span>{isBn ? 'প্রজেক্ট' : 'Projects'}</span>
        </a>
        <a
          href="#studio"
          className={`mobile-bottom-item ${
            activeSection === 'capabilities' || activeSection === 'studio' ? 'active' : ''
          }`}
        >
          <Camera size={17} strokeWidth={1.7} />
          <span>{isBn ? 'স্টুডিও' : 'Studio'}</span>
        </a>
        <button
          type="button"
          className={`mobile-bottom-item ${cmdOpen ? 'active' : ''}`}
          onClick={() => setCmdOpen(true)}
          aria-label="Open menu and settings"
        >
          <Menu size={17} strokeWidth={1.7} />
          <span>{isBn ? 'মেনু' : 'Menu'}</span>
        </button>
      </nav>

      {/* Project Detail Glass Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="project-icon-box">{selectedProject.icon}</div>
                <div>
                  <div className="project-category" style={{ width: 'fit-content', marginBottom: '6px' }}>
                    {selectedProject.index} · {selectedProject.categoryLabel}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 700 }}>{selectedProject.name}</h3>
                </div>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={16} strokeWidth={1.8} />
              </button>
            </div>

            <p className="project-desc" style={{ marginBottom: '16px' }}>
              {isBn ? selectedProject.detailsBn : selectedProject.details}
            </p>

            <ul className="divider-list" style={{ marginBottom: '18px' }}>
              {selectedProject.highlights.map((item) => (
                <li key={item}>
                  <Check size={15} strokeWidth={1.8} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="tag-row">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Glass Command Menu (Cmd/Ctrl + K) */}
      {cmdOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
          onClick={() => setCmdOpen(false)}
        >
          <div className="modal-panel cmd-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '6px 10px 10px',
                borderBottom: '1px solid var(--divider-line)',
              }}
            >
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {isBn ? 'কুইক ন্যাভিগেশন' : 'Quick Actions'}
              </span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setCmdOpen(false)}
                aria-label="Close menu"
              >
                <X size={15} strokeWidth={1.8} />
              </button>
            </div>

            <div className="cmd-list">
              <button
                type="button"
                className="cmd-item"
                onClick={() => {
                  toggleTheme();
                  setCmdOpen(false);
                }}
              >
                <span className="cmd-item-left">
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                  <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme</span>
                </span>
                <span className="cmd-item-meta">Appearance</span>
              </button>

              <button
                type="button"
                className="cmd-item"
                onClick={() => {
                  setLang(lang === 'en' ? 'bn' : 'en');
                  setCmdOpen(false);
                }}
              >
                <span className="cmd-item-left">
                  <Code2 size={16} />
                  <span>Switch Bio to {lang === 'en' ? 'Bengali (বাংলা)' : 'English'}</span>
                </span>
                <span className="cmd-item-meta">Language</span>
              </button>

              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="cmd-item"
                  onClick={() => setCmdOpen(false)}
                >
                  <span className="cmd-item-left">
                    <Layers size={15} />
                    <span>Jump to {isBn ? item.labelBn : item.labelEn}</span>
                  </span>
                  <span className="cmd-item-meta">Section</span>
                </a>
              ))}

              {PROJECTS.slice(0, 3).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="cmd-item"
                  onClick={() => {
                    setCmdOpen(false);
                    setSelectedProject(p);
                  }}
                >
                  <span className="cmd-item-left">
                    {p.icon}
                    <span>Inspect {p.name}</span>
                  </span>
                  <span className="cmd-item-meta">{p.categoryLabel}</span>
                </button>
              ))}

              <a
                href="https://github.com/Shahinrezasifat2026"
                target="_blank"
                rel="noopener noreferrer"
                className="cmd-item"
                onClick={() => setCmdOpen(false)}
              >
                <span className="cmd-item-left">
                  <Github size={16} />
                  <span>Open GitHub</span>
                </span>
                <ArrowUpRight size={14} className="cmd-item-meta" />
              </a>

              <a
                href="https://www.facebook.com/Shahin.Reza.Sifat1997/"
                target="_blank"
                rel="noopener noreferrer"
                className="cmd-item"
                onClick={() => setCmdOpen(false)}
              >
                <span className="cmd-item-left">
                  <Globe size={16} />
                  <span>Open Facebook</span>
                </span>
                <ArrowUpRight size={14} className="cmd-item-meta" />
              </a>

              <a
                href="https://www.youtube.com/@SHAHINREZASIFAT2025"
                target="_blank"
                rel="noopener noreferrer"
                className="cmd-item"
                onClick={() => setCmdOpen(false)}
              >
                <span className="cmd-item-left">
                  <Youtube size={16} />
                  <span>Open YouTube (@SHAHINREZASIFAT2025)</span>
                </span>
                <ArrowUpRight size={14} className="cmd-item-meta" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
