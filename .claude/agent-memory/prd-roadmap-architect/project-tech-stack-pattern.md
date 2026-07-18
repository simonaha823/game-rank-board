---
name: project-tech-stack-pattern
description: 이 프로젝트에서 반복적으로 등장하는 기술 스택 패턴 및 로드맵 작성 기준
metadata:
  type: project
---

이 프로젝트(invoice-web 저장소)에서 PRD 기반 로드맵 작성 시 일관되게 적용되는 기술 스택 패턴.

**표준 기술 스택 (CLAUDE.md + 프로젝트 CLAUDE.md 기준):**
- 프레임워크: Next.js 15.x~16.x (App Router)
- 언어: TypeScript strict (any 타입 금지, noUncheckedIndexedAccess 포함)
- 스타일: Tailwind CSS v4 (CSS Variable 문법)
- UI: shadcn/ui
- 상태관리: Zustand 5.x
- 폼: React Hook Form + Zod
- 반응형: 필수 (모바일 우선)
- 들여쓰기: 2칸

**로드맵 Phase 설계 기준:**
- 단일 Phase 최대 2개월 권장 (MVP의 경우 분/시간 단위 허용)
- 의존성 순서: 환경 설정/타입 정의 → API/데이터 레이어 → UI 컴포넌트 → 스타일링/배포
- MoSCoW 분류에서 Must-have는 반드시 Phase 1~2(또는 초기 Phase)에 배치

**Why:** 일관된 기술 선택으로 팀 간 컨텍스트 전환 비용 최소화

**How to apply:** 새로운 PRD 분석 시 이 스택을 기본값으로 적용하고, PRD에서 다른 스택 명시 시에만 변경.
