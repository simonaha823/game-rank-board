# 견적서 시스템 구현 체크리스트

> Claude Code가 MCP_INVOICE_PRD.md를 기반으로 구현할 때 단계별로 확인해야 할 사항들

---

## 📋 단계 1: 데이터 레이어 (Day 1)

### 1.1 API 클라이언트 (`lib/invoice-api.ts`)
- [ ] **Notion API 연결**
  - [ ] NOTION_API_KEY 환경 변수 로드
  - [ ] Notion Database ID 설정 (Invoice, Client, InvoiceItem)
  - [ ] API 엔드포인트 URL 정의
  - [ ] 인증 헤더 구성

- [ ] **fetchInvoices() 함수**
  - [ ] Invoice DB 쿼리
  - [ ] 필터링 구현 (status, client_email, date range)
  - [ ] 응답 데이터를 Invoice[] 타입으로 변환
  - [ ] 에러 처리 (retry logic, timeout)
  - [ ] 응답 캐싱 (메모리 또는 localStorage)

- [ ] **fetchInvoiceDetail(id) 함수**
  - [ ] Invoice DB에서 특정 항목 조회
  - [ ] InvoiceItem DB와 조인
  - [ ] Client 정보 병합
  - [ ] 완전한 Invoice 객체 반환

- [ ] **fetchClients() 함수**
  - [ ] Client DB 전체 조회
  - [ ] 응답 Client[] 타입 변환

- [ ] **타입 정의**
  - [ ] `Invoice` 인터페이스 (모든 필드 명시)
  - [ ] `InvoiceItem` 인터페이스
  - [ ] `InvoiceFilters` 인터페이스
  - [ ] `Client` 인터페이스

- [ ] **에러 처리**
  - [ ] Notion API 에러 캡칭
  - [ ] 사용자 친화적 메시지
  - [ ] 콘솔 로깅 (개발 모드)

### 1.2 Zustand Store (`lib/invoice-store.ts`)
- [ ] **상태 인터페이스 정의**
  - [ ] invoices: Invoice[]
  - [ ] isLoadingList: boolean
  - [ ] listError: string | null
  - [ ] currentInvoice: Invoice | null
  - [ ] isLoadingDetail: boolean
  - [ ] detailError: string | null
  - [ ] searchTerm, statusFilter, sortBy, sortOrder
  - [ ] currentPage, pageSize

- [ ] **액션 함수**
  - [ ] fetchInvoices() - API 호출 + 상태 업데이트
  - [ ] fetchInvoiceDetail() - 상세 조회
  - [ ] setSearchTerm() - 검색어 업데이트 (페이지 1로 리셋)
  - [ ] setStatusFilter() - 상태 필터
  - [ ] setSortBy() - 정렬 기준
  - [ ] setSortOrder() - 오름/내림차순
  - [ ] setCurrentPage() - 페이지 전환
  - [ ] clearError() - 에러 초기화
  - [ ] reset() - 전체 상태 리셋

- [ ] **로직**
  - [ ] 로딩 시 isLoading = true 설정
  - [ ] 성공 시 데이터 + isLoading = false
  - [ ] 실패 시 error 메시지 + isLoading = false
  - [ ] 검색/필터 변경 시 currentPage = 1

### 1.3 유틸리티 함수 (`lib/invoice-utils.ts`)
- [ ] **formatCurrency(amount: number): string**
  - [ ] 한국어 로케일 (ko-KR)
  - [ ] 통화 기호 (₩)
  - [ ] 천 단위 구분

- [ ] **formatDate(dateString: string): string**
  - [ ] "2024-01-15" → "2024년 1월 15일"
  - [ ] 한국어 로케일

- [ ] **getStatusLabel(status: string): string**
  - [ ] Draft → 임시저장
  - [ ] Sent → 발송됨
  - [ ] Accepted → 승인됨
  - [ ] Rejected → 거절됨

- [ ] **getStatusColor(status: string): string**
  - [ ] Tailwind 클래스 반환
  - [ ] 각 상태별 색상

- [ ] **isOverdue(dueDate: string): boolean**
  - [ ] 현재 날짜 > 납기일 확인

- [ ] **calculateItemSubtotal(quantity, unitPrice): number**
  - [ ] quantity × unitPrice

- [ ] **calculateTotal(items, vat?, discount?): number**
  - [ ] 소계 합계
  - [ ] 부가세 추가 (선택)
  - [ ] 할인 차감 (선택)

---

## 🎨 단계 2: UI 컴포넌트 (Day 2-3)

### 2.1 Page 컴포넌트

#### `/app/invoices/page.tsx` - 목록 페이지
- [ ] **Layout**
  - [ ] 제목: "견적서 관리"
  - [ ] 에러 알림 표시 (listError)
  - [ ] 로딩 상태 (스켈레톤)
  - [ ] 빈 상태 메시지

- [ ] **기능**
  - [ ] useEffect에서 fetchInvoices() 호출
  - [ ] useMediaQuery로 반응형 분기 (desktop vs mobile)
  - [ ] InvoiceFilter 컴포넌트 렌더링
  - [ ] 데스크톱: InvoiceListDesktop (테이블)
  - [ ] 모바일: InvoiceListMobile (카드)

#### `/app/invoices/[id]/page.tsx` - 상세 페이지
- [ ] **Layout**
  - [ ] 뒤로가기 버튼
  - [ ] useParams에서 id 추출
  - [ ] InvoiceDetail 컴포넌트 전달

- [ ] **에러 처리**
  - [ ] detailError 표시
  - [ ] currentInvoice null 체크
  - [ ] 404 메시지 + 목록 링크

### 2.2 컴포넌트

#### `components/invoices/invoice-filter.tsx`
- [ ] **검색 입력**
  - [ ] placeholder: "검색 (클라이언트명, 번호)"
  - [ ] onChange → setSearchTerm()

- [ ] **상태 필터**
  - [ ] Select 컴포넌트
  - [ ] 옵션: 전체, Draft, Sent, Accepted, Rejected
  - [ ] onChange → setStatusFilter()

- [ ] **정렬 기준**
  - [ ] Select: 발행일, 금액, 상태
  - [ ] onChange → setSortBy()

- [ ] **정렬 순서**
  - [ ] 버튼: ▲ 오름차순 / ▼ 내림차순
  - [ ] onClick → setSortOrder()

- [ ] **레이아웃**
  - [ ] grid grid-cols-1 md:grid-cols-4 (반응형)
  - [ ] 모바일: 스택 레이아웃
  - [ ] 데스크톱: 행 레이아웃

#### `components/invoices/invoice-list-desktop.tsx` (테이블)
- [ ] **테이블 구조**
  ```
  | 견적서번호 | 클라이언트 | 금액 | 상태 | 발행일 | 납기일 | 액션 |
  ```

- [ ] **컬럼**
  - [ ] invoice_number (클릭 → 상세)
  - [ ] client_name
  - [ ] amount (formatCurrency)
  - [ ] status (getStatusColor 뱃지)
  - [ ] issue_date (formatDate)
  - [ ] due_date + isOverdue 표시
  - [ ] 상세보기 버튼

- [ ] **정렬 & 필터**
  - [ ] store의 sortBy, sortOrder에 따라 정렬
  - [ ] store의 searchTerm, statusFilter에 따라 필터링

- [ ] **페이지네이션**
  - [ ] 이전 / 다음 버튼
  - [ ] 현재 페이지 표시

#### `components/invoices/invoice-list-mobile.tsx` (카드)
- [ ] **카드 구조**
  ```
  ┌─────────────────────┐
  │ 견적서번호 [상태]   │
  │ 클라이언트명       │
  │ ₩ 금액            │
  │ 발행일 ~ 납기일   │
  │ [상세보기]         │
  └─────────────────────┘
  ```

- [ ] **각 필드**
  - [ ] invoice_number (폰트: bold)
  - [ ] status (뱃지)
  - [ ] client_name
  - [ ] amount (큰 폰트)
  - [ ] 날짜 범위
  - [ ] 상세보기 버튼 (full width)

#### `components/invoices/invoice-detail.tsx`
- [ ] **헤더 섹션**
  - [ ] invoice_number (큰 제목)
  - [ ] issue_date
  - [ ] status (뱃지, getStatusColor)
  - [ ] 액션 버튼 (PDF 다운로드, 메일 등)

- [ ] **클라이언트 정보 (Card)**
  - [ ] 제목: "청구처"
  - [ ] 필드: 이름, 이메일, 회사, 주소
  - [ ] 없는 필드 제외

- [ ] **항목 목록 (Card)**
  - [ ] 제목: "항목"
  - [ ] 테이블: 설명, 수량, 단가, 소계
  - [ ] 숫자 오른쪽 정렬

- [ ] **금액 요약 (Card)**
  - [ ] 소계 (subtotal)
  - [ ] 부가세 (선택)
  - [ ] 할인 (선택)
  - [ ] 총액 (bold, border-top)

- [ ] **비고 섹션**
  - [ ] notes 필드가 존재하면 표시
  - [ ] 리치텍스트 지원 (whitespace-pre-wrap)

- [ ] **반응형**
  - [ ] 모바일: 컬럼 단일
  - [ ] 데스크톱: 컬럼 2-3개

#### `components/invoices/status-badge.tsx` (옵션)
- [ ] **Badge 컴포넌트**
  - [ ] 상태 텍스트 표시
  - [ ] getStatusColor() 적용

---

## 📄 단계 3: PDF 생성 (Day 4)

### 3.1 PDF Generator (`lib/pdf-generator.ts`)
- [ ] **generateInvoicePdf() 함수**
  - [ ] HTMLElement를 받아서 PDF 생성
  - [ ] html2canvas 라이브러리 사용
  - [ ] jsPDF로 PDF 객체 생성
  - [ ] A4 크기 설정 (210mm × 297mm)
  - [ ] Canvas를 이미지로 변환 후 PDF에 추가
  - [ ] 파일명: "Invoice-{invoice_number}.pdf"
  - [ ] pdf.save() 호출

- [ ] **한글 폰트**
  - [ ] Noto Sans KR 폰트 포함
  - [ ] pdf.addFont() 등록
  - [ ] pdf.setFont('NotoSansKR') 설정

- [ ] **에러 처리**
  - [ ] try-catch 래핑
  - [ ] 사용자 친화적 에러 메시지

### 3.2 인쇄용 레이아웃 (`components/invoices/invoice-print-layout.tsx`)
- [ ] **레이아웃 (A4)**
  - [ ] 너비: 210mm
  - [ ] 높이: 297mm
  - [ ] 여백: 20mm

- [ ] **섹션들**
  - [ ] 헤더 (제목 "견적서", 번호, 상태, 날짜)
  - [ ] 클라이언트 정보 (이름, 이메일, 회사, 주소)
  - [ ] 항목 테이블 (설명, 수량, 단가, 소계)
  - [ ] 금액 요약 (소계, 부가세, 할인, 총액)
  - [ ] 비고

- [ ] **스타일**
  - [ ] fontFamily: 'Noto Sans KR'
  - [ ] fontSize: 12px (기본)
  - [ ] 테이블: borderCollapse, 테두리
  - [ ] 간격: margin, padding 정의
  - [ ] 숫자: 오른쪽 정렬

- [ ] **인쇄 최적화**
  - [ ] backgroundColor: #ffffff
  - [ ] 인쇄 여백 고려

### 3.3 PDF 다운로드 컴포넌트 (`components/invoices/invoice-pdf-download.tsx`)
- [ ] **렌더링 영역**
  - [ ] 숨겨진 div (hidden 클래스)
  - [ ] ref로 참조 (useRef)
  - [ ] InvoicePrintLayout 렌더링

- [ ] **다운로드 버튼**
  - [ ] Download 아이콘 (Lucide)
  - [ ] 텍스트: "PDF 다운로드"
  - [ ] onClick → handleDownload()

- [ ] **로딩 상태**
  - [ ] isGenerating 상태
  - [ ] 생성 중: Loader2 스핀 아이콘
  - [ ] 버튼 disabled 상태

- [ ] **에러 처리**
  - [ ] try-catch로 예외 처리
  - [ ] alert 또는 toast로 에러 표시

- [ ] **패키지 설치**
  ```bash
  npm install html2canvas jspdf
  npm install -D @types/jspdf
  ```

---

## 🧪 단계 4: 테스트 & 최적화 (Day 5)

### 4.1 Playwright 테스트 (`__tests__/invoices.spec.ts`)
- [ ] **리스트 페이지 테스트**
  - [ ] 페이지 로드 확인
  - [ ] 견적서 목록 표시
  - [ ] 검색 기능 작동
  - [ ] 상태 필터 작동
  - [ ] 정렬 기능
  - [ ] 페이지네이션

- [ ] **상세 페이지 테스트**
  - [ ] 상세 페이지 진입
  - [ ] 모든 필드 표시
  - [ ] PDF 다운로드 버튼 작동
  - [ ] 404 처리 (invalid ID)

- [ ] **PDF 테스트**
  - [ ] 다운로드 완료 확인
  - [ ] 파일명 정확성 (Invoice-*.pdf)
  - [ ] 한글 렌더링 확인

- [ ] **에러 처리**
  - [ ] API 오류 표시
  - [ ] 네트워크 오류 처리
  - [ ] 재시도 기능

### 4.2 성능 최적화
- [ ] **캐싱 전략**
  - [ ] revalidate = 3600 (ISR)
  - [ ] 메모리 캐시 활용

- [ ] **번들 최적화**
  - [ ] PDF 라이브러리 동적 import
  - [ ] 이미지 최적화 (next/image)

- [ ] **로드 성능**
  - [ ] FCP < 3초
  - [ ] LCP < 3초

### 4.3 접근성 (a11y)
- [ ] **ARIA 라벨**
  - [ ] 버튼 aria-label
  - [ ] form 입력 레이블

- [ ] **키보드 네비게이션**
  - [ ] Tab 키 동작
  - [ ] Enter 키로 제출

- [ ] **색상 대비**
  - [ ] 텍스트 대비 비율 4.5:1

### 4.4 반응형 테스트
- [ ] **모바일 (375px)**
  - [ ] 리스트: 카드 레이아웃
  - [ ] 상세: 전체 스택
  - [ ] 버튼 크기 충분

- [ ] **태블릿 (768px)**
  - [ ] 두 컬럼 레이아웃
  - [ ] 테이블 표시 시작

- [ ] **데스크톱 (1024px)**
  - [ ] 완전한 테이블
  - [ ] 사이드바 (선택)

---

## ✅ 최종 검증

### 기능 검증
- [ ] 모든 기능이 PRD와 일치
- [ ] 에러 처리 완벽
- [ ] 로딩 상태 명확
- [ ] 빈 상태 처리

### 코드 품질
- [ ] TypeScript 에러 없음 (strict mode)
- [ ] ESLint 통과
- [ ] 한국어 주석 포함
- [ ] 함수 명확 (self-documenting)

### 한국화
- [ ] 모든 UI 텍스트 한국어
- [ ] 날짜 포맷 (2024년 1월 15일)
- [ ] 통화 포맷 (₩1,234,567)
- [ ] PDF 한글 렌더링

### 성능
- [ ] 첫 로드: < 3초
- [ ] PDF 생성: < 2초
- [ ] 메모리 누수 없음
- [ ] 번들 크기 적정

### 배포 준비
- [ ] 환경 변수 설정 문서
- [ ] 배포 체크리스트
- [ ] 롤백 계획

---

## 📝 커밋 메시지 가이드

```bash
# Day 1: 데이터 레이어
git commit -m "feat(견적서): Notion API 클라이언트 및 Zustand store 구현"

# Day 2-3: UI 컴포넌트
git commit -m "feat(견적서): 견적서 목록 및 상세 페이지 UI 구현"

# Day 4: PDF 생성
git commit -m "feat(견적서): PDF 다운로드 기능 구현"

# Day 5: 테스트 & 최적화
git commit -m "test(견적서): Playwright 통합 테스트 추가"
git commit -m "perf(견적서): PDF 라이브러리 동적 import로 번들 최적화"
```

---

## 🔗 참고 문서

- **MCP_INVOICE_PRD.md** - 전체 기술 명세
- **META_PROMPT_INVOICE.md** - 상세 구현 가이드
- **CLAUDE.md** - 프로젝트 기본 설정

---

**마지막 업데이트**: 2026-06-18  
**상태**: 구현 준비 완료 ✅
