// src/features/recipe-dashboard/ui/StatsCard.tsx
'use client';

import { GlassCard } from '@/shared/ui/glass-card';
import { StatsCard as StatItem } from '@/shared/ui/stats-card';
import { BarChart3, BookOpen, Star, Camera } from 'lucide-react';
import { useRecipeStats } from '../model/useDashboardData';

export function DashboardStatsCard() {
  const { data: stats, isLoading } = useRecipeStats();

  return (
    <GlassCard className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-green-500/20 rounded-xl">
          <BarChart3 className="w-6 h-6 text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">통계</h2>
      </div>

      {isLoading ? (
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-400">통계를 불러오는 중...</p>
        </div>
      ) : stats ? (
        <div className="grid grid-cols-2 gap-3 flex-grow">
          <StatItem
            icon={<BookOpen className="w-5 h-5" />}
            label="총 레시피"
            value={stats.totalRecipes}
            subtext="개"
          />
          <StatItem
            icon={<Star className="w-5 h-5" />}
            label="총 평가"
            value={stats.totalRatings}
            subtext="개"
          />
          <StatItem
            icon={<Camera className="w-5 h-5" />}
            label="요리 사진"
            value={stats.totalPhotos}
            subtext="장"
          />
          <StatItem
            icon={<Star className="w-5 h-5" />}
            label="평균 별점"
            value={stats.avgRating.toFixed(1)}
            subtext="⭐"
          />
        </div>
      ) : (
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-400">통계를 불러올 수 없습니다</p>
        </div>
      )}
    </GlassCard>
  );
}
