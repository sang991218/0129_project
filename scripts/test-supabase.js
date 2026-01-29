// Supabase 연결 테스트 및 recipes 테이블 확인 스크립트
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey || supabaseKey === 'your-anon-key-here') {
  console.error('❌ Error: Supabase credentials not configured');
  console.log('\nPlease update .env.local with your Supabase credentials:');
  console.log('1. Go to: https://supabase.com/dashboard');
  console.log('2. Select your project');
  console.log('3. Settings > API');
  console.log('4. Copy "Project URL" and "anon public" key');
  console.log('5. Update .env.local file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSupabase() {
  console.log('🔍 Testing Supabase connection...\n');

  try {
    // recipes 테이블에서 데이터 조회
    const { data, error } = await supabase
      .from('recipes')
      .select('*');

    if (error) {
      console.error('❌ Error querying recipes table:', error.message);
      return;
    }

    console.log('✅ Successfully connected to Supabase!');
    console.log(`📊 Found ${data.length} recipe(s) in the database:\n`);

    data.forEach((recipe, index) => {
      console.log(`${index + 1}. ${recipe.name}`);
      console.log(`   재료: ${recipe.ingredients.join(', ')}`);
      console.log(`   등록일: ${new Date(recipe.created_at).toLocaleString('ko-KR')}`);
      console.log('');
    });

  } catch (err) {
    console.error('❌ Unexpected error:', err.message);
  }
}

testSupabase();
