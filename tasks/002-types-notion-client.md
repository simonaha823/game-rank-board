# Task 002: 타입 정의 및 Notion 클라이언트 초기화

## 명세서

- PRD 9.1 기준 `Game` 인터페이스 정의 (`types/index.ts`)
- Notion 데이터베이스 스키마 매핑 설계 (Title, Rating, Category, Tags, Status 등)
- `@notionhq/client` 설치 및 클라이언트 싱글톤 초기화 (`lib/notion.ts`)
- 환경 변수(`NOTION_API_KEY`, `NOTION_DATABASE_ID`) 구성 및 `.gitignore` 확인
- Zod 검증 스키마 골격 작성 (`lib/validations/game.ts`)

## 관련 파일

- `types/index.ts` — **생성**: `Game` 인터페이스 정의
- `lib/notion.ts` — **생성**: Notion 클라이언트 싱글톤 초기화
- `lib/validations/game.ts` — **생성**: 검색/필터 입력용 Zod 스키마 골격
- `.env.local` — **생성** (git 미추적): `NOTION_API_KEY`, `NOTION_DATABASE_ID`
- `.gitignore` — `.env.local` 추적 제외 확인

## 수락 기준

- [x] `Game` 인터페이스가 PRD 9.1 필드(`id`, `slug`, `title`, `rating`, `category`, `tags`, `releaseDate`, `playTime`, `content`, `thumbnail`, `status`, `createdAt`)를 포함한다
- [x] `@notionhq/client`가 설치되고 `lib/notion.ts`에서 싱글톤으로 초기화된다
- [x] `NOTION_API_KEY`/`NOTION_DATABASE_ID`가 `.env.local`에 구성되고 `.gitignore`로 제외된다
- [x] `lib/validations/game.ts`에 Zod 스키마 골격이 존재한다
- [x] `any` 타입을 사용하지 않는다 (TypeScript strict 준수)

## 구현 단계

1. `npm install @notionhq/client zod` 설치
2. `types/index.ts`에 `Game` 인터페이스 및 관련 타입 정의
3. `lib/notion.ts`에 `Client` 싱글톤 인스턴스 초기화 (환경 변수 기반)
4. `.env.local`에 `NOTION_API_KEY`, `NOTION_DATABASE_ID` 추가, `.gitignore` 반영 확인
5. `lib/validations/game.ts`에 검색/필터용 Zod 스키마 골격 작성
6. `npm run build`로 타입 에러 0건 확인

## 테스트 체크리스트

(타입/클라이언트 초기화 단계 — Notion API 실호출 검증은 Task 005에서 수행)

- [x] `npm run build` 타입 에러 0건
- [x] `.env.local`이 git 추적에서 제외됨 (`git status`로 확인)
- [x] `Game` 인터페이스와 PRD 9.1 필드 정합성 확인

## 변경 사항 요약

`Game` 타입 정의, Notion 클라이언트 싱글톤, 환경 변수 구성, Zod 스키마 골격을 마련해 Task 005의 실제 Notion API 연동을 위한 기반을 완성했다. git 커밋 `5f30c72`에 포함되어 완료 처리됨.
