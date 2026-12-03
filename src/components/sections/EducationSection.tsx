import { Award, Calendar, GraduationCap } from 'lucide-react';
import { educationData } from '../../data/education';
import { Reveal } from '../common/Reveal';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-color)] bg-[var(--bg-primary)] py-24 sm:py-28"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            ACADEMIC BACKGROUND
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Education
          </h2>
        </Reveal>

        <div className="space-y-5">
          {educationData.map((edu, idx) => {
            const Icon = edu.isPrimary ? GraduationCap : Award;
            const iconColors = [
              'bg-sky-500/15 text-sky-400',
              'bg-emerald-500/15 text-emerald-400',
              'bg-amber-500/15 text-amber-400',
            ];
            const iconStyle = iconColors[idx % iconColors.length];
            const [scoreMetric, scoreLabel] = edu.scoreLabel.includes(':')
              ? [edu.scoreLabel.split(':')[1].trim(), edu.scoreLabel.split(':')[0].trim()]
              : [edu.scoreLabel, 'Score'];

            return (
              <Reveal key={edu.degree} delay={idx * 0.08}>
                <article className="card-surface flex flex-col justify-between gap-5 rounded-2xl border p-6 sm:flex-row sm:items-center sm:p-7 hover:border-[var(--accent-primary)]/50">
                  <div className="flex items-start gap-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      {edu.isPrimary && (
                        <span className="mb-1.5 inline-block rounded-full bg-[var(--accent-tint)] px-3 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                          Primary Qualification
                        </span>
                      )}
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                        {edu.degree}
                      </h3>
                      {edu.specialization && (
                        <p className="mt-0.5 font-mono text-xs font-medium text-[var(--accent-primary)]">
                          {edu.specialization}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
                        <span>{edu.institutionOrBoard}</span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                          {edu.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Rounded-XL Score Box */}
                  <div className="flex shrink-0 flex-col items-start justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-5 py-3 text-left sm:items-center sm:text-center">
                    <span className="font-display text-xl font-bold text-[var(--accent-primary)]">
                      {scoreMetric}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {scoreLabel}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
