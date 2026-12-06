'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  clearLocalProjects,
  DEFAULT_PROJECTS,
  fetchRemoteProjects,
  loadLocalProjects,
  ProjectItem,
  saveLocalProjects,
} from '@/lib/projects';

interface SiteContextValue {
  lang: 'en' | 'bn';
  setLang: (lang: 'en' | 'bn') => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  projects: ProjectItem[];
  updateProjects: (next: ProjectItem[]) => void;
  resetProjectsToDefault: () => void;
  hasLocalOverrides: boolean;
  cmdOpen: boolean;
  setCmdOpen: React.Dispatch<React.SetStateAction<boolean>>;
  bdTime: string;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<'en' | 'bn'>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [hasLocalOverrides, setHasLocalOverrides] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [bdTime, setBdTime] = useState('00:00 BDT');

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'light' || current === 'dark') {
      setTheme(current);
    }

    try {
      const savedLang = localStorage.getItem('sifat_lang');
      if (savedLang === 'en' || savedLang === 'bn') {
        setLangState(savedLang);
      }
    } catch {
      // ignore
    }

    const local = loadLocalProjects();
    if (local) {
      setProjects(local);
      setHasLocalOverrides(true);
    } else {
      fetchRemoteProjects(BASE_PATH).then((remote) => {
        if (remote) {
          setProjects(remote);
        }
      });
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
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const setLang = (next: 'en' | 'bn') => {
    setLangState(next);
    try {
      localStorage.setItem('sifat_lang', next);
    } catch {
      // ignore
    }
  };

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // ignore
    }
  };

  const updateProjects = (next: ProjectItem[]) => {
    setProjects(next);
    saveLocalProjects(next);
    setHasLocalOverrides(true);
  };

  const resetProjectsToDefault = () => {
    clearLocalProjects();
    setHasLocalOverrides(false);
    setProjects(DEFAULT_PROJECTS);
    fetchRemoteProjects(BASE_PATH).then((remote) => {
      if (remote) setProjects(remote);
    });
  };

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme,
        projects,
        updateProjects,
        resetProjectsToDefault,
        hasLocalOverrides,
        cmdOpen,
        setCmdOpen,
        bdTime,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
