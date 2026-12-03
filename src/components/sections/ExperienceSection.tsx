import { Briefcase, Building2, Calendar, CheckCircle2, MapPin, ShieldAlert } from 'lucide-react';
import { experienceData } from '../../data/experience';
import { Reveal } from '../common/Reveal';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-24 sm:py-28"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            CAREER JOURNEY
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Work Experience
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Progression from Engineer Intern to AI &amp; Data Apprentice and full-time Dev5 – Quality
            Engineering &amp; Cybersecurity at 366Pi Technologies.
          </p>
        </Reveal>

        <div className="relative space-y-10 pl-8 sm:pl-14">
          {/* Vertical cyan-to-purple gradient timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[15px] top-4 w-[1.5px] sm:left-[19px]"
            style={{
              background: 'linear-gradient(180deg, #38bdf8, #8b5cf6, transparent)',
            }}
          />

          {experienceData.map((group, groupIdx) => (
            <Reveal key={group.id} delay={groupIdx * 0.08}>
              <div className="relative">
                {/* 40x40 Circular Cyan-Bordered Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-primary)] bg-[var(--bg-primary)] text-[var(--accent-primary)] shadow-sm sm:-left-14 sm:h-10 sm:w-10"
                >
                  <Building2 className="h-4 w-4" />
                </span>

                <div className="card-surface rounded-2xl border p-6 sm:p-8">
                  {/* Company Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-color)] pb-5">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                        {group.organization}
                      </p>
                      {group.progressionNote && (
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {group.progressionNote}
                        </p>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                      <MapPin className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
                      {group.location}
                    </span>
                  </div>

                  {/* Roles inside Organization */}
                  <div className="mt-6 space-y-8">
                    {group.roles.map((role, rIdx) => {
                      const RoleIcon = role.isCurrent ? ShieldAlert : Briefcase;
                      return (
                        <article
                          key={role.id}
                          className={
                            rIdx > 0 ? 'border-t border-[var(--border-color)]/70 pt-6' : ''
                          }
                        >
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                              {role.title}
                            </h3>
                            {role.isCurrent && (
                              <span className="rounded-full bg-[var(--accent-tint)] px-3 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                                Current Role
                              </span>
                            )}
                          </div>

                          <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--text-secondary)]">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar
                                className="h-3.5 w-3.5 text-sky-400"
                                aria-hidden="true"
                              />
                              {role.duration}
                            </span>
                            {role.employmentType && (
                              <span className="inline-flex items-center gap-1.5">
                                <RoleIcon
                                  className="h-3.5 w-3.5 text-violet-400"
                                  aria-hidden="true"
                                />
                                {role.employmentType}
                              </span>
                            )}
                          </div>

                          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {role.responsibilities.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {role.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
