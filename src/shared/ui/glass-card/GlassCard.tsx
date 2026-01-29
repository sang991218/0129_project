// src/shared/ui/glass-card/GlassCard.tsx
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        'bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-8',
        hover && 'hover:bg-white/[0.06] transition-all duration-300',
        className
      )}
    >
      {children}
    </div>
  );
}
