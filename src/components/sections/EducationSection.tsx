import { Award, GraduationCap } from 'lucide-react';
import { educationData } from '../../data/education';
import { Reveal } from '../common/Reveal';

export function EducationSection() {
  const primary = educationData.find((e) => e.isPrimary);
  const secondary = educationData.filter((e) => !e.isPrimary);

  return (
    <section
      id="education"
      className="bg-[var(--bg-secondary)] py-20 sm:py-24"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            06 // Academic Background
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Education &amp;{' '}
            <span className="text-[var(--accent-primary)]">qualifications.</span>
          </h2>
        </Reveal>

        <div className="space-y-5">
          {/* Primary Qualification: B.Tech */}
          {primary && (
            <Reveal>
              <article className="card-surface flex flex-col justify-between gap-6 rounded-3xl border p-7 sm:flex-row sm:items-center sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-tint)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      Undergraduate Degree
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {primary.degree}
                      {primary.specialization ? ` — ${primary.specialization}` : ''}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--text-secondary)]">
                      {primary.institutionOrBoard}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                  <span className="rounded-full bg-[var(--pill-bg)] px-4 py-1.5 font-mono text-xs font-semibold text-[var(--pill-text)]">
                    {primary.duration}
                  </span>
                  <span className="font-mono text-sm font-bold text-[var(--accent-primary)]">
                    {primary.scoreLabel}
                  </span>
                </div>
              </article>
            </Reveal>
          )}

          {/* Compact Cards for Higher Secondary (WBCHSE) & Secondary (WBBSE) */}
          <div className="grid gap-5 md:grid-cols-2">
            {secondary.map((edu, idx) => (
              <Reveal key={edu.degree} delay={idx * 0.08}>
                <article className="card-surface flex h-full flex-col justify-between gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--accent-secondary)]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)]">
                        Board: {edu.institutionOrBoard}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                    <span className="rounded-full border border-[var(--border-color)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]">
                      {edu.duration}
                    </span>
                    <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                      {edu.scoreLabel}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
