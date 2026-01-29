// src/app/api/upload/route.ts
import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const recipe_id = formData.get('recipe_id') as string;
    const caption = formData.get('caption') as string | null;

    if (!file || !recipe_id) {
      return NextResponse.json(
        { error: 'File and recipe_id are required' },
        { status: 400 }
      );
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Only JPEG, PNG, and WebP images are allowed' },
        { status: 400 }
      );
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size must be less than 5MB' },
        { status: 400 }
      );
    }

    // Generate unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${recipe_id}/${Date.now()}.${fileExt}`;

    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('recipe-photos')
      .upload(fileName, file, {
        contentType: file.type,
        cacheControl: '3600',
      });

    if (uploadError) {
      console.error('Error uploading file:', uploadError);
      return NextResponse.json(
        { error: 'Failed to upload file' },
        { status: 500 }
      );
    }

    // Save to database
    const { data: photoData, error: dbError } = await supabase
      .from('recipe_photos')
      .insert({
        recipe_id,
        storage_path: uploadData.path,
        caption: caption || null,
      })
      .select()
      .single();

    if (dbError) {
      console.error('Error saving photo data:', dbError);
      // Try to delete uploaded file
      await supabase.storage.from('recipe-photos').remove([uploadData.path]);
      return NextResponse.json(
        { error: 'Failed to save photo data' },
        { status: 500 }
      );
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('recipe-photos')
      .getPublicUrl(uploadData.path);

    // Refresh stats
    try {
      await supabase.rpc('refresh_recipe_stats');
    } catch (statsError) {
      console.error('Error refreshing stats:', statsError);
      // Don't fail the request if stats refresh fails
    }

    return NextResponse.json(
      {
        ...photoData,
        public_url: urlData.publicUrl,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
