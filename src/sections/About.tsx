import { Mail, MapPin } from 'lucide-react';
import { Container, SectionHeading } from '../components';
import { getMailtoUrl, siteConfig } from '../config/site';

/**
 * Seção de apresentação profissional e pilares de engenharia.
 */
export function About() {
  const mailtoUrl = getMailtoUrl();

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="scroll-mt-20 border-b border-border/70 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="sobre-heading"
          eyebrow="Sobre mim"
          title={siteConfig.about.headline}
        />

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="space-y-4">
              {siteConfig.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-muted sm:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="min-w-0 rounded-xl border border-border bg-surface p-4 sm:p-5">
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Localização</span>
                </p>
                <p className="mt-2 text-sm font-medium text-text">
                  {siteConfig.location.city}, {siteConfig.location.stateCode} —{' '}
                  {siteConfig.location.country}
                </p>
                <p className="mt-0.5 text-xs text-muted">{siteConfig.location.mode}</p>
              </div>

              {mailtoUrl ? (
                <div className="min-w-0 rounded-xl border border-border bg-surface p-4 sm:p-5">
                  <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>E-mail direto</span>
                  </p>
                  <a
                    href={mailtoUrl}
                    className="mt-2 block break-words text-sm font-medium text-text transition-colors hover:text-accent"
                  >
                    {siteConfig.contact.email}
                  </a>
                  <p className="mt-0.5 text-xs text-muted">Contato para orçamentos e escopo</p>
                </div>
              ) : null}
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            {siteConfig.about.pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="min-w-0 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 sm:p-6"
              >
                <p className="font-mono text-xs font-semibold text-accent">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 font-heading text-lg font-semibold text-text">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
