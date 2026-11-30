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
    <section id="contact" className="py-20 sm:py-24" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            09 // Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Have an engineering challenge?{' '}
            <span className="text-[var(--accent-primary)]">Let&rsquo;s connect.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Card */}
          <div className="space-y-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                Direct Electronic Mail
              </p>
              <p className="mt-2 break-all font-mono text-sm font-bold text-[var(--text-primary)]">
                {profileData.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-4 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-[var(--border-color)] pt-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                Professional Profiles
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  LinkedIn Profile
                </a>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Github className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  GitHub (@{profileData.githubUsername})
                </a>
                <span className="inline-flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  {profileData.location}
                </span>
              </div>
            </div>
          </div>

          {/* Netlify Contact Form */}
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 lg:col-span-7"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Don&rsquo;t fill this out if you&rsquo;re human:
                <input {...register('botField')} tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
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
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1 text-xs text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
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
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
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
                className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {errors.subject && (
                <p id="contact-subject-error" role="alert" className="mt-1 text-xs text-red-500">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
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
                className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1 text-xs text-red-500">
                  {errors.message.message}
                </p>
              )}
            </div>

            {submitStatus === 'success' && (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              >
                Thank you! Your message has been submitted.
              </div>
            )}

            {submitStatus === 'error' && errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-800 dark:text-amber-300"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={submitStatus === 'submitting'}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
