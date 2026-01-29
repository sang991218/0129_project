// src/features/recipe-detail/model/useRecipeDetail.ts
'use client';

import { RecipeDetail } from '@/entities/recipe';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';

export function useRecipeDetail(recipeId: string) {
  return useQuery({
    queryKey: ['recipes', recipeId],
    queryFn: async () => {
      const response = await fetch(`/api/recipes/${recipeId}`);
      if (!response.ok) throw new Error('Failed to fetch recipe');
      const data: RecipeDetail = await response.json();
      return data;
    },
    enabled: !!recipeId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useRatingMutation(recipeId: string) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: { rating: number; review_text?: string }) => {
      const response = await fetch(`/api/recipes/${recipeId}/ratings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to submit rating');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes', recipeId] });
      queryClient.invalidateQueries({ queryKey: ['recipes', 'best'] });
      queryClient.invalidateQueries({ queryKey: ['recipes', 'stats'] });
      toast({
        title: '평가 완료',
        description: '레시피 평가가 성공적으로 등록되었습니다.',
      });
    },
    onError: () => {
      toast({
        title: '평가 실패',
        description: '평가를 등록하는 중 오류가 발생했습니다.',
        variant: 'destructive',
      });
    },
  });
}

export function usePhotoUpload(recipeId: string) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: { file: File; caption?: string }) => {
      const formData = new FormData();
      formData.append('file', data.file);
      formData.append('recipe_id', recipeId);
      if (data.caption) formData.append('caption', data.caption);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to upload photo');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes', recipeId] });
      queryClient.invalidateQueries({ queryKey: ['recipes', 'stats'] });
      toast({
        title: '사진 업로드 완료',
        description: '요리 사진이 성공적으로 업로드되었습니다.',
      });
    },
    onError: (error: any) => {
      toast({
        title: '업로드 실패',
        description: error.message || '사진을 업로드하는 중 오류가 발생했습니다.',
        variant: 'destructive',
      });
    },
  });
}

export function useImprovementSuggestion(recipeId: string) {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/recipes/${recipeId}/improve`, {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Failed to get improvement suggestions');
      return response.json();
    },
    onError: () => {
      toast({
        title: '제안 실패',
        description: '개선 제안을 받는 중 오류가 발생했습니다.',
        variant: 'destructive',
      });
    },
  });
}
