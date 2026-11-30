import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { profileData } from '../../data/profile';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % profileData.rotatingTitles.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36"
      aria-label="Hero introduction"
    >
      {/* Subtle radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: 'var(--hero-glow)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Content */}
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                {profileData.supportingHeadline}
              </p>
              <h1 className="font-display text-[clamp(2.85rem,6.5vw,5.25rem)] font-bold uppercase leading-[0.94] tracking-tight">
                <span className="block text-[var(--text-primary)]">Debashis</span>
                <span className="block text-[var(--accent-primary)]">Modak</span>
              </h1>
            </motion.div>

            {/* Current Role Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2 shadow-xs"
            >
              <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                {profileData.currentRole}
              </span>
              <span className="text-[var(--text-secondary)]" aria-hidden="true">
                •
              </span>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {profileData.currentOrganization}
              </span>
            </motion.div>

            {/* Animated Focus Area */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
              className="flex flex-wrap items-center gap-2 text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
            >
              <span className="text-[var(--text-secondary)]">Focus:</span>
              <div className="relative h-8 min-w-[260px] overflow-hidden sm:min-w-[350px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={profileData.rotatingTitles[titleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className="absolute inset-0 flex items-center text-[var(--accent-primary)]"
                  >
                    {profileData.rotatingTitles[titleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
              className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {profileData.intro}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]"
              >
                Explore Projects
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profileData.resumeUrl}
                download={profileData.resumeFilename}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-6 py-3 text-sm font-semibold text-[var(--pill-text)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-primary)] hover:text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <Eye className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                View CV
              </button>

              <a
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social Links & Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (debmodak)"
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                github.com/debmodak
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email Debashis Modak"
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {profileData.email}
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                {profileData.location}
              </span>
            </motion.div>
          </div>

          {/* Right Layered Editorial Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="flex flex-col items-center lg:col-span-5 lg:items-end"
          >
            <div className="relative w-full max-w-[360px] p-4">
              {/* Thin decorative orbital ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-[var(--accent-primary)]/30"
              />
              {/* Soft teal/indigo layered backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-4 -rotate-3 rounded-[2.5rem] bg-gradient-to-br from-[var(--accent-primary)]/20 via-[var(--bg-secondary)] to-[var(--accent-secondary)]/15"
              />

              {/* Masked Arch Portrait Frame */}
              <div className="relative overflow-hidden rounded-t-[9rem] rounded-b-[2.5rem] border border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl">
                <img
                  src={profileData.portraitUrl}
                  alt={profileData.portraitAlt}
                  width={400}
                  height={400}
                  className="aspect-square w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  loading="eager"
                />
                <div className="flex items-center justify-between border-t border-[var(--border-color)] bg-[var(--bg-card)]/95 px-5 py-3.5 backdrop-blur-sm">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                      {profileData.currentOrganization}
                    </p>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {profileData.headline}
                    </p>
                  </div>
                  <span className="rounded-full bg-[var(--accent-tint)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                    {profileData.location}
                  </span>
                </div>
              </div>

              {/* Floating minimal technical pill */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
                className="absolute -left-2 bottom-20 hidden items-center gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]/95 px-3.5 py-2 shadow-lg backdrop-blur-sm sm:flex"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                  GenAI • FastAPI • QA
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Factual Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          className="mt-14 grid gap-4 sm:grid-cols-3"
        >
          {profileData.highlights.map((item) => (
            <div
              key={item.label}
              className="card-surface rounded-2xl border px-5 py-4 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/60"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                {item.label}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
