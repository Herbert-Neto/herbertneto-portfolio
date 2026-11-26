import type { ProjectItem } from '../types';

export const projects: ProjectItem[] = [
  {
    id: 'oficina-mecanica',
    title: 'Site Demonstrativo — Oficina Mecânica',
    category: 'Site Comercial',
    isDemo: true,
    statusLabel: 'Demo • Em Desenvolvimento',
    description:
      'Vitrine digital demonstrativa projetada para oficinas mecânicas apresentarem serviços de manutenção preventiva e corretiva, diferenciais técnicos e solicitação rápida de orçamento via WhatsApp.',
    highlights: [
      'Catálogo de serviços automotivos por categoria',
      'Bloco de agendamento rápido com CTA direto',
      'Estrutura pensada para buscas locais e mobile',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5'],
    image: '/projects/oficina-mecanica.svg',
    imageAlt:
      'Mockup de interface dark do site demonstrativo para oficina mecânica',
    visualType: 'automotive-workshop',
    // Preencher apenas quando a demonstração ou repositório público estiver publicado
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'sistema-agendamento',
    title: 'Sistema Demonstrativo de Agendamento',
    category: 'Sistema Web',
    isDemo: true,
    statusLabel: 'Demo • Em Desenvolvimento',
    description:
      'Aplicação demonstrativa para gestão de horários e atendimentos, desenvolvida para reduzir conflitos de agenda, organizar filas diárias e acompanhar o status de cada reserva.',
    highlights: [
      'Visualização de grade horária e disponibilidade',
      'Controle de status (confirmado, pendente e concluído)',
      'Estrutura preparada para histórico de clientes',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    image: '/projects/sistema-agendamento.svg',
    imageAlt:
      'Mockup de interface do sistema demonstrativo de agendamento com calendário e fila de horários',
    visualType: 'scheduling-system',
    // Preencher apenas quando a demonstração ou repositório público estiver publicado
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'gestao-estoque',
    title: 'Sistema Demonstrativo de Gestão de Estoque',
    category: 'Sistema Operacional',
    isDemo: true,
    statusLabel: 'Demo • Em Desenvolvimento',
    description:
      'Painel demonstrativo para controle de inventário, registro de entradas e saídas, monitoramento de estoque mínimo e rastreabilidade de movimentações por produto.',
    highlights: [
      'Alertas visuais para itens abaixo do nível mínimo',
      'Registro histórico de entradas e saídas',
      'Busca rápida por SKU, categoria e fornecedor',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'SQL'],
    image: '/projects/gestao-estoque.svg',
    imageAlt:
      'Mockup de painel administrativo do sistema demonstrativo de gestão de estoque',
    visualType: 'inventory-management',
    // Preencher apenas quando a demonstração ou repositório público estiver publicado
    demoUrl: '',
    repoUrl: '',
  },
];
