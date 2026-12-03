import { Boxes, CheckCircle2, Code2, Cpu, Layers, Shield } from 'lucide-react';
import { profileData } from '../../data/profile';
import { Reveal } from '../common/Reveal';

export function AboutSection() {
  const features = [
    {
      icon: Cpu,
      title: 'Generative AI & RAG',
      desc: 'Multimodal extraction with MedGemma, local LLM inference via Ollama, and grounded RAG pipelines with LangChain & ChromaDB.',
      iconBg: 'bg-sky-500/15 text-sky-400',
    },
    {
      icon: Code2,
      title: 'Python Backend',
      desc: 'Contract-driven REST APIs with FastAPI, Pydantic, SQLAlchemy, and Alembic migrations for reliable service architectures.',
      iconBg: 'bg-violet-500/15 text-violet-400',
    },
    {
      icon: Layers,
      title: 'Full-Stack Systems',
      desc: 'Interactive Next.js, React, and TypeScript interfaces paired with PostgreSQL, MongoDB, Azure SQL, and Docker.',
      iconBg: 'bg-emerald-500/15 text-emerald-400',
    },
    {
      icon: CheckCircle2,
      title: 'Quality Engineering',
      desc: 'AI-driven quality assurance, automated Pytest suites, regression testing, and LLM evaluation workflows.',
      iconBg: 'bg-cyan-500/15 text-cyan-400',
    },
    {
      icon: Shield,
      title: 'Cybersecurity & RBAC',
      desc: 'Vulnerability assessment, security testing support, role-based access control, and actionable findings documentation.',
      iconBg: 'bg-rose-500/15 text-rose-400',
    },
    {
      icon: Boxes,
      title: 'Cloud & Blockchain',
      desc: 'Microsoft Azure services, CI/CD pipelines, staging validation, and blockchain node & wallet synchronization monitoring.',
      iconBg: 'bg-amber-500/15 text-amber-400',
    },
  ];

  const miniStats = [
    { value: 'Dev5', label: 'Current Role' },
    { value: '2', label: 'AI Projects' },
    { value: 'IEEE', label: 'EDKCON 2024' },
    { value: '7.81', label: 'B.Tech CGPA' },
  ];

  return (
    <section
      id="about"
      className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-24 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            WHO I AM
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            About Me
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Software engineer building AI-powered applications, Python backends, and quality-driven systems.
          </p>
        </Reveal>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Bio Card (~42%) */}
          <Reveal className="lg:col-span-5">
            <div className="card-surface rounded-2xl border p-6 sm:p-7">
              <div className="flex items-center gap-3.5 border-b border-[var(--border-color)] pb-5">
                <img
                  src={profileData.portraitUrl}
                  alt={profileData.portraitAlt}
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-xl object-cover object-top ring-1 ring-[var(--accent-primary)]/40"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {profileData.name}
                  </h3>
                  <p className="font-mono text-xs text-[var(--accent-primary)]">
                    {profileData.currentRole} • {profileData.currentOrganization}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <p>{profileData.summary}</p>
                <p>
                  At <strong className="text-[var(--text-primary)]">366Pi Technologies</strong>, I
                  progressed from <span className="font-semibold text-[var(--accent-primary)]">Engineer Intern</span>{' '}
                  to <span className="font-semibold text-[var(--accent-primary)]">AI &amp; Data Apprentice</span> and
                  into my current full-time role as{' '}
                  <strong className="text-[var(--text-primary)]">Dev5 – Quality Engineering &amp; Cybersecurity</strong>.
                </p>
                <p>
                  My work spans local-LLM RAG assistants, multimodal medical document workflows, ORM migrations,
                  blockchain node monitoring, automated testing, and technical documentation.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-4 gap-2 border-t border-[var(--border-color)] pt-5 text-center">
                {miniStats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-base font-bold text-[var(--accent-primary)]">
                      {s.value}
                    </p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right 6 Feature Cards (3 rows x 2 cols) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delay={idx * 0.06}>
                  <div className="card-surface h-full rounded-2xl border p-5 hover:-translate-y-1 hover:border-[var(--accent-primary)]/50">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${feat.iconBg}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3.5 font-display text-base font-bold text-[var(--text-primary)]">
                      {feat.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {feat.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
