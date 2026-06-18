import { ReactNode } from "react"

/**
 * 애플리케이션 전역 Provider
 * ThemeProvider는 상위 layout.tsx에서 관리
 * 이 컴포넌트는 향후 추가 전역 설정용 예약됨
 */
export function AppProvider({ children }: { children: ReactNode }) {
  return <>{children}</>
}
