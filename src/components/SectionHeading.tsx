import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  index?: string;
  title: ReactNode;
  intro?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
};

export function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  align = 'left',
  tone = 'light',
}: SectionHeadingProps) {
  const dark = tone === 'dark';
  const alignCls = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  return (
    <div className={`flex flex-col gap-6 ${alignCls}`}>
      <Reveal>
        <span
          className={`inline-flex items-center gap-4 text-xs font-medium uppercase tracking-widest2 ${
            dark ? 'text-rose-300' : 'text-rose-500'
          }`}
        >
          {index && <span className="font-serif text-sm italic tracking-normal">{index}</span>}
          <span className={`h-px w-10 ${dark ? 'bg-rose-300/60' : 'bg-rose-300'}`} aria-hidden="true" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={90}>
        <h2
          className={`font-serif text-4xl font-light leading-[1.08] sm:text-5xl lg:text-[4rem] ${
            dark ? 'text-ivory-100' : 'text-plum-900'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={180}>
          <p
            className={`max-w-2xl text-base leading-relaxed ${
              dark ? 'text-ivory-100/70' : 'text-plum-700/80'
            } ${align === 'center' ? 'mx-auto' : ''}`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
