import { useEffect, useState } from 'react';
import { AlertCircle, ExternalLink, GitFork, Github, RefreshCw, Star } from 'lucide-react';
import { profileData } from '../../data/profile';
import { fetchGitHubProfileAndRepos, type GitHubFetchResult } from '../../services/github';
import { Reveal } from '../common/Reveal';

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
      className="bg-[var(--bg-secondary)] py-20 sm:py-24"
      aria-labelledby="github-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              08 // Open Source Activity
            </p>
            <h2
              id="github-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
            >
              GitHub{' '}
              <span className="text-[var(--accent-primary)]">@{profileData.githubUsername}</span>
            </h2>
          </div>

          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--pill-text)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            View Full Profile
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Reveal>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading GitHub repositories">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-44 animate-pulse rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
              />
            ))}
          </div>
        )}

        {/* Error / Rate-limit Graceful Fallback */}
        {!loading && state?.error && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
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
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-4 py-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry
              </button>
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold text-white"
              >
                Open GitHub
              </a>
            </div>
          </div>
        )}

        {/* Live Profile Summary + Selected Repos */}
        {!loading && !state?.error && state?.user && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-4">
              <div className="flex items-center gap-3">
                <Github className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {state.user.name || state.user.login}
                </span>
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  ({state.user.public_repos} public repositories)
                </span>
              </div>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {state.fromCache ? 'Cached session snapshot' : 'Live from GitHub REST API'}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {state.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent-primary)]/70 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="break-words font-mono text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                        {repo.name}
                      </h3>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                    <span>{repo.language || 'Repository'}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                      <span>{repo.updated_at.slice(0, 10)}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
