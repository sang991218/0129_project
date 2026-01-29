# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application created using [EasyNext](https://github.com/easynext/easynext), a Korean-focused Next.js starter template. The project uses the App Router with TypeScript, React 19, and includes pre-configured integrations for common libraries and Supabase.

## Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Test Supabase connection (requires .env.local setup)
node scripts/test-supabase.js
```

## Project Structure

This project follows **Feature-Sliced Design (FSD)** architecture. The current structure will transition to:

```
src/
├── app/                    # Next.js App Router - Entry points, global config, providers, routing
│   ├── layout.tsx         # Root layout with font configuration
│   ├── providers.tsx      # Client-side providers (React Query, Theme)
│   └── page.tsx           # Homepage
├── pages/                  # Complete page units (1:1 mapping with URL paths)
├── widgets/                # Independent, composable UI blocks (header, sidebar, dashboard)
├── features/               # User interaction features (create-account, delete-comment, filter-list)
├── entities/               # Business domain data structures (user, product, order)
└── shared/                 # Reusable shared code
    ├── api/               # API clients
    ├── config/            # Configuration files
    ├── lib/               # Utility functions
    └── ui/                # Shared UI components (Shadcn UI)

supabase/
└── migrations/            # Supabase database migrations

scripts/
└── test-supabase.js      # Supabase connection test script
```

## Architecture

### Provider Setup

The app uses a centralized provider pattern in `src/app/providers.tsx`:
- **React Query**: Configured with SSR-aware QueryClient (60s staleTime default)
- **Theme Provider**: next-themes for dark mode support with system preference detection
- Important: Providers file is marked 'use client' due to useContext dependencies

### Path Aliases

TypeScript paths are configured in `tsconfig.json`:
- `@/*` maps to `src/*`
- FSD layer imports follow strict hierarchy:
  - Features: `@/features/create-account`
  - Entities: `@/entities/user`
  - Shared: `@/shared/ui/button`, `@/shared/lib/utils`
- Legacy imports (transitioning to FSD):
  - `@/components/ui/button` → moving to `@/shared/ui/button`
  - `@/hooks/use-toast` → moving to appropriate FSD layer

### Styling

- **Tailwind CSS**: Uses CSS variables for theming (HSL color system)
- **Class Merging**: Use `cn()` utility from `@/lib/utils` to merge Tailwind classes
- **Dark Mode**: Configured via `class` strategy in tailwind.config.ts
- **Typography**: Uses Geist Sans and Geist Mono fonts loaded in root layout

### Supabase Integration

The project includes Supabase setup:
- Migration files in `supabase/migrations/`
- Environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Test script available: `node scripts/test-supabase.js`
- Example table: `recipes` with RLS enabled

## Code Architecture: Feature-Sliced Design (FSD)

### Core Principle

Structure code around **user features** rather than technical categories (components, hooks, utils).

### Layer Hierarchy (Top → Bottom)

```
app/        # Entry points, global settings, providers, routing
pages/      # Complete page units (1:1 mapping with URL paths)
widgets/    # Independent, composable UI blocks (header, sidebar, dashboard)
features/   # User interaction features (create-account, delete-comment, filter-list)
entities/   # Business domain data structures (user, product, order)
shared/     # Reusable shared code (api, config, lib, ui)
```

### Strict Rules

#### 1. Layer Import Rules

- Higher layers can only import from lower layers
- Same-level layer imports are forbidden
- Reverse imports are strictly prohibited

```
✅ features/ → entities/ → shared/
✅ pages/ → widgets/ → features/
❌ entities/ → features/
❌ features/A → features/B
```

#### 2. Slice Structure

Each slice is organized by business domain:

```
features/
  create-account/
    model/      # State and logic
    ui/         # Components
    api/        # API calls
    lib/        # Utilities
    index.ts    # Public API
```

#### 3. Public API Rules

- Each slice exports only through index.ts
- Star exports (`export *`) are forbidden
- Use explicit named exports only

```typescript
// ✅ Correct approach
export { CreateAccountForm } from './ui/CreateAccountForm';
export { useCreateAccount } from './model/useCreateAccount';

// ❌ Forbidden
export * from './ui';
```

### File Creation Guidelines

When adding new features:

1. Determine which layer the feature belongs to
2. Name slices using verb+noun format (create-account, filter-transactions)
3. Organize slice internals by segments (model, ui, api, lib)
4. Export only Public API through index.ts

### Benefits

- Code changes are isolated to a single slice
- Minimizes code conflicts between team members
- Clear responsibility and ownership for debugging

## Key Configuration Notes

### Next.js Config (`next.config.ts`)
- ESLint errors are ignored during builds (`ignoreDuringBuilds: true`)
- Image optimization allows all remote hostnames (`hostname: '**'`)

### TypeScript Config
- Strict mode enabled with exceptions:
  - `strictNullChecks: false`
  - `noImplicitAny: false`
- Target: ES2017

### Shadcn UI
- Configuration file: `components.json`
- Base color: neutral
- CSS variables enabled for theming
- RSC (React Server Components) enabled

## Pre-installed Libraries

**State Management & Data Fetching:**
- `@tanstack/react-query` - Server state management
- `zustand` - Client state management
- `axios` - HTTP client

**Forms & Validation:**
- `react-hook-form` - Form handling
- `@hookform/resolvers` - Form validation resolvers
- `zod` - Schema validation

**UI Components:**
- `@radix-ui/*` - Headless UI primitives
- `lucide-react` - Icon library
- `framer-motion` - Animation library
- `next-themes` - Dark mode support

**Utilities:**
- `date-fns` - Date manipulation
- `es-toolkit` - Modern lodash alternative
- `ts-pattern` - Pattern matching for TypeScript
- `react-use` - Collection of React hooks
- `clsx` + `tailwind-merge` - Class name utilities

## EasyNext CLI Commands

The project was created with EasyNext and supports additional setup commands:

```bash
# Switch to Korean language version
easynext lang ko

# Setup Supabase
easynext supabase

# Setup authentication
easynext auth          # General auth setup
easynext auth idpw     # ID/PW login
easynext auth kakao    # Kakao login

# Integrate services
easynext gtag          # Google Analytics
easynext clarity       # Microsoft Clarity
easynext channelio     # ChannelIO
easynext sentry        # Sentry error tracking
easynext adsense       # Google Adsense
```

## Working with Forms

Use react-hook-form with zod validation:
1. Define schema with zod
2. Use `@hookform/resolvers/zod` for validation
3. Form components from `@/components/ui/form` are pre-configured

## Working with Queries

React Query is configured for SSR:
- Server: Creates new QueryClient per request
- Client: Reuses singleton QueryClient
- Default staleTime: 60 seconds

## Environment Variables

Copy `.env.example` to `.env.local` and configure:
- Supabase credentials (if using Supabase)
- Any additional service API keys
