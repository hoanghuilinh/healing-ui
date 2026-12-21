"use client"

import { usePathname } from "next/navigation"

// Trang xem block (/view/<tên>) hiện nguyên trang của block, không có Skip link và thanh trên của site.
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname?.startsWith("/view/")) return null
  return <>{children}</>
}
