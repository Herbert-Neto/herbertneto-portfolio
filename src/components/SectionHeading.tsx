export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Cabeçalho padronizado de seção com eyebrow técnico, título principal e descrição opcional.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex min-w-0 max-w-full flex-col gap-3 ${alignmentClasses} ${className}`.trim()}>
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
        <span aria-hidden="true">// </span>
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-heading text-2xl font-bold leading-tight text-text sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
