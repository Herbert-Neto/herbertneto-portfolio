import type { TechCategory, TechnologyItem } from '../types';

export interface TechnologyCategoryMeta {
  id: TechCategory;
  label: string;
}

export const technologyCategories: TechnologyCategoryMeta[] = [
  { id: 'frontend', label: 'Front-end' },
  { id: 'backend', label: 'Back-end' },
  { id: 'database', label: 'Banco de Dados' },
  { id: 'tools', label: 'Versionamento & Fluxo' },
];

export const technologies: TechnologyItem[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    categoryLabel: 'Front-end',
    description: 'Linguagem base para interatividade, lógica de interface e APIs web.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    categoryLabel: 'Front-end',
    description: 'Tipagem estática para interfaces e serviços mais seguros e previsíveis.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    categoryLabel: 'Front-end',
    description: 'Construção de interfaces componentizadas, reativas e escaláveis.',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    categoryLabel: 'Front-end',
    description: 'Marcação semântica, acessibilidade estrutural e base para SEO.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    categoryLabel: 'Front-end',
    description: 'Estilização moderna com layouts flexíveis, grid e responsividade.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    categoryLabel: 'Front-end',
    description: 'Sistema utilitário para design consistente e desenvolvimento ágil.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    categoryLabel: 'Back-end',
    description: 'APIs, regras de negócio, integrações e serviços no servidor.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    categoryLabel: 'Back-end',
    description: 'Automações, scripts utilitários, processamento de dados e back-end.',
  },
  {
    id: 'sql',
    name: 'SQL (PostgreSQL / MySQL)',
    category: 'database',
    categoryLabel: 'Banco de Dados',
    description: 'Modelagem relacional, consultas estruturadas e integridade dos dados.',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    category: 'tools',
    categoryLabel: 'Versionamento & Fluxo',
    description: 'Controle de versão, organização de histórico e entrega contínua.',
  },
];
