# 레시피 앱 설정 가이드

이 문서는 레시피 앱을 로컬 환경에서 설정하고 실행하는 방법을 안내합니다.

## 📋 사전 요구사항

- Node.js 18 이상
- npm 또는 yarn
- Supabase 계정 (무료)
- OpenAI API 키

## 🚀 설치 단계

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 변수를 설정하세요:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key
```

### 3. Supabase 프로젝트 설정

1. [Supabase](https://supabase.com)에 로그인하고 새 프로젝트를 생성합니다.
2. 프로젝트 설정에서 API URL과 anon key를 복사하여 `.env.local`에 붙여넣습니다.

### 4. 데이터베이스 마이그레이션 실행

Supabase 대시보드의 SQL Editor에서 다음 마이그레이션 파일을 순서대로 실행합니다:

#### 4.1 기본 테이블 생성 (이미 있으면 건너뛰기)

`supabase/migrations/001_create_recipes_table.sql` 내용을 실행

#### 4.2 확장 스키마 생성

`supabase/migrations/002_expand_recipe_schema.sql` 전체 내용을 복사하여 SQL Editor에 붙여넣고 실행합니다.

이 마이그레이션은 다음을 생성합니다:
- `recipe_ratings` 테이블 (별점 및 후기)
- `recipe_photos` 테이블 (사용자 요리 사진)
- `user_recipes` 테이블 (저장된 레시피)
- `recipes` 테이블 확장 (설명, 조리시간, 난이도 등)
- `recipe_stats` 뷰 (집계 통계)
- 샘플 데이터 (8개의 한식 레시피)

### 5. Supabase Storage 버킷 생성

1. Supabase 대시보드에서 **Storage** 메뉴로 이동
2. **New bucket** 클릭
3. 다음 설정으로 버킷 생성:
   - **Name**: `recipe-photos`
   - **Public bucket**: ✅ (체크)
   - **File size limit**: 5MB
   - **Allowed MIME types**: `image/jpeg`, `image/png`, `image/webp`

### 6. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API 라우트
│   │   ├── recipes/       # 레시피 관련 API
│   │   └── upload/        # 사진 업로드 API
│   ├── recipes/           # 레시피 페이지
│   │   ├── [id]/         # 레시피 상세
│   │   └── page.tsx      # 레시피 목록
│   ├── chat/             # 챗봇 페이지
│   └── page.tsx          # 대시보드
├── features/              # Feature 모듈 (FSD)
│   ├── recipe-dashboard/ # 대시보드 기능
│   ├── recipe-list/      # 레시피 목록 기능
│   ├── recipe-detail/    # 레시피 상세 기능
│   └── chat/             # 챗봇 기능
├── entities/             # 도메인 엔티티
│   └── recipe/           # 레시피 타입 정의
└── shared/               # 공유 컴포넌트
    └── ui/               # UI 컴포넌트
        ├── glass-card/
        ├── recipe-card/
        ├── rating-stars/
        └── stats-card/
```

## 🎯 주요 기능

### 1. 대시보드 (/)
- 4개의 카드 그리드
- AI 챗봇 미니 위젯
- Best 레시피 (별점 기준)
- 오늘의 추천 (LLM 생성)
- 통계 (레시피, 평가, 사진 개수)

### 2. 레시피 목록 (/recipes)
- 필터링 (카테고리, 난이도)
- 정렬 (최신순, 별점순, 인기순)
- 레시피 카드 그리드

### 3. 레시피 상세 (/recipes/[id])
- 재료 체크리스트
- 단계별 조리법
- 별점 및 후기 시스템
- "내가 만듦" 사진 업로드
- AI 개선 제안

### 4. AI 챗봇 (/chat)
- OpenAI GPT 기반 대화
- 재료 기반 레시피 추천

## 🛠️ 개발 명령어

```bash
# 개발 서버 시작
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm start

# Lint 실행
npm run lint
```

## 🔧 문제 해결

### Supabase 연결 오류
- `.env.local` 파일의 환경 변수를 확인하세요
- Supabase 프로젝트가 활성화되어 있는지 확인하세요

### 이미지 업로드 실패
- Storage 버킷 `recipe-photos`가 생성되었는지 확인하세요
- 버킷이 Public으로 설정되었는지 확인하세요

### OpenAI API 오류
- `OPENAI_API_KEY`가 올바르게 설정되었는지 확인하세요
- API 사용량 한도를 확인하세요

## 📚 기술 스택

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS, Shadcn UI
- **State**: React Query, Zustand
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **AI**: OpenAI GPT-3.5-turbo
- **Architecture**: Feature-Sliced Design (FSD)

## 🎨 디자인 시스템

- **테마**: 다크 글래스모피즘
- **주 색상**: Purple (#A855F7)
- **카드**: `bg-white/[0.03] backdrop-blur-xl`
- **호버**: `hover:bg-white/[0.06]`

## 📝 다음 단계

1. **인증 시스템 추가**: Supabase Auth로 사용자 인증 구현
2. **레시피 생성**: 사용자가 직접 레시피를 작성할 수 있는 기능
3. **소셜 기능**: 팔로우, 좋아요, 댓글
4. **검색 기능**: 전문 검색 (재료, 태그, 이름)
5. **모바일 앱**: React Native로 모바일 앱 개발

## 📧 문의

문제가 발생하거나 질문이 있으시면 이슈를 등록해주세요.
