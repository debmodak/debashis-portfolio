import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { profileData } from '../../data/profile';
import { Reveal } from '../common/Reveal';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().min(3, 'Please enter a subject (at least 3 characters).'),
  message: z.string().trim().min(10, 'Please enter a message of at least 10 characters.'),
  botField: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', botField: '' },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    if (submitStatus === 'submitting') return;
    if (data.botField) return;

    setSubmitStatus('submitting');
    setErrorMessage(null);

    try {
      const encoded = new URLSearchParams({
        'form-name': 'contact',
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      }).toString();

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      });

      if (!response.ok) {
        throw new Error(`Submission returned HTTP ${response.status}`);
      }

      setSubmitStatus('success');
      reset();
    } catch {
      setSubmitStatus('error');
      setErrorMessage(
        'Form endpoint is available when deployed on Netlify. In local/offline mode, please use the direct email link.',
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-24 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            CONTACT ME
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Get In Touch
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Open to discussing software engineering, Generative AI, Python backend, and quality
            engineering opportunities.
          </p>
        </Reveal>

        {/* 2-Column Equal-Width Grid (matching banti-j.netlify.app) */}
        <Reveal delay={0.08} className="grid gap-8 lg:grid-cols-2">
          {/* Left: Let's Connect */}
          <div className="card-surface flex min-w-0 flex-col justify-between rounded-2xl border p-5 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Let&rsquo;s Connect
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Reach out directly via email or connect on GitHub and LinkedIn.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email Row + Copy Button */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]/70 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">Email</p>
                      <p className="truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                        {profileData.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-color)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* GitHub Row */}
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]/70 p-3.5 transition-colors hover:border-violet-400/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">GitHub</p>
                    <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      github.com/{profileData.githubUsername}
                    </p>
                  </div>
                </a>

                {/* LinkedIn Row */}
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]/70 p-3.5 transition-colors hover:border-blue-400/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">LinkedIn</p>
                    <p className="truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                      linkedin.com/in/debashis-modak-837461271
                    </p>
                  </div>
                </a>

                {/* Location Row */}
                <div className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]/70 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">Location</p>
                    <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {profileData.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 Stacked Full-Width CTA Buttons */}
            <div className="mt-6 space-y-2.5">
              <a
                href={`mailto:${profileData.email}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-[var(--accent-strong)] hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Direct Email
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                Connect on LinkedIn
              </a>
            </div>
          </div>

          {/* Right: Send a Message */}
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="card-surface flex min-w-0 flex-col justify-between rounded-2xl border p-5 sm:p-8"
          >
            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Send a Message
              </h3>

              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don&rsquo;t fill this out if you&rsquo;re human:
                  <input {...register('botField')} tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  {...register('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1 text-xs text-red-400">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  {...register('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1 text-xs text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  {...register('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Role opportunity, AI project, or collaboration"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1 text-xs text-red-400">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  {...register('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about your team, role, or engineering challenge..."
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1 text-xs text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitStatus === 'success' && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-400"
                >
                  Thank you! Your message has been submitted.
                </div>
              )}

              {submitStatus === 'error' && errorMessage && (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-300"
                >
                  {errorMessage}
                </div>
              )}
            </div>

            <div className="mt-5 space-y-2">
              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-[var(--accent-strong)] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
              <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
                Powered by Netlify Forms
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
