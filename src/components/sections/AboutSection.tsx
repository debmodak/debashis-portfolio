import { ArrowRight, Code2, Cpu, Shield } from 'lucide-react';
import { profileData } from '../../data/profile';
import { Reveal } from '../common/Reveal';

export function AboutSection() {
  const pillars = [
    {
      icon: Cpu,
      title: 'Generative AI & RAG',
      desc: 'Multimodal document extraction with MedGemma, local LLM inference via Ollama, and grounded RAG pipelines with LangChain and ChromaDB.',
      accent: 'from-[#0d9488] to-[#0f766e]',
    },
    {
      icon: Code2,
      title: 'Python Backend & Full Stack',
      desc: 'REST APIs with FastAPI, Pydantic, SQLAlchemy, and Alembic paired with TypeScript, React, and Next.js interfaces.',
      accent: 'from-[#14213d] to-[#1e3a5f]',
    },
    {
      icon: Shield,
      title: 'Quality Engineering & Security',
      desc: 'AI-driven QA, automated Pytest suites, LLM evaluation, RBAC, vulnerability assessment, and security testing support.',
      accent: 'from-[#d97706] to-[#b45309]',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            01 // About
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Engineering intelligent systems with{' '}
            <span className="text-[var(--accent-primary)]">reliability &amp; discipline.</span>
          </h2>
        </Reveal>

        {/* Editorial Bento Capability Cards */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[2rem] bg-gradient-to-br ${pillar.accent} p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-white/85">
                        0{idx + 1} • Capability
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                        <Icon className="h-4 w-4 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/90">{pillar.desc}</p>
                  </div>
                  <a
                    href="/#projects"
                    className="mt-8 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:underline"
                  >
                    Inspect related work
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Structured Bento Snapshot + Narrative */}
        <Reveal delay={0.12} className="grid gap-8 lg:grid-cols-12">
          <div className="card-surface rounded-3xl border p-7 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              Profile Snapshot // {profileData.location}
            </p>
            <dl className="mt-5 space-y-3.5 text-sm">
              <div className="flex justify-between gap-4 border-b border-[var(--border-color)] pb-2.5">
                <dt className="font-mono text-xs text-[var(--text-secondary)]">Current Role</dt>
                <dd className="text-right font-semibold text-[var(--text-primary)]">
                  {profileData.currentRole}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[var(--border-color)] pb-2.5">
                <dt className="font-mono text-xs text-[var(--text-secondary)]">Organization</dt>
                <dd className="text-right font-semibold text-[var(--text-primary)]">
                  {profileData.currentOrganization}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[var(--border-color)] pb-2.5">
                <dt className="font-mono text-xs text-[var(--text-secondary)]">Core Stack</dt>
                <dd className="text-right font-semibold text-[var(--text-primary)]">
                  Python, FastAPI, Next.js, TypeScript
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[var(--border-color)] pb-2.5">
                <dt className="font-mono text-xs text-[var(--text-secondary)]">AI &amp; Data</dt>
                <dd className="text-right font-semibold text-[var(--text-primary)]">
                  RAG, LangChain, Ollama, MedGemma
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-mono text-xs text-[var(--text-secondary)]">Education</dt>
                <dd className="text-right font-semibold text-[var(--text-primary)]">
                  B.Tech ECE (CGPA 7.81/10)
                </dd>
              </div>
            </dl>
          </div>

          <div className="card-surface flex flex-col justify-between rounded-3xl border p-7 lg:col-span-7">
            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Engineering Background &amp; Progression
              </h3>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {profileData.summary}
              </p>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                At <strong className="text-[var(--text-primary)]">366Pi Technologies</strong>, I
                progressed from <strong className="text-[var(--text-primary)]">Engineer Intern</strong>{' '}
                to <strong className="text-[var(--text-primary)]">AI &amp; Data Apprentice</strong> and
                into my current full-time role as{' '}
                <strong className="text-[var(--text-primary)]">
                  Dev5 – Quality Engineering &amp; Cybersecurity
                </strong>
                , combining hands-on AI application development, ORM migrations, staging validation,
                and blockchain node monitoring with automated testing and security testing support.
              </p>
            </div>
            <div className="mt-6">
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] hover:underline"
              >
                Initiate a technical conversation
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
