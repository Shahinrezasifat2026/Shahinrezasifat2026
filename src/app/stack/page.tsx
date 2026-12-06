'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Code2, Cpu, Database, Globe, Terminal } from 'lucide-react';
import { useSite } from '@/components/SiteContext';

export default function StackPage() {
  const { lang } = useSite();
  const isBn = lang === 'bn';

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="page-wrap">
      <section className="section" style={{ paddingTop: '24px' }}>
        <div className="section-header">
          <div>
            <div className="section-eyebrow">{isBn ? 'ইঞ্জিনিয়ারিং স্ট্যাক' : 'Technical Architecture'}</div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.5rem)' }}>
              {isBn ? 'সফটওয়্যার, ডেস্কটপ ও AI টেক স্ট্যাক' : 'Coding Stack & AI Engineering Workflow'}
            </h1>
          </div>
          <Link href="/projects" className="btn-glass">
            <span>{isBn ? 'প্রজেক্টসমূহ' : 'See Built Software'}</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="bento-two">
          <div className="glass glass-spotlight panel-card" onMouseMove={handleSpotlight}>
            <h2 className="panel-title">
              <Code2 size={18} strokeWidth={1.6} />
              <span>{isBn ? 'ওয়েব, অ্যাপ ও ডেস্কটপ ডেভেলপমেন্ট' : 'Languages, Frameworks & Databases'}</span>
            </h2>

            <div className="stack-row">
              <div className="stack-label">{isBn ? 'ব্যাকএন্ড ও ওয়েব' : 'Backend & Web'}</div>
              <div className="tag-row">
                {['PHP', 'Laravel', 'MySQL', 'Tailwind CSS', 'REST APIs', 'Multi-Tenant SaaS'].map(
                  (t) => (
                    <span key={t} className="tag-pill">
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="stack-row">
              <div className="stack-label">{isBn ? 'মোবাইল ও লোকাল ডেটাবেজ' : 'Mobile & Offline Storage'}</div>
              <div className="tag-row">
                {['Flutter', 'Dart', 'SQLite', 'Offline-First Sync', 'OpenRouter AI API'].map((t) => (
                  <span key={t} className="tag-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="stack-row">
              <div className="stack-label">{isBn ? 'ডেস্কটপ ও নেটিভ সফটওয়্যার' : 'Desktop & Native Systems'}</div>
              <div className="tag-row">
                {['Python', 'PyQt5', 'C++', 'JUCE', 'VST3 Plugin SDK', 'Electron.js'].map((t) => (
                  <span key={t} className="tag-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass glass-spotlight panel-card" onMouseMove={handleSpotlight}>
            <h2 className="panel-title">
              <Cpu size={18} strokeWidth={1.6} />
              <span>{isBn ? 'AI কোডিং ও এজেন্টিক ওয়ার্কফ্লো' : 'AI Coding Tools & Production'}</span>
            </h2>

            <div className="stack-row">
              <div className="stack-label">{isBn ? 'এজেন্টিক IDE ও কোডিং টুলস' : 'AI Coding Environments'}</div>
              <div className="tag-row">
                {[
                  'Google Antigravity',
                  'Cursor',
                  'Windsurf',
                  'Qoder',
                  'Claude Code',
                  'OpenAI Codex',
                  'Git / GitHub CLI',
                ].map((t) => (
                  <span key={t} className="tag-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="stack-row">
              <div className="stack-label">{isBn ? 'লাইভ প্রোডাকশন সিস্টেম' : 'Live Production Deployments'}</div>
              <ul className="divider-list" style={{ marginTop: '6px' }}>
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>cavalier.bd &amp; ecommerce.truegentfashion.com</span>
                </li>
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>desherbazar.bd (Official Faizan E-Commerce Catalog)</span>
                </li>
                <li>
                  <Check size={16} strokeWidth={1.7} />
                  <span>motionwork-tali.top &amp; GH Network ISP Management Portal</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="metrics-grid" style={{ marginTop: '20px' }}>
          <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
            <div className="metric-icon-wrap">
              <Database size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">MySQL &amp; SQLite</div>
              <div className="metric-label">{isBn ? 'ক্লাউড ও অফলাইন ডেটাবেজ' : 'Relational & Local DB'}</div>
            </div>
          </div>

          <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
            <div className="metric-icon-wrap">
              <Globe size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">5+ Live Domains</div>
              <div className="metric-label">{isBn ? 'প্রোডাকশন ওয়েব অ্যাপ' : 'Deployed Web Platforms'}</div>
            </div>
          </div>

          <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
            <div className="metric-icon-wrap">
              <Terminal size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">PyQt5 &amp; JUCE</div>
              <div className="metric-label">{isBn ? 'নেটিভ ডেস্কটপ ও C++' : 'Desktop & Native C++'}</div>
            </div>
          </div>

          <div className="glass glass-spotlight metric-card" onMouseMove={handleSpotlight}>
            <div className="metric-icon-wrap">
              <Code2 size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">11+ Builds</div>
              <div className="metric-label">{isBn ? 'নির্মিত সফটওয়্যার সংখ্যা' : 'Shipped Applications'}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
