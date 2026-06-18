import Link from "next/link"
import { navItems } from "@/lib/navigation"

/**
 * 데스크탑 수평 네비게이션 (md 이상에서만 표시)
 * Server Component로 구현
 */
export function MainNav() {
  return (
    <nav className="flex items-center gap-6">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
