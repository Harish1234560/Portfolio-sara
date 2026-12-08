import { useState, type FormEvent } from 'react';
import { Linkedin, Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile } from '@/data/content';
import { supabase } from '@/lib/supabase';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'unavailable';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>(supabase ? 'idle' : 'unavailable');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    if (!supabase) {
      setStatus('unavailable');
      return;
    }
    setStatus('sending');
    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert({ name: name.trim(), email: email.trim(), message: message.trim() });
      if (error) {
        setStatus('error');
        return;
      }
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  }

  const inputCls =
    'w-full border-0 border-b border-ivory-100/25 bg-transparent px-0 py-3 text-base text-ivory-100 placeholder:text-ivory-100/30 transition-colors duration-300 focus:border-rose-300 focus:outline-none focus:ring-0';

  const items = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'Connect with me', href: profile.socials.linkedin },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-plum-900 py-28 text-ivory-100 sm:py-36">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-rose-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          index="05"
          eyebrow="Contact"
          title={
            <>
              Let's build something{' '}
              <span className="italic text-rose-300">meaningful.</span>
            </>
          }
          intro="Whether it's an internship, a project idea, or just a conversation about technology — my inbox is always open, and I reply to every message."
        />

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="flex flex-col">
            {items.map((item, i) => (
              <Reveal key={item.label} delay={i * 100}>
                <a
                  href={item.href}
                  target={item.href.startsWith('https:') ? '_blank' : undefined}
                  rel={item.href.startsWith('https:') ? 'noreferrer' : undefined}
                  className="group flex items-center gap-5 border-t border-ivory-100/15 py-6 transition-colors duration-500 hover:border-rose-300/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-rose-300/40 text-rose-300 transition-all duration-500 group-hover:bg-rose-300 group-hover:text-plum-900">
                    <item.icon size={18} strokeWidth={1.6} />
                  </span>
                  <span className="transition-transform duration-500 group-hover:translate-x-1">
                    <span className="block text-[11px] uppercase tracking-widest2 text-ivory-100/50">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block break-all font-serif text-lg text-ivory-100">
                      {item.value}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
            <Reveal delay={320}>
              <p className="inline-flex items-center gap-2 border-t border-ivory-100/15 pt-6 text-xs text-ivory-100/50">
                <MapPin size={13} /> {profile.location}
              </p>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-medium uppercase tracking-widest2 text-ivory-100/55">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    className={inputCls}
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-medium uppercase tracking-widest2 text-ivory-100/55">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={inputCls}
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="text-[11px] font-medium uppercase tracking-widest2 text-ivory-100/55">
                  Message
                </span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, role, or idea..."
                  className={`${inputCls} resize-none`}
                />
              </label>

              <button
                type="submit"
                disabled={status === 'sending' || !supabase}
                className="btn-fill group inline-flex min-h-[48px] w-fit items-center justify-center gap-2.5 rounded-full bg-ivory-100 px-8 py-3.5 text-sm font-medium tracking-wide text-plum-900 transition-shadow duration-500 hover:shadow-lg hover:shadow-rose-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
                <Send
                  size={15}
                  className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <div aria-live="polite">
                {status === 'success' && (
                  <p className="flex items-center gap-2 text-sm text-rose-200">
                    <CheckCircle2 size={16} /> Thank you — your message is on its way. I'll reply soon.
                  </p>
                )}
                {status === 'error' && (
                  <p className="flex items-center gap-2 text-sm text-rose-300">
                    <AlertCircle size={16} /> Something went wrong sending your message. Please try again or email me directly.
                  </p>
                )}
                {status === 'unavailable' && (
                  <p className="flex items-center gap-2 text-sm text-rose-200">
                    <AlertCircle size={16} /> The contact form is not configured yet. Please email{' '}
                    <a className="underline underline-offset-2" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
