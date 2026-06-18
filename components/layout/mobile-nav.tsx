"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navItems } from "@/lib/navigation"
import { useAppStore } from "@/lib/store"

/**
 * 모바일 네비게이션 (Sheet 기반 드로어)
 * Zustand으로 전역 메뉴 상태 관리
 */
export function MobileNav() {
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useAppStore()

  const handleOpenChange = (open: boolean) => {
    if (open) {
      toggleMobileMenu()
    } else {
      closeMobileMenu()
    }
  }

  return (
    <Sheet open={isMobileMenuOpen} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="메뉴 열기">
          <Menu className="size-5" />
          <span className="sr-only">메뉴 열기</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[240px]">
        <div className="flex flex-col space-y-6 mt-6">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => closeMobileMenu()}
                className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  )
}
