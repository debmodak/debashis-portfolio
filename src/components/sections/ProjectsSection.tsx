import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Cpu,
  Eye,
  FolderGit2,
  Github,
  Globe,
  Star,
} from 'lucide-react';
import { projectCategories, projectsData } from '../../data/projects';
import type { ProjectCaseStudy, ProjectCategory } from '../../types/portfolio';
import { Reveal } from '../common/Reveal';
import { ProjectPreviewModal } from '../projects/ProjectPreviewModal';

interface CategoryTheme {
  bar: string;
  iconBox: string;
  pill: string;
  featuredBadge: string;
  accentText: string;
}

function getCategoryTheme(category: ProjectCaseStudy['category']): CategoryTheme {
  switch (category) {
    case 'Generative AI':
      return {
        bar: '#38bdf8',
        iconBox: 'bg-sky-500/15 text-sky-400 border border-sky-500/30',
        pill: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
        featuredBadge: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
        accentText: 'text-sky-400',
      };
    case 'Research':
      return {
        bar: '#f59e0b',
        iconBox: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
        pill: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
        featuredBadge: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
        accentText: 'text-amber-400',
      };
    case 'Full Stack':
      return {
        bar: '#38bdf8',
        iconBox: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
        pill: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
        featuredBadge: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
        accentText: 'text-amber-400',
      };
    case 'Java':
      return {
        bar: '#f59e0b',
        iconBox: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
        pill: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
        featuredBadge: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
        accentText: 'text-amber-400',
      };
    case 'Web Development':
      return {
        bar: '#10b981',
        iconBox: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
        pill: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
        featuredBadge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
        accentText: 'text-emerald-400',
      };
    default:
      return {
        bar: '#38bdf8',
        iconBox: 'bg-sky-500/15 text-sky-400 border border-sky-500/30',
        pill: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
        featuredBadge: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
        accentText: 'text-sky-400',
      };
  }
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [modalProject, setModalProject] = useState<ProjectCaseStudy | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const featured = filtered.filter(
    (p) => p.sectionGroup === 'featured' || p.sectionGroup === 'research',
  );
  const additional = filtered.filter((p) => p.sectionGroup === 'additional');

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-color)] bg-[var(--bg-primary)] py-24 sm:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            WHAT I&rsquo;VE BUILT
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            My Projects
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            AI-powered applications, full-stack systems, and academic research — built with
            real-world tools and verified repositories.
          </p>
        </Reveal>

        {/* Left-Aligned Filter Pills */}
        <Reveal delay={0.06}>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-12 flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all duration-150 ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] font-semibold text-slate-950 shadow-sm'
                      : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="space-y-16">
          {/* FEATURED PROJECTS (3-column grid matching banti-j.netlify.app) */}
          {featured.length > 0 && (
            <Reveal className="space-y-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>FEATURED PROJECTS</span>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                {featured.map((project, idx) => {
                  const theme = getCategoryTheme(project.category);
                  const HeaderIcon = project.category === 'Research' ? BookOpen : Cpu;
                  return (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 24, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: false, amount: 0.1 }}
                      transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      key={project.slug}
                      className="card-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl border hover:-translate-y-1 hover:border-[var(--accent-primary)]/50"
                    >
                      {/* Colored 3px Top Accent Bar */}
                      <div
                        aria-hidden="true"
                        className="h-[3px] w-full"
                        style={{ backgroundColor: theme.bar }}
                      />

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.iconBox}`}>
                                <HeaderIcon className="h-5 w-5" aria-hidden="true" />
                              </span>
                              <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${theme.pill}`}>
                                {project.category}
                              </span>
                            </div>
                            <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${theme.featuredBadge}`}>
                              0{idx + 1} · FEATURED
                            </span>
                          </div>

                          <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                            {project.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {project.summary}
                          </p>

                          {/* Checkmark feature bullets */}
                          <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)]">
                            {project.keyFeatures.slice(0, 4).map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check
                                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${theme.accentText}`}
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Tech Stack Pills */}
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {project.techStack.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.techStack.length > 6 && (
                              <span className="px-1.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                                +{project.techStack.length - 6} more
                              </span>
                            )}
                          </div>

                          {/* 3 Stacked Highlight/Architecture Rows */}
                          <div className="mt-5 space-y-2">
                            {project.architectureSteps.slice(0, 3).map((step) => (
                              <div
                                key={step.label}
                                className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]/60 px-3 py-2 text-xs"
                              >
                                <ArrowRight
                                  className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`}
                                  aria-hidden="true"
                                />
                                <span className="truncate text-[var(--text-secondary)]">
                                  <strong className="font-medium text-[var(--text-primary)]">
                                    {step.label}:
                                  </strong>{' '}
                                  {step.detail}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Actions: Solid Cyan View Details + Quick Spec + GitHub */}
                        <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2.5 font-mono text-xs font-semibold text-slate-950 transition-colors hover:bg-[var(--accent-strong)] hover:text-white"
                          >
                            View Details
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => setModalProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                          >
                            <Eye className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                            Quick Spec
                          </button>

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`GitHub repository for ${project.title}`}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            GitHub
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </Reveal>
          )}

          {/* MORE PROJECTS (clean 3/4-column cards matching banti-j.netlify.app) */}
          {additional.length > 0 && (
            <Reveal className="space-y-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                <Code2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>MORE PROJECTS</span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {additional.map((project, idx) => {
                  const theme = getCategoryTheme(project.category);
                  const CardIcon =
                    project.category === 'Web Development' ? Globe : FolderGit2;
                  return (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 20, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: false, amount: 0.1 }}
                      transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      key={project.slug}
                      className="card-surface flex flex-col justify-between rounded-2xl border p-6 hover:-translate-y-1 hover:border-[var(--accent-primary)]/50"
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${theme.iconBox}`}>
                            <CardIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className={`rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium ${theme.pill}`}>
                            {project.category}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-color)] pt-4">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-950 transition-colors hover:bg-[var(--accent-strong)] hover:text-white"
                        >
                          View Details
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setModalProject(project)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                        >
                          <Eye className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
                          Quick Spec
                        </button>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub repository for ${project.title}`}
                          className="ml-auto rounded-lg border border-[var(--border-color)] p-1.5 text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </Reveal>
          )}

          {filtered.length === 0 && (
            <p className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 text-sm text-[var(--text-secondary)]">
              No projects matched the selected filter. Try selecting &ldquo;All&rdquo;.
            </p>
          )}
        </div>
      </div>

      <ProjectPreviewModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
