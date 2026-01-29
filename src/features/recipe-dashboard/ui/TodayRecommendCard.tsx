// src/features/recipe-dashboard/ui/TodayRecommendCard.tsx
'use client';

import { GlassCard } from '@/shared/ui/glass-card';
import { Lightbulb } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useTodayRecommendation } from '../model/useDashboardData';
import { Button } from '@/components/ui/button';

export function TodayRecommendCard() {
  const { data, isLoading } = useTodayRecommendation();

  const getMealTimeEmoji = (time: string) => {
    const emojiMap: Record<string, string> = {
      breakfast: '🌅',
      lunch: '🌞',
      dinner: '🌙',
    };
    return emojiMap[time] || '🍽️';
  };

  const getMealTimeKorean = (time: string) => {
    const koreanMap: Record<string, string> = {
      breakfast: '아침',
      lunch: '점심',
      dinner: '저녁',
    };
    return koreanMap[time] || '오늘';
  };

  return (
    <GlassCard className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-blue-500/20 rounded-xl">
          <Lightbulb className="w-6 h-6 text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">오늘의 추천</h2>
      </div>

      {isLoading ? (
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-400">추천 레시피를 찾는 중...</p>
        </div>
      ) : data && data.recipes.length > 0 ? (
        <>
          {/* AI Recommendation Text */}
          <div className="mb-4 p-4 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/20">
            <p className="text-sm text-gray-300 mb-1">
              {getMealTimeEmoji(data.time)} {getMealTimeKorean(data.time)} 추천
            </p>
            <p className="text-white text-sm leading-relaxed">
              {data.recommendation_text}
            </p>
          </div>

          {/* Featured Recipe */}
          <Link href={`/recipes/${data.recipes[0].id}`} className="flex-grow">
            <div className="relative h-48 rounded-xl overflow-hidden bg-gray-900 mb-4 group">
              {data.recipes[0].image_url ? (
                <Image
                  src={data.recipes[0].image_url}
                  alt={data.recipes[0].name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl">
                  🍽️
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                  {data.recipes[0].name}
                </h3>
                {data.recipes[0].description && (
                  <p className="text-sm text-gray-300 mt-1 line-clamp-2">
                    {data.recipes[0].description}
                  </p>
                )}
              </div>
            </div>
          </Link>

          <Link href={`/recipes/${data.recipes[0].id}`}>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              레시피 보기
            </Button>
          </Link>
        </>
      ) : (
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-400">추천할 레시피가 없습니다</p>
        </div>
      )}
    </GlassCard>
  );
}
