/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next"

import { CONTAINER, SITE_NAME } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

export const metadata: Metadata = { title: "Không tìm thấy trang" }

// Trang cho đường dẫn không có thật. Next kèm nội dung tệp này vào mọi trang (phòng khi trang gọi notFound), nên ở đây chỉ có HTML và
// link thường: dùng SiteHeader, next/link hay next/image thì trang nào, kể cả trang xem block, cũng phải tải mã của chúng.
export default function NotFound() {
  return (
    <main id="main" data-site="" className="outline-none">
      <div
        className={cn(CONTAINER, "flex flex-col items-start gap-6xl py-7xl")}
      >
        <a href="/" className="flex items-center gap-md font-semibold">
          <picture className="contents">
            <img src="/logo.svg" alt="" width={24} height={24} />
          </picture>
          {SITE_NAME}
        </a>
        <div className="flex flex-col gap-md">
          <h1 className="text-display-sm font-semibold">
            Không tìm thấy trang
          </h1>
          <p className="max-w-(--paragraph-max-width) text-tertiary">
            Đường dẫn này không có trên website: trang đã đổi tên hoặc link bị
            thiếu chữ. Mở một trang dưới đây rồi tìm tiếp bằng ô tìm ở thanh
            trên.
          </p>
        </div>
        <div className="flex flex-wrap gap-md">
          <a href="/docs" className={buttonVariants()}>
            Xem tài liệu
          </a>
          <a
            href="/blocks"
            className={buttonVariants({ hierarchy: "secondary" })}
          >
            Xem blocks
          </a>
        </div>
      </div>
    </main>
  )
}
