// src/app/recipes/[id]/page.tsx
import { RecipeDetailView } from '@/features/recipe-detail';

interface RecipeDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function RecipeDetailPage({ params }: RecipeDetailPageProps) {
  const { id } = await params;
  return <RecipeDetailView recipeId={id} />;
}
