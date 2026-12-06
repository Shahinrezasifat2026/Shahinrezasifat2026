'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Github, Globe, GraduationCap, Lock, MapPin, User } from 'lucide-react';
import { useSite } from '@/components/SiteContext';

export default function ContactPage() {
  const { lang, bdTime } = useSite();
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
            <div className="section-eyebrow">{isBn ? 'প্রোফাইল ও যোগাযোগ' : 'Identity & Connect'}</div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.5rem)' }}>
              {isBn ? 'পরিচিতি, ঠিকানা ও যোগাযোগ' : 'Profile Details & Contact'}
            </h1>
          </div>
        </div>

        <div className="bento-two">
          <div className="glass glass-spotlight panel-card" onMouseMove={handleSpotlight}>
            <h2 className="panel-title">
              <User size={18} strokeWidth={1.6} />
              <span>{isBn ? 'মৌলিক পরিচয় ও অবস্থান' : 'Personal Identity & Locations'}</span>
            </h2>

            <div className="identity-rows">
              <div className="identity-row">
                <span className="identity-key">{isBn ? 'পূর্ণ নাম' : 'Full Name'}</span>
                <span className="identity-val">SM Shahin Reza Sifat (Sifat)</span>
              </div>
              <div className="identity-row">
                <span className="identity-key">{isBn ? 'বাংলায় নাম' : 'Bengali Name'}</span>
                <span className="identity-val">এস এম শাহীন রেজা সিফাত (সিফাত)</span>
              </div>
              <div className="identity-row">
                <span className="identity-key">{isBn ? 'বর্তমান অবস্থান' : 'Current Base'}</span>
                <span className="identity-val">Gazipur Chowrasta (Ward 17, Joydebpur Rd)</span>
              </div>
              <div className="identity-row">
                <span className="identity-key">{isBn ? 'মূল নিবাস' : 'Hometown'}</span>
                <span className="identity-val">Hather Kuthi, Ward 1, Andharijhar, Kurigram</span>
              </div>
              <div className="identity-row">
                <span className="identity-key">{isBn ? 'সময় অঞ্চল' : 'Local Time'}</span>
                <span className="identity-val mono">{bdTime}</span>
              </div>
            </div>
          </div>

          <div className="glass glass-spotlight panel-card" onMouseMove={handleSpotlight}>
            <h2 className="panel-title">
              <GraduationCap size={18} strokeWidth={1.6} />
              <span>{isBn ? 'শিক্ষা ও সরাসরি লিংক' : 'Education & Direct Links'}</span>
            </h2>

            <div className="identity-rows" style={{ marginBottom: '18px' }}>
              <div className="identity-row">
                <span className="identity-key">{isBn ? 'স্নাতক' : 'Degree'}</span>
                <span className="identity-val">LL.B. (Law), Private University, Rajshahi (2019)</span>
              </div>
              <div className="identity-row">
                <span className="identity-key">{isBn ? 'মাধ্যমিক' : 'Secondary'}</span>
                <span className="identity-val">SSC (2009)</span>
              </div>
            </div>

            <div className="links-grid" style={{ gridTemplateColumns: '1fr', marginTop: 0 }}>
              <a
                href="https://github.com/Shahinrezasifat2026"
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-interactive glass-spotlight link-tile"
                onMouseMove={handleSpotlight}
              >
                <span className="link-tile-left">
                  <Github size={16} strokeWidth={1.6} />
                  <span>GitHub · @Shahinrezasifat2026</span>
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
                  <span>Facebook · Shahin.Reza.Sifat1997</span>
                </span>
                <ArrowUpRight size={15} className="link-tile-arrow" />
              </a>

              <Link
                href="/admin"
                className="glass glass-interactive glass-spotlight link-tile"
                onMouseMove={handleSpotlight}
              >
                <span className="link-tile-left">
                  <Lock size={16} strokeWidth={1.6} />
                  <span>{isBn ? 'প্রজেক্ট অ্যাডমিন প্যানেল' : 'Project Admin Panel'}</span>
                </span>
                <ArrowUpRight size={15} className="link-tile-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
