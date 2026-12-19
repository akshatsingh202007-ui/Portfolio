import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SITE } from '../data/portfolio';

const CHANNELS = [
  {
    id: 'email',
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    description: 'Best for collaborations, questions, or direct messages.',
    icon: Mail,
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: `github.com/${SITE.githubHandle}`,
    href: SITE.github,
    description: 'Source code, repositories, and ongoing experiments.',
    icon: Github,
    external: true,
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    value: `codeforces.com/profile/${SITE.codeforcesHandle}`,
    href: SITE.codeforces,
    description: 'Rating 999 · 253 problems solved · 12 rated contests.',
    icon: Code2,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: `linkedin.com/${SITE.linkedinHandle}`,
    href: SITE.linkedin,
    description: 'Education, updates, and professional networking.',
    icon: Linkedin,
    external: true,
  },
];

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const el = document.createElement('textarea');
      el.value = SITE.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleMailDraft = (e: FormEvent) => {
    e.preventDefault();
    const composedSubject = subject.trim() || `Hello from ${senderName.trim() || 'your portfolio'}`;
    const composedBody = [
      senderName.trim() ? `Hi Akshat,\n\nI'm ${senderName.trim()}.` : 'Hi Akshat,',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');

    const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(
      composedSubject
    )}&body=${encodeURIComponent(composedBody)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-8 sm:pt-16">
      {/* Header */}
      <header className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400/85">
          05 / Contact
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Get in Touch
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
          Always open to discussing mathematics, competitive programming, interesting projects,
          or learning opportunities. Reach out through any verified channel below.
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="lg:col-span-7 space-y-4">
          {CHANNELS.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <Reveal key={channel.id} delay={idx * 0.05}>
                <div className="surface-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl p-5 sm:p-6">
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-blue-500/10 text-sky-300">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                        {channel.label}
                      </p>
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="mt-1 block truncate font-mono text-sm font-medium text-white transition-colors hover:text-sky-400"
                      >
                        {channel.value}
                      </a>
                      <p className="mt-1 text-xs text-slate-400">
                        {channel.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 pl-14 sm:pl-0">
                    {channel.id === 'email' && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-400/22 bg-[#070b14] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-sky-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-slate-400" />
                            Copy
                          </>
                        )}
                      </button>
                    )}

                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 rounded-md border border-sky-400/35 bg-blue-500/10 px-3 py-1.5 font-mono text-xs text-sky-300 transition-colors hover:border-sky-400/65 hover:text-white"
                    >
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={0.22}>
            <div className="flex items-center gap-2.5 px-2 pt-2 font-mono text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-sky-400/75" />
              <span>{SITE.location} · IST (UTC+5:30)</span>
            </div>
          </Reveal>
        </div>

        {/* Honest Mail Draft Composer */}
        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <form
              onSubmit={handleMailDraft}
              className="surface-card rounded-xl p-6 sm:p-7 space-y-4"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-400/85">
                  Compose Email
                </p>
                <h2 className="mt-1.5 font-display text-xl font-semibold text-white">
                  Draft a Quick Message
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Opens your default email client pre-addressed to{' '}
                  <span className="font-mono text-slate-300">{SITE.email}</span>.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-md border border-slate-400/20 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project, collaboration, or hello"
                  className="w-full rounded-md border border-slate-400/20 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your note here..."
                  className="w-full resize-y rounded-md border border-slate-400/20 bg-[#070b14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                <Send className="h-4 w-4" />
                Open in Email Client
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
