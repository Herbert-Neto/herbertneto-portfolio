import { Github, Globe, Linkedin } from 'lucide-react';
import type { SocialPlatform } from '../types';

export interface SocialIconProps {
  platform: SocialPlatform;
  className?: string;
}

/**
 * Ícone vetorial padronizado para plataformas sociais configuradas.
 */
export function SocialIcon({
  platform,
  className = 'h-4 w-4 shrink-0 text-accent',
}: SocialIconProps) {
  switch (platform) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}
