import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    // 선택적: Supabase에서 레시피 조회
    let recipes = [];
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      );
      const { data } = await supabase.from('recipes').select('*').limit(5);
      recipes = data || [];
    }

    // 시스템 프롬프트 생성
    const systemPrompt = `당신은 레시피를 추천하는 친절한 요리 도우미입니다.
사용자의 질문에 맞는 레시피를 추천하고, 재료와 조리 방법을 알려주세요.

${recipes.length > 0 ? `참고 레시피 데이터:
${recipes.map((r: any) => `- ${r.name}: ${r.ingredients.join(', ')}`).join('\n')}` : ''}

**중요: 레시피를 추천할 때는 반드시 다음 형식으로 작성해주세요:**

레시피명: [레시피 이름]
조리시간: [분 단위 숫자]
난이도: [easy/medium/hard 중 하나]
인분: [숫자]
카테고리: [breakfast/lunch/dinner 중 하나]

재료:
- [재료1]
- [재료2]
...

조리방법:
1. [단계1]
2. [단계2]
...

응답은 한국어로 친절하게 작성해주세요.`;

    // OpenAI API 호출
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 800,
    });

    const messageContent = response.choices[0].message.content || '';

    // 레시피 파싱 시도
    const parsedRecipe = parseRecipeFromMessage(messageContent);

    return NextResponse.json({
      message: messageContent,
      recipe: parsedRecipe, // 구조화된 레시피 데이터 (있으면)
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: '응답 생성에 실패했습니다. 잠시 후 다시 시도해주세요.' },
      { status: 500 }
    );
  }
}

// 메시지에서 레시피 정보 추출
function parseRecipeFromMessage(message: string): any | null {
  try {
    const lines = message.split('\n').filter(line => line.trim());

    // 레시피명 찾기
    const nameMatch = message.match(/레시피명:\s*(.+)/i);
    if (!nameMatch) return null; // 레시피가 아님

    const name = nameMatch[1].trim();

    // 조리시간 찾기
    const timeMatch = message.match(/조리시간:\s*(\d+)/i);
    const cooking_time_minutes = timeMatch ? parseInt(timeMatch[1]) : 30;

    // 난이도 찾기
    const difficultyMatch = message.match(/난이도:\s*(easy|medium|hard|쉬움|보통|어려움)/i);
    let difficulty = 'medium';
    if (difficultyMatch) {
      const diff = difficultyMatch[1].toLowerCase();
      if (diff === 'easy' || diff === '쉬움') difficulty = 'easy';
      else if (diff === 'hard' || diff === '어려움') difficulty = 'hard';
    }

    // 인분 찾기
    const servingsMatch = message.match(/인분:\s*(\d+)/i);
    const servings = servingsMatch ? parseInt(servingsMatch[1]) : 2;

    // 카테고리 찾기
    const categoryMatch = message.match(/카테고리:\s*(breakfast|lunch|dinner|아침|점심|저녁)/i);
    let category = 'lunch';
    if (categoryMatch) {
      const cat = categoryMatch[1].toLowerCase();
      if (cat === 'breakfast' || cat === '아침') category = 'breakfast';
      else if (cat === 'dinner' || cat === '저녁') category = 'dinner';
    }

    // 재료 찾기
    const ingredientsSection = message.match(/재료:(.+?)(?=조리방법:|$)/is);
    const ingredients: string[] = [];
    if (ingredientsSection) {
      const ingredientLines = ingredientsSection[1].split('\n');
      ingredientLines.forEach(line => {
        const cleaned = line.trim().replace(/^[-•*]\s*/, '');
        if (cleaned && cleaned.length > 1) {
          ingredients.push(cleaned);
        }
      });
    }

    // 조리방법 찾기
    const instructionsSection = message.match(/조리방법:(.+)/is);
    let instructions = '';
    if (instructionsSection) {
      instructions = instructionsSection[1].trim();
    }

    // 최소 요구사항 확인
    if (!name || ingredients.length === 0 || !instructions) {
      return null;
    }

    return {
      name,
      description: `AI 챗봇이 추천한 ${name}`,
      ingredients,
      instructions,
      cooking_time_minutes,
      difficulty,
      servings,
      category,
      tags: ['AI추천', 'chatbot'],
      image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80', // 기본 이미지
    };
  } catch (error) {
    console.error('Recipe parsing error:', error);
    return null;
  }
}
