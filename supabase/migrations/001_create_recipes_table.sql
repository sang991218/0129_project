-- UUID 확장 활성화
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- recipes 테이블 생성
CREATE TABLE recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  ingredients TEXT[] NOT NULL,
  instructions TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS 활성화 및 정책 설정
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view recipes"
  ON recipes FOR SELECT
  USING (true);

-- 샘플 데이터 입력
INSERT INTO recipes (name, ingredients, instructions) VALUES
  (
    '계란볶음밥',
    ARRAY['계란 2개', '밥 1공기', '양파 1/4개', '간장 1스푼'],
    '1. 양파를 썰어주세요.
2. 팬에 기름을 두르고 양파를 볶아주세요.
3. 계란을 넣고 스크램블을 만들어주세요.
4. 밥을 넣고 볶아주세요.'
  ),
  (
    '계란찜',
    ARRAY['계란 3개', '물 150ml', '소금 약간'],
    '1. 계란을 잘 풀어주세요.
2. 물과 소금을 넣고 섞어주세요.
3. 찜기에 넣고 약불로 10분 쪄주세요.'
  );
