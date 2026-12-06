'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Briefcase, Building2, Code2, GraduationCap, Layers } from 'lucide-react';
import { useSite } from '@/components/SiteContext';

export default function RolesPage() {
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
            <div className="section-eyebrow">{isBn ? 'দায়িত্ব ও অভিজ্ঞতা' : 'Roles & Experience'}</div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.5rem)' }}>
              {isBn
                ? 'নেতৃত্ব, পেশাগত দায়িত্ব ও শিক্ষাগত পটভূমি'
                : 'Engineering Roles, Leadership & Background'}
            </h1>
            <p className="hero-copy" style={{ marginTop: '10px', marginBottom: 0 }}>
              {isBn
                ? 'সফটওয়্যার ডেভেলপমেন্ট, সিস্টেম আর্কিটেকচার এবং প্রযুক্তিভিত্তিক প্রতিষ্ঠানের নেতৃত্ব ও পরিচালনায় প্রায় ১২ বছরের অভিজ্ঞতা।'
                : 'Combining ~12 years of organizational leadership and systems delivery with hands-on full-stack, mobile, and desktop software development.'}
            </p>
          </div>
          <Link href="/projects" className="btn-glass">
            <span>{isBn ? 'সফটওয়্যার প্রজেক্ট দেখুন' : 'View Software Projects'}</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="exp-grid">
          <article className="glass glass-spotlight exp-card" onMouseMove={handleSpotlight}>
            <div>
              <div className="exp-head">
                <div>
                  <h2 className="exp-org">Motion Work</h2>
                  <div className="exp-role">
                    {isBn
                      ? 'প্রতিষ্ঠাতা, একক মালিক, সিইও এবং ডিরেক্টর'
                      : 'Founder, Sole Proprietor, CEO & Director'}
                  </div>
                </div>
                <div className="project-icon-box">
                  <Building2 size={17} strokeWidth={1.6} />
                </div>
              </div>
              <p className="exp-desc" style={{ marginTop: '12px' }}>
                {isBn
                  ? 'গাজীপুর চৌরাস্তা ও মগবাজার, ঢাকা শাখার মাধ্যমে ব্যবসায়িক অপারেশন, ডিজিটাল প্রোডাক্ট ও সফটওয়্যার প্ল্যাটফর্ম (যেমন motionwork-tali.top ও কাস্টম টুলস) পরিচালনা।'
                  : 'Leading operations, software product strategy, and digital platforms (including motionwork-tali.top and custom operational utilities) across Gazipur Chowrasta & Moghbazar, Dhaka.'}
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
                  <h2 className="exp-org">Guardian Event Management &amp; Media Corp.</h2>
                  <div className="exp-role">
                    {isBn
                      ? 'সফটওয়্যার ডেভেলপার ও ডিরেক্টর'
                      : 'Software Developer & Technical Director'}
                  </div>
                </div>
                <div className="project-icon-box">
                  <Code2 size={17} strokeWidth={1.6} />
                </div>
              </div>
              <p className="exp-desc" style={{ marginTop: '12px' }}>
                {isBn
                  ? 'প্রতিষ্ঠানের অভ্যন্তরীণ সফটওয়্যার সিস্টেম, ওয়েব প্ল্যাটফর্ম, ডিজিটাল অটোমেশন ও প্রজেক্ট এক্সিকিউশন পরিচালনা।'
                  : 'Building internal web applications, digital workflows, operational software tools, and technical project leadership.'}
              </p>
            </div>
            <div className="tag-row">
              <span className="tag-pill">Software Development</span>
              <span className="tag-pill">Technical Leadership</span>
              <span className="tag-pill">Systems</span>
            </div>
          </article>

          <article className="glass glass-spotlight exp-card" onMouseMove={handleSpotlight}>
            <div>
              <div className="exp-head">
                <div>
                  <h2 className="exp-org">Independent Software Engineer</h2>
                  <div className="exp-role">
                    {isBn
                      ? 'ফুল-স্ট্যাক, Flutter ও ডেস্কটপ ডেভেলপার'
                      : 'Full-Stack, Flutter & Desktop Software Builder'}
                  </div>
                </div>
                <div className="project-icon-box">
                  <Briefcase size={17} strokeWidth={1.6} />
                </div>
              </div>
              <p className="exp-desc" style={{ marginTop: '12px' }}>
                {isBn
                  ? 'ই-কমার্স SaaS (Echom), হেলথকেয়ার মোবাইল অ্যাপ (PharmaPath), ফাইন্যান্স ও POS অ্যাপ (ProfitPal), ISP ম্যানেজমেন্ট পোর্টাল (GH Network) এবং Python/C++ ডেস্কটপ টুলস নির্মাণ।'
                  : 'Architecting multi-tenant SaaS (Echom), offline-first Flutter apps (PharmaPath, ProfitPal, Sifat’s Play), live Laravel storefronts, ISP portals, and Python/C++ desktop software.'}
              </p>
            </div>
            <div className="tag-row">
              <span className="tag-pill">Laravel &amp; MySQL</span>
              <span className="tag-pill">Flutter &amp; SQLite</span>
              <span className="tag-pill">Python &amp; C++</span>
            </div>
          </article>

          <article className="glass glass-spotlight exp-card" onMouseMove={handleSpotlight}>
            <div>
              <div className="exp-head">
                <div>
                  <h2 className="exp-org">{isBn ? 'শিক্ষাগত যোগ্যতা ও উদ্যোগসমূহ' : 'Education & Ventures'}</h2>
                  <div className="exp-role">
                    {isBn ? 'আইন (LL.B.) স্নাতক · ২০১৯' : 'Bachelor of Laws (LL.B., 2019)'}
                  </div>
                </div>
                <div className="project-icon-box">
                  <GraduationCap size={17} strokeWidth={1.6} />
                </div>
              </div>
              <p className="exp-desc" style={{ marginTop: '12px' }}>
                {isBn
                  ? 'রাজশাহীর একটি বেসরকারি বিশ্ববিদ্যালয় থেকে ২০১৯ সালে আইন (LL.B.) বিষয়ে স্নাতক সম্পন্ন; এসএসসি ২০০৯। পাশাপাশি বি ক্রিয়েশন ও দা ক্রিয়েটিভ টিম বাংলাদেশ-এর মতো উদ্যোগে সহযোগিতা।'
                  : 'Completed LL.B. (Bachelor of Laws) in 2019 from a private university in Rajshahi (SSC 2009). Also active across ventures and collaborations including B Creation and The Creative Team Bangladesh.'}
              </p>
            </div>
            <div className="tag-row">
              <span className="tag-pill">LL.B. (2019)</span>
              <span className="tag-pill">SSC (2009)</span>
              <span className="tag-pill">B Creation</span>
            </div>
          </article>
        </div>

        <div className="glass glass-spotlight panel-card" style={{ marginTop: '20px' }} onMouseMove={handleSpotlight}>
          <div className="exp-head" style={{ alignItems: 'center' }}>
            <div>
              <h3 className="panel-title" style={{ marginBottom: '6px' }}>
                <Layers size={18} />
                <span>{isBn ? 'সব সফটওয়্যার প্রজেক্ট দেখতে চান?' : 'Want to inspect every shipped software build?'}</span>
              </h3>
              <p className="exp-desc">
                {isBn
                  ? 'প্রজেক্ট পেজে প্রতিটি সফটওয়্যারের টেক স্ট্যাক, বিস্তারিত বিবরণ ও লাইভ লিংক দেখতে পারবেন।'
                  : 'Open the dedicated Projects page to filter by SaaS, Mobile, Desktop/C++, and Live Web deployments.'}
              </p>
            </div>
            <Link href="/projects" className="btn-primary">
              <span>{isBn ? 'প্রজেক্ট পেজ' : 'Open Projects'}</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
