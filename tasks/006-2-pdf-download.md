# Task 006-2: 게임 상세 페이지 PDF 다운로드 기능 구현

## 명세서

- 게임 상세 페이지(`app/game/[slug]/page.tsx`)에서 화면을 PDF로 다운로드할 수 있는 기능 제공
- 별도 라이브러리 설치 없이 브라우저 인쇄(`window.print()`) + `@media print` CSS 방식 사용 — 사용자가 "PDF 다운로드" 버튼을 클릭하면 브라우저 인쇄 대화상자가 열리고, 거기서 "PDF로 저장"을 선택하는 흐름
- 인쇄 시 Header/Footer/뒤로가기 링크/이전·다음 네비게이션/버튼 자체는 출력에서 제외
- 다크 모드 상태에서 인쇄해도 라이트 테마(흰 배경·검은 텍스트)로 강제 전환해 가독성 확보

## 관련 파일

- `components/common/print-button.tsx` — **생성**: `'use client'` + `window.print()` 클릭 핸들러를 가진 버튼. Lucide `Download` 아이콘, shadcn `Button` 재사용
- `app/game/[slug]/page.tsx` — **수정**: 뒤로가기 영역을 `no-print` 래퍼로 감싸고 `PrintButton` 배치, 이전/다음 네비게이션에 `no-print` 클래스 추가
- `components/layout/header.tsx` — **수정**: 최상위 `<header>`에 `no-print` 클래스 추가
- `components/layout/footer.tsx` — **수정**: 최상위 `<footer>`에 `no-print` 클래스 추가
- `app/globals.css` — **수정**: `@media print` 규칙 추가 (`.no-print { display: none !important; }` + `.dark` 변수를 라이트 테마 oklch 값으로 재정의)

## 수락 기준

- [x] 게임 상세 페이지에 "PDF 다운로드" 버튼이 표시된다
- [x] 버튼 클릭 시 `window.print()`가 호출된다
- [x] 인쇄(print media) 시 Header/Footer가 `display: none`으로 숨겨진다
- [x] 인쇄 시 뒤로가기 링크, 이전/다음 네비게이션, 버튼 자신도 숨겨진다
- [x] 다크 모드 상태에서 인쇄해도 `--background`/`--foreground`가 라이트 테마 값으로 전환되어 텍스트가 흰 배경 위에서 정상적으로 보인다
- [x] 신규 라이브러리 설치 없이 브라우저 네이티브 API만으로 구현된다

## 구현 단계

1. `components/common/print-button.tsx` 생성 — `'use client'`, `Button(variant="outline", size="sm", className="no-print")` + `Download` 아이콘 + `onClick={() => window.print()}`
   - `window.print()`는 훅을 사용하지 않는 순수 클릭 핸들러라 `ThemeToggle`과 달리 `next/dynamic(ssr:false)` 불필요
2. `app/game/[slug]/page.tsx`: 뒤로가기 `<Link>`를 `<div className="mb-6 flex items-center justify-between no-print">`로 감싸고 옆에 `<PrintButton />` 배치, 이전/다음 네비게이션 `<div>`에 `no-print` 클래스 추가
3. `components/layout/header.tsx`, `components/layout/footer.tsx`의 최상위 태그에 `no-print` 클래스 추가
4. `app/globals.css` 최하단에 `@media print` 규칙 추가:
   ```css
   @media print {
     .no-print { display: none !important; }
     .dark {
       --background: oklch(1 0 0);
       --foreground: oklch(0.145 0 0);
       --card: oklch(1 0 0);
       --card-foreground: oklch(0.145 0 0);
       --border: oklch(0.922 0 0);
       --muted-foreground: oklch(0.556 0 0);
       --secondary: oklch(0.97 0 0);
       --secondary-foreground: oklch(0.205 0 0);
       --accent: oklch(0.97 0 0);
       --accent-foreground: oklch(0.205 0 0);
     }
   }
   ```
5. Playwright MCP로 아래 테스트 체크리스트 검증
6. 통과 후 `docs/ROADMAP.md`의 Task 006-2 항목을 ✅ 완료로 갱신

## 테스트 체크리스트

(Playwright MCP — 구현 직후 수행)

- [x] **Happy Path**: 게임 상세 페이지에서 "PDF 다운로드" 버튼 클릭 시 `window.print()` 호출 확인 (`window.print`를 스파이로 치환 후 클릭 이벤트 검증)
- [x] **Happy Path**: `page.emulateMedia({ media: 'print' })` 적용 시 `header`/`footer`의 `getComputedStyle(...).display`가 `none`인지 확인
- [x] **Edge Case**: 다크 모드(`.dark` 클래스 활성) 상태에서 print 미디어 적용 시 `--background`가 라이트 값(`lab(100% 0 0)`), `--foreground`가 어두운 값(`lab(2.75% 0 0)`)으로 전환되는지 `getComputedStyle`로 확인
- [x] **Edge Case**: 콘솔 에러 0건 확인 (`browser_console_messages`)
- [x] **Edge Case**: `npm run lint`, `npm run build` 통과 확인

## 변경 사항 요약

`components/common/print-button.tsx`를 신규 생성하고 게임 상세 페이지에 통합해 브라우저 인쇄 기반 PDF 다운로드 기능을 구현했다. Header/Footer/네비게이션에 `no-print` 클래스를 적용하고 `app/globals.css`에 `@media print` 규칙을 추가해, 인쇄 시 불필요한 UI가 제거되고 다크 모드에서도 라이트 테마로 강제 전환되도록 했다. 신규 패키지 설치 없이 브라우저 네이티브 `window.print()`만으로 구현했으며, Playwright로 클릭 동작·print 미디어 렌더링·다크모드 강제 전환을 모두 실제 검증했다.
