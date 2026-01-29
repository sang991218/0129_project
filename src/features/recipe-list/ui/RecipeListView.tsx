// src/features/recipe-list/ui/RecipeListView.tsx
'use client';

import { useState } from 'react';
import { RecipeCard } from '@/shared/ui/recipe-card';
import { RecipeFilters } from './RecipeFilters';
import { useRecipeList } from '../model/useRecipeList';
import { GlassCard } from '@/shared/ui/glass-card';

export function RecipeListView() {
  const [sort, setSort] = useState('created_at');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');

  const { data: recipes, isLoading } = useRecipeList({ sort, category, difficulty });

  return (
    <div className="space-y-8">
      {/* Filters */}
      <GlassCard>
        <RecipeFilters
          sort={sort}
          category={category}
          difficulty={difficulty}
          onSortChange={setSort}
          onCategoryChange={setCategory}
          onDifficultyChange={setDifficulty}
        />
      </GlassCard>

      {/* Recipe Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-96 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      ) : recipes && recipes.length > 0 ? (
        <>
          <div className="flex items-center justify-between">
            <p className="text-gray-400">
              총 <span className="text-white font-semibold">{recipes.length}</span>개 레시피
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </>
      ) : (
        <GlassCard className="text-center py-12">
          <p className="text-gray-400 text-lg">레시피가 없습니다</p>
          <p className="text-gray-500 text-sm mt-2">다른 필터를 시도해보세요</p>
        </GlassCard>
      )}
    </div>
  );
}
