// src/features/recipe-detail/ui/RecipeDetailView.tsx
'use client';

import { useState } from 'react';
import { useRecipeDetail } from '../model/useRecipeDetail';
import { RecipeHeader } from './RecipeHeader';
import { IngredientsList } from './IngredientsList';
import { InstructionsSteps } from './InstructionsSteps';
import { RatingSection } from './RatingSection';
import { PhotoGallery } from './PhotoGallery';
import { PhotoUploadModal } from './PhotoUploadModal';
import { ImprovementModal } from './ImprovementModal';
import { Button } from '@/components/ui/button';
import { Camera, Lightbulb, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { GlassCard } from '@/shared/ui/glass-card';

interface RecipeDetailViewProps {
  recipeId: string;
}

export function RecipeDetailView({ recipeId }: RecipeDetailViewProps) {
  const { data: recipe, isLoading, error } = useRecipeDetail(recipeId);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [improvementModalOpen, setImprovementModalOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-64 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <GlassCard className="text-center py-12">
          <p className="text-gray-400 text-lg mb-4">레시피를 찾을 수 없습니다</p>
          <Link href="/recipes">
            <Button variant="outline" className="border-white/10 text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4 mr-2" />
              레시피 목록으로
            </Button>
          </Link>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="space-y-8">
        {/* Back button */}
        <Link href="/recipes">
          <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-white/10">
            <ArrowLeft className="w-4 h-4 mr-2" />
            목록으로 돌아가기
          </Button>
        </Link>

        {/* Header */}
        <RecipeHeader recipe={recipe} />

        {/* Action buttons */}
        <div className="flex gap-4">
          <Button
            onClick={() => setPhotoModalOpen(true)}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            <Camera className="w-4 h-4 mr-2" />
            내가 만듦 🎉
          </Button>
          <Button
            onClick={() => setImprovementModalOpen(true)}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Lightbulb className="w-4 h-4 mr-2" />
            개선 제안 받기
          </Button>
        </div>

        {/* Ingredients */}
        <IngredientsList ingredients={recipe.ingredients} />

        {/* Instructions */}
        <InstructionsSteps instructions={recipe.instructions} />

        {/* Photo Gallery */}
        {recipe.recipe_photos && recipe.recipe_photos.length > 0 && (
          <PhotoGallery photos={recipe.recipe_photos} />
        )}

        {/* Rating Section */}
        <RatingSection recipe={recipe} />

        {/* Modals */}
        <PhotoUploadModal
          recipeId={recipeId}
          open={photoModalOpen}
          onOpenChange={setPhotoModalOpen}
        />
        <ImprovementModal
          recipeId={recipeId}
          open={improvementModalOpen}
          onOpenChange={setImprovementModalOpen}
        />
      </div>
    </div>
  );
}
