import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
        404 // Route Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base text-[var(--text-secondary)]">
        The page you requested could not be found. Return to the portfolio home page to explore
        experience, projects, and research.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 font-mono text-xs font-semibold text-white transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  );
}
