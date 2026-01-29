// src/features/recipe-detail/ui/ImprovementModal.tsx
'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useImprovementSuggestion } from '../model/useRecipeDetail';
import { Lightbulb, Loader2 } from 'lucide-react';

interface ImprovementModalProps {
  recipeId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ImprovementModal({
  recipeId,
  open,
  onOpenChange,
}: ImprovementModalProps) {
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const mutation = useImprovementSuggestion(recipeId);

  useEffect(() => {
    if (open && !suggestions && !mutation.isPending) {
      mutation.mutate(undefined, {
        onSuccess: (data) => {
          setSuggestions(data.suggestions);
        },
      });
    }
  }, [open]);

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => setSuggestions(null), 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-gray-900 border-white/10 text-white max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-400" />
            AI 레시피 개선 제안
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {mutation.isPending ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-10 h-10 text-purple-400 animate-spin mb-4" />
              <p className="text-gray-400">AI가 레시피를 분석하고 있습니다...</p>
            </div>
          ) : mutation.isError ? (
            <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-red-400">
                개선 제안을 받는 중 오류가 발생했습니다.
              </p>
            </div>
          ) : suggestions ? (
            <div className="prose prose-invert max-w-none">
              <div className="p-6 bg-white/[0.05] rounded-xl border border-white/10">
                <div className="whitespace-pre-wrap text-gray-300 leading-relaxed">
                  {suggestions}
                </div>
              </div>
            </div>
          ) : null}

          {suggestions && (
            <div className="flex justify-end">
              <Button
                onClick={handleClose}
                className="bg-purple-600 hover:bg-purple-700"
              >
                닫기
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
