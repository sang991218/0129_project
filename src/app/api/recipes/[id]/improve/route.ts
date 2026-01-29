// src/app/api/recipes/[id]/improve/route.ts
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

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Fetch recipe
    const { data: recipe, error } = await supabase
      .from('recipes')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !recipe) {
      return NextResponse.json(
        { error: 'Recipe not found' },
        { status: 404 }
      );
    }

    // Call OpenAI for improvement suggestions
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `당신은 전문 요리사입니다. 레시피를 분석하고 다음 관점에서 개선 제안을 해주세요:
1. 재료 대체 (더 건강하거나 저렴한 재료)
2. 조리법 개선 (더 쉽거나 맛있게)
3. 영양 밸런스 (영양학적 조언)

각 제안은 구체적이고 실용적이어야 합니다.`,
        },
        {
          role: 'user',
          content: `레시피 분석 요청:

레시피명: ${recipe.name}
재료: ${recipe.ingredients.join(', ')}
조리법: ${recipe.instructions}
난이도: ${recipe.difficulty || '미지정'}
조리시간: ${recipe.cooking_time_minutes || '미지정'}분

이 레시피를 개선할 수 있는 3가지 구체적인 제안을 해주세요.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 800,
    });

    const suggestions = response.choices[0].message.content;

    return NextResponse.json({
      recipe_id: id,
      suggestions,
    });
  } catch (error) {
    console.error('Error generating improvement suggestions:', error);
    return NextResponse.json(
      { error: 'Failed to generate suggestions' },
      { status: 500 }
    );
  }
}
