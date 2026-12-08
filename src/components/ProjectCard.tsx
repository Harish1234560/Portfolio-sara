import { useRef, type PointerEvent } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/content';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const canTilt = useRef(false);
  const featured = Boolean(project.featured);

  const onEnter = (e: PointerEvent<HTMLDivElement>) => {
    canTilt.current =
      e.pointerType === 'mouse' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !canTilt.current) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.transition = 'transform 80ms linear';
    el.style.transform = `perspective(1100px) rotateX(${(-(y / r.height - 0.5) * 3).toFixed(2)}deg) rotateY(${((x / r.width - 0.5) * 3).toFixed(2)}deg)`;
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = 'transform 600ms cubic-bezier(0.22,1,0.36,1)';
    el.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`spotlight-card group h-full overflow-hidden rounded-[1.75rem] border border-plum-800/10 bg-ivory-50 transition-[box-shadow,border-color] duration-500 hover:border-rose-300/70 hover:shadow-2xl hover:shadow-rose-100 ${
        featured ? 'md:grid md:grid-cols-[1.25fr_1fr]' : 'flex flex-col'
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className={`h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] ${
            featured ? 'aspect-[16/10] md:aspect-auto md:min-h-[380px]' : 'aspect-[4/3]'
          }`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum-900/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory-50/90 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest2 text-plum-700 backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className={`flex flex-1 flex-col gap-5 ${featured ? 'p-8 sm:p-10' : 'p-7'}`}>
        <span className="font-serif text-sm italic text-rose-400">
          {String(index + 1).padStart(2, '0')}
          {featured && <span className="ml-3 text-[11px] uppercase not-italic tracking-widest2">Featured</span>}
        </span>
        <h3
          className={`flex items-start gap-2 font-serif leading-tight text-plum-900 transition-transform duration-500 group-hover:translate-x-1 ${
            featured ? 'text-3xl sm:text-4xl' : 'text-2xl'
          }`}
        >
          {project.title}
          <ArrowUpRight
            size={20}
            className="mt-1 shrink-0 text-rose-400 opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:opacity-100"
          />
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-plum-700/80">{project.description}</p>

        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-plum-700">
          {project.stack.map((tech) => (
            <li key={tech} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-rose-400" aria-hidden="true" />
              {tech}
            </li>
          ))}
        </ul>

        {(project.github || project.demo) && (
          <div className="flex items-center gap-5 border-t border-plum-800/10 pt-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-wide text-plum-700 transition-colors hover:text-rose-500"
                aria-label={`${project.title} source code on GitHub`}
              >
                <Github size={14} /> Source
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-wide text-plum-700 transition-colors hover:text-rose-500"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
      {projects.map((project, i) => (
        <div
          key={project.title}
          className={
            project.featured
              ? 'md:col-span-12'
              : `md:col-span-6 ${i % 2 === 1 ? 'md:mt-14' : ''}`
          }
        >
          <ProjectCard project={project} index={i} />
        </div>
      ))}
    </div>
  );
}
