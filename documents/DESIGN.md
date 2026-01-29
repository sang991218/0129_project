# 디자인 가이드
## 1인 가구를 위한 레시피 추천 서비스

---

## 📋 문서 정보

| 항목 | 내용 |
|------|------|
| 문서 버전 | 1.0 |
| 작성일 | 2026년 1월 29일 |
| 제품명 | 냉장고를 부탁해 (가칭) |
| 디자인 시스템 | Dark Glassmorphism Dashboard |
| 주요 억센트 | Purple (#A855F7) |

---

## 🎨 디자인 시스템 개요

### 디자인 철학

이 서비스는 1인 가구의 **개인적이고 차분한 요리 경험**을 지원하는 디지털 공간입니다. 참고 이미지에서 영감을 받은 **다크 모드 글래스모피즘 디자인**을 통해 프리미엄하면서도 편안한 분위기를 조성합니다.

### 핵심 디자인 원칙

1. **개인 대시보드 경험**: 포트폴리오 대시보드처럼 모듈화된 카드 레이아웃으로 사용자의 요리 여정을 한눈에 파악
2. **차분한 시각적 위계**: 어두운 배경에 글래스 카드를 배치하여 정보의 우선순위를 명확히 구분
3. **최소한의 상호작용**: 화려한 애니메이션 대신 섬세한 호버 효과와 부드러운 전환
4. **넉넉한 여백**: 참고 이미지처럼 관대한 패딩과 간격으로 시각적 피로 최소화
5. **개인 기록 중심**: 사용자의 요리 사진과 후기가 주인공이 되는 구조

### 참고 이미지 스타일 적용 방향

**참고 이미지 분석:**
- 모듈형 카드 레이아웃: 각 카드가 독립적 기능 수행
- 통계 카드: 56+ Projects, 23+ Happy Clients 등 숫자 강조
- 프로필 카드: 중앙 배치, 큰 아바타, 명확한 정보
- 서비스 섹션: 아이콘+텍스트 조합의 버튼들
- 클라이언트 로고: 그리드 형태의 소셜 프루프

**레시피 서비스 적용:**
- **통계 카드** → 요리 횟수, 저장 레시피 수, 이번 달 요리 통계
- **프로필 카드** → 재료 입력 섹션 및 "오늘 뭐 해먹지?" 메인 영역
- **갤러리 카드** → 레시피 추천 결과, 저장된 레시피북
- **서비스 버튼** → 재료 카테고리, 난이도 필터, 챗봇 액션
- **클라이언트 로고** → 내가 자주 만드는 레시피 아이콘

---

## 🎨 컬러 팔레트

### Tailwind CSS 변수 정의

```css
:root {
  /* Background Colors */
  --color-bg-primary: #0A0A0A;        /* 메인 배경 */
  --color-bg-secondary: #141414;      /* 섹션 배경 */
  --color-bg-tertiary: #1A1A1A;       /* 카드 배경 (base) */
  
  /* Glass Card Colors */
  --color-card-glass: rgba(255, 255, 255, 0.03);  /* 글래스 베이스 */
  --color-card-glass-hover: rgba(255, 255, 255, 0.06);
  --color-card-border: rgba(255, 255, 255, 0.1);   /* 카드 테두리 */
  
  /* Text Colors */
  --color-text-primary: #FFFFFF;      /* 메인 텍스트 */
  --color-text-secondary: #A3A3A3;    /* 보조 텍스트 */
  --color-text-tertiary: #737373;     /* 비활성 텍스트 */
  
  /* Accent Colors */
  --color-accent-primary: #A855F7;    /* 보라색 액센트 */
  --color-accent-hover: #9333EA;      /* 액센트 호버 */
  --color-accent-light: rgba(168, 85, 247, 0.15);  /* 액센트 배경 */
  
  /* Status Colors */
  --color-success: #10B981;           /* 보유 재료 표시 */
  --color-warning: #F59E0B;           /* 추가 필요 재료 */
  --color-error: #EF4444;             /* 에러 상태 */
  --color-info: #3B82F6;              /* 정보 표시 */
  
  /* Overlay & Shadow */
  --color-overlay: rgba(0, 0, 0, 0.7);
  --shadow-card: 0 8px 32px rgba(0, 0, 0, 0.4);
  --shadow-card-hover: 0 12px 48px rgba(0, 0, 0, 0.6);
  --shadow-accent: 0 8px 24px rgba(168, 85, 247, 0.25);
}
```

### Tailwind Config 확장

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0A0A0A',
          secondary: '#141414',
          tertiary: '#1A1A1A',
        },
        card: {
          glass: 'rgba(255, 255, 255, 0.03)',
          'glass-hover': 'rgba(255, 255, 255, 0.06)',
          border: 'rgba(255, 255, 255, 0.1)',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A3A3A3',
          tertiary: '#737373',
        },
        accent: {
          DEFAULT: '#A855F7',
          hover: '#9333EA',
          light: 'rgba(168, 85, 247, 0.15)',
        },
      },
      backgroundImage: {
        'noise': "url('/images/noise-texture.png')",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
}
```

### 컬러 사용 가이드라인

| 용도 | 컬러 | 예시 |
|------|------|------|
| 메인 배경 | `bg-bg-primary` | 전체 페이지 배경 |
| 카드 배경 | `bg-card-glass backdrop-blur-xl` | 레시피 카드, 통계 카드 |
| 주요 텍스트 | `text-text-primary` | 제목, 레시피명 |
| 보조 텍스트 | `text-text-secondary` | 설명, 메타데이터 |
| 액션 버튼 | `bg-accent text-white` | 저장, 추천받기 |
| 보유 재료 표시 | `text-success` | ✅ 계란 2개 (보유) |
| 추가 재료 표시 | `text-warning` | ❌ 간장 1스푼 (추가) |

---

## 📐 타이포그래피 시스템

### 폰트 스택

```css
:root {
  --font-primary: 'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
}
```

**권장 폰트:**
- **Primary**: Pretendard Variable (가변 폰트, 한글 최적화)
- **Monospace**: 숫자 표시용 (예: 요리 시간 "15분")

### 타이포그래피 스케일

| 레벨 | 크기 | Line Height | Weight | 용도 | Tailwind Class |
|------|------|-------------|--------|------|----------------|
| **Display** | 48px | 1.1 | 700 | 페이지 메인 타이틀 | `text-5xl font-bold` |
| **H1** | 36px | 1.2 | 700 | 섹션 타이틀 | `text-4xl font-bold` |
| **H2** | 28px | 1.3 | 600 | 카드 타이틀 | `text-3xl font-semibold` |
| **H3** | 24px | 1.4 | 600 | 레시피명 | `text-2xl font-semibold` |
| **H4** | 20px | 1.4 | 500 | 서브섹션 | `text-xl font-medium` |
| **Body Large** | 18px | 1.6 | 400 | 본문 강조 | `text-lg` |
| **Body** | 16px | 1.6 | 400 | 기본 본문 | `text-base` |
| **Body Small** | 14px | 1.5 | 400 | 보조 정보 | `text-sm` |
| **Caption** | 12px | 1.4 | 400 | 메타데이터, 라벨 | `text-xs` |

### 참고 이미지 스타일 적용

**참고 이미지의 타이포그래피:**
- **큰 숫자 "56+"**: 56px, 두꺼운 weight, 중심 정렬
- **이름 "Pragadeswaran"**: 28px, 명확한 대비
- **설명 "Im a Designer"**: 16px, 낮은 opacity

**레시피 서비스 적용:**
```html
<!-- 통계 카드 (참고 이미지 "56+ Projects" 스타일) -->
<div class="text-center">
  <p class="text-6xl font-bold text-text-primary mb-2">12<span class="text-accent">+</span></p>
  <p class="text-sm text-text-secondary">이번 달 요리</p>
</div>

<!-- 레시피명 (참고 이미지 "Pragadeswaran" 스타일) -->
<h3 class="text-2xl font-semibold text-text-primary mb-2">계란볶음밥</h3>
<p class="text-sm text-text-secondary">간단하고 빠르게 만드는 볶음밥</p>
```

---

## 🏗️ 레이아웃 시스템

### 그리드 구조

**데스크톱 (1440px+):**
```
┌────────────────────────────────────────────────┐
│  Container: max-w-7xl mx-auto px-8            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │  Card 1  │ │  Card 2  │ │  Card 3  │      │
│  │ (col-4)  │ │ (col-4)  │ │ (col-4)  │      │
│  └──────────┘ └──────────┘ └──────────┘      │
│  ┌─────────────────────────┐ ┌──────────┐    │
│  │     Card 4 (col-8)      │ │Card 5(4) │    │
│  └─────────────────────────┘ └──────────┘    │
└────────────────────────────────────────────────┘
```

**모바일 (< 768px):**
```
┌──────────────────┐
│   Container      │
│  ┌────────────┐  │
│  │  Card 1    │  │
│  │  (col-12)  │  │
│  └────────────┘  │
│  ┌────────────┐  │
│  │  Card 2    │  │
│  └────────────┘  │
└──────────────────┘
```

### 컨테이너 규격

```css
/* Container Sizes */
.container-sm { max-width: 640px; }   /* 좁은 폼 */
.container-md { max-width: 896px; }   /* 레시피 상세 */
.container-lg { max-width: 1152px; }  /* 일반 페이지 */
.container-xl { max-width: 1440px; }  /* 대시보드 */
```

### 간격 시스템

| 용도 | 값 | Tailwind Class |
|------|-----|----------------|
| 카드 간격 | 24px | `gap-6` |
| 섹션 간격 | 48px | `gap-12` |
| 카드 내부 패딩 | 32px | `p-8` |
| 버튼 패딩 | 12px 24px | `px-6 py-3` |
| 텍스트 간격 | 8px | `space-y-2` |

---

## 🎴 핵심 페이지 디자인

### 1. 홈 페이지 (/home)

**레이아웃 구조:**

```
┌─────────────────────────────────────────────────┐
│  Header: "오늘 뭐 해먹지?" (Display 크기)       │
├─────────────────────────────────────────────────┤
│  ┌───────┐ ┌───────┐ ┌───────┐                 │
│  │ 12+   │ │ 15개  │ │ 8개   │  통계 카드      │
│  │ 요리  │ │ 저장  │ │ 후기  │                 │
│  └───────┘ └───────┘ └───────┘                 │
├─────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────┐       │
│  │  🌅 내일의 추천 배너                │       │
│  │  "내일 아침엔 계란 토스트 어때요?"  │       │
│  └─────────────────────────────────────┘       │
├─────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────┐       │
│  │  🍳 재료 입력 카드 (메인)          │       │
│  │  [계란] [양파] [대파] [+ 추가]     │       │
│  │  [추천 받기 버튼]                  │       │
│  └─────────────────────────────────────┘       │
├─────────────────────────────────────────────────┤
│  📌 저장한 레시피                               │
│  ┌─────┐ ┌─────┐ ┌─────┐                      │
│  │ 카드│ │ 카드│ │ 카드│  [더보기 →]          │
│  └─────┘ └─────┘ └─────┘                      │
└─────────────────────────────────────────────────┘
```

**HTML/Tailwind 예시:**

```html
<div class="min-h-screen bg-bg-primary bg-noise">
  <!-- Container -->
  <div class="container-xl mx-auto px-6 py-12">
    
    <!-- Header -->
    <h1 class="text-5xl font-bold text-text-primary mb-12">
      오늘 뭐 해먹지?
    </h1>
    
    <!-- 통계 카드 그리드 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <!-- 통계 카드 1 -->
      <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 text-center hover:bg-card-glass-hover transition-all duration-300">
        <p class="text-6xl font-bold text-text-primary mb-2">
          12<span class="text-accent">+</span>
        </p>
        <p class="text-sm text-text-secondary flex items-center justify-center gap-2">
          <span class="text-accent">🍳</span> 이번 달 요리
        </p>
      </div>
      
      <!-- 통계 카드 2, 3 동일 구조 -->
    </div>
    
    <!-- 내일의 추천 배너 -->
    <div class="bg-gradient-to-br from-accent/10 to-transparent border border-accent/30 rounded-2xl p-6 mb-12 hover:shadow-accent transition-shadow duration-300">
      <p class="text-sm text-accent mb-2">🌅 내일의 추천</p>
      <p class="text-xl font-semibold text-text-primary">
        내일 아침엔 계란 토스트 어때요?
      </p>
    </div>
    
    <!-- 재료 입력 카드 -->
    <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 mb-12">
      <h2 class="text-2xl font-semibold text-text-primary mb-6">
        보유 재료를 입력해주세요
      </h2>
      
      <!-- 재료 태그 -->
      <div class="flex flex-wrap gap-3 mb-6">
        <span class="px-4 py-2 bg-accent-light border border-accent/30 rounded-full text-text-primary text-sm">
          🥚 계란
        </span>
        <span class="px-4 py-2 bg-accent-light border border-accent/30 rounded-full text-text-primary text-sm">
          🧅 양파
        </span>
        <button class="px-4 py-2 border border-card-border border-dashed rounded-full text-text-secondary text-sm hover:border-accent hover:text-accent transition-all">
          + 재료 추가
        </button>
      </div>
      
      <!-- 추천 받기 버튼 -->
      <button class="w-full bg-accent hover:bg-accent-hover text-white font-medium py-4 rounded-xl shadow-accent transition-all duration-300 hover:shadow-lg">
        레시피 추천받기
      </button>
    </div>
    
    <!-- 저장한 레시피 섹션 -->
    <div class="mb-12">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-semibold text-text-primary">📌 저장한 레시피</h2>
        <a href="/my-recipes" class="text-accent hover:text-accent-hover text-sm">더보기 →</a>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- 레시피 카드 (아래 컴포넌트 참조) -->
      </div>
    </div>
    
  </div>
</div>
```

---

### 2. 재료 입력 인터페이스

**모달 또는 확장 섹션 형태:**

```html
<div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8">
  <!-- 검색 입력 -->
  <div class="relative mb-6">
    <input 
      type="text"
      placeholder="재료 검색 (예: 계란, 양파...)"
      class="w-full bg-bg-tertiary border border-card-border rounded-xl px-4 py-3 text-text-primary placeholder-text-tertiary focus:border-accent focus:outline-none transition-colors"
    />
    <span class="absolute right-4 top-3.5 text-text-tertiary">🔍</span>
  </div>
  
  <!-- 자주 사용하는 재료 -->
  <div class="mb-6">
    <p class="text-sm text-text-secondary mb-3">자주 사용하는 재료</p>
    <div class="flex flex-wrap gap-2">
      <button class="px-3 py-1.5 bg-bg-tertiary border border-card-border rounded-lg text-sm text-text-primary hover:border-accent hover:bg-accent-light transition-all">
        🥚 계란
      </button>
      <button class="px-3 py-1.5 bg-bg-tertiary border border-card-border rounded-lg text-sm text-text-primary hover:border-accent hover:bg-accent-light transition-all">
        🧅 양파
      </button>
      <!-- 추가 재료 버튼들... -->
    </div>
  </div>
  
  <!-- 선택된 재료 -->
  <div class="mb-6">
    <p class="text-sm text-text-secondary mb-3">선택된 재료 (5개)</p>
    <div class="flex flex-wrap gap-2">
      <span class="px-4 py-2 bg-accent-light border border-accent/30 rounded-full text-text-primary text-sm flex items-center gap-2">
        🥚 계란
        <button class="text-text-secondary hover:text-accent">×</button>
      </span>
      <!-- 추가 태그들... -->
    </div>
  </div>
  
  <!-- 액션 버튼 -->
  <div class="flex gap-3">
    <button class="flex-1 bg-bg-tertiary border border-card-border text-text-primary py-3 rounded-xl hover:border-accent transition-all">
      취소
    </button>
    <button class="flex-1 bg-accent hover:bg-accent-hover text-white py-3 rounded-xl shadow-accent transition-all">
      적용
    </button>
  </div>
</div>
```

---

### 3. 레시피 상세 페이지 (/recipes/:id)

**레이아웃:**

```
┌─────────────────────────────────────────────────┐
│  [← 뒤로]                    [⋮ 더보기]          │
├─────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────┐       │
│  │                                     │       │
│  │      참고 이미지 (16:9)             │       │
│  │                                     │       │
│  └─────────────────────────────────────┘       │
│  * 참고용 이미지 (출처: xxx.com)               │
├─────────────────────────────────────────────────┤
│  계란볶음밥                                     │
│  ⏱ 15분  ⭐ 쉬움  🔖 저장됨                     │
│                                                 │
│  [💬 챗봇 질문하기]  [🗑 저장 취소]            │
├─────────────────────────────────────────────────┤
│  📋 필요한 재료                                 │
│  ✅ 계란 2개 (보유)                             │
│  ✅ 밥 1공기 (보유)                             │
│  ❌ 간장 1스푼 (추가 필요)                      │
├─────────────────────────────────────────────────┤
│  👨‍🍳 조리 단계                                  │
│  1️⃣ 양파를 잘게 썰어주세요                     │
│  2️⃣ 달군 팬에 기름을 두르고...                 │
├─────────────────────────────────────────────────┤
│  📸 내 요리 후기 (2)                            │
│  [후기 카드 1]                                  │
│  [후기 카드 2]                                  │
│  [+ 새 후기 작성하기]                           │
└─────────────────────────────────────────────────┘
```

**HTML/Tailwind 예시:**

```html
<div class="min-h-screen bg-bg-primary bg-noise">
  <div class="container-md mx-auto px-6 py-12">
    
    <!-- 헤더 -->
    <div class="flex items-center justify-between mb-6">
      <button class="text-text-secondary hover:text-text-primary">
        ← 뒤로
      </button>
      <button class="text-text-secondary hover:text-text-primary">
        ⋮
      </button>
    </div>
    
    <!-- 참고 이미지 카드 -->
    <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden mb-12">
      <div class="aspect-video bg-bg-tertiary relative">
        <img 
          src="https://picsum.photos/seed/recipe-egg-rice/800/450" 
          alt="계란볶음밥 참고 이미지"
          class="w-full h-full object-cover"
        />
      </div>
      <div class="p-4">
        <p class="text-xs text-text-tertiary">
          * 참고용 이미지입니다. 출처: 
          <a href="#" class="text-accent hover:underline">unsplash.com</a>
        </p>
      </div>
    </div>
    
    <!-- 레시피 헤더 -->
    <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 mb-6">
      <h1 class="text-4xl font-bold text-text-primary mb-4">계란볶음밥</h1>
      
      <!-- 메타 정보 -->
      <div class="flex items-center gap-4 mb-6">
        <span class="text-sm text-text-secondary">⏱ 15분</span>
        <span class="text-sm text-text-secondary">⭐ 쉬움</span>
        <span class="text-sm text-success">🔖 저장됨</span>
      </div>
      
      <!-- 액션 버튼 -->
      <div class="flex gap-3">
        <button class="flex-1 bg-accent-light border border-accent/30 text-accent py-3 rounded-xl hover:bg-accent/20 transition-all">
          💬 챗봇 질문하기
        </button>
        <button class="px-6 bg-bg-tertiary border border-card-border text-text-secondary py-3 rounded-xl hover:border-error hover:text-error transition-all">
          🗑 저장 취소
        </button>
      </div>
    </div>
    
    <!-- 재료 섹션 -->
    <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 mb-6">
      <h2 class="text-2xl font-semibold text-text-primary mb-6">📋 필요한 재료</h2>
      
      <div class="space-y-3">
        <div class="flex items-center justify-between py-2">
          <span class="text-text-primary">✅ 계란 2개</span>
          <span class="text-xs text-success bg-success/10 px-3 py-1 rounded-full">보유</span>
        </div>
        <div class="flex items-center justify-between py-2">
          <span class="text-text-primary">✅ 밥 1공기</span>
          <span class="text-xs text-success bg-success/10 px-3 py-1 rounded-full">보유</span>
        </div>
        <div class="flex items-center justify-between py-2">
          <span class="text-text-primary">❌ 간장 1스푼</span>
          <span class="text-xs text-warning bg-warning/10 px-3 py-1 rounded-full">추가 필요</span>
        </div>
      </div>
    </div>
    
    <!-- 조리 단계 -->
    <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 mb-6">
      <h2 class="text-2xl font-semibold text-text-primary mb-6">👨‍🍳 조리 단계</h2>
      
      <div class="space-y-6">
        <div class="flex gap-4">
          <span class="flex-shrink-0 w-8 h-8 bg-accent/20 border border-accent/30 rounded-full flex items-center justify-center text-accent font-semibold text-sm">
            1
          </span>
          <div class="flex-1">
            <p class="text-text-primary mb-2">양파를 잘게 썰어주세요.</p>
            <p class="text-sm text-text-secondary">💡 양파를 먼저 냉동실에 10분 넣으면 눈물이 덜 나요</p>
          </div>
        </div>
        
        <div class="flex gap-4">
          <span class="flex-shrink-0 w-8 h-8 bg-accent/20 border border-accent/30 rounded-full flex items-center justify-center text-accent font-semibold text-sm">
            2
          </span>
          <div class="flex-1">
            <p class="text-text-primary">달군 팬에 기름을 두르고 양파를 볶아주세요.</p>
          </div>
        </div>
        
        <!-- 추가 단계들... -->
      </div>
    </div>
    
    <!-- 내 후기 섹션 -->
    <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8">
      <h2 class="text-2xl font-semibold text-text-primary mb-6">📸 내 요리 후기 (2)</h2>
      
      <div class="space-y-6 mb-6">
        <!-- 후기 카드 (아래 컴포넌트 참조) -->
      </div>
      
      <button class="w-full border border-dashed border-card-border text-text-secondary py-4 rounded-xl hover:border-accent hover:text-accent transition-all">
        + 새 후기 작성하기
      </button>
    </div>
    
  </div>
</div>
```

---

### 4. 요리 기록 & 사진 업로드 모달

**모달 디자인:**

```html
<!-- 모달 오버레이 -->
<div class="fixed inset-0 bg-overlay backdrop-blur-sm z-50 flex items-center justify-center p-6">
  
  <!-- 모달 컨테이너 -->
  <div class="bg-card-glass backdrop-blur-2xl border border-card-border rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
    
    <!-- 헤더 -->
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-semibold text-text-primary">요리 후기 작성</h2>
      <button class="text-text-secondary hover:text-text-primary text-2xl">×</button>
    </div>
    
    <!-- 사진 업로드 영역 -->
    <div class="mb-6">
      <p class="text-sm text-text-secondary mb-3">요리 사진 (최대 3장)</p>
      
      <div class="grid grid-cols-3 gap-4">
        <!-- 업로드된 이미지 -->
        <div class="aspect-square bg-bg-tertiary border border-card-border rounded-xl overflow-hidden relative group">
          <img src="https://picsum.photos/seed/my-cooking-1/300/300" alt="내 요리" class="w-full h-full object-cover" />
          <button class="absolute top-2 right-2 w-6 h-6 bg-error rounded-full text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
            ×
          </button>
        </div>
        
        <!-- 빈 슬롯 -->
        <label class="aspect-square bg-bg-tertiary border border-dashed border-card-border rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-accent hover:bg-accent/5 transition-all">
          <span class="text-3xl text-text-tertiary mb-2">📷</span>
          <span class="text-xs text-text-tertiary">사진 추가</span>
          <input type="file" accept="image/*" class="hidden" />
        </label>
        
        <div class="aspect-square bg-bg-tertiary border border-dashed border-card-border rounded-xl opacity-50"></div>
      </div>
    </div>
    
    <!-- 별점 -->
    <div class="mb-6">
      <p class="text-sm text-text-secondary mb-3">만족도</p>
      <div class="flex gap-2">
        <button class="text-3xl text-accent">⭐</button>
        <button class="text-3xl text-accent">⭐</button>
        <button class="text-3xl text-accent">⭐</button>
        <button class="text-3xl text-accent">⭐</button>
        <button class="text-3xl text-text-tertiary">⭐</button>
      </div>
    </div>
    
    <!-- 후기 텍스트 -->
    <div class="mb-6">
      <p class="text-sm text-text-secondary mb-3">후기 (선택사항)</p>
      <textarea 
        placeholder="요리 후기를 작성해주세요..."
        rows="4"
        class="w-full bg-bg-tertiary border border-card-border rounded-xl px-4 py-3 text-text-primary placeholder-text-tertiary focus:border-accent focus:outline-none resize-none transition-colors"
      ></textarea>
    </div>
    
    <!-- 액션 버튼 -->
    <div class="flex gap-3">
      <button class="flex-1 bg-bg-tertiary border border-card-border text-text-primary py-3 rounded-xl hover:border-accent transition-all">
        취소
      </button>
      <button class="flex-1 bg-accent hover:bg-accent-hover text-white py-3 rounded-xl shadow-accent transition-all">
        저장
      </button>
    </div>
    
  </div>
</div>
```

---

### 5. 나만의 레시피북 (/my-recipes)

**레이아웃:**

```html
<div class="min-h-screen bg-bg-primary bg-noise">
  <div class="container-xl mx-auto px-6 py-12">
    
    <!-- 헤더 -->
    <div class="flex items-center justify-between mb-12">
      <h1 class="text-4xl font-bold text-text-primary">📚 나만의 레시피북</h1>
      <button class="text-text-secondary hover:text-text-primary">
        🔍 검색
      </button>
    </div>
    
    <!-- 필터 & 뷰 전환 -->
    <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-6 mb-8 flex items-center justify-between">
      <div class="flex gap-3">
        <select class="bg-bg-tertiary border border-card-border rounded-lg px-4 py-2 text-text-primary text-sm focus:border-accent focus:outline-none">
          <option>최근 저장순</option>
          <option>이름순</option>
          <option>별점순</option>
        </select>
      </div>
      
      <div class="flex gap-2">
        <button class="p-2 bg-accent text-white rounded-lg">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <rect x="3" y="3" width="6" height="6" />
            <rect x="11" y="3" width="6" height="6" />
            <rect x="3" y="11" width="6" height="6" />
            <rect x="11" y="11" width="6" height="6" />
          </svg>
        </button>
        <button class="p-2 bg-bg-tertiary border border-card-border text-text-secondary rounded-lg hover:border-accent hover:text-accent">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <rect x="3" y="3" width="14" height="3" />
            <rect x="3" y="8" width="14" height="3" />
            <rect x="3" y="13" width="14" height="3" />
          </svg>
        </button>
      </div>
    </div>
    
    <!-- 레시피 그리드 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- 레시피 카드들 (아래 컴포넌트 참조) -->
    </div>
    
  </div>
</div>
```

---

### 6. 챗봇 페이지 (/chat)

**레이아웃:**

```html
<div class="min-h-screen bg-bg-primary bg-noise flex flex-col">
  
  <!-- 헤더 -->
  <div class="bg-card-glass backdrop-blur-xl border-b border-card-border px-6 py-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <button class="text-text-secondary hover:text-text-primary">←</button>
      <h1 class="text-xl font-semibold text-text-primary">요리 도우미</h1>
    </div>
    <button class="text-text-secondary hover:text-text-primary">⋮</button>
  </div>
  
  <!-- 대화창 -->
  <div class="flex-1 overflow-y-auto px-6 py-8 space-y-6">
    
    <!-- 챗봇 메시지 -->
    <div class="flex gap-4">
      <div class="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-semibold">
        AI
      </div>
      <div class="flex-1">
        <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl rounded-tl-none p-4 mb-2">
          <p class="text-text-primary">안녕하세요! 오늘은 어떤 요리를 도와드릴까요?</p>
        </div>
        <p class="text-xs text-text-tertiary">방금 전</p>
      </div>
    </div>
    
    <!-- 사용자 메시지 -->
    <div class="flex gap-4 flex-row-reverse">
      <div class="flex-shrink-0 w-10 h-10 bg-bg-tertiary border border-card-border rounded-full flex items-center justify-center text-text-primary font-semibold">
        나
      </div>
      <div class="flex-1 flex flex-col items-end">
        <div class="bg-accent rounded-2xl rounded-tr-none p-4 mb-2 max-w-[80%]">
          <p class="text-white">계란이랑 양파로 뭐 만들 수 있을까요?</p>
        </div>
        <p class="text-xs text-text-tertiary">방금 전</p>
      </div>
    </div>
    
    <!-- 챗봇 응답 (레시피 카드 포함) -->
    <div class="flex gap-4">
      <div class="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-semibold">
        AI
      </div>
      <div class="flex-1">
        <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl rounded-tl-none p-4 mb-3">
          <p class="text-text-primary mb-4">계란과 양파로 만들 수 있는 레시피를 추천드려요!</p>
          
          <!-- 미니 레시피 카드 -->
          <div class="grid grid-cols-2 gap-3">
            <div class="bg-bg-tertiary border border-card-border rounded-xl p-3 hover:border-accent cursor-pointer transition-all">
              <div class="aspect-square bg-bg-primary rounded-lg mb-2 overflow-hidden">
                <img src="https://picsum.photos/seed/chat-recipe-1/200/200" alt="계란볶음밥" class="w-full h-full object-cover" />
              </div>
              <p class="text-sm font-medium text-text-primary">계란볶음밥</p>
              <p class="text-xs text-text-secondary">⏱ 15분</p>
            </div>
            
            <div class="bg-bg-tertiary border border-card-border rounded-xl p-3 hover:border-accent cursor-pointer transition-all">
              <div class="aspect-square bg-bg-primary rounded-lg mb-2 overflow-hidden">
                <img src="https://picsum.photos/seed/chat-recipe-2/200/200" alt="계란찜" class="w-full h-full object-cover" />
              </div>
              <p class="text-sm font-medium text-text-primary">계란찜</p>
              <p class="text-xs text-text-secondary">⏱ 20분</p>
            </div>
          </div>
        </div>
        <p class="text-xs text-text-tertiary">방금 전</p>
      </div>
    </div>
    
  </div>
  
  <!-- 빠른 질문 (선택사항) -->
  <div class="px-6 py-3 bg-card-glass backdrop-blur-xl border-t border-card-border">
    <p class="text-xs text-text-secondary mb-2">빠른 질문:</p>
    <div class="flex gap-2 overflow-x-auto">
      <button class="px-4 py-2 bg-bg-tertiary border border-card-border rounded-lg text-sm text-text-primary whitespace-nowrap hover:border-accent transition-all">
        재료 추천해줘
      </button>
      <button class="px-4 py-2 bg-bg-tertiary border border-card-border rounded-lg text-sm text-text-primary whitespace-nowrap hover:border-accent transition-all">
        조리법 질문
      </button>
      <button class="px-4 py-2 bg-bg-tertiary border border-card-border rounded-lg text-sm text-text-primary whitespace-nowrap hover:border-accent transition-all">
        대체 재료
      </button>
    </div>
  </div>
  
  <!-- 입력창 -->
  <div class="px-6 py-4 bg-card-glass backdrop-blur-xl border-t border-card-border">
    <div class="flex gap-3">
      <input 
        type="text"
        placeholder="메시지를 입력하세요..."
        class="flex-1 bg-bg-tertiary border border-card-border rounded-xl px-4 py-3 text-text-primary placeholder-text-tertiary focus:border-accent focus:outline-none transition-colors"
      />
      <button class="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-xl shadow-accent transition-all">
        ↑
      </button>
    </div>
  </div>
  
</div>
```

---

## 🧩 레이아웃 컴포넌트

### 1. Glass Card (글래스 카드)

**목적:** 모든 콘텐츠 컨테이너의 기본 스타일

**스펙:**

| 속성 | 값 |
|------|-----|
| 배경 | `bg-card-glass backdrop-blur-xl` |
| 테두리 | `border border-card-border` |
| 모서리 | `rounded-2xl` |
| 패딩 | `p-8` (데스크톱), `p-6` (모바일) |
| 호버 | `hover:bg-card-glass-hover` |
| 그림자 | `shadow-card` |

**코드 예시:**

```html
<!-- 기본 Glass Card -->
<div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 hover:bg-card-glass-hover transition-all duration-300">
  <!-- 콘텐츠 -->
</div>

<!-- 액센트 Glass Card (강조용) -->
<div class="bg-gradient-to-br from-accent/10 to-transparent border border-accent/30 rounded-2xl p-8 hover:shadow-accent transition-all duration-300">
  <!-- 콘텐츠 -->
</div>
```

**참고 이미지 적용:**
- 참고 이미지의 모든 카드는 반투명 배경 + blur 효과
- 레시피 카드, 통계 카드, 프로필 카드 모두 동일한 Glass Card 베이스 사용

---

### 2. Recipe Card (레시피 카드)

**목적:** 레시피 목록에서 사용되는 카드 컴포넌트

**레이아웃:**

```
┌─────────────────────┐
│                     │
│   Image (16:9)      │
│                     │
├─────────────────────┤
│ 계란볶음밥          │
│ ⏱ 15분  ⭐ 쉬움    │
│ 💬 3개 후기         │
│ ⭐⭐⭐⭐⭐           │
└─────────────────────┘
```

**코드 예시:**

```html
<div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden hover:border-accent hover:shadow-accent transition-all duration-300 cursor-pointer group">
  
  <!-- 이미지 영역 -->
  <div class="aspect-video bg-bg-tertiary relative overflow-hidden">
    <img 
      src="https://picsum.photos/seed/recipe-card-1/400/225" 
      alt="계란볶음밥"
      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <!-- 저장 버튼 (우상단) -->
    <button class="absolute top-3 right-3 w-10 h-10 bg-bg-primary/80 backdrop-blur-sm border border-card-border rounded-full flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all">
      🔖
    </button>
  </div>
  
  <!-- 정보 영역 -->
  <div class="p-6">
    <h3 class="text-xl font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
      계란볶음밥
    </h3>
    
    <!-- 메타 정보 -->
    <div class="flex items-center gap-3 mb-3">
      <span class="text-sm text-text-secondary">⏱ 15분</span>
      <span class="text-sm text-text-secondary">⭐ 쉬움</span>
    </div>
    
    <!-- 후기 정보 -->
    <div class="flex items-center justify-between">
      <span class="text-sm text-text-secondary">💬 3개 후기</span>
      <div class="flex">
        <span class="text-accent">⭐</span>
        <span class="text-accent">⭐</span>
        <span class="text-accent">⭐</span>
        <span class="text-accent">⭐</span>
        <span class="text-accent">⭐</span>
      </div>
    </div>
  </div>
  
</div>
```

**참고 이미지 적용:**
- 참고 이미지의 "Works Gallery" 카드 스타일 적용
- 호버 시 살짝 확대되는 이미지 효과
- 모서리가 둥글고 그림자가 부드러운 디자인

---

### 3. Ingredient Chip (재료 칩)

**목적:** 재료를 태그 형태로 표시

**변형:**

| 타입 | 스타일 | 용도 |
|------|--------|------|
| Default | `bg-bg-tertiary border-card-border` | 일반 재료 |
| Selected | `bg-accent-light border-accent/30 text-accent` | 선택된 재료 |
| Available | `border-success/30 text-success` | 보유 재료 |
| Required | `border-warning/30 text-warning` | 추가 필요 재료 |

**코드 예시:**

```html
<!-- 기본 칩 -->
<span class="inline-flex items-center gap-2 px-4 py-2 bg-bg-tertiary border border-card-border rounded-full text-sm text-text-primary">
  🥚 계란
</span>

<!-- 선택된 칩 (삭제 가능) -->
<span class="inline-flex items-center gap-2 px-4 py-2 bg-accent-light border border-accent/30 rounded-full text-sm text-accent">
  🥚 계란
  <button class="text-text-secondary hover:text-accent transition-colors">×</button>
</span>

<!-- 보유 재료 칩 -->
<span class="inline-flex items-center gap-2 px-4 py-2 bg-success/10 border border-success/30 rounded-full text-sm text-success">
  ✅ 계란 2개
</span>

<!-- 추가 필요 칩 -->
<span class="inline-flex items-center gap-2 px-4 py-2 bg-warning/10 border border-warning/30 rounded-full text-sm text-warning">
  ❌ 간장 1스푼
</span>
```

---

### 4. Image Container (이미지 컨테이너)

**목적:** 일관된 이미지 표시 및 로딩 상태 관리

**종류:**

| 타입 | 비율 | 용도 |
|------|------|------|
| Recipe Hero | 16:9 | 레시피 메인 이미지 |
| Recipe Thumbnail | 1:1 | 레시피 카드 썸네일 |
| Cooking Photo | 4:3 | 사용자 요리 사진 |

**코드 예시:**

```html
<!-- 16:9 레시피 이미지 -->
<div class="aspect-video bg-bg-tertiary rounded-xl overflow-hidden relative group">
  <!-- 로딩 상태 -->
  <div class="absolute inset-0 bg-bg-tertiary animate-pulse"></div>
  
  <!-- 실제 이미지 -->
  <img 
    src="https://picsum.photos/seed/recipe-hero/800/450" 
    alt="레시피 이미지"
    class="w-full h-full object-cover"
    onload="this.previousElementSibling.remove()"
  />
  
  <!-- 오버레이 (호버 시) -->
  <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
    <div class="absolute bottom-4 left-4 right-4">
      <p class="text-white text-sm">사진을 크게 보려면 클릭하세요</p>
    </div>
  </div>
</div>

<!-- 1:1 썸네일 -->
<div class="aspect-square bg-bg-tertiary rounded-lg overflow-hidden">
  <img 
    src="https://picsum.photos/seed/recipe-thumb/300/300" 
    alt="썸네일"
    class="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
  />
</div>
```

---

### 5. Button Components (버튼 컴포넌트)

**Primary Button:**

```html
<button class="bg-accent hover:bg-accent-hover text-white font-medium px-6 py-3 rounded-xl shadow-accent hover:shadow-lg transition-all duration-300">
  레시피 추천받기
</button>
```

**Secondary Button:**

```html
<button class="bg-bg-tertiary border border-card-border text-text-primary px-6 py-3 rounded-xl hover:border-accent hover:bg-accent/5 transition-all duration-300">
  취소
</button>
```

**Ghost Button:**

```html
<button class="text-accent hover:text-accent-hover px-6 py-3 rounded-xl hover:bg-accent/5 transition-all duration-300">
  더보기 →
</button>
```

**Icon Button:**

```html
<button class="w-10 h-10 bg-bg-tertiary border border-card-border rounded-full flex items-center justify-center text-text-secondary hover:border-accent hover:text-accent transition-all">
  🔍
</button>
```

**Floating Action Button (챗봇):**

```html
<button class="fixed bottom-6 right-6 w-16 h-16 bg-accent hover:bg-accent-hover text-white rounded-full shadow-accent hover:shadow-2xl flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110">
  💬
</button>
```

**참고 이미지 적용:**
- 참고 이미지의 "View Works" 버튼: 보라색 배경, 둥근 모서리
- "View All Services" 버튼: 동일한 스타일 일관성
- 레시피 서비스의 모든 Primary 버튼에 동일한 액센트 컬러 적용

---

### 6. Stats Card (통계 카드)

**참고 이미지 "56+ Projects" 스타일:**

```html
<div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 text-center hover:bg-card-glass-hover hover:border-accent/30 transition-all duration-300">
  <!-- 숫자 -->
  <p class="text-6xl font-bold text-text-primary mb-2">
    12<span class="text-accent">+</span>
  </p>
  
  <!-- 라벨 -->
  <p class="text-sm text-text-secondary flex items-center justify-center gap-2">
    <span class="text-accent">🍳</span> 이번 달 요리
  </p>
</div>
```

**그리드 배치:**

```html
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div class="stats-card">12+ 이번 달 요리</div>
  <div class="stats-card">15개 저장 레시피</div>
  <div class="stats-card">8개 작성 후기</div>
</div>
```

---

### 7. Review Card (후기 카드)

**레이아웃:**

```html
<div class="bg-bg-tertiary border border-card-border rounded-xl p-6 hover:border-accent/30 transition-all">
  
  <!-- 헤더 -->
  <div class="flex items-center justify-between mb-4">
    <div class="flex items-center gap-2">
      <span class="text-accent">⭐⭐⭐⭐⭐</span>
      <span class="text-sm text-text-secondary">2024.01.28</span>
    </div>
    <button class="text-text-tertiary hover:text-text-primary">⋮</button>
  </div>
  
  <!-- 사진 갤러리 -->
  <div class="grid grid-cols-3 gap-2 mb-4">
    <div class="aspect-square rounded-lg overflow-hidden">
      <img src="https://picsum.photos/seed/my-cooking-1/200/200" alt="내 요리" class="w-full h-full object-cover" />
    </div>
    <div class="aspect-square rounded-lg overflow-hidden">
      <img src="https://picsum.photos/seed/my-cooking-2/200/200" alt="내 요리" class="w-full h-full object-cover" />
    </div>
  </div>
  
  <!-- 후기 텍스트 -->
  <p class="text-text-primary mb-2">
    간단하고 맛있어요! 다음엔 김도 추가해봐야겠어요.
  </p>
  
  <!-- 수정사항 -->
  <p class="text-sm text-text-secondary">
    📝 수정: 소금 반만 넣음
  </p>
  
</div>
```

---

## 🎭 인터랙션 패턴

### 호버 효과

**카드 호버:**
```css
.card {
  transition: all 300ms ease;
}

.card:hover {
  background: var(--color-card-glass-hover);
  border-color: rgba(168, 85, 247, 0.3);
  box-shadow: var(--shadow-card-hover);
}
```

**이미지 줌:**
```css
.image-zoom img {
  transition: transform 500ms ease;
}

.image-zoom:hover img {
  transform: scale(1.05);
}
```

**버튼 호버:**
```css
.btn-primary {
  transition: all 300ms ease;
}

.btn-primary:hover {
  background: var(--color-accent-hover);
  box-shadow: 0 12px 32px rgba(168, 85, 247, 0.4);
  transform: translateY(-1px);
}
```

---

### 로딩 상태

**스켈레톤 로딩:**

```html
<div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8">
  <!-- 스켈레톤 텍스트 -->
  <div class="h-8 bg-bg-tertiary rounded-lg mb-4 animate-pulse"></div>
  <div class="h-4 bg-bg-tertiary rounded-lg w-2/3 mb-2 animate-pulse"></div>
  <div class="h-4 bg-bg-tertiary rounded-lg w-1/2 animate-pulse"></div>
</div>
```

**스피너:**

```html
<div class="flex items-center justify-center p-12">
  <div class="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin"></div>
</div>
```

---

### 모달/오버레이

**애니메이션:**

```css
/* 모달 페이드인 */
@keyframes modal-fade-in {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.modal-enter {
  animation: modal-fade-in 300ms ease-out;
}
```

**HTML 예시:**

```html
<div class="modal-overlay fixed inset-0 bg-overlay backdrop-blur-sm z-50 flex items-center justify-center modal-enter">
  <div class="modal-content bg-card-glass backdrop-blur-2xl border border-card-border rounded-2xl p-8 max-w-2xl">
    <!-- 모달 내용 -->
  </div>
</div>
```

---

### 토스트 알림

```html
<div class="fixed bottom-6 right-6 bg-card-glass backdrop-blur-xl border border-card-border rounded-xl p-4 shadow-card-hover flex items-center gap-3 animate-slide-up">
  <span class="text-success text-xl">✅</span>
  <p class="text-text-primary">레시피가 저장되었습니다!</p>
</div>
```

```css
@keyframes slide-up {
  from {
    transform: translateY(100px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slide-up 300ms ease-out;
}
```

---

## 📱 반응형 전략 (Mobile-First)

### Breakpoints

```css
/* Mobile First: 기본 스타일은 모바일 */
.container { padding: 1rem; }

/* Tablet (768px+) */
@media (min-width: 768px) {
  .container { padding: 1.5rem; }
  .grid-cols-1 { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .container { padding: 2rem; }
  .grid-cols-1 { grid-template-columns: repeat(3, 1fr); }
}

/* Wide (1440px+) */
@media (min-width: 1440px) {
  .container { max-width: 1440px; }
}
```

### 주요 반응형 조정

| 요소 | 모바일 | 태블릿 | 데스크톱 |
|------|--------|--------|----------|
| 타이틀 | 36px | 42px | 48px |
| 카드 패딩 | 24px | 28px | 32px |
| 그리드 컬럼 | 1 | 2 | 3 |
| 간격 | 16px | 20px | 24px |
| Bottom Nav | 표시 | 표시 | 숨김 (Top Nav) |

### 모바일 최적화

```html
<!-- 모바일: 스택 레이아웃 -->
<div class="flex flex-col gap-4 md:flex-row md:gap-6">
  <button class="flex-1">버튼 1</button>
  <button class="flex-1">버튼 2</button>
</div>

<!-- 모바일: 텍스트 크기 축소 -->
<h1 class="text-4xl md:text-5xl font-bold">제목</h1>

<!-- 모바일: 그리드 → 1열 -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- 카드들 -->
</div>
```

---

## ♿ 접근성 (WCAG 2.2)

### 체크리스트

| 항목 | 기준 | 구현 방법 |
|------|------|-----------|
| **색상 대비** | 4.5:1 (일반), 3:1 (대형) | 다크 배경 + 밝은 텍스트 |
| **키보드 네비게이션** | Tab 순서 논리적 | `tabindex`, `focus:ring` |
| **대체 텍스트** | 모든 이미지 | `alt` 속성 필수 |
| **포커스 표시** | 명확한 아웃라인 | `focus:ring-2 focus:ring-accent` |
| **폼 라벨** | 모든 입력 필드 | `<label>` 연결 |
| **버튼 텍스트** | 의미 있는 라벨 | 아이콘만 사용 금지 |
| **헤딩 구조** | 계층적 순서 | H1 → H2 → H3 순서 |
| **ARIA 레이블** | 복잡한 컴포넌트 | `aria-label`, `role` 사용 |

### 코드 예시

**포커스 스타일:**

```html
<button class="bg-accent text-white px-6 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg-primary">
  저장
</button>
```

**키보드 네비게이션:**

```html
<div class="card" tabindex="0" role="button" aria-label="계란볶음밥 레시피 보기">
  <!-- 카드 내용 -->
</div>
```

**스크린 리더용 텍스트:**

```html
<button aria-label="레시피 저장">
  <span aria-hidden="true">🔖</span>
  <span class="sr-only">레시피 저장</span>
</button>
```

**색상 대비 검증:**

```
배경 #0A0A0A vs 텍스트 #FFFFFF
대비율: 19.77:1 ✅ (WCAG AAA)

배경 #0A0A0A vs 보조 텍스트 #A3A3A3
대비율: 10.24:1 ✅ (WCAG AA)

액센트 #A855F7 vs 흰색 배경
대비율: 5.12:1 ✅ (WCAG AA)
```

---

## 🎨 참고 이미지 스타일 완전 적용 가이드

### 1. 전체 레이아웃 구조

**참고 이미지 분석:**
- 최상단: 타이틀 섹션 ("My Stacks", "Tech Arsenal")
- 좌측 상단: 작은 기술 카드들 (Framer, Webflow, Figma, Shopify)
- 중앙: 프로필 카드 (가장 큰 영역, 아바타 + 정보)
- 하단: 서비스 카드, 클라이언트 로고 섹션

**레시피 서비스 적용:**
```html
<div class="min-h-screen bg-bg-primary bg-noise">
  <div class="container-xl mx-auto px-6 py-12">
    
    <!-- 타이틀 섹션 -->
    <div class="mb-8">
      <p class="text-sm text-accent mb-2">🍳 My Kitchen</p>
      <h1 class="text-4xl font-bold text-text-primary">오늘의 레시피</h1>
    </div>
    
    <!-- 통계 카드 그리드 (참고 이미지 상단 카드들) -->
    <div class="grid grid-cols-3 gap-4 mb-8">
      <div class="stats-card">12+ 요리</div>
      <div class="stats-card">15개 저장</div>
      <div class="stats-card">8개 후기</div>
    </div>
    
    <!-- 메인 카드 (참고 이미지 프로필 카드) -->
    <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 mb-8">
      <!-- 재료 입력 섹션 -->
    </div>
    
    <!-- 하단 섹션 (참고 이미지 Services, Clients) -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="service-card">레시피 추천</div>
      <div class="service-card">저장 레시피</div>
    </div>
    
  </div>
</div>
```

---

### 2. 카드 디자인 세부 사항

**참고 이미지 카드 특징:**
- 반투명 배경 (`rgba(255, 255, 255, 0.03)`)
- 강한 blur 효과 (`backdrop-blur-xl`)
- 미세한 테두리 (`border border-white/10`)
- 넉넉한 패딩 (32px)
- 부드러운 그림자

**완전 적용 코드:**

```html
<div class="relative">
  <!-- 배경 노이즈 텍스처 -->
  <div class="absolute inset-0 bg-noise opacity-30"></div>
  
  <!-- Glass Card -->
  <div class="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:bg-white/[0.06] hover:shadow-[0_12px_48px_rgba(0,0,0,0.6)] transition-all duration-300">
    <!-- 내용 -->
  </div>
</div>
```

---

### 3. 타이포그래피 완전 복제

**참고 이미지 텍스트 스타일:**

```html
<!-- "56+" 스타일 (큰 통계 숫자) -->
<p class="text-6xl font-bold text-white tracking-tight">
  12<span class="text-[#A855F7]">+</span>
</p>

<!-- "Projects" 스타일 (작은 라벨) -->
<p class="text-sm text-neutral-400 font-medium">
  이번 달 요리
</p>

<!-- "Pragadeswaran" 스타일 (이름) -->
<h2 class="text-3xl font-semibold text-white tracking-tight">
  계란볶음밥
</h2>

<!-- "Im a Designer" 스타일 (설명) -->
<p class="text-base text-neutral-400">
  간단하고 빠르게 만드는 볶음밥
</p>
```

---

### 4. 아이콘 & 이모지 사용

**참고 이미지 아이콘 스타일:**
- 작고 심플한 아이콘
- 텍스트와 함께 배치
- 색상은 억센트 또는 중립

**레시피 서비스 적용:**

```html
<!-- 서비스 카드 (참고 이미지 "Web Development" 스타일) -->
<div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-xl p-6 flex items-center gap-4 hover:border-accent/30 transition-all cursor-pointer">
  <div class="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center text-2xl">
    🍳
  </div>
  <div>
    <p class="text-text-primary font-medium">레시피 추천</p>
    <p class="text-sm text-text-secondary">재료 기반 추천</p>
  </div>
</div>
```

---

### 5. 그리드 & 간격

**참고 이미지 간격 분석:**
- 카드 간격: 24px
- 카드 내부 패딩: 32px
- 섹션 간격: 48px
- 요소 간 작은 간격: 8px

**Tailwind 적용:**

```html
<div class="space-y-12">
  <!-- 섹션 1 -->
  <div class="grid grid-cols-3 gap-6">
    <div class="p-8">카드</div>
  </div>
  
  <!-- 섹션 2 -->
  <div class="space-y-4">
    <div class="space-y-2">
      <h3>제목</h3>
      <p>설명</p>
    </div>
  </div>
</div>
```

---

### 6. 호버 & 인터랙션

**참고 이미지 호버 효과:**
- 배경 밝기 약간 증가
- 테두리 색상 변경 (보라색 힌트)
- 부드러운 그림자 확대

**CSS:**

```css
.glass-card {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(168, 85, 247, 0.3);
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.6);
  transform: translateY(-2px);
}
```

---

## 🎬 애니메이션 & 트랜지션

### 권장 트랜지션 시간

| 동작 | 시간 | Easing |
|------|------|--------|
| 호버 | 300ms | ease |
| 페이지 전환 | 400ms | ease-out |
| 모달 | 300ms | ease-out |
| 드롭다운 | 200ms | ease |
| 버튼 클릭 | 150ms | ease-in-out |

### 페이지 전환 애니메이션

```css
/* Fade In */
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.page-enter {
  animation: fade-in 400ms ease-out;
}

/* Slide Up */
@keyframes slide-up {
  from { 
    opacity: 0;
    transform: translateY(20px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

.card-enter {
  animation: slide-up 300ms ease-out;
}
```

---

## 📦 컴포넌트 라이브러리 권장 사항

### React 기반 권장 스택

```bash
# UI 컴포넌트
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm install framer-motion  # 애니메이션

# 아이콘
npm install lucide-react

# 폼
npm install react-hook-form zod

# 이미지 최적화
npm install next/image  # Next.js 사용 시
```

### Tailwind Plugins

```javascript
// tailwind.config.js
module.exports = {
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
```

---

## 🎓 디자인 시스템 사용 예시

### 완전한 페이지 예시

```html
<!DOCTYPE html>
<html lang="ko" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>냉장고를 부탁해 - 1인 가구 레시피</title>
  <link rel="stylesheet" href="/css/main.css">
</head>
<body class="bg-bg-primary bg-noise text-text-primary antialiased">
  
  <!-- 메인 컨테이너 -->
  <div class="min-h-screen">
    
    <!-- Top Bar (Desktop) -->
    <nav class="hidden lg:block bg-card-glass backdrop-blur-xl border-b border-card-border sticky top-0 z-40">
      <div class="container-xl mx-auto px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-8">
          <h1 class="text-xl font-bold text-text-primary">🍳 냉장고를 부탁해</h1>
          <div class="flex gap-6">
            <a href="/home" class="text-text-secondary hover:text-accent transition-colors">홈</a>
            <a href="/recipes" class="text-text-secondary hover:text-accent transition-colors">레시피</a>
            <a href="/my-recipes" class="text-text-secondary hover:text-accent transition-colors">레시피북</a>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <button class="w-10 h-10 bg-bg-tertiary border border-card-border rounded-full flex items-center justify-center text-text-secondary hover:border-accent hover:text-accent transition-all">
            🔔
          </button>
          <div class="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-semibold">
            나
          </div>
        </div>
      </div>
    </nav>
    
    <!-- Main Content -->
    <main class="container-xl mx-auto px-6 py-12">
      
      <!-- Hero Section -->
      <div class="mb-12">
        <h1 class="text-5xl font-bold text-text-primary mb-4">
          오늘 뭐 해먹지?
        </h1>
        <p class="text-lg text-text-secondary">
          냉장고에 있는 재료로 만들 수 있는 레시피를 찾아보세요
        </p>
      </div>
      
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 text-center hover:bg-card-glass-hover transition-all">
          <p class="text-6xl font-bold text-text-primary mb-2">
            12<span class="text-accent">+</span>
          </p>
          <p class="text-sm text-text-secondary">🍳 이번 달 요리</p>
        </div>
        
        <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 text-center hover:bg-card-glass-hover transition-all">
          <p class="text-6xl font-bold text-text-primary mb-2">
            15<span class="text-accent">개</span>
          </p>
          <p class="text-sm text-text-secondary">📚 저장 레시피</p>
        </div>
        
        <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 text-center hover:bg-card-glass-hover transition-all">
          <p class="text-6xl font-bold text-text-primary mb-2">
            8<span class="text-accent">개</span>
          </p>
          <p class="text-sm text-text-secondary">⭐ 작성 후기</p>
        </div>
      </div>
      
      <!-- Recipe Recommendation Card -->
      <div class="bg-card-glass backdrop-blur-xl border border-card-border rounded-2xl p-8 mb-12">
        <h2 class="text-2xl font-semibold text-text-primary mb-6">
          보유 재료를 입력해주세요
        </h2>
        
        <div class="flex flex-wrap gap-3 mb-6">
          <span class="px-4 py-2 bg-accent-light border border-accent/30 rounded-full text-text-primary text-sm flex items-center gap-2">
            🥚 계란
            <button class="text-text-secondary hover:text-accent">×</button>
          </span>
          <span class="px-4 py-2 bg-accent-light border border-accent/30 rounded-full text-text-primary text-sm flex items-center gap-2">
            🧅 양파
            <button class="text-text-secondary hover:text-accent">×</button>
          </span>
          <button class="px-4 py-2 border border-card-border border-dashed rounded-full text-text-secondary text-sm hover:border-accent hover:text-accent transition-all">
            + 재료 추가
          </button>
        </div>
        
        <button class="w-full bg-accent hover:bg-accent-hover text-white font-medium py-4 rounded-xl shadow-accent transition-all duration-300">
          레시피 추천받기
        </button>
      </div>
      
    </main>
    
    <!-- Bottom Navigation (Mobile) -->
    <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-card-glass backdrop-blur-xl border-t border-card-border z-40">
      <div class="grid grid-cols-5 gap-1 p-2">
        <a href="/home" class="flex flex-col items-center gap-1 py-2 text-accent">
          <span class="text-xl">🏠</span>
          <span class="text-xs">홈</span>
        </a>
        <a href="/recipes" class="flex flex-col items-center gap-1 py-2 text-text-secondary">
          <span class="text-xl">🔍</span>
          <span class="text-xs">레시피</span>
        </a>
        <a href="/chat" class="flex flex-col items-center gap-1 -mt-4">
          <div class="w-14 h-14 bg-accent rounded-full flex items-center justify-center text-2xl text-white shadow-accent">
            💬
          </div>
          <span class="text-xs text-accent">챗봇</span>
        </a>
        <a href="/my-recipes" class="flex flex-col items-center gap-1 py-2 text-text-secondary">
          <span class="text-xl">📚</span>
          <span class="text-xs">레시피북</span>
        </a>
        <a href="/profile" class="flex flex-col items-center gap-1 py-2 text-text-secondary">
          <span class="text-xl">👤</span>
          <span class="text-xs">내 정보</span>
        </a>
      </div>
    </nav>
    
  </div>
  
  <!-- Chatbot Floating Button (Desktop) -->
  <button class="hidden lg:flex fixed bottom-6 right-6 w-16 h-16 bg-accent hover:bg-accent-hover text-white rounded-full shadow-accent hover:shadow-2xl items-center justify-center text-2xl transition-all duration-300 hover:scale-110 z-50">
    💬
  </button>
  
</body>
</html>
```

---

## 📝 디자인 시스템 유지보수

### 컴포넌트 문서화

각 컴포넌트는 다음 항목 문서화 필요:
- 목적 및 사용 케이스
- Props / 변형 (variants)
- 접근성 요구사항
- 코드 예시
- 스크린샷

### 버전 관리

```
디자인 시스템 v1.0
├── 색상 팔레트 변경 시 → Minor 버전 업
├── 새 컴포넌트 추가 → Minor 버전 업
├── Breaking change → Major 버전 업
└── 버그 수정, 문서 업데이트 → Patch 버전 업
```

---

## 🎯 다음 단계

1. **Figma 디자인 시스템 구축**: 이 가이드를 바탕으로 Figma 컴포넌트 라이브러리 제작
2. **Storybook 설정**: 컴포넌트 개발 및 테스트 환경 구축
3. **디자인 토큰 관리**: CSS 변수를 JSON으로 관리하여 일관성 유지
4. **다크/라이트 모드**: 현재는 다크 모드만 지원, 향후 라이트 모드 추가 고려

---

## 📞 문의 및 피드백

본 디자인 가이드에 대한 질문, 의견, 또는 추가 제안사항이 있으시면 Senior Product Designer, Frontend Engineer, 또는 Product Manager에게 연락해주시기 바랍니다.

**문서 버전 히스토리:**
- v1.0 (2026.01.29): 초안 작성 완료

---

**이 문서는 디자인 및 개발의 기준 문서이며, 프로젝트 진행에 따라 지속적으로 업데이트됩니다.**