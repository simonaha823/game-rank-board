---
name: playwright-test
description: Playwright로 현재 페이지 스크린샷 촬영 및 콘솔 에러 확인
allowed-tools:
  [
    'mcp__playwright__browser_navigate',
    'mcp__playwright__browser_take_screenshot',
    'mcp__playwright__browser_console_messages',
    'mcp__playwright__browser_snapshot',
    'mcp__playwright__browser_wait_for',
  ]
---

확인할 URL: $ARGUMENTS

# Playwright 페이지 테스트

주어진 URL (없으면 기본값 `http://localhost:3000`)을 Playwright로 열고 아래 순서로 점검하세요.

## 실행 순서

1. **페이지 이동**
   - URL이 전달되면 해당 주소로, 없으면 `http://localhost:3000`으로 이동
   - 페이지 로딩 완료까지 대기

2. **스크린샷 촬영**
   - 전체 페이지 스크린샷 캡처
   - 스크린샷을 인라인으로 표시

3. **콘솔 메시지 수집**
   - 모든 콘솔 메시지 가져오기
   - 에러(error), 경고(warning) 분류
   - 각 메시지의 레벨과 내용 출력

4. **결과 요약 (한국어)**

   아래 형식으로 요약:

   ```
   ## 테스트 결과 요약

   - **URL**: [확인한 주소]
   - **에러 수**: [개수]
   - **경고 수**: [개수]

   ### 에러 목록
   [에러가 없으면 "없음"]

   ### 경고 목록
   [경고가 없으면 "없음"]

   ### 종합 의견
   [전반적인 상태 평가 및 수정이 필요한 사항 제안]
   ```

## 주의사항
- 개발 서버가 실행 중이어야 합니다 (`npm run dev`)
- 에러가 발견되면 원인과 해결 방향을 함께 제시하세요
