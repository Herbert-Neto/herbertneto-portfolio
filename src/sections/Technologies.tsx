import { Code2, Database, GitBranch, Server } from 'lucide-react';
import { Badge, Container, SectionHeading } from '../components';
import { technologies, technologyCategories } from '../data';
import type { TechCategory } from '../types';

function renderCategoryIcon(category: TechCategory) {
  switch (category) {
    case 'frontend':
      return <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />;
    case 'backend':
      return <Server className="h-4 w-4 text-accent" aria-hidden="true" />;
    case 'database':
      return <Database className="h-4 w-4 text-accent" aria-hidden="true" />;
    case 'tools':
      return <GitBranch className="h-4 w-4 text-accent" aria-hidden="true" />;
  }
}

/**
 * Exibição categorizada da stack técnica confirmada.
 */
export function Technologies() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="tecnologias-heading"
      className="scroll-mt-20 border-b border-border/70 bg-surface/40 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="tecnologias-heading"
          eyebrow="Stack técnica"
          title="Tecnologias utilizadas nos projetos."
          description="Ferramentas consolidadas para construir interfaces claras, regras de negócio no servidor, bancos de dados estruturados e código versionado."
        />

        <div className="mt-12 space-y-10">
          {technologyCategories.map((categoryMeta) => {
            const categoryItems = technologies.filter(
              (tech) => tech.category === categoryMeta.id,
            );

            if (categoryItems.length === 0) {
              return null;
            }

            return (
              <div key={categoryMeta.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3">
                  <div className="flex items-center gap-2.5">
                    {renderCategoryIcon(categoryMeta.id)}
                    <h3 className="font-heading text-lg font-semibold text-text">
                      {categoryMeta.label}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {String(categoryItems.length).padStart(2, '0')}{' '}
                    {categoryItems.length === 1 ? 'tecnologia' : 'tecnologias'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {categoryItems.map((tech) => (
                    <article
                      key={tech.id}
                      className="min-w-0 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-heading text-base font-semibold text-text">
                          {tech.name}
                        </h4>
                        <Badge variant="default" className="shrink-0">
                          {tech.categoryLabel}
                        </Badge>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {tech.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
