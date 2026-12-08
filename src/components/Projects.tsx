import { useState } from 'react';
import { projects, projectCategories } from '@/data/content';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { ProjectsGrid } from '@/components/ProjectCard';

export function Projects() {
  const [category, setCategory] = useState('All');
  const filtered =
    category === 'All' ? projects : projects.filter((p) => p.category === category);

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title={
            <>
              Ideas, shipped.{' '}
              <span className="italic text-rose-500">Then sharpened.</span>
            </>
          }
          intro="A selection of projects built with the tools and technologies listed on my resume."
        />

        <Reveal delay={150}>
          <div
            className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-b border-plum-800/10"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectCategories.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setCategory(cat)}
                  className={`relative min-h-[44px] pb-3 text-sm font-medium tracking-wide transition-colors duration-300 ${
                    selected ? 'text-plum-900' : 'text-plum-700/60 hover:text-rose-600'
                  }`}
                >
                  {cat}
                  <span
                    className={`absolute inset-x-0 -bottom-px h-px origin-left bg-rose-500 transition-transform duration-500 ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        <div key={category} className="animate-fade-up">
          <ProjectsGrid projects={filtered} />
        </div>
      </div>
    </section>
  );
}
