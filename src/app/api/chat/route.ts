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

응답은 한국어로 친절하게 작성해주세요.`;

    // OpenAI API 호출
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    return NextResponse.json({
      message: response.choices[0].message.content
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: '응답 생성에 실패했습니다. 잠시 후 다시 시도해주세요.' },
      { status: 500 }
    );
  }
}
