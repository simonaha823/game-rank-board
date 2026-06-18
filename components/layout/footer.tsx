import Link from "next/link"
import { Separator } from "@/components/ui/separator"

/**
 * 푸터: 저작권 + 링크
 * Server Component
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* 회사 정보 */}
            <div className="flex flex-col space-y-4">
              <h3 className="font-semibold text-foreground">NextApp</h3>
              <p className="text-sm text-muted-foreground">
                빠르게 시작하는 모던 웹 스타터킷입니다.
              </p>
            </div>

            {/* 제품 링크 */}
            <div className="flex flex-col space-y-3">
              <h4 className="font-semibold text-foreground text-sm">제품</h4>
              <nav className="flex flex-col space-y-2">
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  기능
                </Link>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  가격
                </Link>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  보안
                </Link>
              </nav>
            </div>

            {/* 리소스 링크 */}
            <div className="flex flex-col space-y-3">
              <h4 className="font-semibold text-foreground text-sm">리소스</h4>
              <nav className="flex flex-col space-y-2">
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  문서
                </Link>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  블로그
                </Link>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  FAQ
                </Link>
              </nav>
            </div>

            {/* 법적 링크 */}
            <div className="flex flex-col space-y-3">
              <h4 className="font-semibold text-foreground text-sm">법적</h4>
              <nav className="flex flex-col space-y-2">
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  개인정보처리방침
                </Link>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  이용약관
                </Link>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  연락처
                </Link>
              </nav>
            </div>
          </div>

          <Separator className="my-6" />

          {/* 저작권 */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {currentYear} NextApp. All rights reserved.</p>
            <div className="flex gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                Twitter
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
