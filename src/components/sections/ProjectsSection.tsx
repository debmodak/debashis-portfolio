import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Eye, Github } from 'lucide-react';
import { projectCategories, projectsData } from '../../data/projects';
import type { ProjectCaseStudy, ProjectCategory } from '../../types/portfolio';
import { Reveal } from '../common/Reveal';
import { ProjectPreviewModal } from '../projects/ProjectPreviewModal';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [modalProject, setModalProject] = useState<ProjectCaseStudy | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const featured = filtered.filter((p) => p.sectionGroup === 'featured');
  const additional = filtered.filter((p) => p.sectionGroup === 'additional');
  const research = filtered.filter((p) => p.sectionGroup === 'research');

  const renderGroup = (heading: string, items: ProjectCaseStudy[], isFeatured = false) => {
    if (items.length === 0) return null;
    return (
      <Reveal className="space-y-6">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
          {heading}
        </h3>
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((project, idx) => (
            <motion.article
              layout
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              key={project.slug}
              className={`card-surface group flex flex-col justify-between rounded-[2rem] border p-7 hover:-translate-y-1.5 ${
                isFeatured ? 'ring-1 ring-[var(--accent-primary)]/20' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white"
                    style={{ backgroundColor: project.accentColor }}
                  >
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {project.classification}
                  </span>
                </div>

                <h4 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h4>
                <p className="mt-1.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
                  {project.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                {/* Architecture pipeline mini-strip for featured AI projects */}
                {isFeatured && (
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-3">
                    {project.architectureSteps.slice(0, 4).map((step, i) => (
                      <span key={step.label} className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-primary)]">
                        <span>{step.label}</span>
                        {i < 3 && <ArrowRight className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />}
                      </span>
                    ))}
                  </div>
                )}

                {/* Key features preview */}
                <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {project.keyFeatures.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 8).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[var(--pill-bg)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--pill-text)] transition-colors duration-150 group-hover:bg-[var(--accent-primary)] group-hover:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-color)] pt-5">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold text-white transition-all duration-150 hover:bg-[var(--accent-strong)]"
                >
                  View Details
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() => setModalProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-4 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Quick Spec
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </Reveal>
    );
  };

  return (
    <section
      id="projects"
      className="bg-[var(--bg-secondary)] py-20 sm:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            04 // Selected Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
          >
            AI systems &amp;{' '}
            <span className="text-[var(--accent-primary)]">software applications.</span>
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Verified public repositories from{' '}
            <span className="font-mono text-sm">github.com/debmodak</span>, distinguishing featured
            AI applications from additional software and academic research projects.
          </p>
        </Reveal>

        {/* Category Filter Bar */}
        <Reveal delay={0.08}>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-medium transition-all duration-150 ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                      : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="space-y-14">
          {renderGroup('Featured AI Projects', featured, true)}
          {renderGroup('Additional Software Projects', additional)}
          {renderGroup('Academic & Research Projects', research)}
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
