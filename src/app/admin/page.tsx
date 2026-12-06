'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Download,
  Edit3,
  Github,
  Image as ImageIcon,
  Layers,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSite } from '@/components/SiteContext';
import { GITHUB_CONFIG_KEY, ProjectItem } from '@/lib/projects';

const EMPTY_FORM: Omit<ProjectItem, 'id'> = {
  index: '12',
  name: '',
  category: 'saas',
  categoryLabel: 'SaaS & Web',
  status: 'Active',
  summary: '',
  summaryBn: '',
  details: '',
  detailsBn: '',
  highlights: [],
  tags: [],
  featured: false,
  liveUrl: '',
  repoUrl: 'https://github.com/Shahinrezasifat2026',
  imageUrl: '',
};

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 900;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export default function AdminPage() {
  const { lang, projects, updateProjects, resetProjectsToDefault, hasLocalOverrides } = useSite();
  const isBn = lang === 'bn';

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<ProjectItem, 'id'>>({
    ...EMPTY_FORM,
    index: String(projects.length + 1).padStart(2, '0'),
  });
  const [tagsText, setTagsText] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const [ghToken, setGhToken] = useState('');
  const [ghOwner, setGhOwner] = useState('Shahinrezasifat2026');
  const [ghRepo, setGhRepo] = useState('Shahinrezasifat2026');
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(GITHUB_CONFIG_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.owner) setGhOwner(parsed.owner);
        if (parsed.repo) setGhRepo(parsed.repo);
      }
    } catch {
      // ignore
    }
  }, []);

  const resetForm = (nextCount = projects.length + 1) => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      index: String(nextCount).padStart(2, '0'),
    });
    setTagsText('');
    setHighlightsText('');
  };

  const handleEdit = (item: ProjectItem) => {
    setEditingId(item.id);
    setForm({
      index: item.index,
      name: item.name,
      category: item.category,
      categoryLabel: item.categoryLabel,
      status: item.status,
      summary: item.summary,
      summaryBn: item.summaryBn,
      details: item.details,
      detailsBn: item.detailsBn,
      highlights: item.highlights,
      tags: item.tags,
      featured: Boolean(item.featured),
      liveUrl: item.liveUrl || '',
      repoUrl: item.repoUrl || '',
      imageUrl: item.imageUrl || '',
    });
    setTagsText(item.tags.join(', '));
    setHighlightsText(item.highlights.join('\n'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setForm((prev) => ({ ...prev, imageUrl: dataUrl }));
      setFeedback(isBn ? 'প্রজেক্ট ইমেজ আপলোড হয়েছে।' : 'Project image attached cleanly.');
    } catch {
      setFeedback(isBn ? 'ইমেজ পড়া যায়নি।' : 'Could not process selected image.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.summary.trim()) {
      setFeedback(isBn ? 'প্রজেক্টের নাম ও বিবরণ দিন।' : 'Project name and summary are required.');
      return;
    }

    const parsedTags = tagsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedHighlights = highlightsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const slug =
      editingId ||
      `${form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')}-${Date.now().toString(36)}`;

    const nextItem: ProjectItem = {
      id: slug,
      index: form.index.trim() || '01',
      name: form.name.trim(),
      category: form.category,
      categoryLabel: form.categoryLabel.trim() || 'Software',
      status: form.status.trim() || 'Active',
      summary: form.summary.trim(),
      summaryBn: form.summaryBn.trim() || form.summary.trim(),
      details: form.details.trim() || form.summary.trim(),
      detailsBn: form.detailsBn.trim() || form.summaryBn.trim() || form.summary.trim(),
      highlights: parsedHighlights.length > 0 ? parsedHighlights : ['Custom software build'],
      tags: parsedTags.length > 0 ? parsedTags : ['Software'],
      featured: Boolean(form.featured),
      liveUrl: form.liveUrl?.trim() || '',
      repoUrl: form.repoUrl?.trim() || '',
      imageUrl: form.imageUrl || '',
    };

    const nextList = editingId
      ? projects.map((p) => (p.id === editingId ? nextItem : p))
      : [nextItem, ...projects];

    updateProjects(nextList);
    setFeedback(
      editingId
        ? isBn
          ? `"${nextItem.name}" আপডেট হয়েছে।`
          : `Updated "${nextItem.name}".`
        : isBn
          ? `"${nextItem.name}" যুক্ত হয়েছে।`
          : `Added "${nextItem.name}" to your portfolio.`
    );
    resetForm(nextList.length + 1);
  };

  const handleDelete = (id: string, name: string) => {
    const nextList = projects.filter((p) => p.id !== id);
    updateProjects(nextList);
    if (editingId === id) resetForm(nextList.length + 1);
    setFeedback(isBn ? `"${name}" মুছে ফেলা হয়েছে।` : `Removed "${name}".`);
  };

  const moveProject = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    const reindexed = copy.map((p, i) => ({
      ...p,
      index: String(i + 1).padStart(2, '0'),
    }));
    updateProjects(reindexed);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'projects.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          updateProjects(parsed as ProjectItem[]);
          setFeedback(isBn ? 'JSON ইমপোর্ট সম্পন্ন।' : 'Imported projects.json successfully.');
        }
      } catch {
        setFeedback(isBn ? 'সঠিক JSON ফাইল নয়।' : 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const publishFileToGitHub = async (path: string, contentText: string, message: string) => {
    const url = `https://api.github.com/repos/${ghOwner}/${ghRepo}/contents/${path}`;
    const headers = {
      Authorization: `Bearer ${ghToken.trim()}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    };

    let sha: string | undefined;
    const getRes = await fetch(url, { headers });
    if (getRes.ok) {
      const data = await getRes.json();
      sha = data.sha;
    }

    const putRes = await fetch(url, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message,
        content: toBase64Utf8(contentText),
        ...(sha ? { sha } : {}),
      }),
    });

    if (!putRes.ok) {
      const err = await putRes.json().catch(() => ({}));
      throw new Error(err.message || `GitHub API error (${putRes.status})`);
    }
  };

  const handlePublishToGitHub = async () => {
    if (!ghToken.trim()) {
      setFeedback(
        isBn
          ? 'লাইভ পাবলিশ করতে একটি GitHub Personal Access Token দিন।'
          : 'Enter a GitHub Personal Access Token (repo scope) to publish live.'
      );
      return;
    }

    setPublishing(true);
    setFeedback(null);
    try {
      try {
        localStorage.setItem(GITHUB_CONFIG_KEY, JSON.stringify({ owner: ghOwner, repo: ghRepo }));
      } catch {
        // ignore
      }
      const payload = JSON.stringify(projects, null, 2) + '\n';
      const commitMsg = `Update software projects via Portfolio Admin (${projects.length} items)`;
      await publishFileToGitHub('docs/data/projects.json', payload, commitMsg);
      await publishFileToGitHub('public/data/projects.json', payload, commitMsg);
      await publishFileToGitHub('src/data/projects.json', payload, commitMsg);
      setFeedback(
        isBn
          ? 'GitHub-এ সফলভাবে পাবলিশ হয়েছে! কয়েক সেকেন্ডের মধ্যে লাইভ সাইটে আপডেট দেখাবে।'
          : 'Published live to GitHub! All visitors will see the updated project list once Pages refreshes.'
      );
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'GitHub publish failed.');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="page-wrap">
      <section className="section" style={{ paddingTop: '24px' }}>
        <div className="section-header">
          <div>
            <div className="section-eyebrow">{isBn ? 'প্রজেক্ট ম্যানেজার' : 'Portfolio Admin'}</div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.5rem)' }}>
              {isBn ? 'প্রজেক্ট আপলোড ও ম্যানেজমেন্ট প্যানেল' : 'Admin Panel — Manage & Upload Projects'}
            </h1>
            <p className="hero-copy" style={{ marginTop: '8px', marginBottom: 0 }}>
              {isBn
                ? 'এখান থেকে নতুন সফটওয়্যার প্রজেক্ট যুক্ত, স্ক্রিনশট আপলোড, এডিট, ডিলিট এবং সরাসরি GitHub-এ পাবলিশ করতে পারবেন।'
                : 'Add new software builds, upload screenshots, edit details, reorder cards, and publish live to GitHub.'}
            </p>
          </div>

          <div className="hero-buttons">
            <Link href="/projects" className="btn-glass">
              <Layers size={15} />
              <span>{isBn ? 'প্রজেক্ট পেজ দেখুন' : 'View Projects Page'}</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {feedback && (
          <div className="info-banner glass" style={{ marginBottom: '20px' }}>
            <span>{feedback}</span>
            <button
              type="button"
              className="btn-glass"
              style={{ padding: '4px 10px', fontSize: '0.78rem' }}
              onClick={() => setFeedback(null)}
            >
              OK
            </button>
          </div>
        )}

        <div className="admin-layout">
          {/* Left: Add / Upload / Edit Form */}
          <form className="glass panel-card admin-form" onSubmit={handleSubmit}>
            <div className="exp-head" style={{ marginBottom: '16px' }}>
              <h2 className="panel-title" style={{ marginBottom: 0 }}>
                {editingId ? <Edit3 size={18} /> : <Plus size={18} />}
                <span>
                  {editingId
                    ? isBn
                      ? 'প্রজেক্ট এডিট করুন'
                      : 'Edit Software Project'
                    : isBn
                      ? 'নতুন সফটওয়্যার প্রজেক্ট আপলোড করুন'
                      : 'Add / Upload New Software Project'}
                </span>
              </h2>
              {editingId && (
                <button
                  type="button"
                  className="btn-glass"
                  style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  onClick={() => resetForm()}
                >
                  {isBn ? 'বাতিল' : 'Cancel'}
                </button>
              )}
            </div>

            <div className="form-grid-2">
              <label className="form-field">
                <span>{isBn ? 'প্রজেক্টের নাম *' : 'Project Name *'}</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Echom SaaS"
                />
              </label>

              <label className="form-field">
                <span>{isBn ? 'ক্যাটাগরি' : 'Category'}</span>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as ProjectItem['category'] })
                  }
                >
                  <option value="saas">SaaS &amp; Portals</option>
                  <option value="mobile">Mobile App (Flutter)</option>
                  <option value="web">Live Website / E-Commerce</option>
                  <option value="desktop">Desktop / C++ / Python</option>
                </select>
              </label>

              <label className="form-field">
                <span>{isBn ? 'ক্যাটাগরি ব্যাজ' : 'Category Label'}</span>
                <input
                  type="text"
                  value={form.categoryLabel}
                  onChange={(e) => setForm({ ...form, categoryLabel: e.target.value })}
                  placeholder="SaaS & Web"
                />
              </label>

              <label className="form-field">
                <span>{isBn ? 'স্ট্যাটাস' : 'Status'}</span>
                <input
                  type="text"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  placeholder="Live / Active / Built"
                />
              </label>
            </div>

            <label className="form-field">
              <span>{isBn ? 'সংক্ষিপ্ত বিবরণ (English) *' : 'Summary (English) *'}</span>
              <textarea
                rows={2}
                required
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                placeholder="What does this software do and what stack powers it?"
              />
            </label>

            <label className="form-field">
              <span>{isBn ? 'সংক্ষিপ্ত বিবরণ (বাংলা)' : 'Summary (Bengali, optional)'}</span>
              <textarea
                rows={2}
                value={form.summaryBn}
                onChange={(e) => setForm({ ...form, summaryBn: e.target.value })}
                placeholder="বাংলায় সংক্ষিপ্ত বিবরণ..."
              />
            </label>

            <label className="form-field">
              <span>{isBn ? 'আর্কিটেকচার / বিস্তারিত বিবরণ' : 'Architecture & Technical Details'}</span>
              <textarea
                rows={3}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                placeholder="Database design, offline-first sync, APIs, key architecture notes..."
              />
            </label>

            <label className="form-field">
              <span>{isBn ? 'মূল ফিচারসমূহ (প্রতি লাইনে ১টি)' : 'Key Features (one per line)'}</span>
              <textarea
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                placeholder={'Multi-tenant database\nOffline SQLite sync\nRole-based admin panel'}
              />
            </label>

            <div className="form-grid-2">
              <label className="form-field">
                <span>{isBn ? 'টেক ট্যাগ (কমা দিয়ে)' : 'Tech Tags (comma-separated)'}</span>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="Laravel, Flutter, MySQL, C++"
                />
              </label>

              <label className="form-field">
                <span>{isBn ? 'সিরিয়াল / ইনডেক্স' : 'Index'}</span>
                <input
                  type="text"
                  value={form.index}
                  onChange={(e) => setForm({ ...form, index: e.target.value })}
                  placeholder="12"
                />
              </label>

              <label className="form-field">
                <span>{isBn ? 'লাইভ URL (যদি থাকে)' : 'Live Website URL'}</span>
                <input
                  type="url"
                  value={form.liveUrl}
                  onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                  placeholder="https://example.com"
                />
              </label>

              <label className="form-field">
                <span>{isBn ? 'GitHub Repo URL' : 'GitHub Repo URL'}</span>
                <input
                  type="url"
                  value={form.repoUrl}
                  onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                  placeholder="https://github.com/Shahinrezasifat2026/..."
                />
              </label>
            </div>

            <div className="form-field">
              <span>{isBn ? 'প্রজেক্ট স্ক্রিনশট / ইমেজ আপলোড' : 'Upload Project Screenshot / Image'}</span>
              <div className="upload-row">
                <label className="btn-glass" style={{ cursor: 'pointer' }}>
                  <Upload size={15} />
                  <span>{isBn ? 'ইমেজ সিলেক্ট করুন' : 'Choose Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
                {form.imageUrl && (
                  <button
                    type="button"
                    className="btn-glass"
                    onClick={() => setForm({ ...form, imageUrl: '' })}
                  >
                    <Trash2 size={14} />
                    <span>{isBn ? 'ইমেজ সরান' : 'Remove'}</span>
                  </button>
                )}
              </div>
              {form.imageUrl && (
                <div className="project-thumb" style={{ marginTop: '10px', maxWidth: '320px' }}>
                  <img src={form.imageUrl} alt="Preview" />
                </div>
              )}
            </div>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={Boolean(form.featured)}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              <span>{isBn ? 'ফিচার্ড কার্ড হিসেবে বড় করে দেখান' : 'Feature this project (wide card)'}</span>
            </label>

            <div className="hero-buttons" style={{ marginTop: '14px' }}>
              <button type="submit" className="btn-primary">
                <Save size={15} />
                <span>
                  {editingId
                    ? isBn
                      ? 'আপডেট সেভ করুন'
                      : 'Save Changes'
                    : isBn
                      ? 'প্রজেক্ট যুক্ত করুন'
                      : 'Add Project'}
                </span>
              </button>
            </div>
          </form>

          {/* Right: GitHub Publish & Export + Project List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="glass panel-card">
              <h2 className="panel-title">
                <Github size={18} />
                <span>{isBn ? 'লাইভ পাবলিশ ও ব্যাকআপ' : 'Publish Live & JSON Backup'}</span>
              </h2>
              <p className="exp-desc" style={{ marginBottom: '12px' }}>
                {isBn
                  ? 'যোগ করা বা এডিট করা প্রজেক্ট সাথে সাথে ব্রাউজারে সেভ হয়। সব ভিজিটরের জন্য লাইভ করতে GitHub টোকেন দিয়ে পাবলিশ করুন বা JSON ডাউনলোড করুন।'
                  : 'Edits save immediately in your browser. To publish live for all visitors on GitHub Pages, enter your GitHub PAT and click Publish.'}
              </p>

              <div className="form-grid-2">
                <label className="form-field">
                  <span>GitHub Owner</span>
                  <input
                    type="text"
                    value={ghOwner}
                    onChange={(e) => setGhOwner(e.target.value)}
                  />
                </label>
                <label className="form-field">
                  <span>Repository</span>
                  <input
                    type="text"
                    value={ghRepo}
                    onChange={(e) => setGhRepo(e.target.value)}
                  />
                </label>
              </div>

              <label className="form-field">
                <span>GitHub Personal Access Token (not saved to repo)</span>
                <input
                  type="password"
                  value={ghToken}
                  onChange={(e) => setGhToken(e.target.value)}
                  placeholder="ghp_... or github_pat_..."
                />
              </label>

              <div className="hero-buttons" style={{ marginTop: '8px' }}>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={publishing}
                  onClick={handlePublishToGitHub}
                >
                  <Check size={15} />
                  <span>
                    {publishing
                      ? isBn
                        ? 'পাবলিশ হচ্ছে...'
                        : 'Publishing...'
                      : isBn
                        ? 'GitHub-এ লাইভ পাবলিশ করুন'
                        : 'Publish Live to GitHub'}
                  </span>
                </button>

                <button type="button" className="btn-glass" onClick={handleDownloadJson}>
                  <Download size={15} />
                  <span>JSON</span>
                </button>

                <label className="btn-glass" style={{ cursor: 'pointer' }}>
                  <Upload size={15} />
                  <span>Import</span>
                  <input
                    type="file"
                    accept="application/json"
                    onChange={handleImportJson}
                    style={{ display: 'none' }}
                  />
                </label>

                {hasLocalOverrides && (
                  <button
                    type="button"
                    className="btn-glass"
                    onClick={() => {
                      resetProjectsToDefault();
                      setFeedback(isBn ? 'ডিফল্ট তালিকায় ফিরে এসেছে।' : 'Reset to repository defaults.');
                    }}
                  >
                    <RotateCcw size={14} />
                    <span>{isBn ? 'রিসেট' : 'Reset'}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="glass panel-card">
              <h2 className="panel-title">
                <ImageIcon size={18} />
                <span>
                  {isBn
                    ? `প্রজেক্ট তালিকা (${projects.length})`
                    : `Existing Software Projects (${projects.length})`}
                </span>
              </h2>

              <div className="admin-list">
                {projects.map((p, idx) => (
                  <div key={p.id} className="admin-row">
                    <div className="admin-row-info">
                      <div className="admin-row-title">
                        <span className="mono" style={{ opacity: 0.6, marginRight: '6px' }}>
                          {p.index}
                        </span>
                        <strong>{p.name}</strong>
                        <span className="status-badge" style={{ marginLeft: '8px' }}>
                          {p.status}
                        </span>
                      </div>
                      <div className="admin-row-sub">{p.tags.join(' · ')}</div>
                    </div>

                    <div className="admin-row-actions">
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => moveProject(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => moveProject(idx, 1)}
                        disabled={idx === projects.length - 1}
                        aria-label="Move down"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleEdit(p)}
                        aria-label={`Edit ${p.name}`}
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => handleDelete(p.id, p.name)}
                        aria-label={`Delete ${p.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
