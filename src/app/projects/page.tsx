'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Github,
  Globe,
  Lock,
  Search,
  ShoppingBag,
  Sliders,
  Smartphone,
  Stethoscope,
  Terminal,
  TrendingUp,
  X,
} from 'lucide-react';
import { useSite } from '@/components/SiteContext';
import { ProjectCategory, ProjectItem } from '@/lib/projects';

const FILTERS: { id: ProjectCategory; labelEn: string; labelBn: string }[] = [
  { id: 'all', labelEn: 'All Software', labelBn: 'সব সফটওয়্যার' },
  { id: 'saas', labelEn: 'SaaS & Portals', labelBn: 'SaaS ও পোর্টাল' },
  { id: 'mobile', labelEn: 'Mobile Apps', labelBn: 'মোবাইল অ্যাপ' },
  { id: 'web', labelEn: 'Live Websites', labelBn: 'লাইভ ওয়েবসাইট' },
  { id: 'desktop', labelEn: 'Desktop & C++', labelBn: 'ডেস্কটপ ও C++' },
];

function getProjectIcon(project: ProjectItem) {
  switch (project.id) {
    case 'echom':
      return <ShoppingBag size={18} strokeWidth={1.6} />;
    case 'pharmapath':
      return <Stethoscope size={18} strokeWidth={1.6} />;
    case 'profitpal':
      return <TrendingUp size={18} strokeWidth={1.6} />;
    case 'sound-box':
      return <Terminal size={18} strokeWidth={1.6} />;
    case 'loop-manager':
      return <Sliders size={18} strokeWidth={1.6} />;
    default:
      if (project.category === 'mobile') return <Smartphone size={18} strokeWidth={1.6} />;
      if (project.category === 'desktop') return <Terminal size={18} strokeWidth={1.6} />;
      if (project.category === 'web') return <Globe size={18} strokeWidth={1.6} />;
      return <Code2 size={18} strokeWidth={1.6} />;
  }
}

export default function ProjectsPage() {
  const { lang, projects, hasLocalOverrides } = useSite();
  const isBn = lang === 'bn';
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = activeFilter === 'all' || p.category === activeFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.summaryBn.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, activeFilter, query]);

  return (
    <div className="page-wrap">
      <section className="section" style={{ paddingTop: '24px' }}>
        <div className="section-header">
          <div>
            <div className="section-eyebrow">
              {isBn ? 'কোডিং ও সফটওয়্যার আর্কাইভ' : 'Software Engineering Archive'}
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.5rem)' }}>
              {isBn
                ? `নির্মিত সব সফটওয়্যার ও প্রজেক্ট (${projects.length})`
                : `Software & Coding Projects (${projects.length})`}
            </h1>
            <p className="hero-copy" style={{ marginTop: '8px', marginBottom: 0 }}>
              {isBn
                ? 'এখানে শুধু আমার তৈরি সফটওয়্যার, ওয়েব প্ল্যাটফর্ম, মোবাইল অ্যাপ ও ডেস্কটপ টুলসের পূর্ণ তালিকা রয়েছে।'
                : 'Every web application, SaaS platform, Flutter mobile app, desktop tool, and C++ plugin engineered.'}
            </p>
          </div>

          <Link href="/admin" className="btn-glass">
            <Lock size={15} />
            <span>{isBn ? 'অ্যাডমিনে ম্যানেজ / আপলোড করুন' : 'Manage / Upload in Admin'}</span>
          </Link>
        </div>

        {hasLocalOverrides && (
          <div className="info-banner glass" style={{ marginBottom: '18px' }}>
            <span>
              {isBn
                ? 'অ্যাডমিন প্যানেলের লোকাল পরিবর্তনসহ প্রজেক্টগুলো দেখানো হচ্ছে।'
                : 'Showing updated project list from Admin Panel local changes.'}
            </span>
            <Link href="/admin" className="btn-glass" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
              {isBn ? 'অ্যাডমিন খুলুন' : 'Open Admin'}
            </Link>
          </div>
        )}

        <div className="projects-toolbar">
          <div className="filter-bar" role="tablist" aria-label="Filter software projects">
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

          <div className="search-box">
            <Search size={15} strokeWidth={1.7} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isBn ? 'প্রজেক্ট বা টেকনোলজি খুঁজুন...' : 'Search project or stack...'}
              aria-label="Search software projects"
            />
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
                project.featured && activeFilter === 'all' && !query ? 'featured' : ''
              }`}
            >
              <div>
                {project.imageUrl && (
                  <div className="project-thumb">
                    <img src={project.imageUrl} alt={project.name} />
                  </div>
                )}

                <div className="project-head">
                  <div className="project-head-left">
                    <div className="project-icon-box">{getProjectIcon(project)}</div>
                    <span className="project-index mono">{project.index}</span>
                    <span className="status-badge">{project.status}</span>
                  </div>
                  <div className="project-head-right">
                    <span className="project-category">{project.categoryLabel}</span>
                    <ArrowUpRight size={16} className="project-open-icon" />
                  </div>
                </div>
                <h2 className="project-name">{project.name}</h2>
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

        {visibleProjects.length === 0 && (
          <div className="glass panel-card" style={{ textAlign: 'center', marginTop: '16px' }}>
            <p className="project-desc" style={{ marginBottom: 0 }}>
              {isBn ? 'কোনো প্রজেক্ট পাওয়া যায়নি।' : 'No matching software projects found.'}
            </p>
          </div>
        )}
      </section>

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
                <div className="project-icon-box">{getProjectIcon(selectedProject)}</div>
                <div>
                  <div className="project-category" style={{ width: 'fit-content', marginBottom: '6px' }}>
                    {selectedProject.index} · {selectedProject.categoryLabel} · {selectedProject.status}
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

            {selectedProject.imageUrl && (
              <div className="project-thumb" style={{ marginBottom: '16px' }}>
                <img src={selectedProject.imageUrl} alt={selectedProject.name} />
              </div>
            )}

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

            <div className="tag-row" style={{ marginBottom: '18px' }}>
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>

            {(selectedProject.liveUrl || selectedProject.repoUrl) && (
              <div className="hero-buttons">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink size={15} />
                    <span>{isBn ? 'লাইভ সাইট দেখুন' : 'Visit Live Site'}</span>
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass"
                  >
                    <Github size={15} />
                    <span>{isBn ? 'সোর্স / GitHub' : 'GitHub'}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
