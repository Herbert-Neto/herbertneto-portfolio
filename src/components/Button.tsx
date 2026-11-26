import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type AnchorButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
    external?: never;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-text border border-primary hover:bg-primary/90 shadow-sm',
  secondary:
    'bg-surface-secondary text-text border border-border hover:border-accent/50 hover:bg-surface-secondary/80',
  ghost:
    'bg-transparent text-muted border border-transparent hover:text-text hover:bg-surface-secondary/60',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 py-1.5 text-xs gap-1.5',
  md: 'min-h-[44px] px-5 py-2.5 text-sm gap-2',
  lg: 'min-h-[48px] px-4 py-3 text-sm sm:px-6 sm:text-base gap-2 sm:gap-2.5',
};

const baseClasses =
  'inline-flex max-w-full items-center justify-center rounded-lg text-center font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50';

/**
 * Botão ou link estilizado com alvos de toque acessíveis e tokens semânticos do tema.
 */
export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', className = '' } = props;
  const composedClassName =
    `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();

  if (typeof props.href === 'string') {
    const {
      href,
      external = false,
      children: _children,
      variant: _variant,
      size: _size,
      className: _className,
      rel,
      target,
      ...anchorRest
    } = props;

    return (
      <a
        href={href}
        target={external ? '_blank' : target}
        rel={external ? (rel ?? 'noopener noreferrer') : rel}
        className={composedClassName}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const {
    href: _href,
    external: _external,
    children: _children,
    variant: _variant,
    size: _size,
    className: _className,
    type = 'button',
    ...buttonRest
  } = props;

  return (
    <button type={type} className={composedClassName} {...buttonRest}>
      {children}
    </button>
  );
}
