import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-secondary)] pb-8 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Column 1: Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary)] font-mono text-xs font-bold text-slate-950">
                {profileData.monogram}
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
                {profileData.name}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              {profileData.currentRole} at {profileData.currentOrganization} • {profileData.location}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              QUICK LINKS
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm"
            >
              <a href="/#about" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                About
              </a>
              <a href="/#skills" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                Skills
              </a>
              <a href="/#experience" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                Experience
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
                className="font-medium text-[var(--accent-primary)] hover:underline"
              >
                Resume (PDF)
              </a>
            </nav>
          </div>

          {/* Column 3: Connect */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              CONNECT
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Send email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-color)] pt-6 sm:flex-row">
          <p className="font-mono text-xs text-[var(--text-muted)]">
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
