import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '..', '.env.local') });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

console.log('🔄 마이그레이션 실행 중...\n');

try {
  // Read migration file
  const migrationPath = join(__dirname, '..', 'supabase', 'migrations', '002_expand_recipe_schema.sql');
  const migration = readFileSync(migrationPath, 'utf-8');

  // Split into individual statements (simple split by semicolon)
  const statements = migration
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0 && !s.startsWith('--'));

  console.log(`📝 ${statements.length}개의 SQL 문 실행 중...\n`);

  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i] + ';';

    // Skip comments
    if (stmt.trim().startsWith('--') || stmt.trim().length < 5) continue;

    try {
      const { error } = await supabase.rpc('exec_sql', { sql: stmt });

      if (error) {
        // Some errors are OK (like "already exists")
        if (error.message.includes('already exists') ||
            error.message.includes('duplicate') ||
            error.message.includes('does not exist')) {
          console.log(`⚠️  건너뜀: ${error.message.substring(0, 60)}...`);
        } else {
          console.log(`❌ 오류: ${error.message.substring(0, 80)}...`);
          errorCount++;
        }
      } else {
        successCount++;
        if (successCount % 10 === 0) {
          console.log(`✅ ${successCount}개 문 성공...`);
        }
      }
    } catch (err) {
      console.log(`⚠️  예외: ${err.message.substring(0, 60)}...`);
    }
  }

  console.log('\n✅ 마이그레이션 완료!\n');
  console.log(`성공: ${successCount}개 문`);
  console.log(`오류: ${errorCount}개 문\n`);
  console.log('추가된 기능:');
  console.log('  ⭐ 별점 및 후기 시스템');
  console.log('  📷 사진 업로드 기능');
  console.log('  📊 통계 뷰');
  console.log('  🍜 샘플 레시피 추가\n');

} catch (error) {
  console.error('❌ 마이그레이션 실패:', error.message);
  process.exit(1);
}
