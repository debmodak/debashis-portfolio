import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github, ShieldAlert } from 'lucide-react';
import { projectsData } from '../data/projects';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.shortTitle} | Debashis Modak`;
    } else {
      document.title = 'Project Not Found | Debashis Modak';
    }
  }, [project]);

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-4 pb-24 pt-36 text-center sm:px-6">
        <h1 className="font-display text-3xl font-black text-[var(--text-primary)]">
          Project case study not found
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)]">
          The requested project route does not exist or has been moved.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 font-mono text-xs font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-5xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </Link>

      {/* Header */}
      <header className="mt-6 border-b border-[var(--border-color)] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white"
            style={{ backgroundColor: project.accentColor }}
          >
            {project.category}
          </span>
          <span className="rounded-full border border-[var(--border-color)] px-3.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
            {project.classification}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 font-mono text-sm text-[var(--accent-primary)]">{project.tagline}</p>
        <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-5 py-2.5 font-mono text-xs font-semibold text-[var(--pill-text)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            View Repository on GitHub
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Problem & Solution */}
      <section className="mt-10 grid gap-6 md:grid-cols-2" aria-label="Problem and solution">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Problem Statement
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.problemStatement}
          </p>
        </div>

        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Engineering Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.solution}
          </p>
        </div>
      </section>

      {/* Architecture Workflow */}
      <section className="mt-10 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
          Architecture &amp; Processing Workflow
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.architectureSteps.map((step, idx) => (
            <div
              key={step.label}
              className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                  Step 0{idx + 1}
                </span>
                {idx < project.architectureSteps.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                )}
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[var(--text-primary)]">
                {step.label}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features & Tech Stack */}
      <section className="mt-10 grid gap-8 md:grid-cols-12">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 md:col-span-7">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Verified Key Functionality
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
            {project.keyFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 md:col-span-5">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Verified Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[var(--pill-bg)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--pill-text)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Scope & Verification Notes */}
      <section className="mt-10 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-primary)]">
          <ShieldAlert className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          Scope &amp; Verification Notes
        </div>
        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
          {project.verifiedNotes.map((note) => (
            <li key={note}>• {note}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
