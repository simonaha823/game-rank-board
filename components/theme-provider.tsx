"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"

/**
 * next-themes ThemeProvider를 App Router에 맞게 래핑한 컴포넌트
 * RootLayout에서 children을 감싸는 용도
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
