import type { ServiceItem } from '../types';

export const services: ServiceItem[] = [
  {
    id: 'websites',
    title: 'Desenvolvimento de sites',
    description:
      'Páginas institucionais, landing pages comerciais e vitrines digitais rápidas, responsivas e estruturadas para conversão e presença profissional.',
    iconName: 'Globe',
    deliverables: [
      'Layout responsivo mobile-first',
      'SEO técnico básico e Open Graph',
      'Performance e carregamento otimizado',
    ],
  },
  {
    id: 'systems',
    title: 'Desenvolvimento de sistemas',
    description:
      'Aplicações web sob medida para organizar operações internas, cadastros, agendamentos, estoque e fluxos de atendimento com clareza.',
    iconName: 'LayoutDashboard',
    deliverables: [
      'Painéis administrativos e fluxos operacionais',
      'Modelagem de dados estruturada em SQL',
      'Interfaces intuitivas para uso diário',
    ],
  },
  {
    id: 'automations',
    title: 'Automações e integrações',
    description:
      'Conexão entre sistemas, rotinas automatizadas e scripts que eliminam tarefas manuais repetitivas e reduzem falhas operacionais.',
    iconName: 'Workflow',
    deliverables: [
      'Integração entre APIs e serviços web',
      'Scripts e rotinas de processamento de dados',
      'Fluxos diretos para atendimento e WhatsApp',
    ],
  },
  {
    id: 'maintenance',
    title: 'Manutenção e evolução',
    description:
      'Correções, melhorias de desempenho, refatoração de código e implementação contínua de novas funcionalidades em projetos existentes.',
    iconName: 'Wrench',
    deliverables: [
      'Correção de bugs e ajustes de interface',
      'Refatoração e organização de código',
      'Evolução segura de funcionalidades',
    ],
  },
];
