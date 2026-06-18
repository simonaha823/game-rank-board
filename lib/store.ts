import { create } from "zustand"

/**
 * 애플리케이션 전역 상태 관리 (UI 상태)
 * Zustand 스토어
 * 테마 관리는 next-themes로 통일
 */

interface AppState {
  isMobileMenuOpen: boolean
  toggleMobileMenu: () => void
  closeMobileMenu: () => void
}

export const useAppStore = create<AppState>((set) => ({
  isMobileMenuOpen: false,

  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
}))
