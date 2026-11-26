import { Check, Globe, LayoutDashboard, Workflow, Wrench } from 'lucide-react';
import { Container, SectionHeading } from '../components';
import { services } from '../data';
import type { ServiceIconName } from '../types';

function renderServiceIcon(iconName: ServiceIconName) {
  switch (iconName) {
    case 'Globe':
      return <Globe className="h-5 w-5" aria-hidden="true" />;
    case 'LayoutDashboard':
      return <LayoutDashboard className="h-5 w-5" aria-hidden="true" />;
    case 'Workflow':
      return <Workflow className="h-5 w-5" aria-hidden="true" />;
    case 'Wrench':
      return <Wrench className="h-5 w-5" aria-hidden="true" />;
  }
}

/**
 * Seção de serviços oferecidos com descrição objetiva e lista de entregáveis.
 */
export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="scroll-mt-20 border-b border-border/70 bg-surface/40 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="servicos-heading"
          eyebrow="Serviços"
          title="Soluções digitais estruturadas para operar com eficiência."
          description="Atuação focada em entregas objetivas, código organizado e interfaces funcionais que atendem à rotina real de empresas e profissionais."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="flex min-w-0 flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 sm:p-6 lg:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-background text-accent">
                    {renderServiceIcon(service.iconName)}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold text-text">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {service.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-border/80 pt-5">
                {service.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2.5 text-xs text-muted sm:text-sm"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
