'use client';

import { MessageCircle } from 'lucide-react';
import { Button } from './Button';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { trackWhatsAppClick } from '@/lib/analytics';

interface WhatsAppButtonProps {
  message?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'emergency';
  size?: 'sm' | 'md' | 'lg';
  source: string;
  children?: React.ReactNode;
  className?: string;
}

export function WhatsAppButton({
  message,
  variant = 'secondary',
  size = 'md',
  source,
  children,
  className,
}: WhatsAppButtonProps) {
  const handleClick = () => {
    trackWhatsAppClick(source);
  };

  return (
    <a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="inline-block"
    >
      <Button variant={variant} size={size} icon={MessageCircle} className={className}>
        {children || 'Scrivici su WhatsApp'}
      </Button>
    </a>
  );
}
