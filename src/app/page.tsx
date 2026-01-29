// src/app/page.tsx
import { DashboardGrid } from '@/features/recipe-dashboard';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          레시피 앱에 오신 것을 환영합니다 🍳
        </h1>
        <p className="text-gray-400 text-lg">
          AI 챗봇과 함께 요리를 시작하고, 최고의 레시피를 발견하세요!
        </p>
      </div>
      <DashboardGrid />
    </div>
  );
}
