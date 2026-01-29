// src/features/recipe-list/model/useRecipeList.ts
'use client';

import { RecipeWithStats } from '@/entities/recipe';
import { useQuery } from '@tanstack/react-query';

interface UseRecipeListParams {
  sort?: string;
  category?: string;
  difficulty?: string;
}

export function useRecipeList(params: UseRecipeListParams = {}) {
  const { sort = 'created_at', category, difficulty } = params;

  return useQuery({
    queryKey: ['recipes', 'list', sort, category, difficulty],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      if (sort) searchParams.set('sort', sort);
      if (category) searchParams.set('category', category);
      if (difficulty) searchParams.set('difficulty', difficulty);

      const response = await fetch(`/api/recipes?${searchParams.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch recipes');

      const data: RecipeWithStats[] = await response.json();
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
