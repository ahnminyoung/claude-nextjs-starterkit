# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm run dev      # 개발 서버 (Turbopack)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 실행
npm start        # 프로덕션 서버
```

## 기술 스택 핵심 사항

### Tailwind CSS v4
- `tailwind.config.js` **없음** — 설정 파일 없이 자동 content detection
- `postcss.config.mjs`에 `@tailwindcss/postcss` 사용 (`autoprefixer` 불필요)
- `app/globals.css`에서 `@import "tailwindcss"` 한 줄로 시작 (`@tailwind` 디렉티브 사용 금지)
- 색상 변수는 HSL이 아닌 **OKLCH** 포맷 사용 (e.g. `oklch(0.145 0 0)`)
- `@theme inline { ... }` 블록에서 CSS 변수를 Tailwind 색상 토큰으로 매핑

### shadcn/ui
- `components.json`의 `tailwind.config` 필드는 **빈 문자열** (Tailwind v4 방식)
- 컴포넌트는 `components/ui/`에 직접 복사 — npm 패키지 아님
- 새 컴포넌트 추가 시 `npx shadcn@latest add <component>` 사용 가능
- `tailwindcss-animate` 대신 `tw-animate-css` import 사용

### 다크 모드
- `next-themes`의 `ThemeProvider`를 `components/providers.tsx`에서 래핑
- `attribute="class"` 방식 — HTML에 `.dark` 클래스 토글
- `app/layout.tsx`의 `<html>`에 반드시 `suppressHydrationWarning` 필요

## 아키텍처

### 라우트 그룹 구조

```
app/
├── (auth)/          # 인증 페이지 — 가운데 정렬 레이아웃
│   └── login/
├── (dashboard)/     # 대시보드 — Sidebar + Header 레이아웃
│   └── dashboard/
└── page.tsx         # 랜딩 페이지 (자체 네비게이션 포함)
```

- `(auth)` 레이아웃: 화면 중앙 배치, 배경 `bg-muted/30`
- `(dashboard)` 레이아웃: 왼쪽 고정 Sidebar(데스크탑) + 상단 Header, 모바일은 Sheet 드로어

### 사이드바 반응형 처리
- 데스크탑(`md:` 이상): `components/layout/sidebar.tsx` 고정 렌더링
- 모바일: `components/layout/header.tsx` 내 `Sheet` 컴포넌트로 드로어 방식 제공
- 두 경우 모두 동일한 `<Sidebar />` 컴포넌트 재사용

### 컴포넌트 의존 관계
- 모든 UI 컴포넌트는 `lib/utils.ts`의 `cn()` 함수 사용 (clsx + tailwind-merge)
- shadcn 컴포넌트는 Radix UI 프리미티브 위에 구축되며 `data-slot` 속성으로 식별
