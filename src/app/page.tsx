'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  Code2,
  Command,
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
  X,
  Youtube,
} from 'lucide-react';

type Category = 'all' | 'saas' | 'operations' | 'media';

interface Project {
  id: string;
  index: string;
  name: string;
  category: Exclude<Category, 'all'>;
  categoryLabel: string;
  summary: string;
  details: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
  icon: React.ReactNode;
}

const PROJECTS: Project[] = [
  {
    id: 'pharmapath',
    index: '01',
    name: 'PharmaPath',
    category: 'operations',
    categoryLabel: 'Healthcare',
    summary:
      'Pharmacy and healthcare workflow management solution built for operational speed, inventory accuracy, and daily reliability.',
    details:
      'Designed around practical pharmacy and clinical operations, PharmaPath streamlines stock workflows, billing speed, and daily inventory visibility.',
    highlights: [
      'Structured pharmacy inventory & batch tracking',
      'Fast daily counter and operational workflows',
      'Clean UI built for real-world retail speed',
    ],
    tags: ['Laravel', 'Healthcare', 'Workflow'],
    featured: true,
    icon: <Stethoscope size={18} strokeWidth={1.6} />,
  },
  {
    id: 'tally-book',
    index: '02',
    name: 'Tally Book',
    category: 'saas',
    categoryLabel: 'Accounting',
    summary:
      'Practical accounting and ledger tracking tool engineered for crisp daily bookkeeping and clear financial records.',
    details:
      'A focused bookkeeping companion built to simplify daily debit/credit records, party balances, and clean account summaries without unnecessary complexity.',
    highlights: [
      'Clear customer & supplier ledger workflows',
      'Fast transaction entry with instant balance views',
      'Built for small business clarity',
    ],
    tags: ['Accounting', 'Ledger', 'Business Tool'],
    icon: <Calculator size={18} strokeWidth={1.6} />,
  },
  {
    id: 'profitpal',
    index: '03',
    name: 'ProfitPal',
    category: 'saas',
    categoryLabel: 'Finance',
    summary:
      'Profit and financial tracking application helping businesses monitor margins, cash flow, and operational performance.',
    details:
      'ProfitPal gives founders and operators clear visibility into net margins, recurring expenses, and day-to-day profitability metrics.',
    highlights: [
      'Margin & cash-flow focused tracking',
      'Structured expense and revenue reporting',
      'Actionable operational insights',
    ],
    tags: ['Finance', 'Analytics', 'SaaS'],
    icon: <TrendingUp size={18} strokeWidth={1.6} />,
  },
  {
    id: 'ecommerce-saas',
    index: '04',
    name: 'E-commerce SaaS',
    category: 'saas',
    categoryLabel: 'Commerce',
    summary:
      'Multi-tenant, scalable commerce platform concept and build designed for modern online storefronts.',
    details:
      'Multi-tenant commerce architecture supporting independent merchant storefronts, catalog workflows, and scalable SaaS operations.',
    highlights: [
      'Multi-tenant storefront architecture',
      'Modular catalog, order & merchant management',
      'Scalable Laravel backend foundation',
    ],
    tags: ['Multi-Tenant', 'SaaS Architecture', 'Laravel'],
    icon: <ShoppingBag size={18} strokeWidth={1.6} />,
  },
  {
    id: 'mm-dhms',
    index: '05',
    name: 'MM-DHMS',
    category: 'operations',
    categoryLabel: 'Management',
    summary:
      'Structured digital management system project focused on record integrity and repeatable operational workflows.',
    details:
      'Digital management system project uniting structured data modeling, role-aware operations, and dependable daily record management.',
    highlights: [
      'Structured record & workflow management',
      'Clean system design and operational control',
      'Built for reliability in daily use',
    ],
    tags: ['System Design', 'Laravel', 'Operations'],
    icon: <Layers size={18} strokeWidth={1.6} />,
  },
  {
    id: 'real-estate',
    index: '06',
    name: 'Real Estate App',
    category: 'media',
    categoryLabel: 'Property',
    summary:
      'Property listing and management application with clean mobile UX for discovery, listings, and client operations.',
    details:
      'Mobile-first property discovery and management experience combining crisp visual presentation with practical search and listing workflows.',
    highlights: [
      'Clean property browsing & detail views',
      'Cross-platform Flutter mobile experience',
      'Designed for visual clarity & speed',
    ],
    tags: ['Flutter', 'Mobile App', 'Property'],
    icon: <Building2 size={18} strokeWidth={1.6} />,
  },
  {
    id: 'sifats-play',
    index: '07',
    name: "Sifat's Play",
    category: 'media',
    categoryLabel: 'Media',
    summary:
      'Media and interactive application project bridging full-stack product engineering with audio-visual storytelling.',
    details:
      'An interactive media application uniting 12+ years of audio-visual production sensibility with modern Flutter & full-stack engineering.',
    highlights: [
      'Audio-visual & interactive playback focus',
      'Crafted with strong media UX sensibility',
      'Bridging creative production and mobile dev',
    ],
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
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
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

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSelectedProject(null);
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearInterval(timer);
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
              className="cmd-trigger"
              onClick={() => setCmdOpen(true)}
              aria-label="Open command menu"
            >
              <Command size={13} strokeWidth={1.8} />
              <span>Menu</span>
              <span className="kbd-hint mono">⌘K</span>
            </button>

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
        {/* Split Editorial Hero */}
        <section className="hero">
          <div className="hero-split">
            <div className="hero-main">
              <div className="meta-pill">
                <MapPin size={13} strokeWidth={1.7} />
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
                  <span>Repository</span>
                </a>
                <button
                  type="button"
                  className="btn-glass"
                  onClick={() => setCmdOpen(true)}
                >
                  <Command size={15} strokeWidth={1.7} />
                  <span>Quick Jump</span>
                </button>
              </div>
            </div>

            {/* Frosted Glass Identity Card */}
            <aside
              className="glass glass-spotlight identity-card"
              onMouseMove={handleSpotlight}
            >
              <div className="identity-top">
                <div className="identity-avatar">
                  <div className="avatar-circle">SR</div>
                  <div>
                    <div className="identity-name">Shahin Reza Sifat</div>
                    <div className="identity-handle mono">@Shahinrezasifat2026</div>
                  </div>
                </div>
                <div className="clock-pill mono">{bdTime}</div>
              </div>

              <div className="identity-rows">
                <div className="identity-row">
                  <span className="identity-key">Primary Stack</span>
                  <span className="identity-val">Laravel · Flutter · Cursor AI</span>
                </div>
                <div className="identity-row">
                  <span className="identity-key">Active Builds</span>
                  <span className="identity-val">7 Business &amp; SaaS Products</span>
                </div>
                <div className="identity-row">
                  <span className="identity-key">Creative Studio</span>
                  <span className="identity-val">Motionwork Production House</span>
                </div>
                <div className="identity-row">
                  <span className="identity-key">Experience</span>
                  <span className="identity-val">12+ Yrs Media &amp; Operations</span>
                </div>
              </div>

              <div className="identity-footer">
                <span>Gazipur, Bangladesh</span>
                <span className="mono">Laravel · Flutter · SaaS</span>
              </div>
            </aside>
          </div>

          {/* Metrics Strip */}
          <div className="metrics-grid">
            <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
              <div className="metric-icon-wrap">
                <Code2 size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="metric-value">Laravel &amp; PHP</div>
                <div className="metric-label">Web Apps &amp; SaaS</div>
              </div>
            </div>

            <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
              <div className="metric-icon-wrap">
                <Smartphone size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="metric-value">Flutter &amp; Dart</div>
                <div className="metric-label">Mobile Applications</div>
              </div>
            </div>

            <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
              <div className="metric-icon-wrap">
                <Cpu size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="metric-value">Cursor AI</div>
                <div className="metric-label">AI-Assisted Workflow</div>
              </div>
            </div>

            <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
              <div className="metric-icon-wrap">
                <Film size={18} strokeWidth={1.6} />
              </div>
              <div>
                <div className="metric-value">12+ Years</div>
                <div className="metric-label">Creative Production</div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Projects Bento */}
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
                  <p className="project-desc">{project.summary}</p>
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

        {/* Capabilities & Creative Studio */}
        <section id="capabilities" className="section">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Expertise</div>
              <h2 className="section-title">Tech Stack &amp; Creative Studio</h2>
            </div>
          </div>

          <div className="bento-two">
            <div className="glass glass-spotlight panel-card" onMouseMove={handleSpotlight}>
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

            <div
              className="glass glass-spotlight panel-card"
              id="studio"
              onMouseMove={handleSpotlight}
            >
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
              className="glass glass-interactive glass-spotlight link-tile"
              onMouseMove={handleSpotlight}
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
              href="https://www.youtube.com/channel/UC43X4H4ZgrEjVfpgfwYxq9w"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-interactive glass-spotlight link-tile"
              onMouseMove={handleSpotlight}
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
              {selectedProject.details}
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
                Quick Actions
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

              {PROJECTS.slice(0, 4).map((p) => (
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
                  <span>Open GitHub Profile</span>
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
