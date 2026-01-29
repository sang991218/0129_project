// src/features/recipe-dashboard/ui/DashboardGrid.tsx
'use client';

import { ChatbotCard } from './ChatbotCard';
import { BestRecipesCard } from './BestRecipesCard';
import { TodayRecommendCard } from './TodayRecommendCard';
import { DashboardStatsCard } from './StatsCard';

export function DashboardGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
      {/* Card 1: Chatbot */}
      <div className="min-h-[400px]">
        <ChatbotCard />
      </div>

      {/* Card 2: Best Recipes */}
      <div className="min-h-[400px]">
        <BestRecipesCard />
      </div>

      {/* Card 3: Today's Recommendation */}
      <div className="min-h-[400px]">
        <TodayRecommendCard />
      </div>

      {/* Card 4: Statistics */}
      <div className="min-h-[400px]">
        <DashboardStatsCard />
      </div>
    </div>
  );
}
