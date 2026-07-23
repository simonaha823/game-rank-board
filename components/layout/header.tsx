'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { MainNav } from '@/components/layout/main-nav'
import { MobileNav } from '@/components/layout/mobile-nav'

// ThemeToggle은 클라이언트 테마 상태에 의존 → SSR 제외로 hydration 불일치 방지
const ThemeToggle = dynamic(
  () => import('@/components/theme-toggle').then((m) => m.ThemeToggle),
  {
    ssr: false,
    loading: () => <Button variant="ghost" size="icon" aria-label="테마 전환" />,
  }
)

export function Header() {
  return (
    <header className="no-print sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto grid h-14 max-w-screen-2xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="col-start-2 flex items-center justify-center gap-2 font-bold text-foreground transition-colors hover:text-muted-foreground"
        >
          <span className="text-lg">게임 랭크 기재</span>
        </Link>

        {/* 데스크톱 네비게이션 (md 이상에서만 표시) */}
        <div className="hidden md:flex">
          <MainNav />
        </div>

        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          {/* 모바일 네비게이션 (md 미만에서만 표시) */}
          <div className="md:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}
