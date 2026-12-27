import type { Metadata } from "next"
import Link from "next/link"

import { SiteFrame } from "@/components/SiteFrame"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"
import { buttonVariants } from "@/registry/healing/ui/button-variants"

export const metadata: Metadata = { title: "Không tìm thấy trang" }

// Đường dẫn không có thật. Next chỉ đọc tệp này ở gốc src/app, ngoài nhóm (site), nên trang tự gọi khung của website.
export default function NotFound() {
  return (
    <SiteFrame>
      <div
        className={cn(CONTAINER, "flex flex-col items-start gap-3xl py-7xl")}
      >
        <div className="flex flex-col gap-md">
          <h1 className="text-display-sm font-semibold">
            Không tìm thấy trang
          </h1>
          <p className="max-w-(--paragraph-max-width) text-tertiary">
            Đường dẫn này không có trên website: trang đã đổi tên hoặc link bị
            thiếu chữ. Bạn thử ô tìm ở thanh trên, hoặc mở một trang dưới đây.
          </p>
        </div>
        <div className="flex flex-wrap gap-md">
          <Link href="/docs" className={buttonVariants()}>
            Xem tài liệu
          </Link>
          <Link
            href="/blocks"
            className={buttonVariants({ hierarchy: "secondary" })}
          >
            Xem blocks
          </Link>
          <Link href="/" className={buttonVariants({ hierarchy: "tertiary" })}>
            Về trang chủ
          </Link>
        </div>
      </div>
    </SiteFrame>
  )
}
