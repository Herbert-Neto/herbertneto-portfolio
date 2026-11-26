import type { ReactNode } from 'react';

export type BadgeVariant = 'default' | 'accent' | 'primary';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-surface-secondary/80 text-muted border-border',
  accent: 'bg-accent/10 text-accent border-accent/30',
  primary: 'bg-primary/15 text-accent border-primary/40',
};

/**
 * Rótulo técnico compacto utilizado para tags de tecnologia, categorias e status.
 */
export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium leading-snug ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
