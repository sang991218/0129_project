// src/app/api/recipes/recommended/route.ts
import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const time = searchParams.get('time') || getCurrentMealTime();

    // Map time to category
    const categoryMap: Record<string, string> = {
      breakfast: 'breakfast',
      lunch: 'lunch',
      dinner: 'dinner',
    };

    const category = categoryMap[time] || 'lunch';

    // Get top-rated recipes in category
    const { data: recipes, error } = await supabase
      .from('recipes')
      .select(`
        *,
        recipe_stats (
          recipe_id,
          rating_count,
          average_rating,
          photo_count
        )
      `)
      .eq('category', category)
      .order('recipe_stats.average_rating', { ascending: false })
      .limit(3);

    if (error) {
      console.error('Error fetching recommended recipes:', error);
      return NextResponse.json(
        { error: 'Failed to fetch recommendations' },
        { status: 500 }
      );
    }

    // If we have recipes, generate LLM recommendation
    let recommendationText = '';
    if (recipes && recipes.length > 0) {
      const topRecipe = recipes[0];

      try {
        const response = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: '당신은 친근한 요리 추천 전문가입니다. 사용자에게 오늘의 추천 레시피를 간단하고 매력적으로 소개해주세요.',
            },
            {
              role: 'user',
              content: `오늘 ${getMealTimeKorean(time)}에는 "${topRecipe.name}"을(를) 추천해주세요. 이 레시피가 왜 좋은지 간단히 (2-3문장) 설명해주세요.`,
            },
          ],
          temperature: 0.8,
          max_tokens: 150,
        });

        recommendationText = response.choices[0].message.content || '';
      } catch (llmError) {
        console.error('Error generating LLM recommendation:', llmError);
        recommendationText = `오늘 ${getMealTimeKorean(time)}에는 "${topRecipe.name}"을(를) 추천드립니다!`;
      }
    }

    return NextResponse.json({
      time,
      category,
      recipes: recipes || [],
      recommendation_text: recommendationText,
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function getCurrentMealTime(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return 'breakfast';
  if (hour >= 11 && hour < 17) return 'lunch';
  return 'dinner';
}

function getMealTimeKorean(time: string): string {
  const mealTimeMap: Record<string, string> = {
    breakfast: '아침',
    lunch: '점심',
    dinner: '저녁',
  };
  return mealTimeMap[time] || '점심';
}
