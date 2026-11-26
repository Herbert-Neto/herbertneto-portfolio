import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { getActiveSocials, getMailtoUrl, getWhatsAppUrl, siteConfig } from '../config/site';
import { navigationItems } from '../data';
import { Container } from './Container';
import { SocialIcon } from './SocialIcon';

/**
 * Rodapé institucional com identidade profissional, links rápidos e contatos ativos.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsAppUrl();
  const mailtoUrl = getMailtoUrl();
  const activeSocials = getActiveSocials();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-4 sm:col-span-2 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background font-mono text-xs font-semibold text-accent"
              >
                HN
              </span>
              <div className="min-w-0">
                <p className="font-heading text-base font-semibold text-text">
                  {siteConfig.name}
                </p>
                <p className="font-mono text-xs text-muted">{siteConfig.role}</p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.slogan}
            </p>

            <p className="inline-flex items-center gap-2 text-xs text-muted">
              <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{siteConfig.location.display}</span>
            </p>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-text">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-sm text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-text">
              Contato direto
            </h2>
            <ul className="mt-4 space-y-3">
              {whatsappUrl ? (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-2.5 text-sm text-muted transition-colors hover:text-text"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                  </a>
                </li>
              ) : null}

              {mailtoUrl ? (
                <li>
                  <a
                    href={mailtoUrl}
                    className="inline-flex min-h-[32px] max-w-full items-center gap-2.5 text-sm text-muted transition-colors hover:text-text"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span className="break-all sm:break-normal">{siteConfig.contact.email}</span>
                  </a>
                </li>
              ) : null}

              {activeSocials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-2.5 text-sm text-muted transition-colors hover:text-text"
                  >
                    <SocialIcon platform={social.id} />
                    <span>{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border/80 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="font-mono text-muted">{siteConfig.domain}</p>
        </div>
      </Container>
    </footer>
  );
}
