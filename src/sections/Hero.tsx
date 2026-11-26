import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Terminal } from 'lucide-react';
import { Badge, Button, Container, SocialIcon } from '../components';
import { getActiveSocials, getWhatsAppUrl, siteConfig } from '../config/site';

const heroStackPreview = ['TypeScript', 'React', 'Node.js', 'Python', 'SQL'];

/**
 * Seção principal de abertura com posicionamento profissional, CTAs e resumo técnico.
 */
export function Hero() {
  const whatsappUrl = getWhatsAppUrl();
  const activeSocials = getActiveSocials();

  return (
    <section
      id="topo"
      aria-labelledby="hero-heading"
      className="relative border-b border-border/70 py-12 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <Badge variant="primary">
              <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {siteConfig.name} • {siteConfig.role}
              </span>
            </Badge>

            <h1
              id="hero-heading"
              className="mt-5 font-heading text-[1.875rem] font-bold leading-[1.15] tracking-tight text-text sm:mt-6 sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              {siteConfig.heroTitle}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.heroSubtitle}
            </p>

            <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-accent sm:text-sm">
              <span aria-hidden="true">&gt;</span>
              <span>{siteConfig.slogan}</span>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href="#projetos" size="lg" className="w-full sm:w-auto">
                <span>Ver projetos</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>

              {whatsappUrl ? (
                <Button href={whatsappUrl} external variant="secondary" size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>Conversar no WhatsApp</span>
                </Button>
              ) : null}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/70 pt-6 text-xs text-muted sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{siteConfig.location.display}</span>
              </span>

              {activeSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-accent"
                >
                  <SocialIcon platform={social.id} />
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <aside
              aria-label="Resumo técnico do desenvolvedor"
              className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-secondary/50 px-4 py-3">
                <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
                <span className="truncate font-mono text-xs text-muted">perfil-tecnico.ts</span>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Atuação principal
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-text">
                    Sites institucionais, sistemas web sob medida e automações integradas ao
                    fluxo real do negócio.
                  </p>
                </div>

                <div className="border-t border-border/70 pt-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Stack base
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {heroStackPreview.map((item) => (
                      <Badge key={item} variant="default">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border/70 pt-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Princípios de entrega
                  </p>
                  <ul className="mt-2 space-y-1.5 font-mono text-xs text-muted">
                    <li>01. Arquitetura limpa e código manutenível</li>
                    <li>02. Interfaces rápidas e responsivas</li>
                    <li>03. Comunicação clara do escopo à produção</li>
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background px-3.5 py-2.5 font-mono text-xs">
                  <span className="text-muted">Atendimento</span>
                  <span className="text-accent">{siteConfig.location.mode}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}
