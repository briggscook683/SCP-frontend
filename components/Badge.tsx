import { ReactNode } from 'react';

type BadgeProps = {
  children: ReactNode;
  variant?: 'default' | 'outline';
};

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const classes =
    variant === 'default'
      ? 'border-white/15 bg-white/8 text-gold'
      : 'bg-transparent text-slate border-slate/30';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold tracking-wide ${classes}`}
    >
      {children}
    </span>
  );
}
