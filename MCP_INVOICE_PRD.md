# MCP PRD: Notion 견적서 관리 시스템

## 1. 프로덕트 개요

### 목표
Notion에서 작성한 견적서(Invoice) 정보를 웹 클라이언트가 조회하고, PDF로 다운로드할 수 있는 통합 시스템 구축

### 핵심 요구사항
- ✅ Notion Database에서 견적서 데이터 실시간 조회
- ✅ 웹 UI에서 견적서 내용 표시 (반응형)
- ✅ PDF 다운로드 기능 (한글 지원)
- ✅ 클라이언트별 견적서 필터링
- ✅ 인증 및 권한 관리

---

## 2. 기술 아키텍처

### 2.1 시스템 구성도

```
┌─────────────────────────────────────┐
│       Notion API (MCP Server)       │
│    ├─ Invoice Database 조회         │
│    ├─ Client Information 조회       │
│    └─ 실시간 동기화                 │
└──────────────┬──────────────────────┘
               │
     ┌─────────▼──────────────────┐
     │   Next.js API Routes       │
     │  (인증, 데이터 변환)        │
     └─────────┬──────────────────┘
               │
     ┌─────────▼──────────────────┐
     │    React Client (Pages)    │
     │  ├─ Invoice List Page      │
     │  ├─ Invoice Detail Page    │
     │  └─ PDF Generator          │
     └──────────────────────────────┘
```

### 2.2 Notion Database 스키마

#### Invoice Database

```
속성명          타입          필수  설명
─────────────────────────────────────────────────
id             텍스트        ○    견적서 고유번호 (예: INV-2024-001)
title          텍스트        ○    제목
client_name    텍스트        ○    클라이언트 명
client_email   이메일        ○    클라이언트 이메일
issue_date     날짜          ○    발행일
due_date       날짜          ○    납기일
amount         숫자          ○    총 금액
status         선택          ○    상태 (Draft/Sent/Accepted/Rejected)
items          데이터베이스 관계 ○  항목 목록 (InvoiceItem DB와 연결)
notes          리치텍스트    ✗    특이사항 / 비고
created_at     타임스탬프    ○    생성일시
updated_at     타임스탬프    ○    수정일시
```

#### InvoiceItem Database

```
속성명          타입          필수  설명
─────────────────────────────────────────────────
description    텍스트        ○    항목 설명
quantity       숫자          ○    수량
unit_price     숫자          ○    단가
subtotal       공식(수량×단가) ○   소계
```

#### Client Database

```
속성명          타입          필수  설명
─────────────────────────────────────────────────
name           텍스트        ○    클라이언트명
email          이메일        ○    이메일
company        텍스트        ✗    회사명
address        텍스트        ✗    주소
phone          전화번호      ✗    전화번호
```

---

## 3. API 명세

### 3.1 MCP Notion 연동 (claude-mcp-notion)

#### GET /api/invoices
**설명**: 모든 견적서 조회 (필터 옵션)

**파라미터**:
```typescript
{
  client_email?: string    // 특정 클라이언트 필터
  status?: 'Draft' | 'Sent' | 'Accepted' | 'Rejected'
  from_date?: string       // YYYY-MM-DD
  to_date?: string         // YYYY-MM-DD
  limit?: number           // 기본값: 20
  offset?: number          // 페이지네이션
}
```

**응답**:
```typescript
{
  success: boolean
  data: Invoice[]
  total: number
  page: number
}
```

#### GET /api/invoices/:id
**설명**: 특정 견적서 상세 조회 (항목 포함)

**응답**:
```typescript
{
  success: boolean
  data: {
    id: string
    title: string
    client_name: string
    client_email: string
    issue_date: string
    due_date: string
    amount: number
    status: string
    items: InvoiceItem[]
    notes?: string
    created_at: string
    updated_at: string
  }
}
```

#### GET /api/clients
**설명**: 모든 클라이언트 조회

**응답**:
```typescript
{
  success: boolean
  data: Client[]
}
```

---

## 4. 프론트엔드 페이지 명세

### 4.1 URL 라우팅

```
/invoices              # 견적서 목록 페이지
/invoices/:id          # 견적서 상세 페이지
/invoices/:id/pdf      # PDF 다운로드 엔드포인트
/admin/invoices        # 관리자용 견적서 관리 (향후)
```

### 4.2 Invoice List Page (`/invoices`)

#### 기능
- 견적서 목록 표시 (테이블 또는 카드 레이아웃)
- 검색 기능 (클라이언트명, 견적서 번호)
- 상태 필터 (Draft, Sent, Accepted, Rejected)
- 정렬 기능 (발행일, 금액, 상태)
- 페이지네이션

#### UI 요구사항
- 반응형 디자인 (모바일: 카드, 데스크톱: 테이블)
- 로딩 스켈레톤
- 빈 상태 표시
- 에러 처리

#### 샘플 데이터 구조
```typescript
interface InvoiceListItem {
  id: string
  invoice_number: string
  client_name: string
  amount: number
  status: 'Draft' | 'Sent' | 'Accepted' | 'Rejected'
  issue_date: string
  due_date: string
  is_overdue: boolean
}
```

### 4.3 Invoice Detail Page (`/invoices/:id`)

#### 섹션
1. **헤더 영역**
   - 견적서 번호, 상태 뱃지
   - 발행일, 납기일
   - 다운로드 PDF 버튼

2. **클라이언트 정보**
   - 이름, 이메일, 회사명
   - 주소, 전화번호

3. **항목 목록**
   - 설명, 수량, 단가, 소계
   - 표 형식으로 표시

4. **요약 영역**
   - 소계 (Subtotal)
   - 부가세 (VAT) - 선택
   - 할인 (Discount) - 선택
   - 총액 (Total)

5. **추가 정보**
   - 특이사항 / 비고
   - 생성일, 수정일

#### 액션 버튼
- PDF 다운로드 (💾 아이콘)
- 뒤로가기
- 메일로 보내기 (향후)
- 상태 변경 (관리자만)

### 4.4 PDF 생성 (`GET /invoices/:id/pdf`)

#### 요구사항
- **라이브러리**: `html2pdf` 또는 `jsPDF` + `html2canvas`
- **파일명**: `Invoice-INV-2024-001.pdf`
- **언어**: 한글 완벽 지원 (폰트: Noto Sans KR)
- **레이아웃**: A4 크기, 인쇄 최적화
- **스타일**: 웹 UI와 유사한 보기 좋은 레이아웃

#### PDF 구성
```
┌─────────────────────────────────────┐
│         회사 로고 & 정보            │
├─────────────────────────────────────┤
│  견적서 번호: INV-2024-001          │
│  상태: [Sent]                       │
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
│  발행일: 2024-01-15                 │
│  납기일: 2024-02-15                 │
│  비고: ...                          │
└─────────────────────────────────────┘
```

---

## 5. 상태 관리 (Zustand)

### 5.1 Invoice Store (`lib/invoice-store.ts`)

```typescript
interface InvoiceState {
  // 리스트 상태
  invoices: Invoice[]
  isLoadingList: boolean
  listError: string | null
  searchTerm: string
  statusFilter: string | null
  sortBy: 'issue_date' | 'amount' | 'status'
  sortOrder: 'asc' | 'desc'
  currentPage: number
  
  // 상세 상태
  currentInvoice: Invoice | null
  isLoadingDetail: boolean
  detailError: string | null
  
  // 액션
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

---

## 6. 컴포넌트 구조

### 6.1 컴포넌트 계층

```
app/
├── invoices/
│   ├── page.tsx                 # List 페이지
│   ├── [id]/
│   │   ├── page.tsx             # Detail 페이지
│   │   └── pdf.tsx              # PDF 생성 API
│   └── loading.tsx              # 로딩 스켈레톤

components/
├── invoices/
│   ├── invoice-list.tsx         # 리스트 컴포넌트
│   ├── invoice-detail.tsx       # 상세 컴포넌트
│   ├── invoice-table.tsx        # 테이블 (데스크톱)
│   ├── invoice-card.tsx         # 카드 (모바일)
│   ├── invoice-items.tsx        # 항목 목록 표
│   ├── invoice-summary.tsx      # 금액 요약
│   ├── invoice-pdf-viewer.tsx   # PDF 미리보기 (향후)
│   ├── status-badge.tsx         # 상태 뱃지
│   ├── invoice-filter.tsx       # 필터 & 검색
│   └── invoice-actions.tsx      # 액션 버튼

lib/
├── invoice-store.ts             # Zustand store
├── invoice-api.ts               # API 클라이언트
├── pdf-generator.ts             # PDF 생성 유틸
└── invoice-utils.ts             # 포매팅 유틸 (통화, 날짜)
```

---

## 7. 데이터 흐름

### 7.1 견적서 조회 플로우

```
User Request
    │
    ▼
[Next.js Page] (/invoices)
    │
    ▼
[useInvoiceStore] (zustand)
    ├─ 로딩 상태 업데이트
    └─ fetchInvoices() 호출
         │
         ▼
    [API Route] (/api/invoices)
         │
         ▼
    [Notion MCP] 
         ├─ Invoice DB 쿼리
         ├─ Client DB 조인
         └─ Item DB 연결
         │
         ▼
    [JSON 응답]
         │
         ▼
    [State Update]
         │
         ▼
[UI 렌더링]
```

### 7.2 PDF 다운로드 플로우

```
User clicks "다운로드 PDF"
    │
    ▼
[PDF Generator Component]
    ├─ 현재 Invoice 데이터 접근
    ├─ HTML 마크업 생성
    └─ html2pdf / jsPDF 라이브러리 호출
         │
         ▼
    [PDF Document 생성]
         ├─ A4 크기 설정
         ├─ 한글 폰트 포함
         └─ 스타일 적용
         │
         ▼
    [사용자 다운로드]
    (파일명: Invoice-INV-XXXX.pdf)
```

---

## 8. 인증 & 권한 (향후)

### 8.1 사용 시나리오

**시나리오 1**: 공개 링크 (토큰 기반)
```
클라이언트가 메일로 받은 링크: 
https://app.com/invoices/share/TOKEN
→ 토큰 검증 후 해당 견적서만 표시
```

**시나리오 2**: 로그인 기반 (향후)
```
- 클라이언트 포탈: 자신의 견적서만 조회
- 관리자 대시보드: 전체 조회 & 수정
```

---

## 9. 에러 처리 & 유효성 검사

### 9.1 에러 케이스

| 에러 | HTTP 코드 | 메시지 | 처리 |
|-----|---------|--------|------|
| 견적서 없음 | 404 | 해당 견적서를 찾을 수 없습니다 | 404 페이지로 이동 |
| Notion 연결 실패 | 500 | Notion 서버 오류, 잠시 후 다시 시도하세요 | 재시도 버튼 표시 |
| 인증 실패 | 401 | 접근 권한이 없습니다 | 로그인 페이지로 이동 |
| 데이터 필드 누락 | 400 | 필수 데이터가 누락되었습니다 | 관리자 알림 |

### 9.2 클라이언트 검증

```typescript
// 필수 필드 검사
const validateInvoice = (invoice: any) => {
  if (!invoice.id) throw new Error('ID 누락')
  if (!invoice.client_name) throw new Error('클라이언트명 누락')
  if (!invoice.amount || invoice.amount < 0) throw new Error('금액 오류')
  if (!invoice.items || invoice.items.length === 0) throw new Error('항목 누락')
}
```

---

## 10. 성능 & 최적화

### 10.1 캐싱 전략

```typescript
// API 응답 캐싱 (ISR - Incremental Static Regeneration)
export const revalidate = 3600  // 1시간마다 재생성
```

### 10.2 이미지 최적화

```typescript
// 회사 로고는 next/image 사용
<Image
  src="/logo.png"
  alt="Company Logo"
  width={200}
  height={100}
  priority
/>
```

### 10.3 번들 사이즈

- PDF 라이브러리는 동적 임포트 사용 (페이지 로드 시간 단축)

```typescript
const { jsPDF } = await import('jspdf')
const html2canvas = await import('html2canvas')
```

---

## 11. 테스트 전략 (Playwright)

### 11.1 테스트 케이스

```bash
# 리스트 페이지
- ✓ 견적서 목록 로드
- ✓ 검색 필터 작동
- ✓ 상태 필터 작동
- ✓ 정렬 기능
- ✓ 페이지네이션

# 상세 페이지
- ✓ 견적서 상세 로드
- ✓ PDF 다운로드 버튼
- ✓ 404 처리 (존재하지 않는 ID)
- ✓ 필드 표시 정합성

# PDF 생성
- ✓ PDF 파일 생성
- ✓ 한글 문자 정상 표시
- ✓ 파일명 정확성
```

---

## 12. 배포 & 모니터링

### 12.1 환경 변수

```env
# .env.local
NEXT_PUBLIC_NOTION_API_KEY=your_notion_api_key
NEXT_PUBLIC_INVOICE_DB_ID=your_invoice_db_id
NEXT_PUBLIC_CLIENT_DB_ID=your_client_db_id
NEXT_PUBLIC_ITEM_DB_ID=your_item_db_id
NEXT_PUBLIC_COMPANY_NAME=회사명
NEXT_PUBLIC_COMPANY_PHONE=010-XXXX-XXXX
NEXT_PUBLIC_COMPANY_EMAIL=info@company.com
```

### 12.2 로깅

```typescript
// API 요청/응답 로깅
console.log('[Invoice API]', { 
  method, 
  url, 
  status, 
  duration_ms 
})
```

---

## 13. 향후 확장 사항

- [ ] 청구서(Bill) 기능 추가
- [ ] 결제 연동 (토스, 카카오페이)
- [ ] 이메일 자동 전송
- [ ] 전자 서명
- [ ] 다국어 지원 (영어, 중국어)
- [ ] 견적서 템플릿 커스터마이징
- [ ] 대시보드 (통계, 그래프)

---

## 부록 A: Notion API 설정 가이드

### A.1 Notion Integration 생성

1. [Notion Integrations](https://www.notion.so/my-integrations) 방문
2. "새로운 통합" 클릭
3. `Internal Integration` 생성
4. Secret Key 복사 → `.env.local`에 저장

### A.2 Database 권한 설정

각 Database(Invoice, Client, InvoiceItem)에 대해:
1. 우상단 "Share" 버튼
2. Integration 선택 & 추가

### A.3 Database ID 확인

```
https://notion.so/workspace/[DATABASE_ID]?v=[VIEW_ID]
                          ^^^^^^^^^^^^^^
```

---

## 부록 B: 한글 폰트 설정 (PDF)

### B.1 jsPDF + html2canvas 한글 폰트

```typescript
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const generatePdf = async (element: HTMLElement) => {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff'
  })
  
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })
  
  // 한글 폰트 추가 (Noto Sans KR)
  pdf.addFont('/fonts/NotoSansKR-Regular.ttf', 'NotoSansKR', 'normal')
  pdf.setFont('NotoSansKR')
  
  const imgData = canvas.toDataURL('image/png')
  pdf.addImage(imgData, 'PNG', 10, 10, 190, 277)
  
  pdf.save(`Invoice-${invoiceId}.pdf`)
}
```

---

**문서 작성일**: 2026-06-18  
**버전**: v1.0  
**상태**: 승인 대기 중
