---
name: project-stack
description: 이 프로젝트의 기술 스택 및 핵심 아키텍처 결정 사항 (2026-06-17 기준 최신)
metadata:
  type: project
---

Next.js 스타터킷으로 shadcn/ui 컴포넌트 쇼케이스를 포함한다.

핵심 기술 스택: Next.js 16.2.9 (App Router), React 19.2.4, TypeScript strict + noUncheckedIndexedAccess, Tailwind CSS v4 (CSS Variables/oklch 색상), shadcn/ui (radix-nova 스타일), Zustand 5 (UI 상태: isMobileMenuOpen만), next-themes (테마 관리), react-responsive (미디어 쿼리), Sonner 2.x (토스트).

**Why:** 모던 웹 개발 모범 사례를 시연하는 스타터킷 목적.

**How to apply:**
- 테마 시스템은 next-themes로 완전히 위임됨 (layout.tsx에 ThemeProvider 있음). Zustand 스토어에는 테마 상태 없음.
- MobileNav는 Zustand isMobileMenuOpen을 Sheet의 open prop으로 연결하나, SheetTrigger 클릭이 toggleMobileMenu()를 호출하지 않아 Sheet의 내부 상태와 Zustand 상태가 분리되는 버그 존재.
- Header에서 isDesktop JS 분기 + MainNav의 hidden md:flex CSS 중복이 있음.
- use-local-storage 패키지가 package.json에 있으나 코드에서 미사용 (제거 대상).
- CLAUDE.md 문서에 Zustand에 theme/setTheme가 있다고 기재되어 있으나 실제 store.ts에는 없음 (문서 불일치).
