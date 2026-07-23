# Task 003: 공통 컴포넌트 라이브러리 구현

## 명세서

- shadcn/ui 기반 별점 컴포넌트(`star-rating.tsx`) 구현 (0.5 단위, `aria-label` 포함)
- 게임 카드 컴포넌트(`game-card.tsx`) 구현 (썸네일/제목/별점/카테고리 배지)
- 카테고리 탭(`category-tabs.tsx`), 검색 바(`search-bar.tsx`) 구현
- 게임 그리드 컴포넌트(`game-grid.tsx`)로 반응형 카드 배치
- 더미 게임 데이터로 컴포넌트 단독 렌더링 검증

## 관련 파일

- `components/common/star-rating.tsx` — **생성**: 0.5 단위 별점 표시, `aria-label` 포함
- `components/common/game-card.tsx` — **생성**: 썸네일/제목/별점/카테고리 배지 카드
- `components/common/category-tabs.tsx` — **생성**: 카테고리 탭 필터 UI
- `components/common/search-bar.tsx` — **생성**: 게임명 검색 입력 UI
- `components/common/game-grid.tsx` — **생성**: 반응형 카드 그리드 (모바일 1열/태블릿 2열/데스크톱 3열)

## 수락 기준

- [x] `star-rating.tsx`가 0.5 단위 별점을 표시하고 `aria-label`로 접근성을 제공한다
- [x] `game-card.tsx`가 썸네일 누락 시에도 레이아웃이 깨지지 않는다
- [x] `category-tabs.tsx` 클릭 시 활성 탭이 시각적으로 구분된다
- [x] `search-bar.tsx`가 입력값을 상위로 전달할 수 있는 인터페이스를 갖는다
- [x] `game-grid.tsx`가 Tailwind 반응형 브레이크포인트로 1/2/3열 그리드를 구성한다
- [x] 모든 컴포넌트가 더미 데이터로 단독 렌더링 시 정상 표시된다

## 구현 단계

1. `npx shadcn-ui@latest add badge avatar skeleton` 등 필요한 base 컴포넌트 추가
2. `components/common/star-rating.tsx` 구현 (0~5, 0.5 단위, Lucide `Star` 아이콘)
3. `components/common/game-card.tsx` 구현 (Card + Badge + 별점 조합)
4. `components/common/category-tabs.tsx`, `search-bar.tsx` 구현 (Tabs/Input 기반)
5. `components/common/game-grid.tsx` 구현 (반응형 grid 클래스)
6. 더미 게임 배열로 각 컴포넌트 단독 렌더링해 시각적 검증

## 테스트 체크리스트

(컴포넌트 단독 렌더링 검증 — 실 데이터 연동 검증은 Task 005/006에서 수행)

- [x] 더미 데이터로 `game-card.tsx` 렌더링 시 썸네일/제목/별점/배지가 모두 표시됨
- [x] `game-grid.tsx`가 375px/768px/1280px에서 각각 1/2/3열로 배치됨
- [x] 콘솔 에러 0건 확인

## 변경 사항 요약

게임 랭크 기재 도메인 전용 공통 컴포넌트 5종(`star-rating`, `game-card`, `category-tabs`, `search-bar`, `game-grid`)을 구현해 이후 페이지 UI 조립(Task 004)의 재료를 마련했다.
