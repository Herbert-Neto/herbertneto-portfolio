import { ArrowUpRight, Check, ExternalLink, Github, Info } from 'lucide-react';
import { Badge, Button, Container, SectionHeading } from '../components';
import { getWhatsAppUrl } from '../config/site';
import { projects } from '../data';

/**
 * Vitrine dos projetos demonstrativos com identificação explícita de status demonstrativo.
 */
export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-heading"
      className="scroll-mt-20 border-b border-border/70 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="projetos-heading"
          eyebrow="Projetos"
          title="Projetos demonstrativos de sistemas e interfaces."
          description="Soluções concebidas para ilustrar arquitetura web, clareza visual e organização operacional em cenários comerciais reais."
        />

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3.5 text-sm text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>
            <strong className="font-medium text-text">Transparência técnica:</strong> os itens
            abaixo são{' '}
            <strong className="font-medium text-accent">
              Projetos Demonstrativos de cenários fictícios
            </strong>
            , concebidos para demonstrar arquitetura, design de interface e resolução de fluxos
            práticos — com demonstrações interativas já publicadas e novos módulos em
            desenvolvimento.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-3">
          {projects.map((project) => {
            const demoUrl = project.demoUrl?.trim();
            const repoUrl = project.repoUrl?.trim();
            const hasExternalLinks = Boolean(demoUrl || repoUrl);
            const similarProjectUrl = getWhatsAppUrl(
              `Olá, Herbert! Vi o ${project.title} no seu portfólio e gostaria de conversar sobre um projeto semelhante.`,
            );

            return (
              <article
                key={project.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/40"
              >
                <div className="aspect-[5/3] w-full overflow-hidden border-b border-border bg-background">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={800}
                    height={480}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-start">
                    <Badge variant="accent">{project.statusLabel}</Badge>
                    <Badge variant="default">{project.category}</Badge>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-semibold text-text">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center gap-2.5 border-t border-border/80 pt-4">
                      {demoUrl ? (
                        <Button
                          href={demoUrl}
                          external
                          size="sm"
                          aria-label={`Ver demonstração online de ${project.title}`}
                          className="w-full sm:w-auto"
                        >
                          <span>Ver demonstração</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </Button>
                      ) : null}

                      {repoUrl ? (
                        <Button
                          href={repoUrl}
                          external
                          variant="secondary"
                          size="sm"
                          aria-label={`Ver repositório no GitHub de ${project.title}`}
                          className="w-full sm:w-auto"
                        >
                          <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Código</span>
                        </Button>
                      ) : null}

                      {!hasExternalLinks && similarProjectUrl ? (
                        <Button
                          href={similarProjectUrl}
                          external
                          variant="secondary"
                          size="sm"
                          className="w-full justify-between"
                        >
                          <span>Solicitar projeto semelhante</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
