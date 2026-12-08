import { profile, aboutCards } from '@/data/content';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, ClipReveal } from '@/components/Reveal';

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div className="relative order-2 lg:order-1 lg:sticky lg:top-28">
            <ClipReveal>
              <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] shadow-lg shadow-rose-100">
                <img
                  src={profile.aboutImage}
                  alt="A workspace for building software projects"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-900/25 via-transparent to-transparent" />
              </div>
            </ClipReveal>
            <Reveal delay={250}>
              <div className="absolute -bottom-6 -right-3 border border-plum-800/10 bg-ivory-50 px-6 py-4 shadow-md shadow-rose-100 sm:-right-8">
                <p className="font-serif text-3xl italic text-rose-500">2023–2027</p>
                <p className="mt-1 text-[11px] uppercase tracking-widest2 text-plum-700/60">
                  B.Tech CSE
                </p>
              </div>
            </Reveal>
          </div>

          <div className="order-1 flex flex-col gap-12 lg:order-2">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title={
                <>
                  Curious by nature,{' '}
                  <span className="italic text-rose-500">an engineer by choice.</span>
                </>
              }
            />

            <div className="flex flex-col gap-6 text-base leading-relaxed text-plum-700/85">
              <Reveal delay={120}>
                <p className="font-serif text-xl font-light leading-relaxed text-plum-900 sm:text-2xl">
                  I'm {profile.name}, a B.Tech Computer Science and Engineering student at
                  KLM College for Women. I’m building a strong foundation in programming,
                  data structures, and problem-solving.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p>
                  I enjoy building efficient, user-friendly applications and learning new
                  technologies. My projects include a portfolio website, a student
                  management system, and a to-do list app.
                </p>
              </Reveal>
              <Reveal delay={280}>
                <p>
                  I’m eager to contribute to innovative projects, keep improving my skills,
                  and grow in a collaborative team environment.
                </p>
              </Reveal>
            </div>

            <dl className="grid grid-cols-1 border-t border-plum-800/10 sm:grid-cols-2">
              {aboutCards.map((card, i) => (
                <Reveal key={card.label} delay={i * 90}>
                  <div className="spotlight-card group h-full border-b border-plum-800/10 px-1 py-5 transition-colors duration-500 hover:bg-rose-100/30 sm:px-4 sm:odd:border-r">
                    <dt className="text-[11px] uppercase tracking-widest2 text-rose-500">
                      {card.label}
                    </dt>
                    <dd className="mt-2 font-serif text-lg text-plum-900 transition-transform duration-500 group-hover:translate-x-1">
                      {card.value}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
