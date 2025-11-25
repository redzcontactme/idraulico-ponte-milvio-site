import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ children, className, hover = false, padding = 'md' }: CardProps) {
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        'bg-white rounded-lg border border-gray-200 shadow-sm',
        hover && 'transition-shadow duration-200 hover:shadow-lg',
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

interface IconCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function IconCard({ icon: Icon, title, description, className }: IconCardProps) {
  return (
    <Card hover className={cn('text-center', className)}>
      <div className="flex flex-col items-center space-y-4">
        <div className="p-4 bg-blue-50 rounded-full">
          <Icon className="h-8 w-8 text-[#003366]" />
        </div>
        <h3 className="text-xl font-bold text-[#003366]">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </Card>
  );
}
