---
name: project-game-rank
description: 게임 랭크 기재 프로젝트 핵심 결정사항 — PRD 분석 결과 및 로드맵 주요 가정사항
metadata:
  type: project
---

게임 랭크 기재 프로젝트의 PRD(2026-06-18)를 분석하여 ROADMAP.md(2026-06-25 생성)를 작성했다.

**핵심 사실:**
- Notion을 CMS로 활용해 게임 정보(별점 포함)를 저장하고, Next.js로 별점순 카드 목록 표시
- MVP 총 예상 시간 50분 (5개 Phase: 10+10+15+10+5분)
- 배포: Vercel, 기술 스택: Next.js 15.x, TypeScript strict, Tailwind CSS v4, shadcn/ui, @notionhq/client

**Why:** Notion 무료 API를 CMS로 활용해 별도 백엔드 없이 유지보수 최소화

**주요 아키텍처 결정 및 가정사항:**
- slug 전략: PRD에 slug 생성 방식 미명시 → Notion 페이지 ID를 slug로 사용 (한글 제목 URL 인코딩 문제 회피)
- 렌더링: Server Components + ISR(`revalidate: 60`) — Notion API 레이트 제한(초당 3요청) 대응
- 필터링/검색: 클라이언트 사이드 처리 (MVP 시간 제약 50분 고려)
- 상태 관리: useState 우선, 전역 상태 필요 시에만 Zustand 추가

**How to apply:** 이 프로젝트의 후속 작업(기능 추가, Phase 진행 상황 확인 등) 시 위 결정사항을 기준으로 판단할 것.

[[project-tech-stack-pattern]]
