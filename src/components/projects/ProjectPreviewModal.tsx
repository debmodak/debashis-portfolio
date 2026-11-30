import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../../types/portfolio';

interface ProjectPreviewModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      prev?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-primary)] px-6 py-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
              {project.classification}
            </span>
            <h2
              id="project-modal-title"
              className="font-display text-lg font-bold text-[var(--text-primary)]"
            >
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project quick specification"
            className="rounded-full border border-[var(--border-color)] p-2 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Problem
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Solution
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Architecture Pipeline
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {project.architectureSteps.map((step, i) => (
                <div key={step.label} className="flex items-center gap-2">
                  <span className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                    {step.label}
                  </span>
                  {i < project.architectureSteps.length - 1 && (
                    <span className="font-mono text-xs text-[var(--accent-primary)]" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] pt-4">
            <Link
              to={`/projects/${project.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-xs font-semibold text-white"
            >
              Open Full Case Study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-4 py-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View Repository
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
