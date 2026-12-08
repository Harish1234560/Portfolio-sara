import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

const base =
  'group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-[color,box-shadow,border-color] duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400';

const variants = {
  primary:
    'btn-fill bg-plum-800 text-ivory-100 hover:text-plum-900 hover:shadow-lg hover:shadow-rose-200/60 focus-visible:text-plum-900',
  secondary:
    'btn-fill border border-plum-800/25 text-plum-800 hover:text-plum-900 hover:border-rose-300 focus-visible:text-plum-900',
  ghost:
    'border border-ivory-100/40 text-ivory-100 hover:border-rose-200 hover:text-rose-100',
} as const;

type Common = {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  withArrow?: boolean;
};

const Arrow = () => (
  <ArrowUpRight
    size={17}
    strokeWidth={1.8}
    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
);

export function Button({
  children,
  variant = 'primary',
  className = '',
  withArrow = true,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {withArrow && <Arrow />}
    </button>
  );
}

export function LinkButton({
  children,
  variant = 'primary',
  className = '',
  withArrow = true,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {withArrow && <Arrow />}
    </a>
  );
}
