# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

**claude-nextjs-starters**는 shadcn/ui 컴포넌트 쇼케이스가 포함된 **Next.js 16 모던 스타터킷**입니다.
프로덕션 레벨의 설정으로 빠르게 Next.js 앱을 시작할 수 있으며, 모든 설치된 shadcn/ui 컴포넌트를 
localhost:3000의 홈페이지에서 인터랙티브하게 시연합니다.

## Project Context
- PRD 문서 : @docs/PRD.md
- 개발 로드맵 : @docs/ROADMAP.md

### 기술 스택

| 분류 | 기술 |
|------|------|
| **프레임워크** | Next.js 16.2.9 (App Router), React 19.2.4 |
| **언어** | TypeScript 5.x (strict mode) |
| **UI/스타일** | shadcn/ui, Tailwind CSS v4, Lucide React |
| **상태관리** | Zustand 5.0.14 |
| **테마** | next-themes (라이트/다크/시스템 모드) |
| **피드백** | Sonner (토스트), Radix UI 컴포넌트 |
| **반응형** | react-responsive, Tailwind 반응형 클래스 |
| **테스트** | Playwright 1.61.0 |

---

## 중요한 아키텍처 패턴

### 1. 전역 상태 관리 (Zustand)

**파일**: `lib/store.ts`

```typescript
// useAppStore() 훅으로 접근
const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useAppStore()

// 상태:
// - isMobileMenuOpen: boolean (모바일 메뉴 열림 여부)
// - toggleMobileMenu(): 모바일 메뉴 토글
// - closeMobileMenu(): 모바일 메뉴 닫기
```

**참고**: 테마는 `next-themes` 라이브러리로 별도 관리합니다 (`useTheme()` 훅 사용).

### 2. 레이아웃 구조

**파일**: `components/layout/header.tsx`, `footer.tsx`

- **Header**: 로고 + MainNav(데스크톱) + MobileNav(모바일) + ThemeToggle
- **Footer**: 프로젝트 정보 & 링크
- 헤더의 미디어 쿼리 전환은 `useMediaQuery` 훅으로 관리 (react-responsive)
- **중요**: Header에서 mounted 상태로 SSR/클라이언트 hydration 불일치 방지

### 3. shadcn/ui 컴포넌트 쇼케이스

**파일**: `components/examples/showcase-client.tsx`

- "use client" 컴포넌트로 인터랙티브 요소 관리
- 5개 섹션으로 20개 컴포넌트 시연:
  - Buttons & Badges
  - Feedback & Alerts (Toast 포함)
  - Data Display (Card, Avatar, Skeleton 등)
  - Form Controls (Input, Select, Textarea 등)
  - Navigation & Overlay (Dialog, Sheet, AlertDialog, Dropdown, Tabs 등)

**상태 관리**:
- `useState`로 Dialog/Sheet/AlertDialog 열림 상태 관리
- `toast()` (Sonner)로 토스트 알림 발생

### 4. 테마 시스템 (next-themes)

**파일**: `components/theme-provider.tsx`

- `ThemeProvider`가 `layout.tsx`에서 중첩 (AppProvider 내부)
- 클라이언트에서만 작동 (Script 기반 초기화로 플래시 방지)
- HTML `lang="ko"`, `className="dark"` 토글로 스타일 관리

---

## 개발 명령어

```bash
# 개발 서버 시작 (포트 3000)
npm run dev

# 특정 포트에서 개발 (포트 3001)
npm run dev:3001

# 프로덕션 빌드
npm run build

# 빌드 결과 실행
npm run start

# 코드 린트 (ESLint)
npm run lint
```

---

## 파일 구조 & 주요 경로

```
app/
├── page.tsx           # 홈 페이지: shadcn/ui 컴포넌트 쇼케이스
├── layout.tsx         # 루트 레이아웃 (Header + Footer + Toaster)
├── globals.css        # Tailwind 전역 스타일
├── loading.tsx        # 페이지 로딩 UI
└── not-found.tsx      # 404 페이지

components/
├── ui/                # shadcn/ui 컴포넌트 (20개)
│   ├── button.tsx
│   ├── card.tsx
│   ├── dialog.tsx
│   ├── input.tsx
│   ├── alert-dialog.tsx
│   ├── dropdown-menu.tsx
│   ├── tabs.tsx
│   ├── sonner.tsx     # Toaster 설정
│   └── ...
├── layout/
│   ├── header.tsx     # 반응형 헤더 (Desktop/Mobile Nav)
│   ├── footer.tsx     # 푸터
│   ├── main-nav.tsx   # 데스크톱 네비게이션
│   └── mobile-nav.tsx # 모바일 네비게이션 (Sheet 사용)
├── examples/
│   └── showcase-client.tsx  # 모든 컴포넌트 시연
├── app-provider.tsx   # App 루트 프로바이더
├── theme-provider.tsx # next-themes 프로바이더
└── theme-toggle.tsx   # 다크 모드 토글 버튼

lib/
├── store.ts          # Zustand 전역 상태 (테마, 모바일메뉴)
└── utils.ts          # 유틸리티 함수

public/               # 정적 자산
```

---

## TypeScript & Next.js 주의사항

### Next.js 16 Breaking Changes

이 프로젝트는 **Next.js 16.2.9** (최신 버전)을 사용합니다.
이전 버전의 training data와 다를 수 있으므로:

- **App Router** 사용 (Pages Router 아님)
- `app/` 디렉토리가 라우팅의 기준점
- Server Components가 기본 (필요시 "use client" 지시어 추가)
- `next/navigation` (페이지 라우팅), `next/image` (이미지 최적화) 등의 API 확인

관련 가이드: `node_modules/next/dist/docs/` 내 공식 문서 참고

### TypeScript Strict Mode

```json
// tsconfig.json
{
  "strict": true,
  "noImplicitAny": true,
  "noUncheckedIndexedAccess": true
}
```

- `any` 타입 사용 금지
- 모든 타입을 명시적으로 지정
- import한 외부 라이브러리 타입도 확인

---

## 한국어 & 커밋 메시지 규칙

### 언어 설정

- **코드**: 변수/함수명은 영어 (표준 준수)
- **주석**: 한국어
- **커밋 메시지**: 반드시 한국어
- **문서**: 한국어 (이 파일 포함)
- **UI 텍스트**: 한국어

### 커밋 메시지 (Conventional Commits)

```
유형(범위): 제목

선택적 본문

예시:
feat(예제): shadcn/ui 컴포넌트 쇼케이스 페이지 추가
fix(헤더): hydration 에러 수정
refactor(상태관리): Zustand 스토어 구조 개선
```

**허용된 유형**: `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `chore`

---

## 개발 팁

### Playwright MCP를 사용한 디버깅

Playwright MCP가 설정되어 있으므로:

```bash
# 콘솔 에러 수집
page.goto('http://localhost:3000')

# 스크린샷
await page.screenshot()

# 상호작용 테스트
await page.click('button:has-text("...")')
await page.fill('input', 'text')
```

### 컴포넌트 추가 시

1. shadcn/ui에서 설치: `npx shadcn-ui@latest add [component-name]`
2. `components/ui/[component].tsx`에 자동 생성
3. 필요시 `components/examples/showcase-client.tsx`에 예제 추가

### 상태 관리 확장

Zustand 스토어 (`lib/store.ts`)에 새 상태 추가:

```typescript
interface AppState {
  // 기존: theme, isMobileMenuOpen
  // 새로운 상태 추가
  myNewState: boolean
  setMyNewState: (value: boolean) => void
}
```

---

## 알려진 제약사항

1. **Password Input 경고**: 쇼케이스의 password input이 form 밖에 있어 브라우저 경고 발생 (무시 가능)
2. **SSR Hydration**: 클라이언트 전용 훅 사용 시 mounted 상태로 래핑 필요
3. **Tailwind CSS v4**: CSS Variables 문법 사용 (v3와 차이)

---

## 프로젝트 목표

- Next.js 스타터킷으로 빠른 시작 제공
- shadcn/ui 컴포넌트의 완전한 시연 & 사용 예제
- 프로덕션 레벨의 구성 (TypeScript strict, ESLint, 반응형 등)
- 모던 웹 개발의 모범 사례 (다크 모드, 접근성, 성능)

## Task Master AI Instructions
**Import Task Master's development workflow commands and guidelines, treat as if import is in the main CLAUDE.md file.**
@./.taskmaster/CLAUDE.md


## 작업 완료 체크리스트
npm run check-all
npm run build