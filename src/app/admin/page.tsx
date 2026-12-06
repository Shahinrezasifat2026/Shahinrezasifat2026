'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileJson,
  Github,
  Globe,
  KeyRound,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSite } from '@/components/SiteContext';
import { ProjectItem } from '@/lib/projects';

type AdminTab = 'projects' | 'editor' | 'sync';

interface AuthSession {
  token: string;
  login: string;
  name: string;
  avatarUrl: string;
  verifiedAt: string;
  hasPush: boolean;
}

interface ActivityEntry {
  id: string;
  time: string;
  action: string;
  status: 'success' | 'info' | 'error';
}

const SESSION_KEY = 'sifat_admin_session_v1';
const REMEMBER_KEY = 'sifat_admin_remember_v1';
const REPO_OWNER = 'Shahinrezasifat2026';
const REPO_NAME = 'Shahinrezasifat2026';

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
        const maxWidth = 960;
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
        resolve(canvas.toDataURL('image/jpeg', 0.84));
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

function fromBase64Utf8(b64: string): string {
  const clean = b64.replace(/\s+/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

async function verifyGitHubToken(token: string): Promise<AuthSession> {
  const trimmed = token.trim();
  if (!trimmed) {
    throw new Error('Please enter your GitHub Personal Access Token.');
  }

  const headers = {
    Authorization: `Bearer ${trimmed}`,
    Accept: 'application/vnd.github+json',
  };

  const userRes = await fetch('https://api.github.com/user', { headers, cache: 'no-store' });
  if (!userRes.ok) {
    if (userRes.status === 401) {
      throw new Error('Invalid or expired GitHub token (401 Unauthorized).');
    }
    throw new Error(`GitHub authentication failed (${userRes.status}).`);
  }
  const userData = await userRes.json();

  const repoRes = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
    headers,
    cache: 'no-store',
  });
  if (!repoRes.ok) {
    throw new Error(`Could not verify access to ${REPO_OWNER}/${REPO_NAME} (${repoRes.status}).`);
  }
  const repoData = await repoRes.json();

  const isOwner = String(userData.login || '').toLowerCase() === REPO_OWNER.toLowerCase();
  const hasPush = Boolean(repoData?.permissions?.push || repoData?.permissions?.admin || isOwner);

  if (!hasPush) {
    throw new Error(
      `Signed in as @${userData.login}, but this account does not have write permission on ${REPO_OWNER}/${REPO_NAME}.`
    );
  }

  return {
    token: trimmed,
    login: userData.login,
    name: userData.name || userData.login,
    avatarUrl: userData.avatar_url || '',
    verifiedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    hasPush: true,
  };
}

export default function AdminPage() {
  const { lang, projects, updateProjects, resetProjectsToDefault, hasLocalOverrides } = useSite();
  const isBn = lang === 'bn';

  // Boot & Auth state
  const [booting, setBooting] = useState(true);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [tokenInput, setTokenInput] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [rememberSession, setRememberSession] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState<string>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [savingLocal, setSavingLocal] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [pulling, setPulling] = useState(false);
  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [logs, setLogs] = useState<ActivityEntry[]>([]);

  const [form, setForm] = useState<Omit<ProjectItem, 'id'>>({
    ...EMPTY_FORM,
    index: String(projects.length + 1).padStart(2, '0'),
  });
  const [tagsText, setTagsText] = useState('');
  const [highlightsText, setHighlightsText] = useState('');

  const addLog = useCallback((action: string, status: ActivityEntry['status'] = 'info') => {
    setLogs((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        action,
        status,
      },
      ...prev.slice(0, 19),
    ]);
  }, []);

  const showToast = useCallback((text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  // Restore verified session with proper loading check
  useEffect(() => {
    let active = true;
    const restore = async () => {
      try {
        const storedToken =
          sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(REMEMBER_KEY) || '';
        if (storedToken) {
          const verified = await verifyGitHubToken(storedToken);
          if (active) {
            setSession(verified);
            addLog(`Session verified for @${verified.login}`, 'success');
          }
        }
      } catch {
        try {
          sessionStorage.removeItem(SESSION_KEY);
          localStorage.removeItem(REMEMBER_KEY);
        } catch {
          // ignore
        }
      } finally {
        if (active) {
          setBooting(false);
        }
      }
    };
    restore();
    return () => {
      active = false;
    };
  }, [addLog]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const verified = await verifyGitHubToken(tokenInput);
      try {
        sessionStorage.setItem(SESSION_KEY, verified.token);
        if (rememberSession) {
          localStorage.setItem(REMEMBER_KEY, verified.token);
        } else {
          localStorage.removeItem(REMEMBER_KEY);
        }
      } catch {
        // ignore storage errors
      }
      setSession(verified);
      setTokenInput('');
      addLog(`Authenticated as @${verified.login} with write access`, 'success');
      showToast(isBn ? `স্বাগতম, @${verified.login}` : `Signed in as @${verified.login}`, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Authentication failed.';
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(REMEMBER_KEY);
    } catch {
      // ignore
    }
    setSession(null);
    setLogs([]);
    setConfirmDeleteId(null);
    setEditingId(null);
  };

  const resetForm = (nextCount = projects.length + 1) => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      index: String(nextCount).padStart(2, '0'),
    });
    setTagsText('');
    setHighlightsText('');
  };

  const openNewEditor = () => {
    resetForm(projects.length + 1);
    setActiveTab('editor');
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
    setActiveTab('editor');
  };

  const handleDuplicate = (item: ProjectItem) => {
    const nextIdx = String(projects.length + 1).padStart(2, '0');
    const copy: ProjectItem = {
      ...item,
      id: `${item.id}-copy-${Date.now().toString(36)}`,
      index: nextIdx,
      name: `${item.name} (Copy)`,
      featured: false,
    };
    updateProjects([copy, ...projects]);
    addLog(`Duplicated "${item.name}"`, 'info');
    showToast(`Duplicated "${item.name}"`);
  };

  const handleToggleFeatured = (id: string) => {
    const nextList = projects.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p));
    updateProjects(nextList);
    addLog('Updated featured state', 'info');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageLoading(true);
    try {
      const dataUrl = await compressImageFile(file);
      setForm((prev) => ({ ...prev, imageUrl: dataUrl }));
      showToast(isBn ? 'স্ক্রিনশট আপলোড সম্পন্ন' : 'Screenshot processed & attached');
    } catch {
      showToast(isBn ? 'ইমেজ প্রসেস করা যায়নি' : 'Failed to process image', 'error');
    } finally {
      setImageLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.summary.trim()) {
      showToast(isBn ? 'নাম ও বিবরণ দিন' : 'Project name and summary are required.', 'error');
      return;
    }

    setSavingLocal(true);
    await new Promise((r) => setTimeout(r, 220));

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
      index: form.index.trim() || String(projects.length + 1).padStart(2, '0'),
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
    setSavingLocal(false);
    addLog(editingId ? `Edited "${nextItem.name}"` : `Added "${nextItem.name}"`, 'success');
    showToast(
      editingId
        ? isBn
          ? `"${nextItem.name}" আপডেট হয়েছে`
          : `Saved edits to "${nextItem.name}"`
        : isBn
          ? `"${nextItem.name}" যুক্ত হয়েছে`
          : `Added "${nextItem.name}"`
    );
    resetForm(nextList.length + 1);
    setActiveTab('projects');
  };

  const handleDelete = (id: string, name: string) => {
    const nextList = projects
      .filter((p) => p.id !== id)
      .map((p, i) => ({ ...p, index: String(i + 1).padStart(2, '0') }));
    updateProjects(nextList);
    setConfirmDeleteId(null);
    if (editingId === id) resetForm(nextList.length + 1);
    addLog(`Deleted "${name}"`, 'info');
    showToast(isBn ? `"${name}" ডিলিট হয়েছে` : `Deleted "${name}"`);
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
    addLog(`Reordered "${item.name}"`, 'info');
  };

  const handlePullFromGitHub = async () => {
    if (!session) return;
    setPulling(true);
    try {
      const res = await fetch(
        `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/docs/data/projects.json`,
        {
          headers: {
            Authorization: `Bearer ${session.token}`,
            Accept: 'application/vnd.github+json',
          },
          cache: 'no-store',
        }
      );
      if (!res.ok) throw new Error(`Failed to fetch repo data (${res.status})`);
      const data = await res.json();
      const decoded = JSON.parse(fromBase64Utf8(data.content));
      if (!Array.isArray(decoded)) throw new Error('Invalid remote projects.json structure');
      updateProjects(decoded as ProjectItem[]);
      addLog(`Synced ${decoded.length} projects from GitHub`, 'success');
      showToast(`Synced ${decoded.length} projects from repository`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Pull failed.';
      addLog(msg, 'error');
      showToast(msg, 'error');
    } finally {
      setPulling(false);
    }
  };

  const publishFileToGitHub = async (path: string, contentText: string, message: string) => {
    if (!session) throw new Error('Not authenticated');
    const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`;
    const headers = {
      Authorization: `Bearer ${session.token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    };

    let sha: string | undefined;
    const getRes = await fetch(url, { headers, cache: 'no-store' });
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
    const result = await putRes.json();
    return String(result?.commit?.sha || '').slice(0, 7);
  };

  const handlePublishToGitHub = async () => {
    if (!session) return;
    setPublishing(true);
    try {
      const payload = JSON.stringify(projects, null, 2) + '\n';
      const commitMsg = `Update software projects via Admin (${projects.length} items)`;
      const sha = await publishFileToGitHub('docs/data/projects.json', payload, commitMsg);
      await publishFileToGitHub('public/data/projects.json', payload, commitMsg);
      await publishFileToGitHub('src/data/projects.json', payload, commitMsg);
      addLog(`Published ${projects.length} projects to main (${sha})`, 'success');
      showToast(
        isBn
          ? `GitHub-এ পাবলিশ সম্পন্ন (${sha})`
          : `Published live to GitHub (${sha})`,
        'success'
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'GitHub publish failed.';
      addLog(msg, 'error');
      showToast(msg, 'error');
    } finally {
      setPublishing(false);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'projects.json';
    a.click();
    URL.revokeObjectURL(url);
    addLog('Exported projects.json backup', 'info');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error('Invalid array');
        updateProjects(parsed as ProjectItem[]);
        addLog(`Imported ${parsed.length} projects from JSON`, 'success');
        showToast(`Imported ${parsed.length} projects`);
      } catch {
        showToast(isBn ? 'সঠিক JSON ফাইল নয়' : 'Invalid JSON file', 'error');
      }
    };
    reader.readAsText(file);
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = filterCat === 'all' || p.category === filterCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, searchQuery, filterCat]);

  const liveCount = useMemo(
    () => projects.filter((p) => Boolean(p.liveUrl?.trim())).length,
    [projects]
  );
  const featuredCount = useMemo(() => projects.filter((p) => p.featured).length, [projects]);

  // 1. BOOTING / LOADING SKELETON
  if (booting) {
    return (
      <div className="page-wrap">
        <section className="section" style={{ paddingTop: '32px' }}>
          <div className="glass admin-auth-card" style={{ textAlign: 'center', padding: '42px 28px' }}>
            <Loader2 size={28} className="spin-icon" style={{ margin: '0 auto 14px' }} />
            <h1 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '6px' }}>
              {isBn ? 'অ্যাডমিন সেশন যাচাই হচ্ছে...' : 'Checking Admin Session...'}
            </h1>
            <p className="project-desc" style={{ marginBottom: '22px' }}>
              {isBn
                ? 'সিকিউরিটি ও রিপোজিটরি অ্যাক্সেস লোড হচ্ছে'
                : 'Verifying GitHub authentication and repository permissions'}
            </p>
            <div className="skeleton-stack">
              <div className="skeleton-bar" style={{ width: '85%' }} />
              <div className="skeleton-bar" style={{ width: '65%' }} />
              <div className="skeleton-bar" style={{ width: '45%' }} />
            </div>
          </div>
        </section>
      </div>
    );
  }

  // 2. UNAUTHENTICATED LOGIN GATE (Strict Security — Dashboard hidden until GitHub verified)
  if (!session) {
    return (
      <div className="page-wrap">
        <section className="section" style={{ paddingTop: '36px' }}>
          <div className="glass admin-auth-card">
            <div className="admin-auth-header">
              <div className="project-icon-box" style={{ width: '44px', height: '44px' }}>
                <Lock size={20} strokeWidth={1.7} />
              </div>
              <div>
                <div className="section-eyebrow" style={{ marginBottom: '2px' }}>
                  {isBn ? 'সুরক্ষিত অ্যাডমিন লগইন' : 'Protected Portfolio Admin'}
                </div>
                <h1 style={{ fontSize: '1.45rem', fontWeight: 700 }}>
                  {isBn ? 'অ্যাডমিন প্যানেল লগইন' : 'Sign in to Admin Console'}
                </h1>
              </div>
            </div>

            <p className="exp-desc" style={{ marginBottom: '18px' }}>
              {isBn
                ? `শুধুমাত্র @${REPO_OWNER} রিপোজিটরির রাইট অ্যাক্সেস থাকা মালিক GitHub Personal Access Token দিয়ে এখানে লগইন করতে পারবেন। কোনো পাসওয়ার্ড কোডে সেভ করা থাকে না।`
                : `Access is restricted to verified maintainers of ${REPO_OWNER}/${REPO_NAME}. Sign in with your GitHub Personal Access Token—credentials are verified directly against GitHub API.`}
            </p>

            {authError && (
              <div className="auth-error-box" role="alert">
                <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="admin-form">
              <label className="form-field">
                <span>{isBn ? 'GitHub Personal Access Token' : 'GitHub Personal Access Token'}</span>
                <div className="token-input-wrap">
                  <KeyRound size={15} style={{ opacity: 0.6, flexShrink: 0 }} />
                  <input
                    type={showToken ? 'text' : 'password'}
                    required
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    placeholder="github_pat_... or ghp_..."
                    autoComplete="current-password"
                    disabled={authLoading}
                  />
                  <button
                    type="button"
                    className="token-eye-btn"
                    onClick={() => setShowToken((v) => !v)}
                    aria-label={showToken ? 'Hide token' : 'Show token'}
                  >
                    {showToken ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={rememberSession}
                  onChange={(e) => setRememberSession(e.target.checked)}
                  disabled={authLoading}
                />
                <span>
                  {isBn
                    ? 'এই ব্রাউজারে সেশন মনে রাখুন (Remember on this device)'
                    : 'Keep me signed in on this browser'}
                </span>
              </label>

              <button
                type="submit"
                className="btn-primary"
                disabled={authLoading}
                style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }}
              >
                {authLoading ? (
                  <>
                    <Loader2 size={16} className="spin-icon" />
                    <span>
                      {isBn ? 'GitHub অ্যাক্সেস যাচাই হচ্ছে...' : 'Verifying GitHub Permissions...'}
                    </span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} />
                    <span>{isBn ? 'ভেরিফাই ও লগইন করুন' : 'Verify & Sign In'}</span>
                  </>
                )}
              </button>
            </form>

            <div className="admin-auth-footer">
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {isBn
                  ? 'টোকেনে repo অথবা Fine-grained Contents (Read & Write) পারমিশন লাগবে।'
                  : 'Requires repo scope or Fine-grained Contents (Read & write) permission.'}
              </div>
              <a
                href="https://github.com/settings/personal-access-tokens/new"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
                style={{ padding: '7px 12px', fontSize: '0.78rem' }}
              >
                <Github size={14} />
                <span>{isBn ? 'টোকেন তৈরি করুন' : 'Generate Token'}</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // 3. AUTHENTICATED PORTFOLIO ADMIN DASHBOARD
  return (
    <div className="page-wrap">
      {toast && (
        <div
          className={`admin-toast ${toast.type === 'error' ? 'error' : ''}`}
          role="status"
          aria-live="polite"
        >
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{toast.text}</span>
        </div>
      )}

      <section className="section" style={{ paddingTop: '24px' }}>
        {/* Authenticated Admin Header Bar */}
        <div className="glass panel-card admin-topbar" style={{ marginBottom: '18px' }}>
          <div className="admin-user-block">
            {session.avatarUrl ? (
              <img src={session.avatarUrl} alt={session.login} className="admin-avatar-img" />
            ) : (
              <div className="avatar-circle">SR</div>
            )}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                  {isBn ? 'পোর্টফোলিও অ্যাডমিন ড্যাশবোর্ড' : 'Portfolio Admin Console'}
                </h1>
                <span className="verified-badge">
                  <ShieldCheck size={12} />
                  <span>@{session.login}</span>
                </span>
              </div>
              <div className="identity-handle mono" style={{ marginTop: '2px' }}>
                {REPO_OWNER}/{REPO_NAME} · Push Verified · {session.verifiedAt}
              </div>
            </div>
          </div>

          <div className="hero-buttons">
            <button
              type="button"
              className="btn-glass"
              disabled={pulling || publishing}
              onClick={handlePullFromGitHub}
            >
              {pulling ? <Loader2 size={14} className="spin-icon" /> : <RefreshCw size={14} />}
              <span>{pulling ? (isBn ? 'লোড হচ্ছে...' : 'Syncing...') : isBn ? 'রিপো সিঙ্ক' : 'Sync Repo'}</span>
            </button>

            <button
              type="button"
              className="btn-primary"
              disabled={publishing || pulling}
              onClick={handlePublishToGitHub}
            >
              {publishing ? <Loader2 size={15} className="spin-icon" /> : <Save size={15} />}
              <span>
                {publishing
                  ? isBn
                    ? 'পাবলিশ হচ্ছে...'
                    : 'Publishing...'
                  : hasLocalOverrides
                    ? isBn
                      ? 'লাইভ পাবলিশ করুন *'
                      : 'Publish Live *'
                    : isBn
                      ? 'GitHub-এ পাবলিশ'
                      : 'Publish Live'}
              </span>
            </button>

            <button
              type="button"
              className="btn-glass"
              onClick={handleLogout}
              title="Sign out"
            >
              <LogOut size={14} />
              <span>{isBn ? 'লগআউট' : 'Sign Out'}</span>
            </button>
          </div>
        </div>

        {/* KPI Overview Strip */}
        <div className="metrics-grid" style={{ marginBottom: '20px' }}>
          <div className="glass metric-card">
            <div className="metric-icon-wrap">
              <Layers size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">{projects.length} Builds</div>
              <div className="metric-label">{isBn ? 'মোট সফটওয়্যার প্রজেক্ট' : 'Total Software Projects'}</div>
            </div>
          </div>

          <div className="glass metric-card">
            <div className="metric-icon-wrap">
              <Star size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">{featuredCount} Featured</div>
              <div className="metric-label">{isBn ? 'হাইলাইটেড কার্ড' : 'Highlighted Cards'}</div>
            </div>
          </div>

          <div className="glass metric-card">
            <div className="metric-icon-wrap">
              <Globe size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">{liveCount} Live URLs</div>
              <div className="metric-label">{isBn ? 'লাইভ ওয়েব লিংক' : 'Deployed Web Links'}</div>
            </div>
          </div>

          <div className="glass metric-card">
            <div className="metric-icon-wrap">
              <Activity size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="metric-value">{hasLocalOverrides ? 'Draft Modified' : 'In Sync'}</div>
              <div className="metric-label">{isBn ? 'সিঙ্ক স্ট্যাটাস' : 'Repository State'}</div>
            </div>
          </div>
        </div>

        {/* Workspace Tab Navigation */}
        <div className="projects-toolbar">
          <div className="filter-bar" role="tablist" aria-label="Admin workspace tabs">
            <button
              type="button"
              className={`filter-pill ${activeTab === 'projects' ? 'active' : ''}`}
              onClick={() => setActiveTab('projects')}
            >
              {isBn ? `সব প্রজেক্ট (${projects.length})` : `All Projects (${projects.length})`}
            </button>
            <button
              type="button"
              className={`filter-pill ${activeTab === 'editor' ? 'active' : ''}`}
              onClick={() => setActiveTab('editor')}
            >
              {editingId
                ? isBn
                  ? 'এডিটর (আপডেট)'
                  : 'Editor (Editing)'
                : isBn
                  ? '+ নতুন প্রজেক্ট'
                  : '+ Upload Project'}
            </button>
            <button
              type="button"
              className={`filter-pill ${activeTab === 'sync' ? 'active' : ''}`}
              onClick={() => setActiveTab('sync')}
            >
              {isBn ? 'ব্যাকআপ ও লগ' : 'Backup & Logs'}
            </button>
          </div>

          <div className="hero-buttons">
            <button type="button" className="btn-primary" onClick={openNewEditor}>
              <Plus size={15} />
              <span>{isBn ? 'নতুন প্রজেক্ট যোগ করুন' : 'New Software Build'}</span>
            </button>
            <Link href="/projects" className="btn-glass">
              <span>{isBn ? 'লাইভ প্রিভিউ' : 'View Public Page'}</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* TAB 1: PROJECTS TABLE & MANAGER */}
        {activeTab === 'projects' && (
          <div className="glass panel-card">
            <div className="projects-toolbar" style={{ marginBottom: '16px' }}>
              <div className="search-box" style={{ flex: 1, maxWidth: '380px' }}>
                <Search size={15} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isBn ? 'প্রজেক্ট বা স্ট্যাক খুঁজুন...' : 'Search by name, stack, summary...'}
                />
              </div>

              <div className="filter-bar">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'saas', label: 'SaaS' },
                  { id: 'mobile', label: 'Mobile' },
                  { id: 'web', label: 'Web' },
                  { id: 'desktop', label: 'Desktop' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`filter-pill ${filterCat === c.id ? 'active' : ''}`}
                    onClick={() => setFilterCat(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="admin-list" style={{ maxHeight: 'none' }}>
              {filteredProjects.map((p, idx) => (
                <div key={p.id} className="admin-row">
                  <div className="admin-row-info" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} className="admin-row-thumb" />
                    ) : (
                      <div className="project-icon-box" style={{ flexShrink: 0 }}>
                        <Layers size={16} />
                      </div>
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div className="admin-row-title">
                        <span className="mono" style={{ opacity: 0.6, marginRight: '6px' }}>
                          {p.index}
                        </span>
                        <strong>{p.name}</strong>
                        <span className="status-badge" style={{ marginLeft: '8px' }}>
                          {p.categoryLabel} · {p.status}
                        </span>
                        {p.featured && (
                          <span className="status-badge" style={{ marginLeft: '6px' }}>
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="admin-row-sub">{p.tags.join(' · ')}</div>
                    </div>
                  </div>

                  <div className="admin-row-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleToggleFeatured(p.id)}
                      title={p.featured ? 'Unfeature' : 'Mark as Featured'}
                      aria-label="Toggle featured"
                    >
                      <Star size={14} fill={p.featured ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => moveProject(idx, -1)}
                      disabled={idx === 0}
                      title="Move up"
                      aria-label="Move up"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => moveProject(idx, 1)}
                      disabled={idx === filteredProjects.length - 1}
                      title="Move down"
                      aria-label="Move down"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleDuplicate(p)}
                      title="Duplicate"
                      aria-label={`Duplicate ${p.name}`}
                    >
                      <Copy size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleEdit(p)}
                      title="Edit"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Edit3 size={14} />
                    </button>

                    {confirmDeleteId === p.id ? (
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          type="button"
                          className="btn-danger-sm"
                          onClick={() => handleDelete(p.id, p.name)}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          className="btn-glass"
                          style={{ padding: '4px 8px', fontSize: '0.72rem' }}
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setConfirmDeleteId(p.id)}
                        title="Delete"
                        aria-label={`Delete ${p.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: UPLOAD / EDITOR + LIVE CARD PREVIEW */}
        {activeTab === 'editor' && (
          <div className="admin-layout">
            <form className="glass panel-card admin-form" onSubmit={handleSubmit}>
              <div className="exp-head" style={{ marginBottom: '10px' }}>
                <h2 className="panel-title" style={{ marginBottom: 0 }}>
                  {editingId ? <Edit3 size={18} /> : <Plus size={18} />}
                  <span>
                    {editingId
                      ? isBn
                        ? 'প্রজেক্ট এডিট করুন'
                        : 'Edit Software Project'
                      : isBn
                        ? 'নতুন সফটওয়্যার প্রজেক্ট আপলোড করুন'
                        : 'Upload New Software Project'}
                  </span>
                </h2>
                {editingId && (
                  <button
                    type="button"
                    className="btn-glass"
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => resetForm()}
                  >
                    {isBn ? 'বাতিল' : 'Cancel Edit'}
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
                <span>{isBn ? 'আর্কিটেকচার ও বিস্তারিত বিবরণ' : 'Architecture & Technical Details'}</span>
                <textarea
                  rows={3}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder="Database architecture, offline sync, APIs, performance notes..."
                />
              </label>

              <label className="form-field">
                <span>{isBn ? 'মূল ফিচারসমূহ (প্রতি লাইনে ১টি)' : 'Key Features (one per line)'}</span>
                <textarea
                  rows={3}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  placeholder={'Multi-tenant architecture\nOffline SQLite sync\nRole-based admin panel'}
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
                  <span>{isBn ? 'লাইভ URL' : 'Live Website URL'}</span>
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
                <span>{isBn ? 'প্রজেক্ট স্ক্রিনশট আপলোড' : 'Upload Project Screenshot'}</span>
                <div className="upload-row">
                  <label className="btn-glass" style={{ cursor: 'pointer' }}>
                    {imageLoading ? (
                      <Loader2 size={15} className="spin-icon" />
                    ) : (
                      <Upload size={15} />
                    )}
                    <span>
                      {imageLoading
                        ? isBn
                          ? 'প্রসেস হচ্ছে...'
                          : 'Processing...'
                        : isBn
                          ? 'ইমেজ আপলোড করুন'
                          : 'Choose Image'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={imageLoading}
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
              </div>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={Boolean(form.featured)}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                <span>{isBn ? 'ফিচার্ড কার্ড হিসেবে দেখান' : 'Feature this project (wide card)'}</span>
              </label>

              <div className="hero-buttons" style={{ marginTop: '10px' }}>
                <button type="submit" className="btn-primary" disabled={savingLocal || imageLoading}>
                  {savingLocal ? <Loader2 size={15} className="spin-icon" /> : <Save size={15} />}
                  <span>
                    {savingLocal
                      ? isBn
                        ? 'সেভ হচ্ছে...'
                        : 'Saving...'
                      : editingId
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

            {/* Live Card Preview */}
            <div className="glass panel-card">
              <div className="section-eyebrow" style={{ marginBottom: '12px' }}>
                {isBn ? 'লাইভ কার্ড প্রিভিউ' : 'Live Card Preview'}
              </div>
              <div className="glass project-card" style={{ cursor: 'default' }}>
                <div>
                  {form.imageUrl && (
                    <div className="project-thumb">
                      <img src={form.imageUrl} alt="Preview" />
                    </div>
                  )}
                  <div className="project-head">
                    <div className="project-head-left">
                      <div className="project-icon-box">
                        <Sparkles size={17} strokeWidth={1.6} />
                      </div>
                      <span className="project-index mono">{form.index || '12'}</span>
                      <span className="status-badge">{form.status || 'Active'}</span>
                    </div>
                    <span className="project-category">{form.categoryLabel || 'Software'}</span>
                  </div>
                  <h3 className="project-name">{form.name || 'New Software Project'}</h3>
                  <p className="project-desc">
                    {form.summary || 'Your project summary will appear here cleanly on /projects/.'}
                  </p>
                </div>
                <div className="tag-row">
                  {(tagsText
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean).length > 0
                    ? tagsText
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean)
                    : ['Laravel', 'Flutter']
                  ).map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BACKUP, IMPORT & ACTIVITY LOG */}
        {activeTab === 'sync' && (
          <div className="bento-two">
            <div className="glass panel-card">
              <h2 className="panel-title">
                <FileJson size={18} />
                <span>{isBn ? 'JSON ব্যাকআপ ও রিসেট' : 'JSON Backup & Repository Reset'}</span>
              </h2>
              <p className="exp-desc" style={{ marginBottom: '16px' }}>
                {isBn
                  ? 'সব প্রজেক্টের ডেটা JSON আকারে ডাউনলোড বা ইমপোর্ট করুন, অথবা সরাসরি GitHub রিপোজিটরি থেকে ডেটা পুনরায় সিঙ্ক করুন।'
                  : 'Download a portable JSON backup of your portfolio data, import an existing projects.json, or reset local drafts back to the repository version.'}
              </p>

              <div className="hero-buttons">
                <button type="button" className="btn-primary" onClick={handleDownloadJson}>
                  <Download size={15} />
                  <span>{isBn ? 'projects.json ডাউনলোড' : 'Download projects.json'}</span>
                </button>

                <label className="btn-glass" style={{ cursor: 'pointer' }}>
                  <Upload size={15} />
                  <span>{isBn ? 'JSON ইমপোর্ট' : 'Import JSON'}</span>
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
                      addLog('Reset local draft to repository default', 'info');
                      showToast(isBn ? 'ডিফল্ট ডেটা রিস্টোর হয়েছে' : 'Reset to repository defaults');
                    }}
                  >
                    <RotateCcw size={15} />
                    <span>{isBn ? 'রিসেট করুন' : 'Reset Local Draft'}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="glass panel-card">
              <h2 className="panel-title">
                <Activity size={18} />
                <span>{isBn ? 'সেশন অ্যাক্টিভিটি লগ' : 'Session Activity Log'}</span>
              </h2>
              {logs.length === 0 ? (
                <p className="exp-desc">
                  {isBn ? 'এখনো কোনো পরিবর্তন রেকর্ড হয়নি।' : 'No recent actions in this session.'}
                </p>
              ) : (
                <div className="admin-list" style={{ maxHeight: '280px' }}>
                  {logs.map((entry) => (
                    <div key={entry.id} className="admin-row" style={{ padding: '8px 12px' }}>
                      <span style={{ fontSize: '0.83rem', color: 'var(--text-body)' }}>
                        {entry.action}
                      </span>
                      <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                        {entry.time}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
