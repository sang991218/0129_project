// src/features/recipe-dashboard/model/useDashboardData.ts
'use client';

import { RecipeWithStats } from '@/entities/recipe';
import { useQuery } from '@tanstack/react-query';

interface RecommendedResponse {
  time: string;
  category: string;
  recipes: RecipeWithStats[];
  recommendation_text: string;
}

export function useBestRecipes() {
  return useQuery({
    queryKey: ['recipes', 'best'],
    queryFn: async () => {
      const response = await fetch('/api/recipes?sort=rating&limit=3');
      if (!response.ok) throw new Error('Failed to fetch best recipes');
      const data: RecipeWithStats[] = await response.json();
      return data.slice(0, 3); // Top 3
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useTodayRecommendation() {
  return useQuery({
    queryKey: ['recipes', 'recommended'],
    queryFn: async () => {
      const response = await fetch('/api/recipes/recommended');
      if (!response.ok) throw new Error('Failed to fetch recommendation');
      const data: RecommendedResponse = await response.json();
      return data;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useRecipeStats() {
  return useQuery({
    queryKey: ['recipes', 'stats'],
    queryFn: async () => {
      const response = await fetch('/api/recipes');
      if (!response.ok) throw new Error('Failed to fetch recipes');
      const data: RecipeWithStats[] = await response.json();

      // Calculate stats
      const totalRecipes = data.length;
      const totalRatings = data.reduce(
        (sum, recipe) => sum + (recipe.recipe_stats?.rating_count || 0),
        0
      );
      const totalPhotos = data.reduce(
        (sum, recipe) => sum + (recipe.recipe_stats?.photo_count || 0),
        0
      );
      const avgRating =
        data.reduce(
          (sum, recipe) => sum + (recipe.recipe_stats?.average_rating || 0),
          0
        ) / (totalRecipes || 1);

      return {
        totalRecipes,
        totalRatings,
        totalPhotos,
        avgRating,
      };
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
