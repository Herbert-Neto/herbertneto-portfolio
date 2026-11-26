import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Badge, Button, Container, SectionHeading, SocialIcon } from '../components';
import { getActiveSocials, getMailtoUrl, getWhatsAppUrl, siteConfig } from '../config/site';

/**
 * Seção de conversão e canais diretos de contato.
 */
export function Contact() {
  const whatsappUrl = getWhatsAppUrl();
  const mailtoUrl = getMailtoUrl();
  const activeSocials = getActiveSocials();

  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="contato-heading"
          eyebrow="Contato"
          title="Vamos conversar sobre o seu próximo projeto?"
          description="Atendimento direto para entender sua necessidade, alinhar o escopo técnico e construir uma solução clara e confiável."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-border bg-surface p-5 sm:p-8 lg:col-span-7">
            <div>
              <Badge variant="accent">Atendimento direto</Badge>
              <h3 className="mt-4 font-heading text-2xl font-bold text-text sm:text-3xl">
                {siteConfig.slogan}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Se você precisa de um site profissional, um sistema web sob medida ou automação
                de processos, envie uma mensagem diretamente pelo WhatsApp ou e-mail com o contexto
                do que deseja resolver.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {whatsappUrl ? (
                <Button href={whatsappUrl} external size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Chamar no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Button>
              ) : null}

              {mailtoUrl ? (
                <Button
                  href={mailtoUrl}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>Enviar e-mail</span>
                </Button>
              ) : null}
            </div>
          </div>

          <div className="grid min-w-0 gap-4 lg:col-span-5">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 font-heading text-base font-semibold text-text">
                  {siteConfig.contact.whatsappDisplay}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Canal mais rápido para conversar sobre projetos e orçamentos
                </p>
              </a>
            ) : null}

            {mailtoUrl ? (
              <a
                href={mailtoUrl}
                className="group min-w-0 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>E-mail</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 break-words font-heading text-base font-semibold text-text">
                  {siteConfig.contact.email}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Para envio de briefings, propostas e documentos técnicos
                </p>
              </a>
            ) : null}

            <div className="min-w-0 rounded-xl border border-border bg-surface p-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Localização e atendimento</span>
              </span>
              <p className="mt-2 font-heading text-base font-semibold text-text">
                {siteConfig.location.city}, {siteConfig.location.state} —{' '}
                {siteConfig.location.country}
              </p>
              <p className="mt-0.5 text-xs text-muted">{siteConfig.location.display}</p>
            </div>

            {activeSocials.length > 0 ? (
              <div className="min-w-0 rounded-xl border border-border bg-surface p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Código e perfis
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {activeSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-sm font-medium text-text transition-colors hover:border-accent/50 hover:text-accent sm:w-auto sm:justify-start"
                    >
                      <span className="inline-flex items-center gap-2">
                        <SocialIcon platform={social.id} />
                        <span>{social.label}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
