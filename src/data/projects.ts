import type { ProjectItem } from '../types';

export const projects: ProjectItem[] = [
  {
    id: 'oficina-mecanica',
    title: 'Oficina Vértice — Site Institucional Demonstrativo',
    category: 'Site Comercial',
    isDemo: true,
    statusLabel: 'Demo • Online',
    description:
      'Site institucional demonstrativo desenvolvido para uma oficina mecânica fictícia, estruturado para apresentar serviços automotivos, processo de atendimento em etapas e fluxo completo de solicitação de orçamento com envio simulado.',
    highlights: [
      'Catálogo de 6 serviços com pré-seleção direta no formulário',
      'Formulário de orçamento com validação, máscara de telefone e simulação local',
      'Navegação com seção ativa, FAQ interativo e acessibilidade completa',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    image: '/projects/oficina-mecanica.svg',
    imageAlt:
      'Mockup de interface dark do site institucional demonstrativo Oficina Vértice',
    visualType: 'automotive-workshop',
    demoUrl: 'https://oficinavertice.pages.dev/',
    repoUrl: 'https://github.com/Herbert-Neto/demo-oficina-vertice',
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
