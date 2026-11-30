import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileText, Menu, Monitor, Moon, Sun, Terminal, X } from 'lucide-react';
import type { ThemeMode } from '../../types/portfolio';
import { profileData } from '../../data/profile';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  theme,
  onThemeChange,
  onOpenResume,
  onOpenTerminal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `/#${id}`);
    }
  };

  const cycleTheme = () => {
    const order: ThemeMode[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    onThemeChange(next);
  };

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-40 h-[84px] border-b border-[var(--border-color)]/70 bg-[var(--bg-primary)]/85 backdrop-blur-md transition-colors">
        {/* Subtle scroll progress bar */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 h-[2px] bg-[var(--accent-primary)] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>

          {/* Brand Monogram */}
          <Link
            to="/"
            onClick={() => handleNavClick('home')}
            className="inline-flex items-center gap-2.5 font-display text-lg font-black tracking-tight text-[var(--text-primary)]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--pill-bg)] font-mono text-xs font-bold text-[var(--pill-text)] ring-1 ring-[var(--accent-primary)]/40">
              {profileData.monogram}
            </span>
            <span className="hidden sm:inline">DEBASHIS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open developer terminal"
              title="Developer Terminal"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] sm:inline-flex"
            >
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={cycleTheme}
              aria-label={`Switch theme (current: ${theme})`}
              title={`Theme: ${theme}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-color)] px-3 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <ThemeIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline capitalize">{theme}</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--pill-text)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-b border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-4 shadow-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {[
                ...NAV_ITEMS,
                { id: 'education', label: 'Education' },
                { id: 'certifications', label: 'Certifications' },
              ].map((item) => {
                const isActive = location.pathname === '/' && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-xl px-3 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-primary)]/15 font-semibold text-[var(--accent-primary)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
