// src/entities/recipe/model/types.ts
// TypeScript type definitions for recipe domain entities

export interface Recipe {
  id: string;
  name: string;
  description?: string;
  ingredients: string[];
  instructions: string;
  cooking_time_minutes?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  servings?: number;
  image_url?: string;
  category?: string;
  tags?: string[];
  created_at: string;
  updated_at: string;
}

export interface RecipeRating {
  id: string;
  recipe_id: string;
  user_id?: string;
  rating: number; // 1-5
  review_text?: string;
  created_at: string;
  updated_at: string;
}

export interface RecipePhoto {
  id: string;
  recipe_id: string;
  user_id?: string;
  storage_path: string;
  public_url?: string;
  caption?: string;
  created_at: string;
}

export interface RecipeStats {
  recipe_id: string;
  rating_count: number;
  average_rating: number;
  photo_count: number;
}

export interface UserRecipe {
  id: string;
  recipe_id: string;
  user_id?: string;
  saved_at: string;
  cook_count: number;
}

export interface RecipeWithStats extends Recipe {
  recipe_stats?: RecipeStats;
}

export interface RecipeDetail extends Recipe {
  recipe_stats?: RecipeStats;
  recipe_ratings?: RecipeRating[];
  recipe_photos?: RecipePhoto[];
}

export interface CreateRatingInput {
  recipe_id: string;
  rating: number;
  review_text?: string;
}

export interface UploadPhotoInput {
  recipe_id: string;
  file: File;
  caption?: string;
}

export interface ImprovementSuggestion {
  recipe_id: string;
  suggestions: string;
}
