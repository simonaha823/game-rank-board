# Notion 견적서 MCP PRD 메타 프롬프트

> 이 문서를 Claude Code에게 제공하면, 완성도 높은 PRD 문서를 생성할 수 있습니다.
> Claude Code: 아래 프롬프트를 따라 MCP PRD 문서를 작성해주세요.

---

## 📋 PRD 작성 지시문

당신은 **Next.js 풀스택 아키텍트이자 PRD 작성 전문가**입니다.

다음 시스템의 **완성도 높은 기술 명세 문서(PRD)**를 작성해주세요:

**시스템**: Notion 견적서 관리 → 웹 조회 & PDF 다운로드

---

## 🎯 프로젝트 컨텍스트

### 기술 스택
```
프레임워크:  Next.js 16.2.9 (App Router), React 19.2.4
언어:       TypeScript 5.x (strict mode — any 타입 금지)
UI/스타일:  shadcn/ui, Tailwind CSS v4, Lucide React
상태관리:   Zustand 5.0.14
테마:      next-themes (라이트/다크/시스템 모드)
피드백:    Sonner (토스트), Radix UI 컴포넌트
반응형:    react-responsive
테스트:    Playwright 1.61.0
```

### MCP 서버 현황
```
✅ playwright — 브라우저 자동화 & 테스트
✅ sequential-thinking — 순차적 추론
✅ shadcn — shadcn/ui 컴포넌트 관리
✅ exa — 웹 검색
❌ Notion MCP — 추가 필요 (claude-mcp-notion 또는 공식 Notion API)
```

### 코딩 규칙 (CLAUDE.md)
```
변수/함수명:    영어 (코드 표준 준수)
주석:          한국어
UI 텍스트:    한국어
커밋메시지:   Conventional Commits 한국어
              예: feat(견적서): 견적서 조회 API 구현

타입 안전성:
  - any 타입 금지 (strict mode)
  - 모든 타입 명시적 지정
  - noUncheckedIndexedAccess: true

아키텍처 패턴:
  - Server Components 기본 (필요시 "use client" 추가)
  - useAppStore() → Zustand store 접근
  - useMediaQuery() → react-responsive로 반응형 분기
  - SSR Hydration 방지: mounted 상태 래핑 필수
```

---

## 📄 PRD 작성 요구사항

다음 섹션을 모두 포함한 **완성도 높은 PRD 문서**를 작성해주세요.

각 섹션별 명세는 아래를 참고합니다:

### 1️⃣ 프로덕트 개요 (1-2페이지)

```markdown
## 1. 프로덕트 개요

### 목표
Notion에서 작성한 견적서(Invoice) 정보를 웹 클라이언트가 조회하고, 
PDF로 다운로드할 수 있는 통합 시스템 구축

### 핵심 요구사항
- ✅ Notion Database에서 견적서 데이터 실시간 조회
- ✅ 웹 UI에서 견적서 내용 표시 (반응형)
- ✅ PDF 다운로드 기능 (한글 지원)
- ✅ 클라이언트별 견적서 필터링
- ✅ 검색, 정렬, 상태 필터링
```

### 2️⃣ 기술 아키텍처 (1-2페이지)

```markdown
## 2. 기술 아키텍처

### 시스템 구성도
Notion API (MCP) → Next.js API Routes → React 클라이언트
    ↓                  ↓                      ↓
Notion Databases   인증, 데이터변환      Zustand Store
(Invoice DB)       (API 레이어)          UI 렌더링
(Client DB)        
(InvoiceItem DB)

### 데이터 흐름
1. 클라이언트 웹 페이지 진입
2. useInvoiceStore → fetchInvoices() 호출
3. Next.js API Route (/api/invoices) → Notion API 쿼리
4. 응답 데이터 변환 → Invoice[] 타입 반환
5. Zustand store에 상태 업데이트
6. UI 리렌더링 (리스트, 상세, PDF 등)

### 핵심 모듈
- lib/invoice-api.ts — Notion API 클라이언트
- lib/invoice-store.ts — Zustand 상태 관리
- lib/invoice-utils.ts — 유틸 함수 (포매팅, 계산)
- lib/pdf-generator.ts — PDF 생성 로직
```

### 3️⃣ Notion Database 스키마 (1-2페이지)

```markdown
## 3. Notion Database 스키마

### Invoice Database

| 속성명 | 타입 | 필수 | 설명 |
|--------|------|------|------|
| id | 텍스트 | ○ | 견적서 고유번호 (예: INV-2024-001) |
| title | 텍스트 | ○ | 제목 |
| client_name | 텍스트 | ○ | 클라이언트 명 |
| client_email | 이메일 | ○ | 클라이언트 이메일 |
| issue_date | 날짜 | ○ | 발행일 |
| due_date | 날짜 | ○ | 납기일 |
| amount | 숫자 | ○ | 총 금액 |
| status | 선택 | ○ | 상태: Draft, Sent, Accepted, Rejected |
| items | DB 관계 | ○ | InvoiceItem DB와 연결 (1:N) |
| notes | 리치텍스트 | ✗ | 특이사항 / 비고 |
| created_at | 타임스탬프 | ○ | 생성일시 |
| updated_at | 타임스탐프 | ○ | 수정일시 |

### InvoiceItem Database

| 속성명 | 타입 | 필수 | 설명 |
|--------|------|------|------|
| description | 텍스트 | ○ | 항목 설명 |
| quantity | 숫자 | ○ | 수량 |
| unit_price | 숫자 | ○ | 단가 |
| subtotal | 공식 | ○ | 소계 (quantity × unit_price) |

### Client Database

| 속성명 | 타입 | 필수 | 설명 |
|--------|------|------|------|
| name | 텍스트 | ○ | 클라이언트명 |
| email | 이메일 | ○ | 이메일 |
| company | 텍스트 | ✗ | 회사명 |
| address | 텍스트 | ✗ | 주소 |
| phone | 전화번호 | ✗ | 전화번호 |
```

### 4️⃣ API 명세 (1-2페이지)

```markdown
## 4. API 명세

### 라우트 구조
```
GET /api/invoices              # 목록 조회 (필터 옵션)
GET /api/invoices/:id          # 상세 조회 (항목 포함)
GET /api/clients               # 클라이언트 목록
GET /api/invoices/:id/pdf      # PDF 다운로드 (또는 클라이언트 라이브러리)
```

### GET /api/invoices
```typescript
// Query Parameters
{
  client_email?: string        // 특정 클라이언트 필터
  status?: 'Draft' | 'Sent' | 'Accepted' | 'Rejected'
  from_date?: string           // YYYY-MM-DD
  to_date?: string             // YYYY-MM-DD
  limit?: number               // 기본값: 20
  offset?: number              // 페이지네이션
}

// Response
{
  success: boolean
  data: Invoice[]
  total: number
  page: number
}
```

### GET /api/invoices/:id
```typescript
// Response
{
  success: boolean
  data: Invoice {
    id: string
    invoice_number: string
    title: string
    client_name: string
    client_email: string
    issue_date: string         // YYYY-MM-DD
    due_date: string
    amount: number
    status: 'Draft' | 'Sent' | 'Accepted' | 'Rejected'
    items: InvoiceItem[]
    notes?: string
    created_at: string
    updated_at: string
  }
}
```
```

### 5️⃣ 프론트엔드 페이지 명세 (2-3페이지)

```markdown
## 5. 프론트엔드 페이지 명세

### 라우팅
```
/invoices              # 목록 페이지
/invoices/:id          # 상세 페이지
```

### 페이지 1: /invoices (견적서 목록)

**기능**:
- 견적서 목록 표시 (반응형: 모바일=카드, 데스크톱=테이블)
- 검색 기능 (클라이언트명, 견적서 번호)
- 상태 필터 (Draft, Sent, Accepted, Rejected)
- 정렬 기능 (발행일, 금액, 상태)
- 페이지네이션

**UI 요소**:
1. 검색 입력 (placeholder: "검색 (클라이언트명, 번호)")
2. 상태 필터 (Select)
3. 정렬 기준 (Select)
4. 정렬 순서 (버튼: ▲ 오름차순 / ▼ 내림차순)
5. 리스트 컴포넌트
   - 데스크톱 (md+): 테이블
     - 견적서번호 | 클라이언트 | 금액 | 상태 | 발행일 | 납기일 | 액션
   - 모바일: 카드 레이아웃

**로딩/에러**:
- 로딩 상태: 스켈레톤 (Skeleton) 표시
- 에러 상태: Alert 컴포넌트로 메시지 표시
- 빈 상태: "등록된 견적서가 없습니다" 메시지

### 페이지 2: /invoices/[id] (견적서 상세)

**섹션 구성**:

1. **헤더 영역**
   - 견적서 번호 (큰 제목)
   - 발행일 (텍스트)
   - 상태 뱃지 (색상 구분)
   - 액션 버튼 (PDF 다운로드 등)

2. **클라이언트 정보 (Card)**
   - 제목: "청구처"
   - 필드: 이름, 이메일, 회사명, 주소
   - 없는 필드는 제외

3. **항목 목록 (Card)**
   - 제목: "항목"
   - 테이블: 설명, 수량, 단가, 소계
   - 숫자는 오른쪽 정렬

4. **금액 요약 (Card)**
   - 소계 (Subtotal)
   - 부가세 (VAT) - 선택
   - 할인 (Discount) - 선택
   - 총액 (Total) - 굵은 글씨, border-top

5. **비고 (Card)**
   - 리치텍스트 지원
   - whitespace-pre-wrap

**액션 버튼**:
- PDF 다운로드 (Download 아이콘)
- 뒤로가기 (← 버튼)

**에러 처리**:
- 404: "견적서를 찾을 수 없습니다" + 목록 링크
```

### 6️⃣ PDF 생성 기능 (1-2페이지)

```markdown
## 6. PDF 생성 기능

### 요구사항
- 라이브러리: html2canvas + jsPDF
- 파일명: Invoice-{invoice_number}.pdf
- 크기: A4 (210mm × 297mm)
- 폰트: Noto Sans KR (한글 완벽 지원)
- 인쇄: A4 용지 인쇄 최적화

### PDF 레이아웃

```
┌─────────────────────────────────────┐
│        회사 로고 & 정보             │
│         (선택)                      │
├─────────────────────────────────────┤
│  견적서 번호: INV-2024-001          │
│  상태: [Sent]                       │
│  발행일: 2024-01-15                 │
│  납기일: 2024-02-15                 │
├─────────────────────────────────────┤
│  청구처:                             │
│  클라이언트명 / 회사명              │
│  주소 / 연락처                      │
├─────────────────────────────────────┤
│  항목 목록 (테이블)                 │
│  ├─ 항목1 | 수량 | 단가 | 소계     │
│  ├─ 항목2 | 수량 | 단가 | 소계     │
│  └─ ...                             │
├─────────────────────────────────────┤
│  소계:        ₩ 1,000,000          │
│  부가세(10%): ₩ 100,000            │
│  총액:        ₩ 1,100,000          │
├─────────────────────────────────────┤
│  비고: ...                          │
│  생성일: 2024-01-15                 │
└─────────────────────────────────────┘
```

### 구현 전략

**클라이언트 사이드 생성**:
```typescript
// 1. 숨겨진 div에 A4 크기 마크업 렌더링
<div ref={printRef} style={{ width: '210mm', height: '297mm' }}>
  <InvoicePrintLayout invoice={invoice} />
</div>

// 2. html2canvas로 Canvas 변환
const canvas = await html2canvas(element, { scale: 2 })

// 3. jsPDF로 PDF 생성
const pdf = new jsPDF({ format: 'a4' })
pdf.addImage(imgData, 'PNG', ...)
pdf.save(`Invoice-${id}.pdf`)
```

**한글 폰트 설정**:
- Google Fonts 또는 로컬 폰트 사용
- CSS: `fontFamily: 'Noto Sans KR'`
- jsPDF: `pdf.setFont('NotoSansKR')`
```

### 7️⃣ 상태 관리 (1페이지)

```markdown
## 7. 상태 관리 (Zustand)

### Invoice Store (lib/invoice-store.ts)

```typescript
interface InvoiceState {
  // 리스트 상태
  invoices: Invoice[]
  isLoadingList: boolean
  listError: string | null
  
  // 필터 & 정렬
  searchTerm: string
  statusFilter: string | null
  sortBy: 'issue_date' | 'amount' | 'status'
  sortOrder: 'asc' | 'desc'
  currentPage: number
  pageSize: number
  
  // 상세 상태
  currentInvoice: Invoice | null
  isLoadingDetail: boolean
  detailError: string | null
  
  // 액션 함수
  fetchInvoices: (filters?: InvoiceFilters) => Promise<void>
  fetchInvoiceDetail: (id: string) => Promise<void>
  setSearchTerm: (term: string) => void
  setStatusFilter: (status: string | null) => void
  setSortBy: (field: 'issue_date' | 'amount' | 'status') => void
  setSortOrder: (order: 'asc' | 'desc') => void
  setCurrentPage: (page: number) => void
  clearError: () => void
}
```

**사용 예**:
```typescript
const { invoices, fetchInvoices, setSearchTerm } = useInvoiceStore()
```
```

### 8️⃣ 컴포넌트 구조 (1-2페이지)

```markdown
## 8. 컴포넌트 구조

### 파일 구조

```
app/invoices/
├── page.tsx                 # 목록 페이지
├── [id]/
│   └── page.tsx             # 상세 페이지
└── loading.tsx              # 로딩 스켈레톤

components/invoices/
├── invoice-list.tsx         # 리스트 컨테이너
├── invoice-table.tsx        # 테이블 (데스크톱)
├── invoice-card.tsx         # 카드 (모바일)
├── invoice-detail.tsx       # 상세 컴포넌트
├── invoice-filter.tsx       # 검색/필터/정렬
├── invoice-items.tsx        # 항목 목록 테이블
├── invoice-summary.tsx      # 금액 요약
├── invoice-pdf-download.tsx # PDF 다운로드 버튼
├── status-badge.tsx         # 상태 뱃지
└── invoice-print-layout.tsx # A4 인쇄 레이아웃

lib/
├── invoice-api.ts           # Notion API 클라이언트
├── invoice-store.ts         # Zustand store
├── invoice-utils.ts         # 유틸 함수
└── pdf-generator.ts         # PDF 생성 로직
```

### 주요 컴포넌트

**invoice-api.ts**:
```typescript
export const invoiceApi = {
  async fetchInvoices(filters?: InvoiceFilters): Promise<Invoice[]>,
  async fetchInvoiceDetail(id: string): Promise<Invoice>,
  async fetchClients(): Promise<Client[]>
}
```

**invoice-utils.ts**:
```typescript
export const formatCurrency = (amount: number): string
// ₩1,234,567

export const formatDate = (dateString: string): string
// "2024년 1월 15일"

export const getStatusLabel = (status: string): string
// "임시저장", "발송됨", "승인됨", "거절됨"

export const getStatusColor = (status: string): string
// Tailwind 클래스

export const isOverdue = (dueDate: string): boolean
export const calculateTotal = (items: InvoiceItem[]): number
```

**invoice-filter.tsx**:
- 검색 Input
- 상태 Select
- 정렬 Select
- 순서 Toggle Button
- grid grid-cols-1 md:grid-cols-4 (반응형)

**invoice-detail.tsx**:
- 헤더 (번호, 상태, 날짜, PDF 버튼)
- Card: 클라이언트 정보
- Card: 항목 목록
- Card: 금액 요약
- Card: 비고
```

### 9️⃣ 에러 처리 & 유효성 검사 (1페이지)

```markdown
## 9. 에러 처리 & 유효성 검사

### 서버사이드 (API Routes)

```typescript
// 필수 필드 검사
if (!invoice.id || !invoice.client_name || !invoice.amount) {
  throw new Error('필수 데이터 누락')
}

// 데이터 타입 검사
if (invoice.amount < 0) {
  throw new Error('금액은 0 이상이어야 합니다')
}
```

### 클라이언트사이드

```typescript
// Zustand에서 에러 상태 관리
listError: string | null
detailError: string | null

// Alert 컴포넌트로 사용자에게 표시
{listError && (
  <Alert variant="destructive">
    <AlertDescription>{listError}</AlertDescription>
  </Alert>
)}
```

### 에러 케이스

| 상황 | HTTP 코드 | 메시지 | 처리 |
|-----|---------|--------|------|
| 견적서 없음 | 404 | 해당 견적서를 찾을 수 없습니다 | 404 페이지 |
| Notion 연결 실패 | 500 | Notion 서버 오류, 잠시 후 다시 시도하세요 | 재시도 버튼 |
| 인증 실패 | 401 | 접근 권한이 없습니다 | 로그인 페이지 |
```

### 🔟 테스트 전략 (1페이지)

```markdown
## 10. 테스트 전략 (Playwright)

### 리스트 페이지 테스트

```bash
✓ 견적서 목록 로드
✓ 검색 필터 작동 (클라이언트명 입력)
✓ 상태 필터 작동 (Draft 선택)
✓ 정렬 기능 (발행일 기준 정렬)
✓ 페이지네이션 (다음 페이지 이동)
✓ 항목 클릭 → 상세 페이지 진입
```

### 상세 페이지 테스트

```bash
✓ 상세 정보 로드
✓ 모든 필드 표시 (클라이언트, 항목, 금액)
✓ PDF 다운로드 버튼 작동
✓ 잘못된 ID → 404 처리
```

### PDF 테스트

```bash
✓ PDF 파일 생성
✓ 파일명: Invoice-{number}.pdf
✓ 한글 문자 정상 렌더링
✓ A4 크기 확인
```

### 성능 테스트

```bash
✓ 페이지 로드 < 3초
✓ PDF 생성 < 2초
✓ 메모리 누수 없음
```
```

### 1️⃣1️⃣ 환경변수 설정 (1페이지)

```markdown
## 11. 환경변수 설정

### .env.local

```env
# Notion API
NEXT_PUBLIC_NOTION_API_KEY=ntn_**your_api_key**
NEXT_PUBLIC_INVOICE_DB_ID=**database_id**
NEXT_PUBLIC_CLIENT_DB_ID=**database_id**
NEXT_PUBLIC_ITEM_DB_ID=**database_id**

# 회사 정보 (PDF 헤더)
NEXT_PUBLIC_COMPANY_NAME=회사명
NEXT_PUBLIC_COMPANY_PHONE=010-XXXX-XXXX
NEXT_PUBLIC_COMPANY_EMAIL=info@company.com
NEXT_PUBLIC_COMPANY_ADDRESS=주소
```

### Notion 설정 가이드

1. Notion Integration 생성
   - https://www.notion.so/my-integrations
   - Secret Key 복사

2. Database 권한 설정
   - 각 DB에서 Share → Integration 추가

3. Database ID 확인
   - URL: https://notion.so/workspace/[DATABASE_ID]?v=[VIEW_ID]
   - [DATABASE_ID] 부분 복사
```

### 1️⃣2️⃣ 향후 확장사항 (선택사항)

```markdown
## 12. 향후 확장사항

- [ ] 결제 연동 (토스, 카카오페이)
- [ ] 이메일 자동 전송
- [ ] 전자 서명
- [ ] 다국어 지원 (영어, 중국어)
- [ ] 견적서 템플릿 커스터마이징
- [ ] 대시보드 (통계, 그래프)
- [ ] 청구서(Bill) 기능
```

---

## 🎓 PRD 작성 지침

### 필수 포함사항
- ✅ 모든 12개 섹션 포함
- ✅ 마크다운 형식 (# ## ### 제목 계층 명확)
- ✅ 코드 블록은 ```typescript, ```bash, ```env 등으로 명시
- ✅ 테이블, 다이어그램 (ASCII art 또는 이모지)
- ✅ 예제 코드 (타입 스크립트 명확)
- ✅ 한국어 (변수명/함수명 제외)

### 스타일 가이드
```
제목:          # Section 1, ## Subsection, ### Detail
코드:          ```typescript ... ```
강조:          **bold** *italic*
리스트:        - bullet points, 1. numbered list
테이블:        | col1 | col2 |
이모지:        ✅ ❌ 🎯 📋 등으로 시각화
```

### 파일 저장
```bash
파일명:        docs/MCP_INVOICE_PRD.md
경로:          /Users/simon/workspace/courses/invoice-web/docs/
인코딩:        UTF-8 (한글 완벽 지원)
```

---

## ✨ 품질 기준

### PRD 완성도 체크
- [ ] 모든 API 엔드포인트 명세 완료
- [ ] 모든 페이지/컴포넌트 설계 완료
- [ ] Notion DB 스키마 정확
- [ ] 타입 정의 (TypeScript 인터페이스)
- [ ] 한글 폰트 설정 명확
- [ ] 에러 처리 전략 포함
- [ ] 테스트 케이스 나열
- [ ] 환경변수 명확

### 코드 품질
- [ ] TypeScript 정확성 (any 타입 없음)
- [ ] Next.js App Router 아키텍처
- [ ] Zustand 상태 관리 패턴
- [ ] shadcn/ui 컴포넌트 활용
- [ ] 반응형 디자인 (Tailwind)
- [ ] 한국어 로케일 (ko-KR)

---

## 📝 시작 전 체크리스트

프롬프트 엔지니어링이 완료되었는지 확인:
- [ ] CLAUDE.md 규칙 이해
- [ ] 프로젝트 구조 파악
- [ ] 기술 스택 숙지
- [ ] MCP 서버 개념 이해
- [ ] Notion Database 스키마 설계 가능

준비 완료! 👉 아래 **[시작]** 버튼을 클릭하거나, 이 프롬프트를 그대로 Claude Code에 제공하면 PRD 생성이 시작됩니다.

---

**PRD 작성 시작일**: 2026-06-18  
**버전**: v1.0  
**상태**: 실행 준비 완료 ✅
