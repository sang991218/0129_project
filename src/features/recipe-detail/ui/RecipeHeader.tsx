// src/features/recipe-detail/ui/RecipeHeader.tsx
import { RecipeDetail } from '@/entities/recipe';
import { RatingStars } from '@/shared/ui/rating-stars';
import { Clock, Users, ChefHat } from 'lucide-react';
import Image from 'next/image';

interface RecipeHeaderProps {
  recipe: RecipeDetail;
}

export function RecipeHeader({ recipe }: RecipeHeaderProps) {
  const difficultyColors = {
    easy: 'text-green-400 bg-green-500/20',
    medium: 'text-yellow-400 bg-yellow-500/20',
    hard: 'text-red-400 bg-red-500/20',
  };

  const difficultyLabels = {
    easy: '쉬움',
    medium: '보통',
    hard: '어려움',
  };

  return (
    <div className="space-y-6">
      {/* Image */}
      {recipe.image_url && (
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-gray-900">
          <Image
            src={recipe.image_url}
            alt={recipe.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />
        </div>
      )}

      {/* Title and Description */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {recipe.name}
        </h1>
        {recipe.description && (
          <p className="text-lg text-gray-400 leading-relaxed">
            {recipe.description}
          </p>
        )}
      </div>

      {/* Rating */}
      {recipe.recipe_stats && recipe.recipe_stats.rating_count > 0 && (
        <div className="flex items-center gap-3">
          <RatingStars rating={recipe.recipe_stats.average_rating} size="lg" />
          <span className="text-gray-400">
            ({recipe.recipe_stats.rating_count}개 평가)
          </span>
        </div>
      )}

      {/* Meta Information */}
      <div className="flex flex-wrap gap-4">
        {recipe.cooking_time_minutes && (
          <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.05] rounded-lg">
            <Clock className="w-5 h-5 text-purple-400" />
            <span className="text-white">{recipe.cooking_time_minutes}분</span>
          </div>
        )}
        {recipe.servings && (
          <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.05] rounded-lg">
            <Users className="w-5 h-5 text-purple-400" />
            <span className="text-white">{recipe.servings}인분</span>
          </div>
        )}
        {recipe.difficulty && (
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
              difficultyColors[recipe.difficulty]
            }`}
          >
            <ChefHat className="w-5 h-5" />
            <span className="font-medium">
              {difficultyLabels[recipe.difficulty]}
            </span>
          </div>
        )}
      </div>

      {/* Tags */}
      {recipe.tags && recipe.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
