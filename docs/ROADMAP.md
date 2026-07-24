# 게임 랭크 기재 개발 로드맵

> Notion을 CMS로 활용해 플레이한 게임을 별점과 함께 저장하고, Next.js 웹에서 별점순 카드 목록으로 자동 표시하는 서비스

## 개요

**게임 랭크 기재**는 게임을 즐기는 1인 큐레이터를 위한 Notion 기반 게임 평점 아카이브로 다음 기능을 제공합니다:

- **Notion CMS 연동**: Notion 데이터베이스에 게임을 작성하면 별도 백엔드 없이 자동으로 웹에 반영
- **별점순 게임 목록**: 발행된 게임을 카드 그리드로 표시하고 별점 내림차순으로 자동 정렬
- **필터 및 검색**: 카테고리(장르) 탭 필터링과 게임명 검색으로 원하는 게임을 빠르게 탐색
- **게임 상세 페이지**: 썸네일, 별점, 태그, 리뷰 본문과 이전/다음 게임 네비게이션 제공
- **반응형 + 다크 모드**: 모바일 1열 / 태블릿 2열 / 데스크톱 3열 그리드와 라이트/다크 테마 지원 (✅ v1.0 완료)
- **클라이언트 인도 기능** (신규): 게임 상세 페이지 링크 복사, 게임별 예상 비용 표시

> MVP(Phase 1~4)는 `docs/roadmaps/ROADMAP_V1.md`에 상세 이력이 아카이브되어 있습니다. 이 문서는 MVP 완료 이후의 현재 로드맵입니다.

## 개발 워크플로우

1. **작업 계획**

- 기존 코드베이스를 학습하고 현재 상태를 파악
- 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
- 우선순위 작업은 마지막 완료된 작업 다음에 삽입
- 신규 기능은 `shrimp-task-manager`(`plan_task` → `analyze_task` → `reflect_task` → `split_tasks`)로 하위 작업 단위까지 분해한 뒤 로드맵에 반영

2. **작업 생성**

- 기존 코드베이스를 학습하고 현재 상태를 파악
- `/tasks` 디렉토리에 새 작업 파일 생성
- 명명 형식: `XXX-description.md` (예: `001-setup.md`)
- 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
- **Notion API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)**
- 예시를 위해 `/tasks` 디렉토리의 마지막 완료된 작업 참조 (현재 `009`라면 `006-2`와 `006`을 예시로 참조)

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
| UI 컴포넌트 | shadcn/ui | Card, Badge, Tabs, Button, Input, Sonner |
| 아이콘 | Lucide React | Star, Search, Chevron, Link 등 |
| CMS | @notionhq/client | Notion API |
| 상태관리 | Zustand 5.x (필요 시) / URL searchParams | 필터·검색 상태 |
| 배포 | Vercel | Hobby 플랜 |

## 개발 단계

### Phase 1: 애플리케이션 골격 구축 ✅

- **Task 001: 프로젝트 구조 및 라우팅 설정** ✅ - 완료
- **Task 002: 타입 정의 및 Notion 클라이언트 초기화** ✅ - 완료

> 상세 구현 내역: `docs/roadmaps/ROADMAP_V1.md` Phase 1 참조

### Phase 2: UI/UX 완성 (더미 데이터 활용) ✅

- **Task 003: 공통 컴포넌트 라이브러리 구현** ✅ - 완료
- **Task 004: 모든 페이지 UI 완성** ✅ - 완료
  - ✅ `next-themes` 기반 다크 모드 헤더 토글(`components/theme-toggle.tsx`) + 전역 CSS 변수(`app/globals.css`의 `.dark` 블록) 적용 완료. 모든 페이지가 `bg-background`/`text-foreground` 등 CSS 변수 토큰을 사용해 자동으로 라이트/다크 전환됨 — **추가 다크모드 Task 불필요**

> 상세 구현 내역: `docs/roadmaps/ROADMAP_V1.md` Phase 2 참조

### Phase 3: 핵심 기능 구현

- **Task 005: Notion API 연동 및 데이터 조회 구현** ✅ - 완료
- **Task 006: 필터·검색 및 ISR 캐싱 구현** ✅ - 완료
- **Task 006-1: 핵심 기능 통합 테스트** - 우선순위
- **Task 006-2: 게임 상세 페이지 PDF 다운로드 기능 구현** ✅ - 완료

> 상세 구현 내역: `docs/roadmaps/ROADMAP_V1.md` Phase 3 참조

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

### Phase 5: 클라이언트 인도 및 부가기능 고도화

> MVP 완료 후 클라이언트 인도를 위해 추가되는 기능군. `shrimp-task-manager`로 작업을 분해했으며, 데이터 계층(Task 010) → UI 계층(Task 011) 순서의 의존관계를 가짐.

- **Task 009: 게임 상세 페이지 공유 링크 복사 버튼 구현** ✅ - 완료
  - ✅ `components/common/print-button.tsx` 패턴을 참고해 `components/common/copy-link-button.tsx` 신설 (`'use client'`, shadcn `Button` + Lucide `Link` 아이콘)
  - ✅ 클릭 시 `navigator.clipboard.writeText(window.location.href)` 호출, 성공 시 `sonner`의 `toast.success()`로 "링크가 복사되었습니다" 피드백
  - ✅ `navigator.clipboard` 미지원/권한 거부 상황을 `try/catch`로 감지해 `toast.error()` 폴백 처리
  - ✅ `app/game/[slug]/page.tsx`의 `<PrintButton />` 옆(뒤로가기 영역)에 배치, `no-print` 클래스로 인쇄 시 숨김 처리
  - **테스트 체크리스트** (Playwright MCP — 구현 직후 수행):
    - [x] **Happy Path**: 버튼 클릭 시 성공 토스트("링크가 복사되었습니다")가 노출되는지 확인
    - [x] **Error Case**: `navigator.clipboard.writeText`를 reject하도록 모킹해 에러 토스트("링크 복사에 실패했습니다")로 폴백되는지 확인
    - [x] **Edge Case**: 콘솔 에러 0건 확인 (`browser_console_messages`)
    - [x] **Edge Case**: `npm run lint`, `npm run build` 통과 확인

- **Task 010: Notion Price 필드 타입 정의 및 매퍼 연동** ✅ - 완료 (⚠️ Notion DB에 Price 속성 미추가, 재검증 필요)
  - ✅ `types/index.ts`의 `Game` 인터페이스에 `price?: number` 추가 (`playTime?: number` 바로 아래)
  - ✅ `lib/notion.ts`의 `notionPageToGame()`에 `playTime`과 동일한 `getNumber()` 안전 추출 패턴으로 `price` 매핑 추가 (`any` 미사용, 속성 부재 시 `undefined` 안전 반환)
  - ⚠️ 실제 Notion `Game Rankings` 데이터소스 스키마를 직접 조회한 결과 현재 속성은 `Games, Category, Status, Thumbnail, Rating, ReleaaseDate, Tags, Title`뿐이며 **`Price` 속성이 아직 없음** — Notion DB에 Price(Number) 속성 수동 추가 후 실데이터로 매핑 재검증 필요 (Task 006의 카테고리 필터링 재검증 이력과 동일한 성격의 미해결 항목)
  - `docs/PRD.md` 4.2 속성 표에도 Price 행 추가 필요 (PRD 확장 항목)
  - **테스트 체크리스트** (Playwright MCP — 구현 직후 수행):
    - [x] **Happy Path**: Notion 데이터소스 스키마 조회로 현재 속성 목록 확인 (Price 부재 확인, 실제 값 매핑은 속성 추가 후 재검증 필요)
    - [x] **Edge Case**: Price 속성이 없는 상태에서 `price`가 `undefined`로 안전 반환되어 홈/상세 페이지 렌더링이 깨지지 않는지 확인 (콘솔 에러 0건)
    - [x] **Edge Case**: `npm run lint`, `npm run build` 통과, 타입 에러 0건 확인

- **Task 011: 게임 카드·상세 페이지 예상 비용 표시 UI 구현** ✅ - 완료 (폴백 UI 우선 구현, 실값 표시는 Notion Price 속성 추가 후 재검증)
  - ✅ `lib/utils.ts`에 `formatPrice()`(`Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' })`) 유틸 추가
  - ✅ `components/common/game-card.tsx` CardContent와 `app/game/[slug]/page.tsx` "추가 정보" 영역에 "예상 비용" 표시 추가 (실제 결제 가격이 아님을 오해하지 않도록 라벨 명시)
  - ✅ `price`가 없는 게임은 "가격 정보 없음" 폴백 문구(`text-muted-foreground`)를 항상 노출 — releaseDate/playTime과 달리 값이 없어도 숨기지 않는 의도적 예외로 코드 주석에 명시
  - ⚠️ Notion에 Price 속성이 아직 없어(Task 010 참고) 현재는 모든 게임에 "가격 정보 없음"만 노출됨 — Price 속성 추가 후 실제 금액 표시 분기 재검증 필요
  - **테스트 체크리스트** (Playwright MCP — 구현 직후 수행):
    - [x] **Happy Path**: `price`가 없는 상태(현재 전체 게임)에서 카드 3건·상세 페이지 모두 "가격 정보 없음"이 정상 노출되고 레이아웃이 깨지지 않는지 확인
    - [ ] **Happy Path**: `price`가 있는 게임의 카드/상세에 원화 포맷 금액이 정상 노출되는지 확인 — **Notion Price 속성 추가 후 재검증 필요**
    - [x] **Edge Case**: 다크모드 스크린샷으로 텍스트 대비 정상 확인
    - [x] **Edge Case**: 콘솔 에러 0건 확인 (`browser_console_messages`), `npm run lint`·`npm run build` 통과

## 기술 아키텍처 결정사항

- **렌더링 전략**: 게임 목록/상세를 Server Component + ISR(`revalidate`)로 구현해 Notion API 키 보안과 레이트 제한 대응, SEO 기본 지원
- **필터/검색 전략**: 초기 전체 데이터를 서버에서 로드하고 URL searchParams 기반으로 필터링하여 MVP 단순화, 데이터 증가 시 Notion 서버 필터링으로 전환
- **Slug 전략**: 게임 제목 기반 한글 친화 slug를 생성하되 유일성 이슈 발생 시 Notion 페이지 ID 병행
- **상태 관리**: 필터/검색은 URL searchParams 우선, 전역 상태가 필요한 경우에만 Zustand 사용
- **타입 안전성**: `any` 금지, `PageObjectResponse` 및 `noUncheckedIndexedAccess` 준수로 런타임 에러 방지
- **클라이언트 인도 기능 원칙**: 신규 라이브러리 설치 없이 기존 패턴(클라이언트 리프 버튼 컴포넌트, sonner 피드백, Notion 매퍼 확장)을 재사용 — `print-button.tsx` → `copy-link-button.tsx`, `playTime` 추출 패턴 → `price` 추출 패턴

## 성공 지표 (KPI)

| 지표 | 목표값 | 측정 방법 |
|------|--------|---------|
| 페이지 로드 시간 | 2초 미만 | Lighthouse / Vercel Analytics |
| LCP | 2.5초 미만 | Core Web Vitals |
| CLS | 0.1 미만 | Core Web Vitals |
| 모바일 반응성 | 100% (1열/2열/3열) | Playwright MCP (375 / 768 / 1280px) |
| 접근성 | WCAG 2.1 AA | a11y-check / Playwright a11y |
| MVP 완료 | 목록 + 상세 Vercel 배포 성공 | 배포 URL 접속 확인 |
| 링크 복사 성공률 | 100% (지원 브라우저 기준) | Playwright MCP 클립보드 검증 |

## 향후 로드맵 (Post-MVP)

- **3개월 내**: 사용자 댓글, SNS 공유(og:image), 통계 대시보드(총 게임 수·평균 별점·카테고리 분포)
- **6개월 내**: 사용자 인증(NextAuth.js), 맞춤 추천 알고리즘, PWA 지원
- **12개월 내**: 멀티 언어(next-intl), 게임 리스트 공개 API, 모바일 앱

## 진행 상황 요약

| Phase | 상태 | 비고 |
|-------|------|------|
| Phase 1: 애플리케이션 골격 구축 | ✅ 완료 | 라우팅·타입·Notion 클라이언트 |
| Phase 2: UI/UX 완성 | ✅ 완료 | 공통 컴포넌트·전체 페이지 UI·다크모드 완료 |
| Phase 3: 핵심 기능 구현 | 진행 중 | Task 005/006/006-2 완료, Task 006-1 우선순위 |
| Phase 4: 고급 기능 및 최적화 | 대기 | 접근성·성능·Vercel 배포 |
| Phase 5: 클라이언트 인도 및 부가기능 고도화 | ✅ 완료 (재검증 항목 있음) | Task 009/010/011 모두 완료. Notion Price 속성 실제 추가 후 Task 010/011 실값 표시 재검증 필요 |

## 변경 이력

| 버전 | 날짜 | 변경 내용 |
|------|------|---------|
| 3.3.0 | 2026-07-24 | Task 011(게임 카드·상세 페이지 예상 비용 표시 UI) 완료 처리 — `lib/utils.ts` `formatPrice()`, `game-card.tsx`/`page.tsx`에 "가격 정보 없음" 폴백 UI 구현. Phase 5 전체 완료(재검증 항목: Notion Price 속성 추가 후 실값 표시 확인 필요) |
| 3.2.0 | 2026-07-24 | Task 010(Notion Price 필드 타입·매퍼 연동) 완료 처리 — `types/index.ts`/`lib/notion.ts`에 `price` 필드 추가, `getNumber()` 패턴 재사용. 실제 Notion DB 스키마 조회 결과 Price 속성이 아직 없음을 확인해 재검증 필요 항목으로 명시 |
| 3.1.0 | 2026-07-24 | Task 009(게임 상세 페이지 공유 링크 복사 버튼) 완료 처리 — `components/common/copy-link-button.tsx` 신규 구현, Playwright MCP로 Happy Path/Error Case/콘솔 에러 0건 검증, `npm run lint`·`npm run build` 통과 |
| 3.0.0 | 2026-07-24 | `docs/ROADMAP.md` 재생성 — Phase 5(클라이언트 인도 및 부가기능 고도화) 신설: Task 009(링크 복사), Task 010/011(예상 비용 표시, shrimp-task-manager로 작업 분해). 다크모드는 Phase 2에서 이미 완료된 사실 명시(신규 Task 없음). MVP(Phase 1~4) 상세 이력은 `docs/roadmaps/ROADMAP_V1.md`로 아카이브 |
| 2.2.0 | 2026-07-23 | Task 006-2(게임 상세 페이지 PDF 다운로드) 완료 처리 — `window.print()` + `@media print` 기반 구현, `tasks/006-2-pdf-download.md` 신규 작성 |
| 2.1.0 | 2026-07-23 | Task 006(필터·검색·ISR 캐싱) 완료 처리 — `getAllGames()` `unstable_cache` 적용, `tasks/006-filter-search-isr.md` 신규 작성 |
| 2.0.0 | 2026-06-30 | development-planner 형식으로 로드맵 재작성 (Task 번호 체계, Phase 1~4 구조, 현재 구현 상태 반영) |
| 1.0.0 | 2026-06-25 | 초기 로드맵 작성 |
