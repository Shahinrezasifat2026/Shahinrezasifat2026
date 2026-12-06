'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Command,
  Cpu,
  Github,
  Globe,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useSite } from './SiteContext';

const ROUTES = [
  { path: '/', labelEn: 'Overview', labelBn: 'পরিচিতি', icon: User },
  { path: '/roles', labelEn: 'Roles', labelBn: 'দায়িত্ব', icon: Briefcase },
  { path: '/projects', labelEn: 'Projects', labelBn: 'প্রজেক্ট', icon: Layers },
  { path: '/stack', labelEn: 'Stack', labelBn: 'টেক স্ট্যাক', icon: Code2 },
  { path: '/contact', labelEn: 'Contact', labelBn: 'যোগাযোগ', icon: Mail },
  { path: '/admin', labelEn: 'Admin', labelBn: 'অ্যাডমিন', icon: Lock },
];

function isRouteActive(pathname: string, routePath: string): boolean {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (routePath === '/') return clean === '/';
  return clean === routePath || clean.startsWith(`${routePath}/`);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const { lang, setLang, theme, toggleTheme, cmdOpen, setCmdOpen } = useSite();
  const isBn = lang === 'bn';

  return (
    <div id="top">
      {/* Desktop Top Floating Glass Navbar (Hidden on mobile <= 768px) */}
      <div className="nav-wrap">
        <header className="navbar">
          <Link href="/" className="brand">
            <span className="brand-mark">SR</span>
            <span className="brand-meta">
              <span>{isBn ? 'এস এম শাহীন রেজা সিফাত' : 'SM Shahin Reza Sifat'}</span>
              <span className="brand-sub">Full-Stack &amp; Flutter Engineer</span>
            </span>
          </Link>

          <div className="nav-track">
            <nav className="nav-links" aria-label="Primary navigation">
              {ROUTES.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={isRouteActive(pathname, item.path) ? 'active' : ''}
                >
                  {isBn ? item.labelBn : item.labelEn}
                </Link>
              ))}
            </nav>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick navigation menu"
            >
              <Command size={13} strokeWidth={1.8} />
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
          </div>
        </header>
      </div>

      <main className="container main-content">{children}</main>

      <div className="container">
        <footer className="footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <MapPin size={15} strokeWidth={1.6} />
            <span className="footer-strong">SM Shahin Reza Sifat (Sifat)</span>
            <span>· Gazipur Chowrasta, Bangladesh · Hometown: Kurigram</span>
          </div>
          <div>Software Engineering Portfolio · PHP · Laravel · Flutter · Python · C++</div>
        </footer>
      </div>

      {/* Mobile-Only Bottom Navigation Bar (Top header hidden on mobile <= 768px) */}
      <nav className="mobile-bottom-nav" aria-label="Mobile bottom navigation">
        <Link
          href="/"
          className={`mobile-bottom-item ${isRouteActive(pathname, '/') ? 'active' : ''}`}
        >
          <User size={17} strokeWidth={1.7} />
          <span>{isBn ? 'পরিচিতি' : 'Overview'}</span>
        </Link>
        <Link
          href="/roles"
          className={`mobile-bottom-item ${isRouteActive(pathname, '/roles') ? 'active' : ''}`}
        >
          <Briefcase size={17} strokeWidth={1.7} />
          <span>{isBn ? 'দায়িত্ব' : 'Roles'}</span>
        </Link>
        <Link
          href="/projects"
          className={`mobile-bottom-item ${isRouteActive(pathname, '/projects') ? 'active' : ''}`}
        >
          <Layers size={17} strokeWidth={1.7} />
          <span>{isBn ? 'প্রজেক্ট' : 'Projects'}</span>
        </Link>
        <Link
          href="/stack"
          className={`mobile-bottom-item ${isRouteActive(pathname, '/stack') ? 'active' : ''}`}
        >
          <Cpu size={17} strokeWidth={1.7} />
          <span>{isBn ? 'স্ট্যাক' : 'Stack'}</span>
        </Link>
        <button
          type="button"
          className={`mobile-bottom-item ${
            cmdOpen || isRouteActive(pathname, '/contact') || isRouteActive(pathname, '/admin')
              ? 'active'
              : ''
          }`}
          onClick={() => setCmdOpen(true)}
          aria-label="Open menu, contact and admin"
        >
          <Menu size={17} strokeWidth={1.7} />
          <span>{isBn ? 'মেনু' : 'Menu'}</span>
        </button>
      </nav>

      {/* Quick Navigation & Settings Modal (Desktop ⌘K + Mobile Menu) */}
      {cmdOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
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
                {isBn ? 'পেজ ও সেটিংস' : 'Pages & Settings'}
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
              {ROUTES.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`cmd-item ${isRouteActive(pathname, item.path) ? 'active' : ''}`}
                    onClick={() => setCmdOpen(false)}
                  >
                    <span className="cmd-item-left">
                      <Icon size={15} />
                      <span>{isBn ? item.labelBn : item.labelEn}</span>
                    </span>
                    <span className="cmd-item-meta">
                      {isRouteActive(pathname, item.path) ? 'Active' : 'Page'}
                    </span>
                  </Link>
                );
              })}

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
                <span className="cmd-item-meta">Theme</span>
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
                  <span>{lang === 'en' ? 'বাংলায় দেখুন (BN)' : 'Switch to English (EN)'}</span>
                </span>
                <span className="cmd-item-meta">Language</span>
              </button>

              <a
                href="https://github.com/Shahinrezasifat2026"
                target="_blank"
                rel="noopener noreferrer"
                className="cmd-item"
                onClick={() => setCmdOpen(false)}
              >
                <span className="cmd-item-left">
                  <Github size={16} />
                  <span>GitHub (@Shahinrezasifat2026)</span>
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
                  <span>Facebook</span>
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
