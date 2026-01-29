// src/features/recipe-detail/ui/RatingSection.tsx
'use client';

import { useState } from 'react';
import { GlassCard } from '@/shared/ui/glass-card';
import { RatingStars } from '@/shared/ui/rating-stars';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useRatingMutation } from '../model/useRecipeDetail';
import { RecipeDetail } from '@/entities/recipe';

interface RatingSectionProps {
  recipe: RecipeDetail;
}

export function RatingSection({ recipe }: RatingSectionProps) {
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const mutation = useRatingMutation(recipe.id);

  const handleSubmit = () => {
    if (rating === 0) return;

    mutation.mutate(
      { rating, review_text: reviewText || undefined },
      {
        onSuccess: () => {
          setRating(0);
          setReviewText('');
        },
      }
    );
  };

  return (
    <GlassCard>
      <h2 className="text-2xl font-bold text-white mb-6">별점 및 후기</h2>

      {/* Submit Rating */}
      <div className="mb-8 p-6 bg-white/[0.05] rounded-xl">
        <p className="text-gray-300 mb-3">이 레시피를 평가해주세요</p>
        <RatingStars rating={rating} interactive onRate={setRating} size="lg" />

        {rating > 0 && (
          <div className="mt-4 space-y-3">
            <Textarea
              placeholder="후기를 남겨주세요 (선택사항)"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              className="bg-white/[0.05] border-white/10 text-white placeholder:text-gray-500"
              rows={3}
            />
            <Button
              onClick={handleSubmit}
              disabled={mutation.isPending}
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              {mutation.isPending ? '제출 중...' : '평가 제출'}
            </Button>
          </div>
        )}
      </div>

      {/* Display existing reviews */}
      {recipe.recipe_ratings && recipe.recipe_ratings.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">
            후기 ({recipe.recipe_ratings.length})
          </h3>
          {recipe.recipe_ratings.map((ratingItem) => (
            <div
              key={ratingItem.id}
              className="p-4 bg-white/[0.03] rounded-lg border border-white/5"
            >
              <div className="flex items-center justify-between mb-2">
                <RatingStars rating={ratingItem.rating} size="sm" />
                <span className="text-xs text-gray-500">
                  {new Date(ratingItem.created_at).toLocaleDateString('ko-KR')}
                </span>
              </div>
              {ratingItem.review_text && (
                <p className="text-gray-300 text-sm">{ratingItem.review_text}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </GlassCard>
  );
}
