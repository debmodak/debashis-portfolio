import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { profileData } from '../../data/profile';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter + backspace-delete loop (matching banti-j.netlify.app)
  useEffect(() => {
    const currentTitle = profileData.rotatingTitles[titleIndex] ?? '';
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      Boolean(window.matchMedia('(prefers-reduced-motion: reduce)')?.matches);

    if (prefersReducedMotion) {
      setCharCount(currentTitle.length);
      return;
    }

    let timeoutId: number;

    if (!isDeleting && charCount < currentTitle.length) {
      timeoutId = window.setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 65);
    } else if (!isDeleting && charCount === currentTitle.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && charCount > 0) {
      timeoutId = window.setTimeout(() => {
        setCharCount((c) => c - 1);
      }, 35);
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % profileData.rotatingTitles.length);
      }, 220);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charCount, isDeleting, titleIndex]);

  const typedTitle = (profileData.rotatingTitles[titleIndex] ?? '').slice(0, charCount);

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
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Content (order-2 on mobile so portrait leads) */}
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-7">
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

            {/* Typewriter + Backspace-Delete Rotating Headline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
              className="flex min-h-[2.25rem] items-center font-mono text-lg font-semibold tracking-tight text-[var(--accent-primary)] sm:min-h-[2.5rem] sm:text-2xl"
              aria-live="polite"
            >
              <span>{typedTitle}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-[var(--accent-primary)] sm:h-7"
              />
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

          {/* Right Editorial Portrait Composition (circular medallion style) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="order-1 flex flex-col items-center lg:order-2 lg:col-span-5 lg:items-end"
          >
            <div className="relative flex w-full max-w-[340px] flex-col items-center sm:max-w-[380px]">
              {/* Concentric circular medallion */}
              <div className="relative flex aspect-square w-full items-center justify-center p-5">
                {/* Soft ambient glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-gradient-to-br from-[var(--accent-primary)]/25 via-transparent to-[var(--accent-secondary)]/20 blur-xl"
                />
                {/* Outer dashed ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-dashed border-[var(--accent-primary)]/35"
                />
                {/* Inner solid ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-3 rounded-full border border-[var(--border-color)]"
                />

                {/* Circular portrait */}
                <div className="relative z-10 h-full w-full overflow-hidden rounded-full border-4 border-[var(--bg-card)] shadow-2xl ring-2 ring-[var(--accent-primary)]/40">
                  <img
                    src={profileData.portraitUrl}
                    alt={profileData.portraitAlt}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.04]"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Overlapping status pill bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
                className="relative z-20 -mt-7 flex w-[92%] items-center justify-between rounded-full border border-[var(--border-color)] bg-[var(--bg-card)]/95 px-5 py-3 font-mono text-xs shadow-lg backdrop-blur-sm"
              >
                <span className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                  Dev5 • {profileData.currentOrganization}
                </span>
                <span className="font-semibold text-[var(--accent-primary)]">
                  @{profileData.githubUsername}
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
