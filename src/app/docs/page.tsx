import type { Metadata } from "next"

import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata: Metadata = { title: "Tài liệu" }

export default function DocsPage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-4 py-16")}>
      <h1 className="text-3xl font-semibold">Tài liệu</h1>
      <p className="max-w-prose text-muted-foreground">
        Trang foundations (màu, chữ, khoảng cách) và từng component sẽ có ở đây
        từ Giai đoạn 1.
      </p>
    </div>
  )
}
