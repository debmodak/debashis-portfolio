import { Award, ExternalLink } from 'lucide-react';
import { certificationsData } from '../../data/certifications';
import { Reveal } from '../common/Reveal';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-24"
      aria-labelledby="certifications-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            07 // Training &amp; Certifications
          </p>
          <h2
            id="certifications-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Verified{' '}
            <span className="text-[var(--accent-primary)]">training credentials.</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {certificationsData.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.08}>
              <article
                className="card-surface flex h-full flex-col justify-between rounded-3xl border p-7 hover:-translate-y-1"
              >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    {cert.category}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  {cert.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border-color)] pt-4">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  View Certificate
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
