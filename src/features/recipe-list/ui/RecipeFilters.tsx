// src/features/recipe-list/ui/RecipeFilters.tsx
'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RecipeFiltersProps {
  sort: string;
  category: string;
  difficulty: string;
  onSortChange: (sort: string) => void;
  onCategoryChange: (category: string) => void;
  onDifficultyChange: (difficulty: string) => void;
}

export function RecipeFilters({
  sort,
  category,
  difficulty,
  onSortChange,
  onCategoryChange,
  onDifficultyChange,
}: RecipeFiltersProps) {
  const sortOptions = [
    { value: 'created_at', label: '최신순' },
    { value: 'rating', label: '별점순' },
    { value: 'popular', label: '인기순' },
  ];

  const categoryOptions = [
    { value: '', label: '전체' },
    { value: 'breakfast', label: '아침' },
    { value: 'lunch', label: '점심' },
    { value: 'dinner', label: '저녁' },
  ];

  const difficultyOptions = [
    { value: '', label: '전체' },
    { value: 'easy', label: '쉬움' },
    { value: 'medium', label: '보통' },
    { value: 'hard', label: '어려움' },
  ];

  return (
    <div className="space-y-4">
      {/* Sort */}
      <div>
        <p className="text-sm text-gray-400 mb-2">정렬</p>
        <div className="flex flex-wrap gap-2">
          {sortOptions.map((option) => (
            <Button
              key={option.value}
              variant="outline"
              size="sm"
              onClick={() => onSortChange(option.value)}
              className={cn(
                'border-white/10 text-white hover:bg-white/10',
                sort === option.value && 'bg-purple-600 border-purple-600 hover:bg-purple-700'
              )}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <p className="text-sm text-gray-400 mb-2">카테고리</p>
        <div className="flex flex-wrap gap-2">
          {categoryOptions.map((option) => (
            <Button
              key={option.value}
              variant="outline"
              size="sm"
              onClick={() => onCategoryChange(option.value)}
              className={cn(
                'border-white/10 text-white hover:bg-white/10',
                category === option.value && 'bg-purple-600 border-purple-600 hover:bg-purple-700'
              )}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <p className="text-sm text-gray-400 mb-2">난이도</p>
        <div className="flex flex-wrap gap-2">
          {difficultyOptions.map((option) => (
            <Button
              key={option.value}
              variant="outline"
              size="sm"
              onClick={() => onDifficultyChange(option.value)}
              className={cn(
                'border-white/10 text-white hover:bg-white/10',
                difficulty === option.value && 'bg-purple-600 border-purple-600 hover:bg-purple-700'
              )}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
