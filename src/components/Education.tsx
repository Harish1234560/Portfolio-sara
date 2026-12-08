import { GraduationCap, Award } from 'lucide-react';
import { education, achievements, certifications } from '@/data/content';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

export function Education() {
  return (
    <section id="education" className="relative bg-ivory-200/60 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Education & Achievements"
          title={
            <>
              A foundation built{' '}
              <span className="italic text-rose-500">one semester at a time.</span>
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <ul className="border-t border-plum-800/15">
              {education.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 120} className="border-b border-plum-800/15">
                  <div className="grid grid-cols-[6.5rem_1fr] gap-5 py-8 sm:grid-cols-[8rem_1fr]">
                    <p className="pt-1.5 text-xs uppercase leading-relaxed tracking-widest2 text-rose-500">
                      {item.period}
                    </p>
                    <div>
                      <h3 className="font-serif text-2xl leading-snug text-plum-900">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-plum-700">{item.place}</p>
                      {item.detail && (
                        <p className="mt-3 text-sm leading-relaxed text-plum-700/75">{item.detail}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={260}>
              <div className="mt-8 flex items-center gap-3">
                <GraduationCap size={18} className="text-rose-400" />
                <p className="font-serif text-sm italic text-plum-700/70">
                  Studying Computer Science and Engineering at KLM College for Women.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-plum-800/10 bg-plum-800/10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {achievements.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="bg-ivory-50">
                <article className="spotlight-card group h-full p-7 transition-colors duration-500 hover:bg-rose-100/30">
                  <Award
                    size={20}
                    strokeWidth={1.5}
                    className="text-champagne-500 transition-transform duration-500 group-hover:scale-110"
                  />
                  {item.period && (
                    <p className="mt-5 text-[11px] uppercase tracking-widest2 text-rose-500">
                      {item.period}
                    </p>
                  )}
                  <h3 className="mt-1.5 font-serif text-xl leading-snug text-plum-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-plum-700/75">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading
            eyebrow="Certifications"
            title={
              <>
                Learning beyond{' '}
                <span className="italic text-rose-500">the classroom.</span>
              </>
            }
          />
          <ul className="mt-10 border-t border-plum-800/15">
            {certifications.map((certification, i) => (
              <Reveal as="li" key={certification} delay={i * 80} className="border-b border-plum-800/15">
                <div className="group flex items-baseline gap-5 py-5 transition-colors duration-500 hover:bg-ivory-50/70">
                  <span className="font-serif text-sm italic text-rose-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-plum-800 transition-transform duration-500 group-hover:translate-x-1">
                    {certification}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
