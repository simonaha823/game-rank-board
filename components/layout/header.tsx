"use client"

import Link from "next/link"
import { useMediaQuery } from "react-responsive"
import { ThemeToggle } from "@/components/theme-toggle"
import { MainNav } from "@/components/layout/main-nav"
import { MobileNav } from "@/components/layout/mobile-nav"

export function Header() {
  const isDesktop = useMediaQuery({ minWidth: 768 })

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm" suppressHydrationWarning>
      <div className="mx-auto flex h-14 max-w-screen-xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-foreground transition-colors hover:text-muted-foreground"
        >
          <span className="text-lg">NextApp</span>
        </Link>

        <div className="hidden md:flex">
          <MainNav />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {!isDesktop && <MobileNav />}
        </div>
      </div>
    </header>
  )
}
