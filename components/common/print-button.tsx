'use client'

import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

// 브라우저 인쇄 대화상자를 열어 사용자가 "PDF로 저장"을 선택할 수 있게 한다
export function PrintButton() {
  return (
    <Button
      variant="outline"
      size="sm"
      className="no-print"
      onClick={() => window.print()}
    >
      <Download className="mr-2 size-4" />
      PDF 다운로드
    </Button>
  )
}
