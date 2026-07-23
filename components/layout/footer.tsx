// 간소화된 푸터 - 저작권 정보만 표시
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="no-print w-full border-t border-border bg-background">
      <div className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} 게임 랭크 기재. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
