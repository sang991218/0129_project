// src/shared/ui/rating-stars/RatingStars.tsx
'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';

interface RatingStarsProps {
  rating: number; // 0-5
  interactive?: boolean;
  onRate?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function RatingStars({
  rating,
  interactive = false,
  onRate,
  size = 'md',
  className,
}: RatingStarsProps) {
  const [hoverRating, setHoverRating] = useState(0);

  const displayRating = interactive && hoverRating > 0 ? hoverRating : rating;

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  const handleClick = (star: number) => {
    if (interactive && onRate) {
      onRate(star);
    }
  };

  const handleMouseEnter = (star: number) => {
    if (interactive) {
      setHoverRating(star);
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0);
    }
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => handleClick(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
          className={cn(
            sizeClasses[size],
            interactive && 'cursor-pointer hover:scale-110 transition-transform',
            !interactive && 'cursor-default'
          )}
          aria-label={`Rate ${star} stars`}
        >
          <span
            className={cn(
              star <= displayRating ? 'text-purple-500' : 'text-gray-600'
            )}
          >
            ⭐
          </span>
        </button>
      ))}
      {!interactive && rating > 0 && (
        <span className="ml-2 text-sm text-gray-400">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
