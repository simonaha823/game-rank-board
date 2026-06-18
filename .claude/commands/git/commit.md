---
name: commit
description: 한국어 커밋 메시지 생성
allowed-tools:
  [
    'Bash(git add:*)',
    'Bash(git status:*)',
    'Bash(git commit:*)',
    'Bash(git diff:*)',
    'Bash(git log:*)',
  ]
---

커밋 메시지 : $ARGUMENTS

# 한국어 커밋 메시지 생성

변경 사항을 분석하고 **반드시 한국어로만** 커밋 메시지를 생성하세요.

## 필수 규칙
- **언어**: 한국어만 사용 (영어 절대 금지)
- **형식**: `유형(범위): 제목`
- **유형**: feat, fix, docs, style, refactor, test, chore, perf, ci
- **범위**: 변경된 영역 (선택사항)
- **제목**: 명령조 또는 현재형, 간단하고 명확하게
- **본문**: 필요시 상세 설명 (한국어)

## 커밋 유형 설명
- **feat**: 새로운 기능
- **fix**: 버그 수정
- **docs**: 문서 변경
- **style**: 코드 스타일 변경 (기능 미변경)
- **refactor**: 코드 리팩토링
- **perf**: 성능 개선
- **test**: 테스트 추가/수정
- **chore**: 빌드/도구/의존성 변경
- **ci**: CI/CD 설정 변경

## 예시
- `feat(인증): 이메일 로그인 기능 추가`
- `fix(결제): 결제 실패 시 재시도 로직 개선`
- `docs(README): 설치 방법 업데이트`
- `refactor(API): 에러 핸들링 로직 개선`
- `test(홈페이지): 반응형 레이아웃 테스트 추가`

## 이모지 맵

✨ feat | 🐛 fix | 📝 docs | 💄 style | ♻️ refactor | ⚡ perf | ✅ test | 🔧 chore | 🚀 ci | 🚨 warnings | 🔒️ security | 🚚 move | 🏗️ architecture | ➕ add-dep | ➖ remove-dep | 🌱 seed | 🧑‍💻 dx | 🏷️ types | 👔 business | 🚸 ux | 🩹 minor-fix | 🥅 errors | 🔥 remove | 🎨 structure | 🚑️ hotfix | 🎉 init | 🔖 release | 🚧 wip | 💚 ci-fix | 📌 pin-deps | 👷 ci-build | 📈 analytics | ✏️ typos | ⏪️ revert | 📄 license | 💥 breaking | 🍱 assets | ♿️ accessibility | 💡 comments | 🗃️ db | 🔊 logs | 🔇 remove-logs | 🙈 gitignore | 📸 snapshots | ⚗️ experiment | 🚩 flags | 💫 animations | ⚰️ dead-code | 🦺 validation | ✈️ offline

---

staged changes를 분석하고 위 규칙을 **철저히 따라** 한국어 커밋 메시지를 작성하세요.
