// src/shared/ui/recipe-card/RecipeCard.tsx
'use client';

import { RecipeWithStats } from '@/entities/recipe';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { RatingStars } from '../rating-stars';
import { Clock, Users } from 'lucide-react';

interface RecipeCardProps {
  recipe: RecipeWithStats;
  className?: string;
}

export function RecipeCard({ recipe, className }: RecipeCardProps) {
  const {
    id,
    name,
    description,
    image_url,
    cooking_time_minutes,
    servings,
    difficulty,
    recipe_stats,
  } = recipe;

  const difficultyColors = {
    easy: 'text-green-400',
    medium: 'text-yellow-400',
    hard: 'text-red-400',
  };

  const difficultyLabels = {
    easy: '쉬움',
    medium: '보통',
    hard: '어려움',
  };

  return (
    <Link href={`/recipes/${id}`}>
      <div
        className={cn(
          'group bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden',
          'hover:bg-white/[0.06] hover:border-purple-500/30 transition-all duration-300',
          'hover:shadow-lg hover:shadow-purple-500/10',
          className
        )}
      >
        {/* Image - 16:9 ratio */}
        <div className="relative aspect-video w-full overflow-hidden bg-gray-900">
          {image_url ? (
            <Image
              src={image_url}
              alt={name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-600">
              <span className="text-6xl">🍽️</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title */}
          <h3 className="text-xl font-semibold text-white mb-2 line-clamp-1 group-hover:text-purple-400 transition-colors">
            {name}
          </h3>

          {/* Description */}
          {description && (
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {description}
            </p>
          )}

          {/* Rating */}
          {recipe_stats && recipe_stats.rating_count > 0 && (
            <div className="mb-4">
              <RatingStars rating={recipe_stats.average_rating} size="sm" />
              <span className="text-xs text-gray-500 ml-2">
                ({recipe_stats.rating_count}개 평가)
              </span>
            </div>
          )}

          {/* Meta info */}
          <div className="flex items-center gap-4 text-sm text-gray-400">
            {cooking_time_minutes && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{cooking_time_minutes}분</span>
              </div>
            )}
            {servings && (
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{servings}인분</span>
              </div>
            )}
            {difficulty && (
              <span className={cn('font-medium', difficultyColors[difficulty])}>
                {difficultyLabels[difficulty]}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
