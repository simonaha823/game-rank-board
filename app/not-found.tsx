import Link from "next/link"
import { Button } from "@/components/ui/button"

/**
 * 404 Not Found 페이지
 * 존재하지 않는 경로 접속 시 표시
 */
export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-6xl sm:text-7xl font-bold text-primary">404</h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
            페이지를 찾을 수 없습니다
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-md mx-auto">
            요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild>
            <Link href="/">홈으로 돌아가기</Link>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://github.com/SIMONAHA823/game-rank-board/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              문제 신고하기
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
