import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/60 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--pill-bg)] font-mono text-xs font-bold text-[var(--pill-text)]">
                {profileData.monogram}
              </span>
              <span className="font-display text-lg font-black tracking-tight text-[var(--text-primary)]">
                {profileData.name}
              </span>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              {profileData.currentRole} at {profileData.currentOrganization} • {profileData.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider">
            <a href="/#about" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              About
            </a>
            <a href="/#experience" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Experience
            </a>
            <a href="/#skills" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Skills
            </a>
            <a href="/#projects" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Projects
            </a>
            <a href="/#research" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Research
            </a>
            <a href="/#education" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Education
            </a>
            <a href="/#certifications" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Certifications
            </a>
            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFilename}
              className="text-[var(--accent-primary)] hover:underline"
            >
              Resume (PDF)
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-color)] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[var(--text-secondary)]">
            &copy; {currentYear} {profileData.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-full border border-[var(--border-color)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-full border border-[var(--border-color)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Send email"
              className="rounded-full border border-[var(--border-color)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
