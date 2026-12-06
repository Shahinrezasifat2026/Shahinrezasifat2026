export type ProjectCategory = 'all' | 'saas' | 'mobile' | 'desktop' | 'web';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status: string;
  summary: string;
  summaryBn: string;
  details: string;
  detailsBn: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  imageUrl?: string;
}

import defaultProjects from '@/data/projects.json';

export const DEFAULT_PROJECTS: ProjectItem[] = defaultProjects as ProjectItem[];

export const STORAGE_KEY = 'sifat_portfolio_projects_v1';
export const GITHUB_CONFIG_KEY = 'sifat_portfolio_github_cfg_v1';

export function loadLocalProjects(): ProjectItem[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveLocalProjects(projects: ProjectItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearLocalProjects(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export async function fetchRemoteProjects(basePath = ''): Promise<ProjectItem[] | null> {
  try {
    const res = await fetch(`${basePath}/data/projects.json?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? (data as ProjectItem[]) : null;
  } catch {
    return null;
  }
}
