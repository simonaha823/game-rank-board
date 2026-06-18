---
name: a11y-check
description: Playwright로 페이지 접근성(a11y) 이슈 자동 점검
allowed-tools:
  [
    'mcp__playwright__browser_navigate',
    'mcp__playwright__browser_snapshot',
    'mcp__playwright__browser_evaluate',
    'mcp__playwright__browser_take_screenshot',
    'mcp__playwright__browser_wait_for',
    'mcp__playwright__browser_console_messages',
  ]
---

점검할 URL: $ARGUMENTS

# 접근성(Accessibility) 자동 점검

주어진 URL (없으면 기본값 `http://localhost:3000`)을 열고 접근성 이슈를 점검하세요.

## 실행 순서

1. **페이지 이동 및 스냅샷**
   - URL로 이동 후 로딩 대기
   - 접근성 트리(snapshot) 캡처

2. **접근성 항목 점검**

   `browser_evaluate`로 아래 항목들을 직접 검사:

   ```javascript
   // 검사할 항목들
   ({
     // 이미지 alt 속성
     imagesWithoutAlt: document.querySelectorAll('img:not([alt])').length,
     imagesWithEmptyAlt: [...document.querySelectorAll('img[alt=""]')].map(el => el.src),

     // 버튼/링크 텍스트
     buttonsWithoutText: [...document.querySelectorAll('button')].filter(
       el => !el.textContent?.trim() && !el.getAttribute('aria-label')
     ).length,
     linksWithoutText: [...document.querySelectorAll('a')].filter(
       el => !el.textContent?.trim() && !el.getAttribute('aria-label')
     ).length,

     // 폼 레이블
     inputsWithoutLabel: [...document.querySelectorAll('input:not([type="hidden"])')].filter(
       el => !el.id || !document.querySelector(`label[for="${el.id}"]`) && !el.getAttribute('aria-label')
     ).length,

     // 헤딩 구조
     headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(
       el => ({ tag: el.tagName, text: el.textContent?.trim().slice(0, 50) })
     ),
     h1Count: document.querySelectorAll('h1').length,

     // 색상 대비 관련 (다크/라이트 모드 클래스 확인)
     hasDarkMode: document.documentElement.classList.contains('dark'),

     // ARIA 역할
     missingMainLandmark: !document.querySelector('main'),
     missingNavLandmark: !document.querySelector('nav'),

     // 포커스 가능 요소
     tabIndexPositive: document.querySelectorAll('[tabindex]:not([tabindex="-1"]):not([tabindex="0"])').length,
   })
   ```

3. **스크린샷 촬영**
   - 현재 상태 스크린샷 캡처

4. **결과 요약 (한국어)**

   아래 형식으로 출력:

   ```
   ## ♿️ 접근성 점검 결과

   **URL**: [점검한 주소]
   **점검 일시**: [현재 시각]

   ### 심각도별 이슈

   #### 🔴 높음 (즉시 수정 권장)
   - [이슈 목록 또는 "없음"]

   #### 🟡 중간 (개선 권장)
   - [이슈 목록 또는 "없음"]

   #### 🟢 낮음 (참고사항)
   - [이슈 목록 또는 "없음"]

   ### 헤딩 구조
   [헤딩 계층 구조 표시]

   ### 종합 점수
   [발견된 이슈 수 기반 평가 및 우선순위 수정 제안]
   ```

## 점검 기준 (WCAG 2.1 기반)

| 항목 | 기준 | 심각도 |
|------|------|--------|
| 이미지 alt 속성 | 모든 img에 alt 필수 | 높음 |
| 버튼/링크 텍스트 | 텍스트 또는 aria-label 필수 | 높음 |
| 폼 레이블 | 모든 input에 label 연결 | 높음 |
| H1 태그 | 페이지당 1개 | 중간 |
| 랜드마크 | main, nav 태그 존재 | 중간 |
| tabIndex | 양수 tabindex 지양 | 낮음 |

## 주의사항
- 개발 서버가 실행 중이어야 합니다 (`npm run dev`)
- 자동 점검으로 모든 접근성 이슈를 잡을 수 없으므로 수동 검토도 병행하세요
