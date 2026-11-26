import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '../config/site';
import { navigationItems } from '../data';
import { Button } from './Button';
import { Container } from './Container';

/**
 * Cabeçalho fixo com identificação profissional, navegação por âncoras e menu mobile acessível.
 */
export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const whatsappUrl = getWhatsAppUrl();

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
        <a
          href="#topo"
          className="group flex min-w-0 items-center gap-3 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={closeMobileMenu}
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface font-mono text-xs font-semibold text-accent transition-colors group-hover:border-accent/50"
          >
            HN
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-heading text-sm font-semibold leading-tight text-text sm:text-base">
              {siteConfig.name}
            </span>
            <span className="truncate font-mono text-[11px] leading-tight text-muted">
              {siteConfig.role}
            </span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-secondary/60 hover:text-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <Button href="#contato" size="sm" className="whitespace-nowrap">
            Entrar em contato
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-text transition-colors hover:border-accent/50 hover:bg-surface-secondary lg:hidden"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {isMobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-surface lg:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-text transition-colors hover:bg-surface-secondary"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4">
              <Button href="#contato" onClick={closeMobileMenu} className="w-full">
                Entrar em contato
              </Button>
              {whatsappUrl ? (
                <Button
                  href={whatsappUrl}
                  external
                  variant="secondary"
                  onClick={closeMobileMenu}
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  Conversar no WhatsApp
                </Button>
              ) : null}
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
