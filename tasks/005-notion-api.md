# Task 005: Notion API 연동 및 데이터 조회 구현

## 명세서

- `getAllGames()` 구현 (Status=Published 필터 + Rating 내림차순 정렬)
- `getGameBySlug()`, `getGamesByCategory()`, `searchGames()` 구현
- Notion 페이지 → `Game` 타입 매퍼 작성 (`any` 미사용, `PageObjectResponse` 활용)
- Rich Text/Files/Select 속성 추출 헬퍼 및 한글 친화 slug 생성기 구현
- 더미 데이터를 실제 Notion API 호출로 교체 (홈/상세 페이지 연동)

## 관련 파일

- `lib/notion.ts` — **수정**: `getAllGames()`, `getGameBySlug()`, `getGamesByCategory()`, `searchGames()`, `notionPageToGame()` 매퍼, Rich Text/Files/Select 추출 헬퍼, slug 생성기 구현
- `app/page.tsx` — **수정**: 더미 데이터 → `getAllGames()`/`getGamesByCategory()`/`searchGames()` 실 호출로 교체
- `app/game/[slug]/page.tsx` — **수정**: 더미 데이터 → `getGameBySlug()` 실 호출로 교체

## 수락 기준

- [x] `getAllGames()`가 Status=Published 게임만 반환하고 Rating 내림차순으로 정렬한다
- [x] `getGameBySlug(slug)`가 slug와 일치하는 게임을 반환하거나 없으면 `undefined`를 반환한다
- [x] `getGamesByCategory(category)`가 해당 카테고리 게임만 필터링한다
- [x] `searchGames(query)`가 제목 일치 게임만 반환한다
- [x] `notionPageToGame()` 매퍼가 `any` 없이 `PageObjectResponse`를 안전하게 `Game` 타입으로 변환한다
- [x] 한글 제목 기반 slug가 생성되고, 홈/상세 페이지가 더미 데이터 대신 실제 API 호출 결과를 사용한다

## 구현 단계

1. `lib/notion.ts`에 `databases.query`로 `getAllGames()` 구현 (Status 필터, Rating sort)
2. Rich Text/Files/Select 속성 추출 헬퍼 함수 작성 (`PageObjectResponse` 속성 타입 좁히기)
3. 한글 친화 slug 생성기 구현 (제목 기반, 유일성 충돌 시 페이지 ID 병행 전략 문서화)
4. `notionPageToGame()` 매퍼로 Notion 페이지 → `Game` 타입 변환
5. `getGameBySlug()`, `getGamesByCategory()`, `searchGames()`를 `getAllGames()` 기반으로 구현
6. `app/page.tsx`, `app/game/[slug]/page.tsx`의 더미 데이터를 실제 함수 호출로 교체
7. Playwright MCP로 아래 테스트 체크리스트 검증

## 테스트 체크리스트

(Playwright MCP — 구현 직후 수행)

- [x] **Happy Path**: 홈 페이지 접속 시 Published 게임만 카드로 노출되는지 검증
- [x] **Happy Path**: 별점 내림차순 정렬이 카드 순서에 반영되는지 검증
- [x] **Error Case**: Notion API 키 누락/오류 시 빈 배열 폴백으로 페이지가 깨지지 않는지 검증
- [x] **Edge Case**: 콘솔 에러 0건 확인 (`browser_console_messages`)
- [x] **Edge Case**: Notion API 응답 상태 코드 2xx 확인 (`browser_network_requests`)

## 변경 사항 요약

`lib/notion.ts`에 `getAllGames`/`getGameBySlug`/`getGamesByCategory`/`searchGames`와 `PageObjectResponse` 기반 매퍼를 구현하고, 홈/상세 페이지의 더미 데이터를 실제 Notion API 호출로 교체했다. `any` 타입 없이 TypeScript strict를 준수했으며, 이후 Task 006에서 ISR 캐싱이 추가로 적용되었다.
