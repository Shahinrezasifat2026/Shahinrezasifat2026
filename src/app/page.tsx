'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Github,
  Layers,
  Lock,
  Mail,
  MapPin,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { useSite } from '@/components/SiteContext';

export default function HomePage() {
  const { lang, projects, bdTime } = useSite();
  const isBn = lang === 'bn';

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const pageCards = [
    {
      href: '/projects',
      eyebrow: isBn ? 'সফটওয়্যার ক্যাটালগ' : 'Software Catalog',
      title: isBn ? `সব প্রজেক্ট (${projects.length})` : `All Projects (${projects.length})`,
      desc: isBn
        ? 'Echom, PharmaPath, ProfitPal, Sifat’s Play, SOUND BOX, Loop Manager এবং লাইভ ওয়েব সিস্টেম দেখুন।'
        : 'Explore Echom, PharmaPath, ProfitPal, Sifat’s Play, SOUND BOX, Loop Manager, and live web portals.',
      icon: <Layers size={18} strokeWidth={1.6} />,
    },
    {
      href: '/roles',
      eyebrow: isBn ? 'নেতৃত্ব ও অভিজ্ঞতা' : 'Roles & Background',
      title: isBn ? 'দায়িত্ব ও অভিজ্ঞতা' : 'Roles & Experience',
      desc: isBn
        ? 'পেশাগত ভূমিকা, নেতৃত্বের অভিজ্ঞতা, শিক্ষাগত যোগ্যতা (LL.B. 2019) ও উদ্যোগসমূহ।'
        : 'Engineering leadership, professional roles, ventures, and academic background (LL.B. 2019).',
      icon: <Briefcase size={18} strokeWidth={1.6} />,
    },
    {
      href: '/stack',
      eyebrow: isBn ? 'প্রযুক্তি ও টুলস' : 'Engineering Stack',
      title: isBn ? 'টেক স্ট্যাক ও AI ওয়ার্কফ্লো' : 'Tech Stack & AI Tools',
      desc: isBn
        ? 'PHP, Laravel, MySQL, Flutter, Dart, SQLite, Python (PyQt5), C++ (JUCE), Electron এবং AI কোডিং টুলস।'
        : 'PHP, Laravel, MySQL, Flutter, SQLite, Python (PyQt5), C++ (JUCE), Electron.js, and AI dev workflow.',
      icon: <Code2 size={18} strokeWidth={1.6} />,
    },
    {
      href: '/contact',
      eyebrow: isBn ? 'প্রোফাইল ও যোগাযোগ' : 'Identity & Connect',
      title: isBn ? 'ঠিকানা ও যোগাযোগ' : 'Profile & Contact',
      desc: isBn
        ? 'গাজীপুর ও কুড়িগ্রামের ঠিকানা, GitHub, Facebook এবং সরাসরি প্রোফাইল লিংক।'
        : 'Gazipur & Kurigram locations, academic credentials, GitHub, and direct contact links.',
      icon: <Mail size={18} strokeWidth={1.6} />,
    },
    {
      href: '/admin',
      eyebrow: isBn ? 'কন্ট্রোল প্যানেল' : 'Management',
      title: isBn ? 'অ্যাডমিন প্যানেল' : 'Admin Panel',
      desc: isBn
        ? 'নতুন সফটওয়্যার প্রজেক্ট আপলোড, এডিট, ডিলিট এবং GitHub-এ সরাসরি পাবলিশ করুন।'
        : 'Add, upload screenshots, edit, reorder, and publish software projects directly to your site.',
      icon: <Lock size={18} strokeWidth={1.6} />,
    },
  ];

  return (
    <div className="page-wrap">
      <section className="hero" style={{ paddingBottom: '28px' }}>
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
                ? 'ডাক নাম: সিফাত · ফুল-স্ট্যাক, Flutter ও ডেস্কটপ সফটওয়্যার ডেভেলপার'
                : 'Sifat · Full-Stack, Flutter & Desktop Software Engineer'}
            </p>

            <p className="hero-copy">
              {isBn
                ? 'PHP, Laravel, MySQL, Flutter, Dart, SQLite, Python (PyQt5), C++ (JUCE) এবং Electron.js দিয়ে মাল্টি-টেন্যান্ট SaaS, অফলাইন-ফার্স্ট মোবাইল অ্যাপ, ই-কমার্স স্টোরফ্রন্ট, ISP পোর্টাল এবং ডেস্কটপ ইউটিলিটি সফটওয়্যার তৈরি করছি।'
                : 'Building multi-tenant Laravel & MySQL SaaS platforms, offline-first Flutter & SQLite mobile apps, live e-commerce portals, ISP billing systems, Python/PyQt5 desktop utilities, and native C++/JUCE software.'}
            </p>

            <div className="hero-buttons">
              <Link href="/projects" className="btn-primary">
                <span>{isBn ? `প্রজেক্ট দেখুন (${projects.length})` : `Browse Software (${projects.length})`}</span>
                <ArrowUpRight size={16} strokeWidth={2} />
              </Link>
              <Link href="/admin" className="btn-glass">
                <Lock size={15} strokeWidth={1.7} />
                <span>{isBn ? 'অ্যাডমিন প্যানেল' : 'Admin Panel'}</span>
              </Link>
              <a
                href="https://github.com/Shahinrezasifat2026"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
              >
                <Github size={15} strokeWidth={1.7} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <aside className="glass glass-spotlight identity-card" onMouseMove={handleSpotlight}>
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
                <span className="identity-key">{isBn ? 'মোট সফটওয়্যার' : 'Software Built'}</span>
                <span className="identity-val">{projects.length} Shipped Builds</span>
              </div>
            </div>

            <div className="identity-footer">
              <span>Coding &amp; Software Portfolio</span>
              <span className="mono">Laravel · Flutter · C++</span>
            </div>
          </aside>
        </div>

        <div className="metrics-grid">
          <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
            <div className="metric-icon-wrap">
              <Code2 size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">PHP · Laravel · MySQL</div>
              <div className="metric-label">{isBn ? 'মাল্টি-টেন্যান্ট ওয়েব ও SaaS' : 'Web & SaaS Systems'}</div>
            </div>
          </div>

          <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
            <div className="metric-icon-wrap">
              <Smartphone size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">Flutter · Dart · SQLite</div>
              <div className="metric-label">{isBn ? 'অফলাইন-ফার্স্ট মোবাইল অ্যাপ' : 'Cross-Platform Mobile'}</div>
            </div>
          </div>

          <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
            <div className="metric-icon-wrap">
              <Terminal size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">Python · C++ · Electron</div>
              <div className="metric-label">{isBn ? 'ডেস্কটপ ও প্লাগইন ইঞ্জিনিয়ারিং' : 'Desktop & JUCE VST3'}</div>
            </div>
          </div>

          <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
            <div className="metric-icon-wrap">
              <Cpu size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">Antigravity · Cursor</div>
              <div className="metric-label">{isBn ? 'আধুনিক AI কোডিং ওয়ার্কফ্লো' : 'AI-Assisted Dev Workflow'}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '16px' }}>
        <div className="section-header">
          <div>
            <div className="section-eyebrow">{isBn ? 'পোর্টফোলিও সেকশনসমূহ' : 'Dedicated Pages'}</div>
            <h2 className="section-title">
              {isBn ? 'প্রতিটি সেকশনের জন্য আলাদা পেজ' : 'Navigate Portfolio Sections'}
            </h2>
          </div>
        </div>

        <div className="hub-grid">
          {pageCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              onMouseMove={handleSpotlight}
              className="glass glass-interactive glass-spotlight hub-card"
            >
              <div className="project-head" style={{ marginBottom: '14px' }}>
                <div className="project-icon-box">{card.icon}</div>
                <ArrowUpRight size={17} className="project-open-icon" />
              </div>
              <div className="section-eyebrow" style={{ marginBottom: '4px' }}>
                {card.eyebrow}
              </div>
              <h3 className="project-name">{card.title}</h3>
              <p className="project-desc" style={{ marginBottom: 0 }}>
                {card.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
