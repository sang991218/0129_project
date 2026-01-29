-- 002_expand_recipe_schema.sql
-- Expands the recipe schema with ratings, photos, and enhanced metadata

-- ============================================================================
-- 1. Create recipe_ratings table for user ratings and reviews
-- ============================================================================
CREATE TABLE IF NOT EXISTS recipe_ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  user_id UUID,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_recipe_ratings_recipe_id ON recipe_ratings(recipe_id);
CREATE UNIQUE INDEX idx_recipe_ratings_unique ON recipe_ratings(recipe_id, user_id);

-- ============================================================================
-- 2. Create recipe_photos table for user cooking photos
-- ============================================================================
CREATE TABLE IF NOT EXISTS recipe_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  user_id UUID,
  storage_path TEXT NOT NULL,
  caption TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_recipe_photos_recipe_id ON recipe_photos(recipe_id);

-- ============================================================================
-- 3. Create user_recipes table for saved recipes
-- ============================================================================
CREATE TABLE IF NOT EXISTS user_recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE NOT NULL,
  user_id UUID,
  saved_at TIMESTAMPTZ DEFAULT NOW(),
  cook_count INTEGER DEFAULT 0
);

CREATE INDEX idx_user_recipes_recipe_id ON user_recipes(recipe_id);
CREATE INDEX idx_user_recipes_user_id ON user_recipes(user_id);
CREATE UNIQUE INDEX idx_user_recipes_unique ON user_recipes(recipe_id, user_id);

-- ============================================================================
-- 4. Expand recipes table with additional metadata
-- ============================================================================
ALTER TABLE recipes
  ADD COLUMN IF NOT EXISTS description TEXT,
  ADD COLUMN IF NOT EXISTS cooking_time_minutes INTEGER,
  ADD COLUMN IF NOT EXISTS difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')),
  ADD COLUMN IF NOT EXISTS servings INTEGER DEFAULT 1,
  ADD COLUMN IF NOT EXISTS image_url TEXT,
  ADD COLUMN IF NOT EXISTS category TEXT,
  ADD COLUMN IF NOT EXISTS tags TEXT[];

-- ============================================================================
-- 5. Create recipe_stats materialized view for aggregated statistics
-- ============================================================================
DROP MATERIALIZED VIEW IF EXISTS recipe_stats;
CREATE MATERIALIZED VIEW recipe_stats AS
SELECT
  r.id as recipe_id,
  COUNT(DISTINCT rr.id) as rating_count,
  COALESCE(AVG(rr.rating), 0) as average_rating,
  COUNT(DISTINCT rp.id) as photo_count
FROM recipes r
LEFT JOIN recipe_ratings rr ON r.id = rr.recipe_id
LEFT JOIN recipe_photos rp ON r.id = rp.recipe_id
GROUP BY r.id;

-- Create index on materialized view
CREATE UNIQUE INDEX idx_recipe_stats_recipe_id ON recipe_stats(recipe_id);

-- Function to refresh stats
CREATE OR REPLACE FUNCTION refresh_recipe_stats()
RETURNS void AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY recipe_stats;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 6. RLS (Row Level Security) Policies
-- ============================================================================

-- Enable RLS
ALTER TABLE recipe_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipe_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_recipes ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables
CREATE POLICY "Public read access for recipe_ratings"
  ON recipe_ratings FOR SELECT
  USING (true);

CREATE POLICY "Public read access for recipe_photos"
  ON recipe_photos FOR SELECT
  USING (true);

CREATE POLICY "Public read access for user_recipes"
  ON user_recipes FOR SELECT
  USING (true);

-- Public insert access (for MVP without auth)
CREATE POLICY "Public insert access for recipe_ratings"
  ON recipe_ratings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Public insert access for recipe_photos"
  ON recipe_photos FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Public insert access for user_recipes"
  ON user_recipes FOR INSERT
  WITH CHECK (true);

-- ============================================================================
-- 7. Sample Data - Korean Recipes
-- ============================================================================

-- Insert sample recipes
INSERT INTO recipes (name, description, ingredients, instructions, cooking_time_minutes, difficulty, servings, category, tags, image_url)
VALUES
  (
    '김치찌개',
    '한국의 대표적인 찌개 요리로, 김치와 돼지고기를 넣어 얼큰하게 끓인 국물 요리입니다.',
    '{"김치 300g", "돼지고기 200g", "두부 1/2모", "대파 1대", "양파 1/2개", "고춧가루 1큰술", "된장 1큰술", "다진 마늘 1큰술", "물 3컵"}',
    '1. 김치는 한입 크기로 썰고, 돼지고기도 먹기 좋은 크기로 썰어주세요.
2. 냄비에 참기름을 두르고 돼지고기를 먼저 볶아주세요.
3. 고기가 익으면 김치를 넣고 함께 볶아주세요.
4. 물을 붓고 된장, 고춧가루, 다진 마늘을 넣어주세요.
5. 끓어오르면 두부와 썰어둔 대파, 양파를 넣고 10분간 더 끓여주세요.
6. 간을 보고 부족하면 국간장으로 맞춰주세요.',
    30,
    'easy',
    2,
    'lunch',
    '{"한식", "찌개", "김치"}',
    'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=800&q=80'
  ),
  (
    '된장찌개',
    '구수한 된장의 깊은 맛이 일품인 한국 전통 찌개입니다.',
    '{"된장 2큰술", "두부 1/2모", "애호박 1/2개", "감자 1개", "양파 1/2개", "청양고추 2개", "대파 1/2대", "다진 마늘 1큰술", "멸치육수 3컵"}',
    '1. 멸치와 다시마로 육수를 먼저 내주세요.
2. 감자와 애호박은 먹기 좋은 크기로 썰어주세요.
3. 끓는 육수에 된장을 풀고 감자를 먼저 넣어주세요.
4. 감자가 반쯤 익으면 두부, 애호박, 양파를 넣어주세요.
5. 다진 마늘을 넣고 5분간 더 끓여주세요.
6. 마지막에 청양고추와 대파를 넣고 한소끔 끓여 완성합니다.',
    25,
    'easy',
    2,
    'lunch',
    '{"한식", "찌개", "된장"}',
    'https://images.unsplash.com/photo-1569050467447-ce54b3bac2d6?w=800&q=80'
  ),
  (
    '불고기',
    '달콤하고 짭조름한 양념에 재운 소고기를 구워내는 한국의 대표 요리입니다.',
    '{"소고기(불고기용) 500g", "양파 1개", "대파 1대", "당근 1/2개", "간장 5큰술", "설탕 2큰술", "참기름 1큰술", "다진 마늘 2큰술", "후추 약간", "배 1/4개"}',
    '1. 배를 갈아서 즙을 내주세요.
2. 간장, 설탕, 참기름, 다진 마늘, 후추, 배즙을 섞어 양념장을 만들어주세요.
3. 소고기는 키친타월로 핏물을 제거하고 양념장에 30분간 재워주세요.
4. 양파, 대파, 당근은 채썰어 준비해주세요.
5. 달군 팬에 재운 고기와 채소를 함께 볶아주세요.
6. 고기가 완전히 익으면 참깨를 뿌려 완성합니다.',
    45,
    'medium',
    3,
    'dinner',
    '{"한식", "구이", "소고기"}',
    'https://images.unsplash.com/photo-1600555379765-f82335a0b1b0?w=800&q=80'
  ),
  (
    '비빔밥',
    '다양한 나물과 고추장을 넣고 비벼먹는 한국의 대표적인 건강식입니다.',
    '{"밥 2공기", "시금치 100g", "콩나물 100g", "당근 1/2개", "애호박 1/2개", "고사리 50g", "계란 2개", "소고기 100g", "참기름 2큰술", "고추장 2큰술", "간장 1큰술", "설탕 1큰술"}',
    '1. 각 나물을 삶아서 참기름과 소금으로 무쳐주세요.
2. 소고기는 간장과 설탕으로 밑간하여 볶아주세요.
3. 계란은 지단을 부쳐서 채썰어주세요.
4. 당근과 애호박은 채썰어 살짝 볶아주세요.
5. 그릇에 밥을 담고 나물들을 예쁘게 올려주세요.
6. 가운데 계란 프라이를 올리고 고추장을 곁들여 완성합니다.',
    40,
    'medium',
    2,
    'lunch',
    '{"한식", "밥", "나물"}',
    'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80'
  ),
  (
    '감자탕',
    '돼지 등뼈와 감자를 푹 끓여낸 얼큰하고 진한 국물 요리입니다.',
    '{"돼지 등뼈 1kg", "감자 4개", "우거지 200g", "대파 2대", "양파 1개", "고춧가루 3큰술", "된장 1큰술", "다진 마늘 2큰술", "생강 1톨", "들깨가루 2큰술"}',
    '1. 돼지 등뼈는 찬물에 1시간 정도 담가 핏물을 빼주세요.
2. 끓는 물에 등뼈를 넣고 10분간 데친 후 찬물에 헹궈주세요.
3. 압력솥에 등뼈와 물, 생강을 넣고 30분간 삶아주세요.
4. 감자는 큼직하게 썰어주세요.
5. 육수에 감자, 우거지, 고춧가루, 된장, 다진 마늘을 넣고 끓여주세요.
6. 감자가 익으면 들깨가루와 대파를 넣고 한소끔 끓여 완성합니다.',
    90,
    'hard',
    4,
    'dinner',
    '{"한식", "탕", "돼지고기"}',
    'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80'
  ),
  (
    '제육볶음',
    '매콤한 양념에 재운 돼지고기를 볶아내는 인기 반찬입니다.',
    '{"돼지고기(목살) 500g", "양파 1개", "대파 1대", "양배추 1/4통", "고추장 3큰술", "고춧가루 2큰술", "간장 2큰술", "설탕 1큰술", "다진 마늘 2큰술", "생강즙 1큰술", "참기름 1큰술"}',
    '1. 돼지고기는 한입 크기로 썰어주세요.
2. 고추장, 고춧가루, 간장, 설탕, 다진 마늘, 생강즙, 참기름을 섞어 양념장을 만들어주세요.
3. 고기를 양념장에 30분간 재워주세요.
4. 양파는 채썰고, 대파는 어슷썰고, 양배추는 한입 크기로 썰어주세요.
5. 달군 팬에 양파를 먼저 볶다가 재운 고기를 넣고 볶아주세요.
6. 고기가 익으면 양배추와 대파를 넣고 볶아 완성합니다.',
    35,
    'easy',
    3,
    'dinner',
    '{"한식", "볶음", "돼지고기"}',
    'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&q=80'
  ),
  (
    '계란말이',
    '부드럽고 고소한 한국식 오믈렛, 간단한 반찬이자 술안주로 좋습니다.',
    '{"계란 4개", "당근 1/4개", "대파 1/2대", "소금 약간", "식용유 2큰술"}',
    '1. 계란을 볼에 깨서 풀어주세요.
2. 당근과 대파를 잘게 다져 계란물에 넣어주세요.
3. 소금으로 간을 해주세요.
4. 달군 팬에 기름을 두르고 계란물을 1/3 정도 부어주세요.
5. 반쯤 익으면 돌돌 말아주세요.
6. 나머지 계란물을 2번 더 부어가며 말아서 완성합니다.',
    15,
    'easy',
    2,
    'breakfast',
    '{"한식", "계란", "반찬"}',
    'https://images.unsplash.com/photo-1606787620819-8bdf0c44c293?w=800&q=80'
  ),
  (
    '떡볶이',
    '쫄깃한 떡과 어묵을 매콤달콤한 양념에 볶은 한국의 대표 간식입니다.',
    '{"떡볶이떡 400g", "어묵 100g", "양배추 1/4통", "대파 1대", "고추장 3큰술", "고춧가루 1큰술", "설탕 2큰술", "간장 1큰술", "다진 마늘 1큰술", "물 2컵"}',
    '1. 떡은 찬물에 10분간 불려주세요.
2. 어묵과 양배추는 한입 크기로 썰어주세요.
3. 고추장, 고춧가루, 설탕, 간장, 다진 마늘을 섞어 양념을 만들어주세요.
4. 냄비에 물을 붓고 양념을 풀어주세요.
5. 끓어오르면 떡과 어묵을 넣고 중불에서 졸여주세요.
6. 떡이 부드러워지면 양배추와 대파를 넣고 1분간 더 볶아 완성합니다.',
    20,
    'easy',
    2,
    'lunch',
    '{"한식", "분식", "떡"}',
    'https://images.unsplash.com/photo-1598224169681-875362a0a11e?w=800&q=80'
  );

-- Insert sample ratings
INSERT INTO recipe_ratings (recipe_id, rating, review_text)
SELECT
  r.id,
  4 + (random() * 1)::int,
  CASE
    WHEN random() > 0.5 THEN '정말 맛있어요! 가족들이 좋아합니다.'
    WHEN random() > 0.3 THEN '만들기 쉽고 맛도 좋아요.'
    ELSE NULL
  END
FROM recipes r
CROSS JOIN generate_series(1, 3) -- Each recipe gets 3 ratings
WHERE random() > 0.2; -- 80% chance to add rating

-- Refresh materialized view with initial data
REFRESH MATERIALIZED VIEW recipe_stats;

-- ============================================================================
-- 8. Helpful Comments
-- ============================================================================

COMMENT ON TABLE recipe_ratings IS 'User ratings and reviews for recipes';
COMMENT ON TABLE recipe_photos IS 'User-uploaded photos of their cooking attempts';
COMMENT ON TABLE user_recipes IS 'Saved recipes and cooking history for users';
COMMENT ON MATERIALIZED VIEW recipe_stats IS 'Aggregated statistics for recipes (ratings, photos)';
COMMENT ON FUNCTION refresh_recipe_stats() IS 'Refresh the recipe_stats materialized view';
