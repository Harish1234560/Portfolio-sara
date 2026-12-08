import type { ComponentType } from 'react';
import {
  Code2,
  LayoutDashboard,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  type LucideProps,
} from 'lucide-react';
import { skillGroups } from '@/data/content';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

const icons: Record<string, ComponentType<LucideProps>> = {
  code: Code2,
  layout: LayoutDashboard,
  server: Server,
  database: Database,
  wrench: Wrench,
  brain: BrainCircuit,
};

export function Skills() {
  return (
    <section id="skills" className="relative bg-ivory-200/60 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title={
            <>
              The tools I reach for,{' '}
              <span className="italic text-rose-500">and the ideas behind them.</span>
            </>
          }
          intro="An honest snapshot of what I work with day to day — organized by what each layer of a project actually needs, not by percentages."
        />

        <div className="mt-16 border-t border-plum-800/15">
          {skillGroups.map((group, gi) => {
            const Icon = icons[group.icon] ?? Code2;
            return (
              <Reveal key={group.title} delay={(gi % 3) * 80}>
                <article className="spotlight-card group grid grid-cols-1 gap-6 border-b border-plum-800/15 px-1 py-9 transition-colors duration-500 hover:bg-ivory-50/70 sm:px-5 lg:grid-cols-[0.42fr_1fr] lg:gap-14">
                  <div className="flex items-start gap-5">
                    <span className="pt-1 font-serif text-sm italic text-rose-400">
                      {String(gi + 1).padStart(2, '0')}
                    </span>
                    <div className="flex flex-col gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-rose-300/60 text-rose-500 transition-all duration-500 group-hover:bg-rose-100 group-hover:-rotate-6">
                        <Icon size={19} strokeWidth={1.6} />
                      </span>
                      <h3 className="font-serif text-2xl text-plum-900 transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl">
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 gap-x-10 gap-y-1 sm:grid-cols-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-baseline justify-between gap-3 border-b border-plum-800/10 py-3"
                      >
                        <span className="text-sm font-medium text-plum-800">{skill.name}</span>
                        <span className="text-right font-serif text-xs italic text-plum-700/60">
                          {skill.note}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
