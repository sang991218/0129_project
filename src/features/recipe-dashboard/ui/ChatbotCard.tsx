// src/features/recipe-dashboard/ui/ChatbotCard.tsx
'use client';

import { GlassCard } from '@/shared/ui/glass-card';
import { Button } from '@/components/ui/button';
import { MessageCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function ChatbotCard() {
  return (
    <GlassCard className="h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-purple-500/20 rounded-xl">
          <Sparkles className="w-6 h-6 text-purple-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">AI 레시피 챗봇</h2>
      </div>

      <p className="text-gray-400 mb-6 flex-grow">
        냉장고에 있는 재료로 무엇을 만들 수 있을까요? AI 챗봇에게 물어보세요!
      </p>

      <div className="space-y-3">
        <div className="bg-white/[0.05] rounded-lg p-4">
          <p className="text-sm text-gray-300 mb-2">💬 예시 질문:</p>
          <ul className="text-xs text-gray-400 space-y-1">
            <li>• "토마토와 계란으로 뭐 만들 수 있어?"</li>
            <li>• "30분 안에 만들 수 있는 저녁 메뉴"</li>
            <li>• "다이어트 레시피 추천해줘"</li>
          </ul>
        </div>

        <Link href="/chat" className="block">
          <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
            <MessageCircle className="w-4 h-4 mr-2" />
            챗봇과 대화하기
          </Button>
        </Link>
      </div>
    </GlassCard>
  );
}
