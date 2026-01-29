// src/features/recipe-dashboard/ui/BestRecipesCard.tsx
'use client';

import { GlassCard } from '@/shared/ui/glass-card';
import { RatingStars } from '@/shared/ui/rating-stars';
import { Trophy } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useBestRecipes } from '../model/useDashboardData';

export function BestRecipesCard() {
  const { data: recipes, isLoading } = useBestRecipes();

  return (
    <GlassCard className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-yellow-500/20 rounded-xl">
          <Trophy className="w-6 h-6 text-yellow-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">Best 레시피</h2>
      </div>

      {isLoading ? (
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-400">로딩 중...</p>
        </div>
      ) : recipes && recipes.length > 0 ? (
        <div className="space-y-4 flex-grow">
          {recipes.map((recipe, index) => (
            <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
              <div className="bg-white/[0.05] hover:bg-white/[0.08] rounded-lg p-3 transition-all duration-300 group">
                <div className="flex gap-3">
                  {/* Rank badge */}
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center font-bold text-white">
                    {index + 1}
                  </div>

                  {/* Image */}
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-900 flex-shrink-0">
                    {recipe.image_url ? (
                      <Image
                        src={recipe.image_url}
                        alt={recipe.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">
                        🍽️
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-grow min-w-0">
                    <h3 className="text-white font-semibold truncate group-hover:text-purple-400 transition-colors">
                      {recipe.name}
                    </h3>
                    <RatingStars
                      rating={recipe.recipe_stats?.average_rating || 0}
                      size="sm"
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-400">아직 레시피가 없습니다</p>
        </div>
      )}

      <Link
        href="/recipes"
        className="mt-4 text-sm text-purple-400 hover:text-purple-300 transition-colors text-center block"
      >
        모든 레시피 보기 →
      </Link>
    </GlassCard>
  );
}
