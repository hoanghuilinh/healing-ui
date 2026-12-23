"use client"

import { usePathname } from "next/navigation"

/** Trang xem block (/view/<tên>) hiện nguyên trang của block, không có phần nào của site. */
function useBlockView() {
  return usePathname()?.startsWith("/view/") ?? false
}

/** Skip link và thanh trên của site. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return useBlockView() ? null : <>{children}</>
}

/** Vùng main của site. Trang xem block tự lo main của nó: block cả trang đã có sẵn, bọc thêm thì thành hai main lồng nhau. */
export function SiteMain({ children }: { children: React.ReactNode }) {
  if (useBlockView()) return <>{children}</>
  return (
    <main id="main" data-site="" className="outline-none">
      {children}
    </main>
  )
}
