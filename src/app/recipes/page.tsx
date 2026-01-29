// src/app/recipes/page.tsx
import { RecipeListView } from '@/features/recipe-list';

export default function RecipesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">모든 레시피 📚</h1>
        <p className="text-gray-400">
          다양한 레시피를 탐색하고 당신의 다음 요리를 찾아보세요!
        </p>
      </div>
      <RecipeListView />
    </div>
  );
}
