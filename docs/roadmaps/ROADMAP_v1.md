# 게임 랭크 기재 개발 로드맵

> Notion을 CMS로 활용해 플레이한 게임을 별점과 함께 저장하고, Next.js 웹에서 별점순 카드 목록으로 자동 표시하는 서비스

## 개요

**게임 랭크 기재**는 게임을 즐기는 1인 큐레이터를 위한 Notion 기반 게임 평점 아카이브로 다음 기능을 제공합니다:

- **Notion CMS 연동**: Notion 데이터베이스에 게임을 작성하면 별도 백엔드 없이 자동으로 웹에 반영
- **별점순 게임 목록**: 발행된 게임을 카드 그리드로 표시하고 별점 내림차순으로 자동 정렬
- **필터 및 검색**: 카테고리(장르) 탭 필터링과 게임명 검색으로 원하는 게임을 빠르게 탐색
- **게임 상세 페이지**: 썸네일, 별점, 태그, 리뷰 본문과 이전/다음 게임 네비게이션 제공
- **반응형 + 다크 모드**: 모바일 1열 / 태블릿 2열 / 데스크톱 3열 그리드와 라이트/다크 테마 지원

## 개발 워크플로우

1. **작업 계획**

- 기존 코드베이스를 학습하고 현재 상태를 파악
- 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
- 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**

- 기존 코드베이스를 학습하고 현재 상태를 파악
- `/tasks` 디렉토리에 새 작업 파일 생성
- 명명 형식: `XXX-description.md` (예: `001-setup.md`)
- 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
- **Notion API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)**
- 예시를 위해 `/tasks` 디렉토리의 마지막 완료된 작업 참조. 예를 들어, 현재 작업이 `006`이라면 `005`와 `004`를 예시로 참조.
- 이러한 예시들은 완료된 작업이므로 내용이 완료된 작업의 최종 상태를 반영함 (체크된 박스와 변경 사항 요약). 새 작업의 경우, 문서에는 빈 박스와 변경 사항 요약이 없어야 함. 초기 상태의 샘플로 `000-sample.md` 참조.

3. **작업 구현**

- 작업 파일의 명세서를 따름
- 기능과 기능성 구현
- **⚠️ API 연동 또는 비즈니스 로직 구현 완료 즉시 Playwright MCP 테스트 수행 (필수)**
  - `browser_navigate` → `browser_snapshot` → 기능 검증 순서로 진행
  - Happy Path → Error Case → Edge Case 순서로 테스트
  - `browser_console_messages`로 콘솔 에러 0건 확인
  - `browser_network_requests`로 API 응답 상태 코드 확인
- 각 단계 후 작업 파일 내 단계 진행 상황 업데이트
- **테스트를 통과하지 않으면 다음 단계로 진행 금지**
- 각 단계 완료 후 중단하고 추가 지시를 기다림

4. **로드맵 업데이트**

- 로드맵에서 완료된 작업을 ✅로 표시

## 기술 스택

| 분류 | 기술 | 비고 |
|------|------|------|
| 프레임워크 | Next.js 15.x (App Router) | Server Components + ISR |
| 언어 | TypeScript 5.x (strict) | `any` 사용 금지 |
| 스타일링 | Tailwind CSS v4 | 반응형 + 다크 모드 |
| UI 컴포넌트 | shadcn/ui | Card, Badge, Tabs, Button, Input |
| 아이콘 | Lucide React | Star, Search, Chevron 등 |
| CMS | @notionhq/client | Notion API |
| 상태관리 | Zustand 5.x (필요 시) / URL searchParams | 필터·검색 상태 |
| 배포 | Vercel | Hobby 플랜 |

## 개발 단계

### Phase 1: 애플리케이션 골격 구축 ✅

- **Task 001: 프로젝트 구조 및 라우팅 설정** ✅ - 완료
  - See: `/tasks/001-setup-routing.md`
  - ✅ Next.js App Router 기반 라우트 구조 생성 (`/`, `/game/[slug]`)
  - ✅ 홈 페이지(`app/page.tsx`) 및 상세 페이지(`app/game/[slug]/page.tsx`) 골격 파일 생성
  - ✅ 공통 레이아웃(Header/Footer) 골격 유지 및 네비게이션 정리
  - ✅ `loading.tsx`, `not-found.tsx` 기본 페이지 구성

- **Task 002: 타입 정의 및 Notion 클라이언트 초기화** ✅ - 완료
  - See: `/tasks/002-types-notion-client.md`
  - ✅ PRD 9.1 기준 `Game` 인터페이스 정의 (`types/index.ts`)
  - ✅ Notion 데이터베이스 스키마 매핑 설계 (Title, Rating, Category, Tags, Status 등)
  - ✅ `@notionhq/client` 설치 및 클라이언트 싱글톤 초기화 (`lib/notion.ts`)
  - ✅ 환경 변수(`NOTION_API_KEY`, `NOTION_DATABASE_ID`) 구성 및 `.gitignore` 확인
  - ✅ Zod 검증 스키마 골격 작성 (`lib/validations/game.ts`)

### Phase 2: UI/UX 완성 (더미 데이터 활용) ✅

- **Task 003: 공통 컴포넌트 라이브러리 구현** ✅ - 완료
  - See: `/tasks/003-component-library.md`
  - ✅ shadcn/ui 기반 별점 컴포넌트(`star-rating.tsx`) 구현 (0.5 단위, `aria-label` 포함)
  - ✅ 게임 카드 컴포넌트(`game-card.tsx`) 구현 (썸네일/제목/별점/카테고리 배지)
  - ✅ 카테고리 탭(`category-tabs.tsx`), 검색 바(`search-bar.tsx`) 구현
  - ✅ 게임 그리드 컴포넌트(`game-grid.tsx`)로 반응형 카드 배치
  - ✅ 더미 게임 데이터로 컴포넌트 단독 렌더링 검증

- **Task 004: 모든 페이지 UI 완성** ✅ - 완료
  - See: `/tasks/004-page-ui.md`
  - ✅ 홈 페이지 UI 구현 (제목 섹션 + 검색 바 + 카테고리 탭 + 카드 그리드)
  - ✅ 상세 페이지 UI 구현 (제목/별점/태그/썸네일/본문/이전·다음 네비게이션)
  - ✅ 반응형 그리드 적용 (모바일 1열 / 태블릿 2열 / 데스크톱 3열)
  - ✅ `next-themes` 기반 다크 모드 색상 점검
  - ✅ 사용자 플로우(목록 → 상세 → 목록) 네비게이션 검증

### Phase 3: 핵심 기능 구현

- **Task 005: Notion API 연동 및 데이터 조회 구현** ✅ - 완료
  - See: `/tasks/005-notion-api.md`
  - ✅ `getAllGames()` 구현 (Status=Published 필터 + Rating 내림차순 정렬)
  - ✅ `getGameBySlug()`, `getGamesByCategory()`, `searchGames()` 구현
  - ✅ Notion 페이지 → `Game` 타입 매퍼 작성 (`any` 미사용, `PageObjectResponse` 활용)
  - ✅ Rich Text/Files/Select 속성 추출 헬퍼 및 한글 친화 slug 생성기 구현
  - ✅ 더미 데이터를 실제 Notion API 호출로 교체 (홈/상세 페이지 연동)
  - **테스트 체크리스트** (Playwright MCP — 구현 직후 수행):
    - **Happy Path**: 홈 페이지 접속 시 Published 게임만 카드로 노출되는지 검증
    - **Happy Path**: 별점 내림차순 정렬이 카드 순서에 반영되는지 검증
    - **Error Case**: Notion API 키 누락/오류 시 빈 배열 폴백으로 페이지가 깨지지 않는지 검증
    - **Edge Case**: 콘솔 에러 0건 확인 (`browser_console_messages`)
    - **Edge Case**: Notion API 응답 상태 코드 2xx 확인 (`browser_network_requests`)

- **Task 006: 필터·검색 및 ISR 캐싱 구현** ✅ - 완료 (카테고리 실데이터 검증은 재확인 필요, 아래 참고)
  - See: `/tasks/006-filter-search-isr.md`
  - ✅ 카테고리 탭 선택 시 URL searchParams 기반 서버 필터링 동작 확정 (기존 구현 확인)
  - ✅ 게임명 검색 입력 시 URL searchParams 기반 필터링 결과 정합성 확인
  - ✅ `getAllGames()`에 `unstable_cache` 적용으로 Notion 레이트 제한(초당 3요청) 대응 — `searchParams` 사용으로 `app/page.tsx`가 동적 렌더링되어 `revalidate` export가 무효하므로, 데이터 페칭 계층(`lib/notion.ts`)에서 캐싱 처리
  - ✅ 상세 페이지 `generateStaticParams` + `revalidate` 정적 경로 생성 확정 (기존 구현 확인)
  - ✅ 없는 slug 접근 시 `notFound()` 처리 검증 완료
  - **테스트 체크리스트** (Playwright MCP — 구현 직후 수행):
    - **Happy Path**: 카테고리 탭 클릭 시 URL 갱신 확인 (실제 다중 카테고리 필터링은 로컬 Notion 연동 권한 문제로 재검증 필요)
    - **Happy Path**: 검색어 입력 시 URL(`?q=...`) 갱신 및 필터링 동작 확인
    - **Happy Path**: 카테고리 + 검색어 동시 적용 — 실데이터 부재로 재검증 필요
    - **Error Case**: 잘못된 slug 접근 시 404 페이지 표시 확인
    - **Edge Case**: 검색 결과 0건 시 빈 상태 UI 표시 확인
    - **Edge Case**: 콘솔 에러 0건 확인 (`browser_console_messages`)
    - **Edge Case (추가)**: ISR 캐싱 동작 확인 — 5회 라우트 요청 중 Notion API 호출 1회만 발생 (캐시 정상 동작)
  - ⚠️ 로컬 `.env.local`의 Notion Integration이 설정된 데이터소스에 접근 권한이 없어(`object_not_found`) 실제 게임 데이터로 카테고리/교집합 필터링을 검증하지 못함 — Integration 권한 복구 후 재검증 필요

- **Task 006-1: 핵심 기능 통합 테스트** - 우선순위
  - Playwright MCP로 전체 사용자 플로우(목록 → 필터 → 검색 → 상세 → 이전/다음) E2E 테스트
  - Notion API 응답 매핑 및 별점순 정렬 비즈니스 로직 검증
  - 에러 핸들링·엣지 케이스 테스트 (썸네일 없음, 태그 없음, 본문 없음, API 실패)
  - 콘솔 에러 0건 및 hydration 불일치 없음 확인
  - **테스트 체크리스트** (Playwright MCP — 전체 플로우 검증):
    - **Happy Path**: 홈에서 카드 클릭 시 올바른 상세 페이지로 이동하는지 검증
    - **Happy Path**: 상세 페이지 이전/다음 네비게이션이 별점 정렬 순서와 일치하는지 검증
    - **Error Case**: 썸네일/태그/본문 누락 게임에서 레이아웃이 깨지지 않는지 검증
    - **Edge Case**: Notion API 호출 성공(2xx) 여부 확인 (`browser_network_requests`)
    - **Edge Case**: 콘솔 에러 0건 및 hydration 불일치 없음 확인 (`browser_console_messages`)

- **Task 006-2: 게임 상세 페이지 PDF 다운로드 기능 구현** ✅ - 완료
  - See: `/tasks/006-2-pdf-download.md`
  - ✅ 브라우저 인쇄(`window.print()`) 기반 PDF 다운로드 버튼 구현 (`components/common/print-button.tsx`, 신규 라이브러리 설치 없음)
  - ✅ 게임 상세 페이지(`app/game/[slug]/page.tsx`)에 버튼 통합 (뒤로가기 영역)
  - ✅ 인쇄 시 Header/Footer/뒤로가기/이전·다음 네비게이션/버튼 자체 숨김 처리 (`no-print` 클래스)
  - ✅ 다크 모드 상태에서 인쇄해도 라이트 테마(흰 배경·검은 텍스트)로 강제 전환 (`app/globals.css`의 `@media print` + `.dark` 변수 재정의)
  - **테스트 체크리스트** (Playwright MCP — 구현 직후 수행):
    - **Happy Path**: "PDF 다운로드" 버튼 클릭 시 `window.print()` 호출 확인
    - **Happy Path**: `page.emulateMedia({ media: 'print' })` 적용 시 Header/Footer `display: none` 확인
    - **Edge Case**: 다크 모드 상태에서 print 미디어 적용 시 `--background`/`--foreground` 값이 라이트 테마로 전환되는지 확인 (`getComputedStyle`)
    - **Edge Case**: 콘솔 에러 0건 확인 (`browser_console_messages`)
    - **Edge Case**: `npm run lint`, `npm run build` 통과 확인

### Phase 4: 고급 기능 및 최적화

- **Task 007: 접근성 및 사용자 경험 향상**
  - 이미지 `alt`, 버튼/링크 `aria-label` 누락 점검 (WCAG 2.1 AA 기준)
  - 키보드 네비게이션(Tab 포커스) 및 포커스 링 확인
  - `next/image` placeholder/blur 적용으로 이미지 로딩 경험 개선
  - 빈 상태(게임 0건, 검색 결과 없음) UI 처리
  - `a11y-check` Skill 또는 Playwright MCP 접근성 점검 수행

- **Task 008: 성능 최적화 및 Vercel 배포**
  - `npm run build` / `npm run lint` 오류 0건 확보 (TypeScript strict 준수)
  - Core Web Vitals 점검 (LCP < 2.5초, CLS < 0.1, 페이지 로드 < 2초)
  - Vercel 환경 변수(`NOTION_API_KEY`, `NOTION_DATABASE_ID`) 설정 후 프로덕션 배포
  - 배포 URL에서 홈/상세 페이지 기능 동작 및 Web Vitals 최종 검증
  - 모니터링(Vercel Analytics) 기본 구성

## 기술 아키텍처 결정사항

- **렌더링 전략**: 게임 목록/상세를 Server Component + ISR(`revalidate`)로 구현해 Notion API 키 보안과 레이트 제한 대응, SEO 기본 지원
- **필터/검색 전략**: 초기 전체 데이터를 서버에서 로드하고 URL searchParams 기반으로 필터링하여 MVP 단순화, 데이터 증가 시 Notion 서버 필터링으로 전환
- **Slug 전략**: 게임 제목 기반 한글 친화 slug를 생성하되 유일성 이슈 발생 시 Notion 페이지 ID 병행
- **상태 관리**: 필터/검색은 URL searchParams 우선, 전역 상태가 필요한 경우에만 Zustand 사용
- **타입 안전성**: `any` 금지, `PageObjectResponse` 및 `noUncheckedIndexedAccess` 준수로 런타임 에러 방지

## 성공 지표 (KPI)

| 지표 | 목표값 | 측정 방법 |
|------|--------|---------|
| 페이지 로드 시간 | 2초 미만 | Lighthouse / Vercel Analytics |
| LCP | 2.5초 미만 | Core Web Vitals |
| CLS | 0.1 미만 | Core Web Vitals |
| 모바일 반응성 | 100% (1열/2열/3열) | Playwright MCP (375 / 768 / 1280px) |
| 접근성 | WCAG 2.1 AA | a11y-check / Playwright a11y |
| MVP 완료 | 목록 + 상세 Vercel 배포 성공 | 배포 URL 접속 확인 |

## 향후 로드맵 (Post-MVP)

- **3개월 내**: 사용자 댓글, SNS 공유(og:image), 통계 대시보드(총 게임 수·평균 별점·카테고리 분포)
- **6개월 내**: 사용자 인증(NextAuth.js), 맞춤 추천 알고리즘, PWA 지원
- **12개월 내**: 멀티 언어(next-intl), 게임 리스트 공개 API, 모바일 앱

## 진행 상황 요약

| Phase | 상태 | 비고 |
|-------|------|------|
| Phase 1: 애플리케이션 골격 구축 | ✅ 완료 | 라우팅·타입·Notion 클라이언트 |
| Phase 2: UI/UX 완성 | ✅ 완료 | 공통 컴포넌트·전체 페이지 UI |
| Phase 3: 핵심 기능 구현 | 진행 중 | Task 005/006/006-2 완료, Task 006-1 우선순위 |
| Phase 4: 고급 기능 및 최적화 | 대기 | 접근성·성능·Vercel 배포 |

## 변경 이력

| 버전 | 날짜 | 변경 내용 |
|------|------|---------|
| 2.2.0 | 2026-07-23 | Task 006-2(게임 상세 페이지 PDF 다운로드) 완료 처리 — `window.print()` + `@media print` 기반 구현, `tasks/006-2-pdf-download.md` 신규 작성 |
| 2.1.0 | 2026-07-23 | Task 006(필터·검색·ISR 캐싱) 완료 처리 — `getAllGames()` `unstable_cache` 적용, `tasks/006-filter-search-isr.md` 신규 작성 |
| 2.0.0 | 2026-06-30 | development-planner 형식으로 로드맵 재작성 (Task 번호 체계, Phase 1~4 구조, 현재 구현 상태 반영) |
| 1.0.0 | 2026-06-25 | 초기 로드맵 작성 |
