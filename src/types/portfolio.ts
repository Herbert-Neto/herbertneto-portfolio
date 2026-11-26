export interface NavItem {
  label: string;
  href: string;
}

export type SocialPlatform = 'github' | 'linkedin' | 'instagram' | 'website';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  url: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  slogan: string;
  heroTitle: string;
  heroSubtitle: string;
  domain: string;
  url: string;
  locale: string;
  location: {
    city: string;
    state: string;
    stateCode: string;
    country: string;
    mode: string;
    display: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappDefaultMessage: string;
    email: string;
  };
  socials: SocialLink[];
  about: {
    headline: string;
    paragraphs: string[];
    pillars: AboutPillar[];
  };
}

export type ServiceIconName = 'Globe' | 'LayoutDashboard' | 'Workflow' | 'Wrench';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: ServiceIconName;
  deliverables: string[];
}

export type ProjectVisualType =
  | 'automotive-workshop'
  | 'scheduling-system'
  | 'inventory-management';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  isDemo: true;
  statusLabel: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  visualType: ProjectVisualType;
  demoUrl?: string;
  repoUrl?: string;
}

export type TechCategory = 'frontend' | 'backend' | 'database' | 'tools';

export interface TechnologyItem {
  id: string;
  name: string;
  category: TechCategory;
  categoryLabel: string;
  description: string;
}
