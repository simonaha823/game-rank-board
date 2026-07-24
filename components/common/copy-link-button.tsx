'use client'

import { Link as LinkIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

// 클라이언트에게 보낼 현재 게임 상세 페이지 링크를 클립보드에 복사한다
export function CopyLinkButton() {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success('링크가 복사되었습니다')
    } catch {
      toast.error('링크 복사에 실패했습니다')
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className="no-print"
      onClick={handleCopy}
    >
      <LinkIcon className="mr-2 size-4" />
      링크 복사
    </Button>
  )
}
