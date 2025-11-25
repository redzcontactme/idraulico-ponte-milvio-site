'use client';

import { Phone } from 'lucide-react';
import { Button } from './Button';
import { siteConfig } from '@/lib/config';
import { trackPhoneClick } from '@/lib/analytics';

interface PhoneButtonProps {
  variant?: 'primary' | 'secondary' | 'emergency';
  size?: 'sm' | 'md' | 'lg';
  source: string;
  children?: React.ReactNode;
  className?: string;
}

export function PhoneButton({
  variant = 'primary',
  size = 'md',
  source,
  children,
  className,
}: PhoneButtonProps) {
  const handleClick = () => {
    trackPhoneClick(source);
  };

  return (
    <a
      href={`tel:${siteConfig.phone}`}
      onClick={handleClick}
      className="inline-block"
    >
      <Button variant={variant} size={size} icon={Phone} className={className}>
        {children || `Chiama ${siteConfig.phoneDisplay}`}
      </Button>
    </a>
  );
}
