import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { certificationsData } from '../../data/certifications';
import { Reveal } from '../common/Reveal';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-24 sm:py-28"
      aria-labelledby="certifications-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>TRAINING &amp; CREDENTIALS</span>
          </div>
          <h2
            id="certifications-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Certifications &amp; Training
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {certificationsData.map((cert, idx) => {
            const badgeColors = [
              'bg-rose-500/15 text-rose-400',
              'bg-amber-500/15 text-amber-400',
            ];
            return (
            <Reveal key={cert.id} delay={idx * 0.08}>
              <article className="card-surface flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-7 hover:-translate-y-1 hover:border-[var(--accent-primary)]/50">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl font-mono text-xs font-bold ${badgeColors[idx % badgeColors.length]}`}>
                        TR
                      </span>
                      <span className="rounded-full border border-[var(--border-color)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        {cert.category}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Verified
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {cert.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-color)] pt-4">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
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
