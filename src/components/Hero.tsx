import { Linkedin, MapPin, ArrowDown } from 'lucide-react';
import { profile } from '@/data/content';
import { LinkButton } from '@/components/Button';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-[-12%] h-[620px] w-[620px] rounded-full bg-gradient-to-br from-rose-100 via-lavender-100 to-transparent opacity-60 blur-3xl" />
        <div className="absolute inset-x-5 top-[72px] hidden h-px bg-plum-800/10 sm:inset-x-8 lg:block" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-72px)] max-w-6xl flex-col items-center justify-center gap-8 px-5 pb-24 pt-14 text-center sm:px-8 lg:pb-32 lg:pt-20">
        <div className="relative z-10 flex w-full flex-col items-center gap-8">
          <p
            className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-widest2 text-rose-600 animate-fade-up"
            style={{ animationDelay: '100ms' }}
          >
            <span className="h-px w-10 bg-rose-400" aria-hidden="true" />
            {profile.role}
            <span className="h-px w-10 bg-rose-400" aria-hidden="true" />
          </p>

          <h1 className="max-w-5xl font-serif text-[2.9rem] font-light leading-[1.02] tracking-tight text-plum-900 sm:text-7xl lg:text-[6rem]">
            <span className="block overflow-hidden pb-1">
              <span className="block animate-mask-up" style={{ animationDelay: '220ms' }}>
                Hello, I'm {profile.firstName}.
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                className="block animate-mask-up italic text-rose-500"
                style={{ animationDelay: '380ms' }}
              >
                {profile.tagline}
              </span>
            </span>
          </h1>

          <p
            className="max-w-3xl text-base leading-relaxed text-plum-700/85 sm:text-lg animate-fade-up"
            style={{ animationDelay: '560ms' }}
          >
            {profile.intro}
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: '700ms' }}
          >
            <LinkButton href="#projects">Explore My Work</LinkButton>
            <LinkButton href="#contact" variant="secondary">
              Let's Connect
            </LinkButton>
            <LinkButton href="/Sarashaik2.pdf" download variant="secondary">
              Download Resume
            </LinkButton>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 animate-fade-up"
            style={{ animationDelay: '820ms' }}
          >
            <span className="text-xs uppercase tracking-widest2 text-plum-700/50">Find me on</span>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-plum-800/15 text-plum-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-400 hover:bg-rose-100"
            >
              <Linkedin size={17} strokeWidth={1.8} />
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs text-plum-700/60">
              <MapPin size={13} /> {profile.location}
            </span>
          </div>
        </div>

      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-plum-700/50 transition-colors hover:text-rose-500 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-widest2">Scroll</span>
        <ArrowDown size={15} className="animate-scroll-hint" />
      </a>
    </section>
  );
}
