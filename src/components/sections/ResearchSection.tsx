import { BookOpen, ExternalLink, Github } from 'lucide-react';
import { researchData } from '../../data/research';
import { Reveal } from '../common/Reveal';

export function ResearchSection() {
  return (
    <section
      id="research"
      className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-20 sm:py-24"
      aria-labelledby="research-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            05 // Research Publication
          </p>
          <h2
            id="research-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Published{' '}
            <span className="text-[var(--accent-primary)]">IEEE research.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="card-surface rounded-[2rem] border p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)]/12 px-4 py-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {researchData.conference}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Academic Publication • {researchData.year}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl">
            {researchData.title}
          </h3>

          <p className="mt-4 max-w-4xl text-base leading-relaxed text-[var(--text-secondary)]">
            {researchData.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {researchData.concepts.map((concept) => (
              <span
                key={concept}
                className="rounded-full bg-[var(--pill-bg)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--pill-text)]"
              >
                {concept}
              </span>
            ))}
          </div>

          <p className="mt-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 text-xs text-[var(--text-secondary)]">
            {researchData.note}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={researchData.semanticScholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              View on Semantic Scholar
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={researchData.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Research Repository
            </a>
          </div>
        </article>
        </Reveal>
      </div>
    </section>
  );
}
