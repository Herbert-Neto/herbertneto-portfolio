import type { SiteConfig, SocialLink } from '../types';

export const siteConfig: SiteConfig = {
  name: 'Herbert Neto',
  role: 'Desenvolvedor de Software',
  slogan: 'Tecnologia aplicada a problemas reais.',
  heroTitle: 'Desenvolvimento de software com propósito.',
  heroSubtitle:
    'Desenvolvimento de sites, sistemas sob medida e soluções digitais com foco em clareza técnica, desempenho e resolução prática de problemas.',
  domain: 'herbertneto.pages.dev',
  url: 'https://herbertneto.pages.dev',
  locale: 'pt-BR',
  location: {
    city: 'Pelotas',
    state: 'Rio Grande do Sul',
    stateCode: 'RS',
    country: 'Brasil',
    mode: 'Presencial e Remoto',
    display: 'Pelotas, RS — Brasil • Atendimento remoto',
  },
  contact: {
    whatsappNumber: '5553984016795',
    whatsappDisplay: '+55 (53) 98401-6795',
    whatsappDefaultMessage:
      'Olá, Herbert! Vi seu portfólio e gostaria de conversar sobre um projeto.',
    email: 'herbertcunha74@gmail.com',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Herbert-Neto',
    },
    // Placeholder explícito: mantenha vazio enquanto não houver endereço real.
    // Links vazios não são renderizados como ativos na interface.
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '',
    },
  ],
  about: {
    headline:
      'Engenharia de software voltada à clareza, eficiência e resultado prático.',
    paragraphs: [
      'Sou Herbert Neto, desenvolvedor de software baseado em Pelotas (RS), com atuação voltada para a criação de sites profissionais, sistemas web e automações sob medida para negócios.',
      'Acredito que tecnologia precisa resolver problemas concretos do dia a dia — reduzindo retrabalho, organizando processos e tornando a presença digital mais clara para quem precisa contratar ou operar um serviço.',
      'Cada entrega prioriza estrutura limpa, código legível, responsividade real e manutenção sustentável, evitando complexidade desnecessária e garantindo que a solução funcione com confiabilidade em produção.',
    ],
    pillars: [
      {
        title: 'Código Limpo & Manutenível',
        description:
          'Arquitetura organizada, tipagem consistente e componentes bem definidos para facilitar a evolução do projeto.',
      },
      {
        title: 'Foco no Problema Real',
        description:
          'Decisões técnicas orientadas à necessidade do negócio e à experiência de quem usa o sistema no cotidiano.',
      },
      {
        title: 'Entrega Transparente',
        description:
          'Comunicação direta, escopo claro e acompanhamento próximo do planejamento à publicação.',
      },
    ],
  },
};

/**
 * Gera a URL oficial do WhatsApp a partir do número centralizado.
 * Retorna string vazia caso não haja número válido configurado.
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  if (!digits) {
    return '';
  }

  const message = (customMessage ?? siteConfig.contact.whatsappDefaultMessage).trim();
  if (!message) {
    return `https://wa.me/${digits}`;
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Gera o link mailto seguro quando um e-mail estiver configurado.
 */
export function getMailtoUrl(): string {
  const email = siteConfig.contact.email.trim();
  if (!email) {
    return '';
  }

  return `mailto:${email}`;
}

/**
 * Filtra apenas redes sociais com URL real preenchida.
 */
export function getActiveSocials(): SocialLink[] {
  return siteConfig.socials.filter((item) => item.url.trim().length > 0);
}
