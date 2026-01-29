// src/shared/ui/stats-card/StatsCard.tsx
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface StatsCardProps {
  icon?: ReactNode;
  label: string;
  value: string | number;
  subtext?: string;
  className?: string;
}

export function StatsCard({ icon, label, value, subtext, className }: StatsCardProps) {
  return (
    <div
      className={cn(
        'bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-xl p-6',
        'hover:bg-white/[0.06] transition-all duration-300',
        className
      )}
    >
      {/* Icon */}
      {icon && (
        <div className="mb-3 text-purple-500">
          {icon}
        </div>
      )}

      {/* Label */}
      <p className="text-sm text-gray-400 mb-1">{label}</p>

      {/* Value */}
      <p className="text-3xl font-bold text-white mb-1">{value}</p>

      {/* Subtext */}
      {subtext && (
        <p className="text-xs text-gray-500">{subtext}</p>
      )}
    </div>
  );
}
