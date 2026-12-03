import type { GitHubRepoSummary, GitHubUserSummary } from '../types/portfolio';

const CACHE_KEY = 'debmodak_github_cache_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedGitHubData {
  timestamp: number;
  user: GitHubUserSummary;
  repos: GitHubRepoSummary[];
}

export interface GitHubFetchResult {
  user: GitHubUserSummary | null;
  repos: GitHubRepoSummary[];
  fromCache: boolean;
  error: string | null;
  rateLimited: boolean;
}

const FEATURED_REPO_NAMES = new Set([
  'medical-document-review',
  'ai-knowledge-assistant',
  'mini-design-canvas',
  'Advanced-Gas-Sensor-Design-A-Machine-Learning-Perspective-on-Photonic-Crystals',
  'Airline-Management-System-Java-SQL',
  'Edu_Hub_Project',
]);

function readCache(): CachedGitHubData | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedGitHubData;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(user: GitHubUserSummary, repos: GitHubRepoSummary[]): void {
  try {
    const payload: CachedGitHubData = { timestamp: Date.now(), user, repos };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchGitHubProfileAndRepos(
  username = 'debmodak',
  signal?: AbortSignal,
): Promise<GitHubFetchResult> {
  const cached = readCache();
  if (cached) {
    return {
      user: cached.user,
      repos: cached.repos,
      fromCache: true,
      error: null,
      rateLimited: false,
    };
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
        {
          headers: { Accept: 'application/vnd.github+json' },
          signal,
        },
      ),
    ]);

    if (userRes.status === 403 || reposRes.status === 403) {
      return {
        user: null,
        repos: [],
        fromCache: false,
        error: 'GitHub API rate limit reached. Please view the live profile directly on GitHub.',
        rateLimited: true,
      };
    }

    if (!userRes.ok || !reposRes.ok) {
      return {
        user: null,
        repos: [],
        fromCache: false,
        error: `Unable to load live GitHub data (HTTP ${userRes.ok ? reposRes.status : userRes.status}).`,
        rateLimited: false,
      };
    }

    const user = (await userRes.json()) as GitHubUserSummary;
    const allRepos = (await reposRes.json()) as GitHubRepoSummary[];

    const selectedRepos = allRepos
      .filter((repo) => !repo.fork)
      .sort((a, b) => {
        const aFeat = FEATURED_REPO_NAMES.has(a.name) ? 1 : 0;
        const bFeat = FEATURED_REPO_NAMES.has(b.name) ? 1 : 0;
        if (aFeat !== bFeat) return bFeat - aFeat;
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      })
      .slice(0, 12);

    writeCache(user, selectedRepos);

    return {
      user,
      repos: selectedRepos,
      fromCache: false,
      error: null,
      rateLimited: false,
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    return {
      user: null,
      repos: [],
      fromCache: false,
      error: 'GitHub is currently unreachable. Showing offline portfolio links instead.',
      rateLimited: false,
    };
  }
}
