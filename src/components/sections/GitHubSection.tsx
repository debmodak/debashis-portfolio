import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Clock,
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import { profileData } from '../../data/profile';
import { fetchGitHubProfileAndRepos, type GitHubFetchResult } from '../../services/github';
import { Reveal } from '../common/Reveal';

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3776AB',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Java: '#ED8B00',
  'Jupyter Notebook': '#F37626',
  HTML: '#E34F26',
  CSS: '#1572B6',
  Go: '#00ADD8',
};

function getLanguageColor(lang: string | null): string {
  if (!lang) return '#38bdf8';
  return LANGUAGE_COLORS[lang] ?? '#38bdf8';
}

function formatMonthYear(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso.slice(0, 10);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function GitHubSection() {
  const [state, setState] = useState<GitHubFetchResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetchGitHubProfileAndRepos(profileData.githubUsername, controller.signal)
      .then((res) => {
        setState(res);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({
          user: null,
          repos: [],
          fromCache: false,
          error: 'Unable to load GitHub repositories right now.',
          rateLimited: false,
        });
        setLoading(false);
      });

    return () => controller.abort();
  }, [reloadTick]);

  return (
    <section
      id="github"
      className="border-b border-[var(--border-color)] bg-[var(--bg-primary)] py-24 sm:py-28"
      aria-labelledby="github-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header */}
        <Reveal className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            OPEN SOURCE
          </p>
          <h2
            id="github-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            GitHub Activity
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Explore my open-source projects and repositories on GitHub —{' '}
            <span className="font-mono text-sm text-[var(--accent-primary)]">
              @{profileData.githubUsername}
            </span>
          </p>
        </Reveal>

        {/* Loading Skeleton */}
        {loading && (
          <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            aria-busy="true"
            aria-label="Loading GitHub repositories"
          >
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-44 animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
              />
            ))}
          </div>
        )}

        {/* Error / Rate-limit Graceful Fallback */}
        {!loading && state?.error && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{state.error}</p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  All featured project repositories remain accessible in the Projects section above.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReloadTick((n) => n + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] px-4 py-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry
              </button>
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold text-slate-950"
              >
                Open GitHub
              </a>
            </div>
          </div>
        )}

        {/* Centered Profile Card + 4-Column Repo Grid + Bottom Banner (matching banti-j.netlify.app) */}
        {!loading && !state?.error && state?.user && (
          <div className="space-y-8">
            <Reveal>
              <div className="card-surface mx-auto max-w-[380px] rounded-2xl border p-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38bdf8] to-[#818cf8] font-display text-xl font-bold text-white shadow-md">
                  {profileData.monogram}
                </div>
                <h3 className="mt-3.5 font-display text-lg font-bold text-[var(--text-primary)]">
                  {state.user.name || profileData.name}
                </h3>
                <p className="font-mono text-xs font-medium text-[var(--accent-primary)]">
                  @{state.user.login}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[var(--border-color)] py-4">
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {state.user.public_repos}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">Repos</p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {state.user.followers}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">Followers</p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {state.user.following}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">Following</p>
                  </div>
                </div>

                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View GitHub Profile
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            {/* 4-Column Repository Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {state.repos.map((repo, idx) => {
                const langColor = getLanguageColor(repo.language);
                return (
                  <Reveal key={repo.id} delay={Math.min(idx * 0.04, 0.25)}>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-surface group flex h-full flex-col justify-between rounded-2xl border p-5 hover:-translate-y-1 hover:border-[var(--accent-primary)]/60"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <Github
                              className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                              aria-hidden="true"
                            />
                            <h4 className="truncate font-mono text-xs font-bold text-[var(--accent-primary)] group-hover:underline">
                              {repo.name}
                            </h4>
                          </div>
                          <ExternalLink
                            className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {repo.description || 'Public repository on GitHub.'}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                        <div className="flex items-center gap-2.5">
                          {repo.language && (
                            <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: langColor }}
                                aria-hidden="true"
                              />
                              {repo.language}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3" aria-hidden="true" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3 w-3" aria-hidden="true" />
                            {repo.forks_count}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {formatMonthYear(repo.updated_at)}
                        </span>
                      </div>
                    </a>
                  </Reveal>
                );
              })}
            </div>

            {/* Bottom Full-Width Contribution History Banner */}
            <Reveal delay={0.1}>
              <div className="card-surface rounded-xl border px-5 py-4 text-center text-xs text-[var(--text-secondary)]">
                For full contribution history and activity graphs, visit{' '}
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-semibold text-[var(--accent-primary)] underline underline-offset-2 hover:opacity-90"
                >
                  github.com/{profileData.githubUsername}
                </a>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
