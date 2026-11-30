import { Briefcase, Building2, Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';
import { experienceData } from '../../data/experience';
import { Reveal } from '../common/Reveal';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[var(--bg-secondary)] py-20 sm:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            02 // Career Timeline
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Work experience &amp;{' '}
            <span className="text-[var(--accent-primary)]">progression.</span>
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Growth from Engineer Intern to AI &amp; Data Apprentice and full-time Dev5 – Quality
            Engineering &amp; Cybersecurity at 366Pi Technologies.
          </p>
        </Reveal>

        <div className="space-y-10">
          {experienceData.map((group, groupIdx) => (
            <Reveal key={group.id} delay={groupIdx * 0.08}>
              <div className="card-surface rounded-3xl border p-6 sm:p-8">
                {/* Organization Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] pb-5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-tint)] text-[var(--accent-primary)]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {group.organization}
                      </h3>
                      {group.progressionNote && (
                        <p className="mt-0.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
                          {group.progressionNote}
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                    {group.location}
                  </span>
                </div>

                {/* Roles Vertical Timeline */}
                <div className="relative mt-8 space-y-10 pl-8 sm:pl-12">
                  {/* Vertical connecting rail */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2 left-[15px] top-2 w-0.5 bg-gradient-to-b from-[var(--accent-primary)] via-[var(--border-color)] to-transparent sm:left-[19px]"
                  />

                  {group.roles.map((role) => {
                    const Icon = role.isCurrent ? ShieldAlert : Briefcase;
                    return (
                      <article key={role.id} className="relative">
                        {/* Circular Icon Node */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-8 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-200 hover:scale-110 sm:-left-12 sm:h-10 sm:w-10 ${
                            role.isCurrent
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-md'
                              : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>

                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h4 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                              {role.title}
                            </h4>
                            {role.isCurrent && (
                              <span className="rounded-full bg-[var(--accent-tint)] px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                                Current Role
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
                            <Calendar className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                            <span>{role.duration}</span>
                            {role.employmentType && (
                              <>
                                <span aria-hidden="true">•</span>
                                <span>{role.employmentType}</span>
                              </>
                            )}
                          </div>

                          <ul className="space-y-2 pt-1 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                            {role.responsibilities.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <CheckCircle2
                                  className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Monospace Tech Pills */}
                          <div className="flex flex-wrap gap-2 pt-2">
                            {role.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full bg-[var(--pill-bg)] px-3.5 py-1 font-mono text-xs font-medium text-[var(--pill-text)] shadow-xs transition-colors duration-150 hover:bg-[var(--accent-primary)] hover:text-white"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
