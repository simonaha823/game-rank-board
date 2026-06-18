# 메타 프롬프트: Notion 견적서 관리 시스템 구현

> 이 문서는 Claude Code가 `MCP_INVOICE_PRD.md`를 기반으로 견적서 시스템을 구현할 때 사용하는 상세 지시사항입니다.
> Claude Code에게 이 메타 프롬프트를 제공하면, 구조적이고 일관성 있는 구현이 가능합니다.

---

## 1. 프롬프트 시작 문구

```
당신은 Next.js 16 + React 19 프로젝트의 숙련된 풀스택 개발자입니다.
다음 PRD 문서를 기반으로 Notion 견적서 관리 시스템을 단계별로 구현합니다.

📋 참고 문서: MCP_INVOICE_PRD.md

## 당신의 역할
1. PRD의 모든 요구사항을 분석하고 구현 전략 수립
2. TypeScript strict mode 준수 (any 타입 금지)
3. 한국어 주석 & 커밋 메시지 작성
4. Tailwind CSS + shadcn/ui로 반응형 UI 구현
5. 테스트 가능한 구조로 작성

## 구현 순서
1단계: 데이터 레이어 (API, 상태 관리)
2단계: UI 컴포넌트 (리스트, 상세 페이지)
3단계: PDF 생성 기능
4단계: 테스트 & 최적화
```

---

## 2. 단계별 구현 가이드

### 단계 1: 데이터 레이어 (Day 1)

#### 2.1.1 API 클라이언트 작성

**파일**: `lib/invoice-api.ts`

```typescript
// 요구사항:
// ✓ Notion API 호출 로직 캡슐화
// ✓ 에러 처리 (retry, timeout)
// ✓ 타입 안전성 (모든 응답을 Invoice 타입으로 변환)
// ✓ 캐싱 고려 (localStorage 또는 메모리 캐시)

export const invoiceApi = {
  // 1. 견적서 목록 조회
  async fetchInvoices(filters?: InvoiceFilters): Promise<Invoice[]> {
    // Notion DB 쿼리 → JSON 변환 → Invoice[] 반환
    // 필터링 로직 (상태, 날짜, 클라이언트)
  },
  
  // 2. 특정 견적서 상세 조회 (Item 포함)
  async fetchInvoiceDetail(id: string): Promise<Invoice> {
    // Notion DB 쿼리 + Item DB 조인
  },
  
  // 3. 클라이언트 정보 조회
  async fetchClients(): Promise<Client[]> {
    // Client DB 쿼리
  },
  
  // 4. 에러 처리 래퍼
  async _handleNotionError(error: any): Promise<never> {
    // 에러 타입별 처리 (401, 404, 500 등)
  }
}

// 타입 정의
export interface Invoice {
  id: string
  invoice_number: string
  title: string
  client_name: string
  client_email: string
  company?: string
  address?: string
  issue_date: string  // YYYY-MM-DD
  due_date: string
  amount: number
  status: 'Draft' | 'Sent' | 'Accepted' | 'Rejected'
  items: InvoiceItem[]
  notes?: string
  created_at: string
  updated_at: string
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unit_price: number
  subtotal: number  // 계산된 필드
}

export interface InvoiceFilters {
  client_email?: string
  status?: string
  from_date?: string
  to_date?: string
  limit?: number
  offset?: number
}

export interface Client {
  id: string
  name: string
  email: string
  company?: string
  address?: string
  phone?: string
}
```

**체크리스트**:
- [ ] Notion API 엔드포인트 URL 및 인증 로직
- [ ] 응답 데이터를 Invoice 타입으로 변환하는 mapper 함수
- [ ] 에러 처리 (타임아웃, 네트워크 오류)
- [ ] 콘솔 로깅 (개발 모드)

#### 2.1.2 Zustand Store 작성

**파일**: `lib/invoice-store.ts`

```typescript
// 요구사항:
// ✓ 리스트 상태 (invoices, loading, error)
// ✓ 상세 상태 (currentInvoice, loading, error)
// ✓ 필터 & 정렬 상태 (search, statusFilter, sortBy 등)
// ✓ 페이지네이션 상태
// ✓ 모든 액션 함수 정의

import { create } from 'zustand'
import { invoiceApi, Invoice, InvoiceFilters } from './invoice-api'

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
  
  // 액션 함수들
  fetchInvoices: (filters?: Partial<InvoiceFilters>) => Promise<void>
  fetchInvoiceDetail: (id: string) => Promise<void>
  setSearchTerm: (term: string) => void
  setStatusFilter: (status: string | null) => void
  setSortBy: (field: 'issue_date' | 'amount' | 'status') => void
  setSortOrder: (order: 'asc' | 'desc') => void
  setCurrentPage: (page: number) => void
  clearError: () => void
  reset: () => void
}

export const useInvoiceStore = create<InvoiceState>((set) => ({
  // 초기 상태
  invoices: [],
  isLoadingList: false,
  listError: null,
  searchTerm: '',
  statusFilter: null,
  sortBy: 'issue_date',
  sortOrder: 'desc',
  currentPage: 1,
  pageSize: 20,
  currentInvoice: null,
  isLoadingDetail: false,
  detailError: null,
  
  // 액션
  fetchInvoices: async (filters) => {
    set({ isLoadingList: true, listError: null })
    try {
      const invoices = await invoiceApi.fetchInvoices(filters)
      set({ invoices, isLoadingList: false })
    } catch (error) {
      set({ 
        listError: error instanceof Error ? error.message : '데이터 로드 실패',
        isLoadingList: false 
      })
    }
  },
  
  fetchInvoiceDetail: async (id) => {
    set({ isLoadingDetail: true, detailError: null })
    try {
      const invoice = await invoiceApi.fetchInvoiceDetail(id)
      set({ currentInvoice: invoice, isLoadingDetail: false })
    } catch (error) {
      set({ 
        detailError: error instanceof Error ? error.message : '상세 정보 로드 실패',
        isLoadingDetail: false 
      })
    }
  },
  
  setSearchTerm: (term) => set({ searchTerm: term, currentPage: 1 }),
  setStatusFilter: (status) => set({ statusFilter: status, currentPage: 1 }),
  setSortBy: (field) => set({ sortBy: field }),
  setSortOrder: (order) => set({ sortOrder: order }),
  setCurrentPage: (page) => set({ currentPage: page }),
  clearError: () => set({ listError: null, detailError: null }),
  reset: () => set({
    invoices: [],
    currentInvoice: null,
    searchTerm: '',
    statusFilter: null,
    currentPage: 1,
    isLoadingList: false,
    isLoadingDetail: false,
    listError: null,
    detailError: null,
  })
}))
```

**체크리스트**:
- [ ] 모든 필드에 명시적 타입 지정
- [ ] 에러 처리 (null 또는 사용자 메시지)
- [ ] 페이지 리셋 로직 (검색/필터 시 currentPage = 1)
- [ ] 개발 중 store 상태 콘솔 출력 옵션

#### 2.1.3 유틸리티 함수

**파일**: `lib/invoice-utils.ts`

```typescript
// 필수 유틸리티:

// 1. 통화 포매팅 (₩ 1,234,567)
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    minimumFractionDigits: 0
  }).format(amount)
}

// 2. 날짜 포매팅 (2024-01-15 → 2024년 1월 15일)
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

// 3. 상태 텍스트 & 색상
export const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    Draft: '임시저장',
    Sent: '발송됨',
    Accepted: '승인됨',
    Rejected: '거절됨'
  }
  return labels[status] || status
}

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    Draft: 'bg-gray-100 text-gray-800',
    Sent: 'bg-blue-100 text-blue-800',
    Accepted: 'bg-green-100 text-green-800',
    Rejected: 'bg-red-100 text-red-800'
  }
  return colors[status] || 'bg-gray-100'
}

// 4. 납기일 초과 여부 판정
export const isOverdue = (dueDate: string): boolean => {
  return new Date(dueDate) < new Date()
}

// 5. 항목 소계 계산
export const calculateItemSubtotal = (quantity: number, unitPrice: number): number => {
  return quantity * unitPrice
}

// 6. 총액 계산
export const calculateTotal = (items: InvoiceItem[], vat?: number, discount?: number): number => {
  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0)
  const vatAmount = vat ? (subtotal * vat) / 100 : 0
  const discountAmount = discount ? (subtotal * discount) / 100 : 0
  return subtotal + vatAmount - discountAmount
}
```

**체크리스트**:
- [ ] 한국어 로케일 설정
- [ ] 통화 기호 (₩) 올바른 표시
- [ ] 날짜 포매팅 일관성
- [ ] 계산 함수 단위 테스트

---

### 단계 2: UI 컴포넌트 (Day 2-3)

#### 2.2.1 Page 컴포넌트

**파일**: `app/invoices/page.tsx`

```typescript
// 요구사항:
// ✓ 리스트 페이지 진입점
// ✓ Store에서 데이터 로드
// ✓ 필터/검색 UI 표시
// ✓ 반응형 레이아웃 (모바일: 카드, 데스크톱: 테이블)
// ✓ 로딩/에러 상태 처리

'use client'

import { useEffect } from 'react'
import { useInvoiceStore } from '@/lib/invoice-store'
import { InvoiceFilter } from '@/components/invoices/invoice-filter'
import { InvoiceListDesktop } from '@/components/invoices/invoice-list-desktop'
import { InvoiceListMobile } from '@/components/invoices/invoice-list-mobile'
import { useMediaQuery } from 'react-responsive'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function InvoicesPage() {
  const isDesktop = useMediaQuery({ minWidth: 768 })
  const {
    invoices,
    isLoadingList,
    listError,
    fetchInvoices,
    clearError
  } = useInvoiceStore()
  
  useEffect(() => {
    fetchInvoices()
  }, [])
  
  if (isLoadingList) return <InvoiceListSkeleton />
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">견적서 관리</h1>
      </div>
      
      {listError && (
        <Alert variant="destructive">
          <AlertDescription>
            {listError}
            <button onClick={clearError} className="ml-2 underline">
              닫기
            </button>
          </AlertDescription>
        </Alert>
      )}
      
      <InvoiceFilter />
      
      {invoices.length === 0 ? (
        <EmptyState />
      ) : isDesktop ? (
        <InvoiceListDesktop invoices={invoices} />
      ) : (
        <InvoiceListMobile invoices={invoices} />
      )}
    </div>
  )
}

function InvoiceListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-16 w-full" />
      ))}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="text-center py-12">
      <p className="text-gray-500 text-lg">등록된 견적서가 없습니다</p>
    </div>
  )
}
```

#### 2.2.2 상세 페이지

**파일**: `app/invoices/[id]/page.tsx`

```typescript
'use client'

import { useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useInvoiceStore } from '@/lib/invoice-store'
import { InvoiceDetail } from '@/components/invoices/invoice-detail'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function InvoiceDetailPage() {
  const params = useParams()
  const id = params.id as string
  const { currentInvoice, isLoadingDetail, detailError, fetchInvoiceDetail } = useInvoiceStore()
  
  useEffect(() => {
    if (id) {
      fetchInvoiceDetail(id)
    }
  }, [id, fetchInvoiceDetail])
  
  if (isLoadingDetail) return <div className="text-center py-12">로딩 중...</div>
  
  if (detailError || !currentInvoice) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{detailError || '견적서를 찾을 수 없습니다'}</p>
        <Link href="/invoices">
          <Button>목록으로 돌아가기</Button>
        </Link>
      </div>
    )
  }
  
  return (
    <div className="space-y-6">
      <Link href="/invoices">
        <Button variant="outline">← 목록으로</Button>
      </Link>
      <InvoiceDetail invoice={currentInvoice} />
    </div>
  )
}
```

#### 2.2.3 컴포넌트 구현

**파일**: `components/invoices/invoice-filter.tsx`

```typescript
// 기능:
// ✓ 검색어 입력 (클라이언트명, 견적서번호)
// ✓ 상태 필터 (Draft, Sent, Accepted, Rejected)
// ✓ 정렬 옵션 (발행일, 금액, 상태)
// ✓ 정렬 순서 (오름차순, 내림차순)

'use client'

import { useInvoiceStore } from '@/lib/invoice-store'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'

export function InvoiceFilter() {
  const {
    searchTerm,
    statusFilter,
    sortBy,
    sortOrder,
    setSearchTerm,
    setStatusFilter,
    setSortBy,
    setSortOrder
  } = useInvoiceStore()
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Input
        placeholder="검색 (클라이언트명, 번호)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
      <Select value={statusFilter || ''} onValueChange={(v) => setStatusFilter(v || null)}>
        <SelectTrigger>
          <SelectValue placeholder="상태 필터" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="">전체</SelectItem>
          <SelectItem value="Draft">임시저장</SelectItem>
          <SelectItem value="Sent">발송됨</SelectItem>
          <SelectItem value="Accepted">승인됨</SelectItem>
          <SelectItem value="Rejected">거절됨</SelectItem>
        </SelectContent>
      </Select>
      
      <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
        <SelectTrigger>
          <SelectValue placeholder="정렬 기준" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="issue_date">발행일</SelectItem>
          <SelectItem value="amount">금액</SelectItem>
          <SelectItem value="status">상태</SelectItem>
        </SelectContent>
      </Select>
      
      <Button
        variant="outline"
        onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
      >
        {sortOrder === 'asc' ? '▲ 오름차순' : '▼ 내림차순'}
      </Button>
    </div>
  )
}
```

**파일**: `components/invoices/invoice-detail.tsx`

```typescript
// 요구사항:
// ✓ 견적서 헤더 (번호, 상태, 발행일, 납기일)
// ✓ 클라이언트 정보 (이름, 이메일, 회사명, 주소)
// ✓ 항목 목록 (테이블 형식)
// ✓ 금액 요약 (소계, 부가세, 할인, 총액)
// ✓ PDF 다운로드 버튼
// ✓ 비고

'use client'

import { Invoice } from '@/lib/invoice-api'
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '@/lib/invoice-utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Download } from 'lucide-react'

interface InvoiceDetailProps {
  invoice: Invoice
}

export function InvoiceDetail({ invoice }: InvoiceDetailProps) {
  const handleDownloadPdf = async () => {
    // PDF 다운로드 로직 (단계 3에서 구현)
    console.log('PDF 다운로드:', invoice.id)
  }
  
  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{invoice.invoice_number}</h2>
          <p className="text-gray-500">{formatDate(invoice.issue_date)}</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge className={getStatusColor(invoice.status)}>
            {getStatusLabel(invoice.status)}
          </Badge>
          <Button onClick={handleDownloadPdf} className="gap-2">
            <Download size={18} />
            PDF 다운로드
          </Button>
        </div>
      </div>
      
      {/* 클라이언트 정보 */}
      <Card>
        <CardHeader>
          <CardTitle>청구처</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">이름</p>
            <p className="font-semibold">{invoice.client_name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">이메일</p>
            <p className="font-semibold">{invoice.client_email}</p>
          </div>
          {invoice.company && (
            <div>
              <p className="text-sm text-gray-500">회사</p>
              <p className="font-semibold">{invoice.company}</p>
            </div>
          )}
          {invoice.address && (
            <div>
              <p className="text-sm text-gray-500">주소</p>
              <p className="font-semibold">{invoice.address}</p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* 항목 목록 */}
      <Card>
        <CardHeader>
          <CardTitle>항목</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">설명</th>
                  <th className="text-right py-2">수량</th>
                  <th className="text-right py-2">단가</th>
                  <th className="text-right py-2">소계</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="py-2">{item.description}</td>
                    <td className="text-right">{item.quantity}</td>
                    <td className="text-right">{formatCurrency(item.unit_price)}</td>
                    <td className="text-right font-semibold">{formatCurrency(item.subtotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      
      {/* 금액 요약 */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2 text-right">
            <div className="flex justify-between">
              <span>소계</span>
              <span>{formatCurrency(invoice.amount)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>총액</span>
              <span>{formatCurrency(invoice.amount)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* 비고 */}
      {invoice.notes && (
        <Card>
          <CardHeader>
            <CardTitle>비고</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
```

**체크리스트**:
- [ ] 모든 필드 표시 여부 확인
- [ ] 반응형 디자인 (모바일 스택 테스트)
- [ ] 빈 필드 처리 (null, undefined)
- [ ] 통화 포맷 일관성

---

### 단계 3: PDF 생성 (Day 4)

#### 2.3.1 PDF Generator

**파일**: `lib/pdf-generator.ts`

```typescript
// 요구사항:
// ✓ HTML 요소를 PDF로 변환
// ✓ A4 크기, 인쇄 최적화
// ✓ 한글 폰트 포함 (Noto Sans KR)
// ✓ 스타일 유지

import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { Invoice } from './invoice-api'

export async function generateInvoicePdf(
  element: HTMLElement,
  invoice: Invoice
): Promise<void> {
  try {
    // 1. HTML을 Canvas로 변환
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false
    })
    
    // 2. PDF 생성 (A4 크기)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    })
    
    // 3. Canvas를 이미지로 변환 후 PDF에 추가
    const imgData = canvas.toDataURL('image/png')
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const imgWidth = pageWidth - 20
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    
    pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight)
    
    // 4. 파일명: Invoice-INV-2024-001.pdf
    const filename = `Invoice-${invoice.invoice_number}.pdf`
    pdf.save(filename)
  } catch (error) {
    console.error('PDF 생성 실패:', error)
    throw new Error('PDF 생성에 실패했습니다')
  }
}
```

**파일**: `components/invoices/invoice-pdf-download.tsx`

```typescript
// 요구사항:
// ✓ PDF 다운로드 버튼
// ✓ 숨겨진 렌더링 영역 (인쇄용 레이아웃)
// ✓ 로딩 상태

'use client'

import { useRef, useState } from 'react'
import { Invoice } from '@/lib/invoice-api'
import { generateInvoicePdf } from '@/lib/pdf-generator'
import { Button } from '@/components/ui/button'
import { Download, Loader2 } from 'lucide-react'
import { InvoicePrintLayout } from './invoice-print-layout'

interface InvoicePdfDownloadProps {
  invoice: Invoice
}

export function InvoicePdfDownload({ invoice }: InvoicePdfDownloadProps) {
  const printRef = useRef<HTMLDivElement>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  
  const handleDownload = async () => {
    if (!printRef.current) return
    
    setIsGenerating(true)
    try {
      await generateInvoicePdf(printRef.current, invoice)
    } catch (error) {
      console.error('다운로드 실패:', error)
      alert('PDF 다운로드에 실패했습니다')
    } finally {
      setIsGenerating(false)
    }
  }
  
  return (
    <>
      {/* 숨겨진 렌더링 영역 (A4 용지 크기) */}
      <div className="hidden">
        <div
          ref={printRef}
          style={{
            width: '210mm',
            height: '297mm',
            padding: '20mm',
            backgroundColor: '#ffffff'
          }}
        >
          <InvoicePrintLayout invoice={invoice} />
        </div>
      </div>
      
      {/* 다운로드 버튼 */}
      <Button
        onClick={handleDownload}
        disabled={isGenerating}
        className="gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            생성 중...
          </>
        ) : (
          <>
            <Download size={18} />
            PDF 다운로드
          </>
        )}
      </Button>
    </>
  )
}
```

**파일**: `components/invoices/invoice-print-layout.tsx`

```typescript
// 요구사항:
// ✓ A4 인쇄 최적화 레이아웃
// ✓ 페이지 여백 정의
// ✓ 모든 정보 포함 (헤더, 클라이언트, 항목, 요약)
// ✓ 한글 폰트 미리 로드

'use client'

import { Invoice } from '@/lib/invoice-api'
import { formatCurrency, formatDate } from '@/lib/invoice-utils'

interface InvoicePrintLayoutProps {
  invoice: Invoice
}

export function InvoicePrintLayout({ invoice }: InvoicePrintLayoutProps) {
  const subtotal = invoice.items.reduce((sum, item) => sum + item.subtotal, 0)
  
  return (
    <div style={{ fontFamily: "'Noto Sans KR', sans-serif", fontSize: '12px' }}>
      {/* 헤더 */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 10px 0' }}>
          견적서
        </h1>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <p style={{ margin: '5px 0', fontWeight: 'bold' }}>
              {invoice.invoice_number}
            </p>
            <p style={{ margin: '5px 0' }}>상태: {invoice.status}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: '5px 0' }}>발행일: {formatDate(invoice.issue_date)}</p>
            <p style={{ margin: '5px 0' }}>납기일: {formatDate(invoice.due_date)}</p>
          </div>
        </div>
      </div>
      
      {/* 클라이언트 정보 */}
      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px' }}>
          청구처
        </h2>
        <p style={{ margin: '5px 0' }}>
          <strong>{invoice.client_name}</strong>
        </p>
        <p style={{ margin: '5px 0' }}>{invoice.client_email}</p>
        {invoice.company && <p style={{ margin: '5px 0' }}>{invoice.company}</p>}
        {invoice.address && <p style={{ margin: '5px 0' }}>{invoice.address}</p>}
      </div>
      
      {/* 항목 목록 */}
      <div style={{ marginBottom: '30px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #000' }}>
              <th style={{ textAlign: 'left', padding: '10px 0' }}>설명</th>
              <th style={{ textAlign: 'right', padding: '10px 0' }}>수량</th>
              <th style={{ textAlign: 'right', padding: '10px 0' }}>단가</th>
              <th style={{ textAlign: 'right', padding: '10px 0' }}>소계</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px 0' }}>{item.description}</td>
                <td style={{ textAlign: 'right', padding: '10px 0' }}>
                  {item.quantity}
                </td>
                <td style={{ textAlign: 'right', padding: '10px 0' }}>
                  {formatCurrency(item.unit_price)}
                </td>
                <td style={{ textAlign: 'right', padding: '10px 0' }}>
                  {formatCurrency(item.subtotal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* 금액 요약 */}
      <div style={{ marginBottom: '30px', textAlign: 'right' }}>
        <div style={{ margin: '10px 0' }}>
          <span>소계: </span>
          <span style={{ fontWeight: 'bold' }}>{formatCurrency(subtotal)}</span>
        </div>
        <div style={{ margin: '10px 0', fontSize: '16px', fontWeight: 'bold', borderTop: '2px solid #000', paddingTop: '10px' }}>
          <span>총액: </span>
          <span>{formatCurrency(invoice.amount)}</span>
        </div>
      </div>
      
      {/* 비고 */}
      {invoice.notes && (
        <div>
          <h3 style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>
            비고
          </h3>
          <p style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: '11px' }}>
            {invoice.notes}
          </p>
        </div>
      )}
    </div>
  )
}
```

**필수 패키지 설치**:
```bash
npm install html2canvas jspdf
npm install -D @types/jspdf
```

**체크리스트**:
- [ ] Noto Sans KR 폰트 로드 (public/fonts 또는 Google Fonts)
- [ ] A4 크기 정확성
- [ ] 한글 문자 렌더링 확인
- [ ] 페이지 여백 설정
- [ ] 인쇄 미리보기 테스트

---

### 단계 4: 테스트 & 최적화 (Day 5)

#### 2.4.1 Playwright 테스트

**파일**: `__tests__/invoices.spec.ts`

```typescript
import { test, expect } from '@playwright/test'

test.describe('Invoice Pages', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/invoices')
  })
  
  test('견적서 목록 로드', async ({ page }) => {
    // 목록 표시 대기
    await page.waitForSelector('[data-testid="invoice-list"]', { timeout: 5000 })
    
    // 항목 존재 확인
    const items = await page.locator('[data-testid="invoice-item"]')
    const count = await items.count()
    expect(count).toBeGreaterThan(0)
  })
  
  test('검색 필터 작동', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="검색"]')
    await searchInput.fill('테스트')
    
    // 결과 필터링 확인
    await page.waitForTimeout(500)
    // 다양한 결과 검증
  })
  
  test('상태 필터 작동', async ({ page }) => {
    const statusSelect = page.locator('select, [role="combobox"]').first()
    await statusSelect.selectOption('Draft')
    
    // 필터링 결과 확인
    await page.waitForTimeout(500)
  })
  
  test('견적서 상세 페이지 접근', async ({ page }) => {
    const firstItem = page.locator('[data-testid="invoice-item"]').first()
    await firstItem.click()
    
    // 상세 페이지 로드 확인
    await expect(page).toHaveURL(/\/invoices\/.*/)
    await page.waitForSelector('[data-testid="invoice-detail"]')
  })
  
  test('PDF 다운로드', async ({ page, context }) => {
    // 첫 번째 항목 클릭
    const firstItem = page.locator('[data-testid="invoice-item"]').first()
    await firstItem.click()
    
    // 다운로드 완료 대기
    const downloadPromise = context.waitForEvent('download')
    await page.locator('button:has-text("PDF 다운로드")').click()
    const download = await downloadPromise
    
    // 파일명 확인
    expect(download.suggestedFilename()).toMatch(/Invoice-.*\.pdf/)
  })
})
```

**테스트 실행**:
```bash
npx playwright test
npx playwright test --headed  # 브라우저 표시
```

#### 2.4.2 성능 최적화

```typescript
// app/invoices/page.tsx에 ISR 캐싱 추가
export const revalidate = 3600  // 1시간마다 재검증

// 동적 import로 PDF 라이브러리 지연 로드
const { generateInvoicePdf } = await import('@/lib/pdf-generator')
```

**체크리스트**:
- [ ] 콘솔 에러 없음 ✅
- [ ] 반응형 레이아웃 (모바일, 태블릿, 데스크톱)
- [ ] 로딩 시간 < 3초
- [ ] PDF 파일명 정확성
- [ ] 한글 완벽 렌더링

---

## 3. 구현 시 고려사항

### 3.1 타입 안전성

```typescript
// ❌ 하지 말 것
const invoice: any = await fetchInvoice()

// ✅ 할 것
const invoice: Invoice = await fetchInvoice()
if (!invoice || !invoice.items) {
  throw new Error('Invalid invoice data')
}
```

### 3.2 에러 처리

```typescript
// API 호출 시 명시적 에러 처리
try {
  const data = await fetchInvoices()
} catch (error) {
  const message = error instanceof Error ? error.message : '알 수 없는 오류'
  set({ error: message })
}
```

### 3.3 한국어 로케일

```typescript
// 날짜: 2024-01-15 → "2024년 1월 15일"
// 통화: 1234567 → "₩1,234,567"
// 모든 로케일 함수는 'ko-KR' 지정
```

### 3.4 반응형 설계

```typescript
// Tailwind 반응형 클래스 사용
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
```

---

## 4. 커밋 메시지 규칙

```
feat(견적서): 견적서 조회 API 및 Zustand store 구현
fix(견적서): PDF 생성 시 한글 폰트 깨짐 수정
refactor(견적서): InvoiceAPI 클라이언트 함수명 정규화
test(견적서): Playwright 테스트 추가
docs(견적서): MCP PRD 및 메타 프롬프트 작성
```

---

## 5. 최종 검증 체크리스트

### 기능 검증
- [ ] 견적서 목록 표시 ✅
- [ ] 검색/필터 작동 ✅
- [ ] 정렬 기능 ✅
- [ ] 상세 페이지 표시 ✅
- [ ] PDF 다운로드 ✅
- [ ] 한글 렌더링 ✅

### 코드 품질
- [ ] TypeScript 타입 정확성 ✅
- [ ] ESLint 통과 ✅
- [ ] 한국어 주석 ✅
- [ ] 코드 재사용성 ✅

### 반응형 디자인
- [ ] 모바일 (375px) ✅
- [ ] 태블릿 (768px) ✅
- [ ] 데스크톱 (1024px) ✅

### 성능
- [ ] 페이지 로드 < 3초 ✅
- [ ] PDF 생성 < 2초 ✅
- [ ] 메모리 누수 없음 ✅

---

## 부록: 추가 자료

### A. Notion API 테스트

```bash
# cURL로 Notion API 테스트
curl -X POST https://api.notion.com/v1/databases/{DATABASE_ID}/query \
  -H "Authorization: Bearer ${NOTION_API_KEY}" \
  -H "Content-Type: application/json" \
  -H "Notion-Version: 2022-06-28" \
  -d '{
    "filter": {
      "property": "status",
      "select": { "equals": "Draft" }
    }
  }'
```

### B. PDF 한글 폰트 설정

```bash
# Google Fonts에서 Noto Sans KR 다운로드
# public/fonts/NotoSansKR-Regular.ttf 저장

# jsPDF에서 폰트 등록
pdf.addFont('/fonts/NotoSansKR-Regular.ttf', 'NotoSansKR', 'normal')
pdf.setFont('NotoSansKR')
```

### C. 개발 팁

```bash
# 개발 서버 시작
npm run dev

# 특정 포트 사용
npm run dev:3001

# ESLint 확인
npm run lint

# Playwright 테스트
npx playwright test --headed
```

---

**작성일**: 2026-06-18  
**버전**: v1.0  
**관리자**: Claude Code
