# Task 001: 프로젝트 구조 및 라우팅 설정

## 명세서

- Next.js App Router 기반 라우트 구조 생성 (`/`, `/game/[slug]`)
- 홈 페이지(`app/page.tsx`) 및 상세 페이지(`app/game/[slug]/page.tsx`) 골격 파일 생성
- 공통 레이아웃(Header/Footer) 골격 유지 및 네비게이션 정리
- `loading.tsx`, `not-found.tsx` 기본 페이지 구성

## 관련 파일

- `app/page.tsx` — **생성**: 홈(게임 목록) 페이지 골격
- `app/game/[slug]/page.tsx` — **생성**: 게임 상세 페이지 동적 라우트 골격
- `app/layout.tsx` — 루트 레이아웃 (Header/Footer/Toaster 조합)
- `app/loading.tsx` — 페이지 로딩 UI
- `app/not-found.tsx` — 404 페이지
- `components/layout/header.tsx`, `footer.tsx`, `main-nav.tsx`, `mobile-nav.tsx` — 공통 레이아웃 골격

## 수락 기준

- [x] `app/` 디렉토리 기준 `/`, `/game/[slug]` 라우트가 정상적으로 매칭된다
- [x] 홈/상세 페이지 골격 파일이 App Router 컨벤션(Server Component 기본)을 따른다
- [x] Header/Footer가 모든 라우트에서 공통으로 렌더링된다
- [x] `loading.tsx` 진입 시 Suspense 폴백 UI가 표시된다
- [x] 존재하지 않는 경로 접속 시 `not-found.tsx`가 표시된다

## 구현 단계

1. `app/page.tsx`, `app/game/[slug]/page.tsx` 라우트 파일 생성 (정적 골격, 더미 데이터 우선)
2. `app/layout.tsx`에 Header/Footer/ThemeProvider/Toaster 조합
3. `components/layout/` 하위 Header/Footer/MainNav/MobileNav 골격 정리
4. `app/loading.tsx`, `app/not-found.tsx` 기본 UI 작성
5. `npm run dev`로 라우트 네비게이션 수동 확인

## 테스트 체크리스트

(Playwright MCP 대상 아님 — 라우팅 골격 구성 단계로 코드 리뷰/수동 네비게이션 확인만 수행)

- [x] `/` 접속 시 홈 페이지 골격이 렌더링됨
- [x] `/game/[slug]` 접속 시 상세 페이지 골격이 렌더링됨
- [x] 존재하지 않는 경로 접속 시 404 페이지가 표시됨
- [x] 콘솔 에러 0건 확인

## 변경 사항 요약

App Router 라우트 구조(`/`, `/game/[slug]`)와 공통 레이아웃(Header/Footer), `loading.tsx`/`not-found.tsx` 기본 페이지를 구성해 이후 UI/기능 구현의 골격을 마련했다. git 커밋 `5f30c72`(feat(게임): Notion 연동 게임 랭크 목록·상세 페이지 골격 구현)에 포함되어 완료 처리됨.
