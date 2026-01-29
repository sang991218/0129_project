# ERD (Entity Relationship Diagram) 문서 - 3시간 개발 버전
## 간단한 레시피 챗봇 데이터베이스 설계

---

## 📋 문서 정보

| 항목 | 내용 |
|------|------|
| 문서 버전 | 0.1 (3시간 개발 버전) |
| 작성일 | 2026년 1월 29일 |
| 데이터베이스 | PostgreSQL (Supabase) - 선택사항 |
| 테이블 수 | 1개 (recipes) 또는 0개 |
| 보안 전략 | 없음 (로그인 제거) |

---

## 🎯 데이터베이스 설계 개요

### 비즈니스 도메인
사용자가 프롬프트를 입력하면 LLM이 레시피를 추천하는 간단한 챗봇

### 핵심 설계 원칙
1. **최소화**: 테이블 1개 또는 DB 없이 LLM만 사용
2. **Supabase Dashboard 관리**: 관리자가 직접 데이터 입력
3. **빠른 개발**: 복잡한 관계 없음

---

## 📊 전체 ERD 다이어그램 (초간단 버전)

### Option 1: DB 없이 LLM만 사용
```
(데이터베이스 불필요)
- LLM이 모든 레시피 지식을 가지고 있음
- 별도 테이블 없음
```

### Option 2: Supabase에 레시피 테이블 1개만

```mermaid
erDiagram
    recipes {
        uuid id PK
        text name
        text[] ingredients
        text instructions
        timestamp created_at
    }
```

**테이블 설명:**
- `recipes`: 관리자가 Supabase Dashboard에서 직접 관리하는 레시피 마스터 데이터
- 사용자 관련 테이블 없음 (로그인 제거)
- 관계(Relationship) 없음 (단일 테이블)

---

## 📑 엔티티 상세 정의 (단일 테이블)

### recipes (레시피) - 선택사항

**목적:** LLM이 참조할 수 있는 레시피 마스터 데이터 (선택적)

| 컬럼명 | 데이터 타입 | 제약조건 | 설명 |
|--------|-------------|----------|------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | 레시피 고유 식별자 |
| name | TEXT | NOT NULL | 레시피명 (예: "계란볶음밥") |
| ingredients | TEXT[] | NOT NULL | 재료 목록 배열 |
| instructions | TEXT | NOT NULL | 조리 방법 (전체 텍스트) |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 등록일시 |

**인덱스:**
- 필요 없음 (데이터가 적음)

**RLS 정책:**
```sql
-- 모든 사용자가 조회 가능 (로그인 없음)
CREATE POLICY "Anyone can view recipes"
  ON recipes FOR SELECT
  USING (true);
```

**샘플 데이터:**
```sql
INSERT INTO recipes (name, ingredients, instructions) VALUES
  (
    '계란볶음밥',
    ARRAY['계란 2개', '밥 1공기', '양파 1/4개', '간장 1스푼', '참기름 약간'],
    '1. 양파를 잘게 썰어주세요.
2. 달군 팬에 기름을 두르고 양파를 볶아주세요.
3. 계란을 풀어서 넣고 스크램블을 만들어주세요.
4. 밥을 넣고 간장으로 간을 맞춰가며 볶아주세요.
5. 참기름을 넣고 마무리하세요.'
  );
```

**Note:**
- 관리자가 Supabase Dashboard에서 직접 추가/수정/삭제
- LLM이 이 데이터를 참조하거나, 또는 LLM 지식만 사용해도 됨
- 사용자 인증 불필요

---

## 🔄 마이그레이션 스크립트 (선택사항)

### Supabase에 테이블 생성 (5분)

```sql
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
```

---

## 📝 간소화 내역

### 제거된 테이블 (원본 11개 → 1개)
- ❌ users (로그인 제거)
- ❌ ingredients (배열로 통합)
- ❌ recipe_ingredients (관계 제거)
- ❌ user_ingredients (사용자 기능 제거)
- ❌ saved_recipes (저장 기능 제거)
- ❌ cooking_records (요리 기록 제거)
- ❌ cooking_images (사진 업로드 제거)
- ❌ reviews (후기 제거)
- ❌ chatbot_sessions (세션 저장 안 함)
- ❌ chatbot_messages (대화 저장 안 함)

### 유지된 테이블
- ✅ recipes (선택적, LLM만 사용해도 됨)

---

## 🎓 사용 방법

### Option 1: DB 없이 LLM만 사용
```javascript
// LLM API만 호출
const response = await openai.chat.completions.create({
  model: "gpt-3.5-turbo",
  messages: [
    {role: "system", content: "당신은 레시피를 추천하는 요리 도우미입니다."},
    {role: "user", content: userPrompt}
  ]
});
```

### Option 2: Supabase 레시피 데이터 참조
```javascript
// Supabase에서 레시피 조회
const { data: recipes } = await supabase
  .from('recipes')
  .select('*')
  .limit(5);

// LLM에게 컨텍스트로 전달
const context = recipes.map(r => `${r.name}: ${r.instructions}`).join('\n');
const response = await openai.chat.completions.create({
  model: "gpt-3.5-turbo",
  messages: [
    {role: "system", content: `레시피 데이터:\n${context}`},
    {role: "user", content: userPrompt}
  ]
});
```

---

## 📞 문의

**문서 버전 히스토리:**
- v0.1 (2026.01.29): 3시간 개발 버전으로 간소화 완료

---

**이 문서는 3시간 Proof of Concept 개발을 위한 간소화 버전입니다.**

