// src/app/api/recipes/route.ts
import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sort = searchParams.get('sort') || 'created_at';
    const category = searchParams.get('category');
    const difficulty = searchParams.get('difficulty');

    let query = supabase
      .from('recipes')
      .select(`
        *,
        recipe_stats (
          recipe_id,
          rating_count,
          average_rating,
          photo_count
        )
      `);

    // Apply filters
    if (category) {
      query = query.eq('category', category);
    }
    if (difficulty) {
      query = query.eq('difficulty', difficulty);
    }

    // Apply sorting
    if (sort === 'rating') {
      query = query.order('recipe_stats.average_rating', { ascending: false });
    } else if (sort === 'popular') {
      query = query.order('recipe_stats.rating_count', { ascending: false });
    } else {
      query = query.order(sort, { ascending: false });
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching recipes:', error);
      return NextResponse.json(
        { error: 'Failed to fetch recipes' },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { data, error } = await supabase
      .from('recipes')
      .insert(body)
      .select()
      .single();

    if (error) {
      console.error('Error creating recipe:', error);
      return NextResponse.json(
        { error: 'Failed to create recipe' },
        { status: 500 }
      );
    }

    // Refresh stats
    await supabase.rpc('refresh_recipe_stats');

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
