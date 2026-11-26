import { useState, type ChangeEvent, type FormEvent } from 'react';
import { site } from '../data/site';

const SUBMIT_URL =
  'https://script.google.com/macros/s/AKfycbz33lMbx98CGnfxI1XzPCRKQl8KhFXDL_uS0KZsEDanyTTMTh9dJm9m4HksfOjQVbZxFQ/exec';

const MIN_FILL_MS = 2500;

type Status = 'idle' | 'sending' | 'success' | 'error';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  website: string;
}

const INITIAL: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  message: '',
  website: '',
};

const fieldClass =
  'w-full rounded-[var(--r-sm)] border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]';

const Contact = () => {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [mountedAt] = useState(() => Date.now());

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = (): string | null => {
    if (!form.firstName.trim()) return 'Please enter your first name.';
    if (!form.lastName.trim()) return 'Please enter your last name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return 'Please enter a valid email address.';
    if (form.message.trim().length < 10)
      return 'Please write a message of at least 10 characters.';
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    if (form.website || Date.now() - mountedAt < MIN_FILL_MS) {
      setStatus('success');
      setForm(INITIAL);
      return;
    }

    const problem = validate();
    if (problem) {
      setError(problem);
      setStatus('error');
      return;
    }

    setError(null);
    setStatus('sending');

    try {
      const res = await fetch(SUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      setStatus('success');
      setForm(INITIAL);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setError(
        "Sorry, your message didn't go through. Please email me directly instead."
      );
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="contact-h">
            Get in Touch.{' '}
            <span className="muted">
              Open to software engineering internships, graduate roles and project collaborations.
            </span>
          </h2>
        </div>

        <div className="grid items-start gap-y-10">
          {/* Direct contact details */}
          <div className="span-5 flex flex-col gap-4">
            <div className="rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="mb-1 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                Email
              </p>
              <a
                href={`mailto:${site.email}`}
                className="link text-base font-medium text-[var(--ink)]"
              >
                {site.email}
              </a>
            </div>

            <div className="rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="mb-1 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                Location
              </p>
              <p className="m-0 text-base font-medium text-[var(--ink)]">
                {site.location}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
              >
                <p className="mb-1 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                  LinkedIn
                </p>
                <p className="m-0 truncate text-sm font-medium text-[var(--ink)]">
                  /{site.linkedinLabel}
                </p>
              </a>

              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
              >
                <p className="mb-1 font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                  GitHub
                </p>
                <p className="m-0 truncate text-sm font-medium text-[var(--ink)]">
                  @{site.githubLabel}
                </p>
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="span-6 start-7 rounded-[var(--r-lg)] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div
                className="absolute -left-[9999px] h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="website">Leave this field empty</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
                  >
                    First name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    placeholder="Alex"
                    value={form.firstName}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
                  >
                    Last name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    placeholder="Perera"
                    value={form.lastName}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@company.example"
                  value={form.email}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about the role or project..."
                  value={form.message}
                  onChange={handleChange}
                  className={`${fieldClass} resize-y`}
                />
              </div>

              {status === 'error' && error && (
                <p
                  role="alert"
                  className="m-0 rounded-[var(--r-sm)] border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              {status === 'success' && (
                <p
                  role="status"
                  className="m-0 rounded-[var(--r-sm)] border border-emerald-600/40 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-800"
                >
                  Message sent. Thanks for reaching out — I&rsquo;ll reply shortly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn btn--primary w-full justify-center disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
