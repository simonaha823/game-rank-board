# Development Guidelines

## 프로젝트 개요

- 이 저장소의 실제 개발 대상은 **게임 랭크 기재** (Notion CMS 기반 게임 별점 아카이브)이다. 저장소 폴더명(`invoice-web`)과 루트의 `MCP_INVOICE_PRD.md`, `META_PROMPT_INVOICE.md`, `INVOICE_IMPLEMENTATION_CHECKLIST.md`, `docs/PRD_PROMPT.md`는 **별개의 미구현 프로젝트(Notion 견적서 관리 시스템)** 문서이며 현재 코드베이스와 무관하다.
- 신뢰 가능한 최신 스펙 문서는 `docs/PRD.md`와 `docs/ROADMAP.md`이다. `docs/ROADMAP.md`가 현재 구현 상태(Phase 진행도)를 가장 정확히 반영한다.
- 루트 `CLAUDE.md`는 이전 세대(shadcn/ui 쇼케이스 스타터킷) 상태를 설명하는 **오래된 문서**다. `CLAUDE.md`의 프로젝트 정체성 설명("claude-nextjs-starters", 컴포넌트 쇼케이스), Zustand가 테마를 관리한다는 서술은 실제 코드와 다르다 — 신뢰하지 말 것.
- 실제 기술 스택: Next.js `16.2.9` (App Router), React `19.2.4`, TypeScript 5 strict. (`docs/PRD.md`/`docs/ROADMAP.md`에 Next.js 15.x로 적힌 부분은 오기이며 `package.json`의 `16.2.9`가 실제 버전이다.)

## 프로젝트 아키텍처

- `app/page.tsx`: 홈(게임 목록) 페이지. `app/game/[slug]/page.tsx`: 게임 상세 페이지. 새 라우트 추가 시 App Router 규칙(`app/` 하위 디렉토리 = 라우트 세그먼트)을 따를 것.
- `components/ui/`: shadcn/ui 컴포넌트 (자동 생성, 직접 로직 추가 금지 — 필요 시 wrapper를 `components/common/`에 만들 것).
- `components/layout/`: `header.tsx`, `footer.tsx`, `main-nav.tsx`, `mobile-nav.tsx`. 헤더/푸터 구조 변경 시 두 파일을 함께 검토할 것.
- `components/common/`: 게임 랭크 기재 도메인 전용 컴포넌트 — `star-rating.tsx`, `game-card.tsx`, `game-grid.tsx`, `category-tabs.tsx`, `search-bar.tsx`. 게임 카드/목록 관련 UI 변경은 이 디렉토리에서 수행한다 (`components/examples/`는 삭제된 쇼케이스 잔재이므로 참조하지 말 것).
- `lib/notion.ts`: Notion API 클라이언트 싱글톤 + `PageObjectResponse` → `Game` 매퍼 + `getAllGames()`, `getGameBySlug()`, `getGamesByCategory()`, `searchGames()` 구현부. Notion 데이터 조회/가공 로직은 반드시 이 파일에 집중시킬 것.
- `lib/validations/game.ts`: 검색/필터 입력에 대한 Zod 스키마.
- `lib/store.ts`: Zustand 전역 상태 — **모바일 메뉴 열림 상태만** 관리한다 (`isMobileMenuOpen`, `toggleMobileMenu`, `closeMobileMenu`). 테마는 `next-themes`의 `useTheme()`로 별도 관리하므로 스토어에 테마 상태를 추가하지 말 것.
- `types/index.ts`: `Game` 인터페이스 정의처. Notion 데이터베이스 속성을 추가/변경하면 이 인터페이스도 함께 수정할 것.
- `.taskmaster/tasks/`는 비어 있고 사용되지 않는다. 작업 진행 상황 추적은 `docs/ROADMAP.md`의 Task 항목과 체크 표시(✅)로 관리한다.

## 코드 표준

- TypeScript `strict: true`, `noUncheckedIndexedAccess: true` 준수. `any` 타입 사용 금지 — Notion API 응답은 `@notionhq/client`의 `PageObjectResponse` 및 하위 타입으로 좁혀서 처리할 것.
- 주석은 한국어로 작성. 커밋 메시지는 한국어 + Conventional Commits 형식(`유형(범위): 제목`)만 허용되는 유형은 `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `chore`.
- 들여쓰기 2칸.

## 기능 구현 표준

- Notion 데이터베이스 속성을 새로 추가할 경우, 다음 3개 파일을 **동시에** 갱신할 것: `types/index.ts` (Game 인터페이스), `lib/notion.ts` (매퍼 함수), `lib/validations/game.ts` (관련 시 Zod 스키마).
- 카테고리 필터/검색 상태는 URL `searchParams` 기반 서버 필터링을 기본으로 사용한다. 전역 클라이언트 상태(Zustand)로 옮기는 것은 데이터 규모가 커져 서버 필터링이 부적합해질 때만 검토한다.
- slug는 게임 제목 기반 한글 친화 slug를 우선 사용하고, 유일성 충돌 시에만 Notion 페이지 ID를 병행한다.
- Notion API 요청에는 ISR(`revalidate`)을 적용해 Notion 레이트 리밋(초당 3요청)에 대응할 것 — 캐시 없는 직접 fetch를 반복 호출하는 패턴 금지.

## 프레임워크/라이브러리 사용 표준

- App Router만 사용한다. Pages Router(`pages/` 디렉토리) 관련 API나 패턴을 도입하지 말 것.
- 클라이언트 전용 훅(`useTheme`, `useMediaQuery` 등)을 사용하는 컴포넌트는 `mounted` 상태로 감싸 SSR/CSR hydration 불일치를 방지할 것 (`components/layout/header.tsx`의 기존 패턴을 참조).
- UI 컴포넌트가 필요하면 `npx shadcn-ui@latest add [component-name]`으로 `components/ui/`에 추가한 뒤, 도메인 로직은 `components/common/`에서 조합할 것 — `components/ui/` 파일을 직접 수정하지 말 것.

## 워크플로우 표준

- `docs/ROADMAP.md`에 "테스트 체크리스트"가 명시된 작업(Notion API 연동, 필터/검색, 비즈니스 로직)은 구현 직후 Playwright MCP로 검증해야 한다: `browser_navigate` → `browser_snapshot` → 기능 검증 → `browser_console_messages`(콘솔 에러 0건 확인) → `browser_network_requests`(API 2xx 확인) 순서를 반드시 따를 것.
- 테스트를 통과하지 못하면 다음 단계로 진행하지 말 것.
- 작업 완료 시 `docs/ROADMAP.md`의 해당 Task 항목 앞에 ✅ 표시를 추가해 진행 상황을 갱신할 것.

## 핵심 파일 상호작용 표준

- `lib/notion.ts` 수정 시 → `types/index.ts`의 `Game` 인터페이스와 타입 정합성을 반드시 재확인할 것.
- `docs/ROADMAP.md`의 Task 상태를 완료로 변경할 때 → 동일 Task를 참조하는 `/tasks/XXX-*.md` 파일(존재하는 경우)의 체크박스도 함께 갱신할 것.
- 홈페이지 필터/검색 UI(`components/common/category-tabs.tsx`, `search-bar.tsx`)를 변경할 때 → `app/page.tsx`의 `searchParams` 처리 로직과 함께 검토할 것 (필터 상태의 단일 진실 공급원은 URL이다).

## AI 의사결정 표준

- 사용자 요청에 "견적서", "invoice", "청구서" 등 `MCP_INVOICE_PRD.md` 계열 문서와 관련된 키워드가 등장하면, 이는 현재 구현 중인 게임 랭크 기재 프로젝트와 무관한 별개 문서이므로 **먼저 사용자에게 범위를 확인**한 뒤 진행할 것 — 임의로 견적서 기능을 구현하지 말 것.
- `CLAUDE.md`와 `docs/ROADMAP.md`(또는 실제 코드)가 서로 다른 내용을 말하면 `docs/ROADMAP.md`와 실제 코드 상태를 우선한다.
- 새 전역 상태 필요 여부 판단: URL로 표현 가능한 상태(필터, 검색어, 정렬)는 URL `searchParams`를 사용하고, UI 상호작용 상태(모바일 메뉴 등)만 `lib/store.ts`의 Zustand에 추가한다.

## 금지 사항

- **금지**: `any` 타입 사용.
- **금지**: `components/examples/showcase-client.tsx` 또는 이를 참조하는 쇼케이스 패턴 재도입 (이미 삭제된 이전 세대 코드).
- **금지**: `lib/store.ts`에 테마 상태 추가 (테마는 `next-themes` 전담).
- **금지**: 사용자의 명시적 요청 없이 `MCP_INVOICE_PRD.md` 등 견적서 프로젝트 문서를 근거로 기능을 구현하는 것.
- **금지**: Notion API/비즈니스 로직 구현 후 Playwright MCP 테스트를 생략하고 다음 작업으로 넘어가는 것.
- **금지**: `tasks.json`, `.taskmaster/config.json`을 수동으로 직접 편집하는 것 (Task Master CLI/MCP 명령을 통해서만 변경).
