import { Skeleton } from "@/components/ui/skeleton"

/**
 * 글로벌 로딩 상태
 * Suspense 바운더리 내 컴포넌트 로딩 시 표시
 * showcaseClient의 실제 구조에 맞춘 스켈레톤
 */
export default function Loading() {
  return (
    <div className="space-y-8 px-4">
      {/* 섹션 반복 (5개 카드 섹션) */}
      {[1, 2, 3, 4, 5].map((section) => (
        <div key={section} className="rounded-lg border border-border overflow-hidden">
          {/* 카드 헤더 */}
          <div className="border-b border-border bg-muted/50 p-6">
            <Skeleton className="h-6 w-40 mb-2" />
            <Skeleton className="h-4 w-60" />
          </div>

          {/* 카드 콘텐츠 */}
          <div className="p-6 space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="space-y-2">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-5/6" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
