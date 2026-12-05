'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  Code2,
  Cpu,
  Disc3,
  Film,
  Github,
  Layers,
  MapPin,
  Moon,
  Music2,
  Play,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  Sun,
  TrendingUp,
  Youtube,
} from 'lucide-react';

type Category = 'all' | 'saas' | 'operations' | 'media';

interface Project {
  id: string;
  name: string;
  category: Exclude<Category, 'all'>;
  categoryLabel: string;
  description: string;
  tags: string[];
  featured?: boolean;
  icon: React.ReactNode;
}

const PROJECTS: Project[] = [
  {
    id: 'pharmapath',
    name: 'PharmaPath',
    category: 'operations',
    categoryLabel: 'Healthcare',
    description:
      'Pharmacy and healthcare workflow management solution built for operational speed, inventory accuracy, and daily reliability.',
    tags: ['Laravel', 'Healthcare', 'Workflow'],
    featured: true,
    icon: <Stethoscope size={18} strokeWidth={1.6} />,
  },
  {
    id: 'tally-book',
    name: 'Tally Book',
    category: 'saas',
    categoryLabel: 'Accounting',
    description:
      'Practical accounting and ledger tracking tool engineered for crisp daily bookkeeping and clear financial records.',
    tags: ['Accounting', 'Ledger', 'Business Tool'],
    icon: <Calculator size={18} strokeWidth={1.6} />,
  },
  {
    id: 'profitpal',
    name: 'ProfitPal',
    category: 'saas',
    categoryLabel: 'Finance',
    description:
      'Profit and financial tracking application helping businesses monitor margins, cash flow, and operational performance.',
    tags: ['Finance', 'Analytics', 'SaaS'],
    icon: <TrendingUp size={18} strokeWidth={1.6} />,
  },
  {
    id: 'ecommerce-saas',
    name: 'E-commerce SaaS',
    category: 'saas',
    categoryLabel: 'Commerce',
    description:
      'Multi-tenant, scalable commerce platform concept and build designed for modern online storefronts.',
    tags: ['Multi-Tenant', 'SaaS Architecture', 'Laravel'],
    icon: <ShoppingBag size={18} strokeWidth={1.6} />,
  },
  {
    id: 'mm-dhms',
    name: 'MM-DHMS',
    category: 'operations',
    categoryLabel: 'Management',
    description:
      'Structured digital management system project focused on record integrity and repeatable operational workflows.',
    tags: ['System Design', 'Laravel', 'Operations'],
    icon: <Layers size={18} strokeWidth={1.6} />,
  },
  {
    id: 'real-estate',
    name: 'Real Estate App',
    category: 'media',
    categoryLabel: 'Property',
    description:
      'Property listing and management application with clean mobile UX for discovery, listings, and client operations.',
    tags: ['Flutter', 'Mobile App', 'Property'],
    icon: <Building2 size={18} strokeWidth={1.6} />,
  },
  {
    id: 'sifats-play',
    name: "Sifat's Play",
    category: 'media',
    categoryLabel: 'Media',
    description:
      'Media and interactive application project bridging full-stack product engineering with audio-visual storytelling.',
    tags: ['Media App', 'Flutter', 'Interactive'],
    icon: <Play size={18} strokeWidth={1.6} />,
  },
];

const FILTERS: { id: Category; label: string }[] = [
  { id: 'all', label: 'All (7)' },
  { id: 'saas', label: 'Business & SaaS' },
  { id: 'operations', label: 'Healthcare & Ops' },
  { id: 'media', label: 'Property & Media' },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'light' || current === 'dark') {
      setTheme(current);
    }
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

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div id="top">
      <div className="nav-wrap">
        <header className="navbar">
          <a href="#top" className="brand">
            <span className="brand-mark">SR</span>
            <span>Shahin Reza Sifat</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#projects">Projects</a>
            <a href="#capabilities">Stack</a>
            <a href="#studio">Creative</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            >
              {theme === 'dark' ? <Sun size={15} strokeWidth={1.7} /> : <Moon size={15} strokeWidth={1.7} />}
            </button>
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              aria-label="Toggle language"
            >
              {lang === 'en' ? 'বাংলা' : 'EN'}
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
          </div>
        </header>
      </div>

      <main className="container">
        {/* Hero */}
        <section className="hero">
          <div className="meta-pill">
            <span className="status-dot" />
            <span>Gazipur, Bangladesh</span>
          </div>

          <h1 className="hero-title">Shahin Reza Sifat</h1>
          <p className="hero-subtitle">
            {lang === 'en'
              ? 'Laravel & Flutter Developer · SaaS Builder · Creative Producer'
              : 'শাহিন রেজা সিফাত · Laravel ও Flutter ডেভেলপার · ক্রিয়েটিভ প্রোডিউসার'}
          </p>

          <p className="hero-copy">
            {lang === 'en'
              ? 'I build web applications, mobile apps, and business management tools using Laravel, Flutter, and modern AI-assisted workflows (Cursor AI). Alongside software development, I bring 12+ years of hands-on experience in creative production, visual storytelling, and entrepreneurial operations—giving me a practical eye for product UX, workflow speed, and real-world business needs.'
              : 'আমি Laravel, Flutter এবং আধুনিক AI-সহায়ক ওয়ার্কফ্লো (Cursor AI) ব্যবহার করে ওয়েব অ্যাপ্লিকেশন, মোবাইল অ্যাপ এবং বিজনেস ম্যানেজমেন্ট টুল তৈরি করি। সফটওয়্যার ডেভেলপমেন্টের পাশাপাশি ক্রিয়েটিভ প্রোডাকশন, ভিজ্যুয়াল স্টোরিটেলিং ও উদ্যোক্তা পরিচালনায় আমার রয়েছে ১২+ বছরের বাস্তব অভিজ্ঞতা।'}
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              <span>Explore Projects</span>
              <ArrowUpRight size={16} strokeWidth={2} />
            </a>
            <a
              href="https://github.com/Shahinrezasifat2026/Shahinrezasifat2026"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              <Github size={16} strokeWidth={1.7} />
              <span>Source Repository</span>
            </a>
          </div>

          <div className="metrics-grid">
            <div className="glass metric-card">
              <div className="metric-icon">
                <Code2 size={20} strokeWidth={1.5} />
              </div>
              <div className="metric-value">Laravel &amp; PHP</div>
              <div className="metric-label">Web Apps &amp; SaaS Architecture</div>
            </div>

            <div className="glass metric-card">
              <div className="metric-icon">
                <Smartphone size={20} strokeWidth={1.5} />
              </div>
              <div className="metric-value">Flutter &amp; Dart</div>
              <div className="metric-label">Cross-Platform Mobile UI</div>
            </div>

            <div className="glass metric-card">
              <div className="metric-icon">
                <Cpu size={20} strokeWidth={1.5} />
              </div>
              <div className="metric-value">Cursor AI</div>
              <div className="metric-label">Modern AI-Assisted Workflows</div>
            </div>

            <div className="glass metric-card">
              <div className="metric-icon">
                <Film size={20} strokeWidth={1.5} />
              </div>
              <div className="metric-value">12+ Years</div>
              <div className="metric-label">Creative &amp; Media Production</div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Selected Work</div>
              <h2 className="section-title">Active &amp; Featured Projects</h2>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`filter-pill ${activeFilter === filter.id ? 'active' : ''}`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className={`glass glass-interactive project-card ${
                  project.featured && activeFilter === 'all' ? 'featured' : ''
                }`}
              >
                <div>
                  <div className="project-head">
                    <div className="project-icon-box">{project.icon}</div>
                    <span className="project-category">{project.categoryLabel}</span>
                  </div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>

                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Capabilities & Creative Studio */}
        <section id="capabilities" className="section">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Expertise</div>
              <h2 className="section-title">Tech Stack &amp; Creative Studio</h2>
            </div>
          </div>

          <div className="bento-two">
            <div className="glass panel-card">
              <h3 className="panel-title">
                <Code2 size={18} strokeWidth={1.6} />
                <span>Engineering &amp; Current Focus</span>
              </h3>

              <div className="stack-row">
                <div className="stack-label">Backend &amp; Web</div>
                <div className="tag-row">
                  <span className="tag-pill">Laravel</span>
                  <span className="tag-pill">PHP</span>
                  <span className="tag-pill">Web Design</span>
                  <span className="tag-pill">SaaS Architecture</span>
                </div>
              </div>

              <div className="stack-row">
                <div className="stack-label">Mobile &amp; Workflow</div>
                <div className="tag-row">
                  <span className="tag-pill">Flutter</span>
                  <span className="tag-pill">Dart</span>
                  <span className="tag-pill">Cursor AI</span>
                  <span className="tag-pill">Vibe Coding</span>
                  <span className="tag-pill">Git / GitHub</span>
                </div>
              </div>

              <ul className="divider-list">
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>Building reliable Laravel and Flutter apps for business operations.</span>
                </li>
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>Developing PharmaPath, Tally Book, ProfitPal, and E-commerce SaaS.</span>
                </li>
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>Applying structured system design across ongoing product milestones.</span>
                </li>
              </ul>
            </div>

            <div className="glass panel-card" id="studio">
              <h3 className="panel-title">
                <Film size={18} strokeWidth={1.6} />
                <span>Creative &amp; Media Background</span>
              </h3>

              <div className="stack-row">
                <div className="stack-label">Production &amp; Post-Production (12+ Years)</div>
                <div className="tag-row">
                  <span className="tag-pill">DaVinci Resolve</span>
                  <span className="tag-pill">After Effects</span>
                  <span className="tag-pill">Cubase</span>
                  <span className="tag-pill">Video Editing</span>
                  <span className="tag-pill">Direction</span>
                  <span className="tag-pill">Motion Graphics</span>
                  <span className="tag-pill">Sound Design</span>
                </div>
              </div>

              <ul className="divider-list">
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>
                    <strong>Motionwork Production House:</strong> Video direction and audio-visual production credits including নাইওরের পালকি (2025) and মাঝে মাঝে মাঝ রাতে (2026).
                  </span>
                </li>
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>
                    <strong>Digital Catalog:</strong> Releases across Spotify, Apple Music, YouTube Music, and Audiomack (Durjog, Surah Al-Waqiah, Surah Ar-Rahman, Surah Hashr).
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="links-grid">
            <a
              href="https://github.com/Shahinrezasifat2026"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive link-tile"
            >
              <span className="link-tile-left">
                <Github size={16} strokeWidth={1.6} />
                <span>GitHub</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>

            <a
              href="https://open.spotify.com/artist/33JegyKUy1JZO2sZqcv2fq"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive link-tile"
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
              className="glass glass-interactive link-tile"
            >
              <span className="link-tile-left">
                <Music2 size={16} strokeWidth={1.6} />
                <span>Apple Music</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>

            <a
              href="https://www.youtube.com/channel/UC43X4H4ZgrEjVfpgfwYxq9w"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive link-tile"
            >
              <span className="link-tile-left">
                <Youtube size={16} strokeWidth={1.6} />
                <span>YouTube</span>
              </span>
              <ArrowUpRight size={15} className="link-tile-arrow" />
            </a>
          </div>
        </section>

        <footer className="footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={15} strokeWidth={1.6} />
            <span className="footer-strong">Shahin Reza Sifat</span>
            <span>· Gazipur, Bangladesh</span>
          </div>
          <div>Laravel · Flutter · Cursor AI · Creative Production</div>
        </footer>
      </main>
    </div>
  );
}
