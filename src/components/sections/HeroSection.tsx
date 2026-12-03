import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ChevronDown,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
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

  const heroStats = [
    { value: 'Dev5', label: '366Pi Technologies' },
    { value: '2', label: 'Featured AI Apps' },
    { value: 'IEEE', label: 'EDKCON 2024 Paper' },
    { value: '7.81', label: 'B.Tech ECE CGPA' },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-primary)] pb-12 pt-28 sm:pb-16 sm:pt-32"
      aria-label="Hero introduction"
    >
      {/* Subtle 64x64 grid background */}
      <div aria-hidden="true" className="hero-grid-bg pointer-events-none absolute inset-0" />

      {/* Radial sky-blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-1/4 h-[520px] w-[520px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--accent-primary), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-7">
            {/* Top Pill Badge + Separate Location Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)]/90 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{profileData.supportingHeadline}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)]/70 px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                <MapPin className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
                {profileData.location}
              </span>
            </motion.div>

            {/* Name Heading */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: EASE }}
            >
              <h1 className="font-display text-[clamp(2.75rem,6vw,4.5rem)] font-bold leading-[1.03] tracking-tight text-[var(--text-primary)]">
                {profileData.name}
              </h1>
            </motion.div>

            {/* Typewriter Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
              className="flex min-h-[2.25rem] items-center font-mono text-lg font-semibold tracking-tight text-[var(--accent-primary)] sm:min-h-[2.5rem] sm:text-2xl"
              aria-live="polite"
            >
              <span>{typedTitle}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-[var(--accent-primary)] sm:h-7"
              />
            </motion.div>

            {/* Intro Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: EASE }}
              className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {profileData.intro}
            </motion.p>

            {/* CTAs (Explore Projects, Preview Resume, Contact — matching banti-j.netlify.app) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-strong)] hover:text-white"
              >
                Explore Projects
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <Eye className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                Preview Resume
              </button>

              <a
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-transparent px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                Contact
              </a>
            </motion.div>

            {/* 4-Column Stat Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: EASE }}
              className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/85 px-4 py-3 transition-colors hover:border-[var(--accent-primary)]/60"
                >
                  <p className="font-display text-xl font-bold text-[var(--accent-primary)]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Social Links (clean icon buttons matching banti-j.netlify.app) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (debmodak)"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/70 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/70 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email Debashis Modak"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/70 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Portrait Composition (tightly fitted, zero empty space above) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="order-1 flex flex-col items-center lg:order-2 lg:col-span-5 lg:items-end"
          >
            <div className="relative flex w-full max-w-[320px] flex-col items-center sm:max-w-[380px]">
              <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[370px] sm:w-[370px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full blur-2xl opacity-30"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 40%, var(--accent-primary), transparent 70%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-dashed border-[var(--accent-primary)]/35"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full border border-[var(--border-color)]"
                />

                <div className="relative z-10 h-[calc(100%-20px)] w-[calc(100%-20px)] overflow-hidden rounded-full border-4 border-[var(--bg-card)] shadow-2xl ring-2 ring-[var(--accent-primary)]/45">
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

              {/* Overlapping Status Bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
                className="relative z-20 -mt-7 flex w-[94%] items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/95 px-4 py-3 font-mono text-xs shadow-xl backdrop-blur-md"
              >
                <span className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  Dev5 • {profileData.currentOrganization}
                </span>
                <span className="font-semibold text-[var(--accent-primary)]">
                  @{profileData.githubUsername}
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll to explore */}
        <div className="mt-10 flex justify-center">
          <a
            href="/#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
