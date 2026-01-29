'use client';

import { format } from 'date-fns';
import { Message } from '../model/useChatStore';
import { Button } from '@/components/ui/button';
import { Save, Check } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const { role, content, timestamp, recipe } = message;
  const isUser = role === 'user';
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleSaveRecipe = async () => {
    if (!recipe || isSaved) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recipe),
      });

      if (!response.ok) throw new Error('Failed to save recipe');

      const savedRecipe = await response.json();

      setIsSaved(true);
      toast({
        title: '레시피 저장 완료! 🎉',
        description: `"${recipe.name}" 레시피가 저장되었습니다. 레시피 목록에서 확인하세요.`,
      });

      // 3초 후 레시피 상세 페이지로 이동
      setTimeout(() => {
        router.push(`/recipes/${savedRecipe.id}`);
      }, 2000);
    } catch (error) {
      toast({
        title: '저장 실패',
        description: '레시피를 저장하는데 실패했습니다.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={`flex gap-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* 아바타 */}
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
          isUser ? 'bg-[#A855F7]' : 'bg-white/10'
        }`}
      >
        {isUser ? '나' : 'AI'}
      </div>

      {/* 메시지 버블 */}
      <div className={`flex-1 flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`rounded-2xl p-4 mb-2 max-w-[80%] ${
            isUser
              ? 'bg-[#A855F7] text-white rounded-tr-none'
              : 'bg-white/[0.03] backdrop-blur-xl border border-white/10 text-white rounded-tl-none'
          }`}
        >
          <p className="whitespace-pre-wrap leading-relaxed">{content}</p>

          {/* 레시피 저장 버튼 (AI 메시지에만 표시) */}
          {!isUser && recipe && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-sm text-gray-400 mb-3">
                💡 이 레시피가 마음에 드시나요?
              </p>
              <Button
                onClick={handleSaveRecipe}
                disabled={isSaving || isSaved}
                className={`w-full ${
                  isSaved
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-purple-600 hover:bg-purple-700'
                }`}
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    저장 완료!
                  </>
                ) : isSaving ? (
                  '저장 중...'
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    레시피 저장하기
                  </>
                )}
              </Button>
              {isSaved && (
                <p className="text-xs text-green-400 mt-2 text-center">
                  레시피 상세 페이지로 이동합니다...
                </p>
              )}
            </div>
          )}
        </div>
        <p className="text-xs text-neutral-400">{format(timestamp, 'HH:mm')}</p>
      </div>
    </div>
  );
}
