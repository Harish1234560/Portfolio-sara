import { Heart, ArrowUp } from 'lucide-react';
import { profile } from '@/data/content';

export function Footer() {
  return (
    <footer className="border-t border-ivory-100/10 bg-plum-900 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8">
        <p className="inline-flex items-center gap-1.5 font-serif text-sm italic text-ivory-100/60">
          Designed & built with
          <Heart size={12} className="fill-rose-400 text-rose-400" />
          by {profile.name} — {new Date().getFullYear()}
        </p>
        <a
          href="#home"
          className="link-underline group inline-flex min-h-[44px] items-center gap-2 text-[11px] uppercase tracking-widest2 text-ivory-100/60 transition-colors hover:text-rose-300"
        >
          Back to top
          <ArrowUp size={13} className="transition-transform duration-500 group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}
