import { DocsBar } from "@/components/DocsBar"
import { DocsNav } from "@/components/DocsNav"
import { DocsPager } from "@/components/DocsPager"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

// Khung docs: mục lục bên trái từ mốc desktop. Màn hẹp: thanh dính ở đầu màn hình, mục lục mở bằng nút; trình duyệt tắt JavaScript
// thì mục lục hiện ở đầu trang, cuộn riêng (khoảng 180 mục).
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        CONTAINER,
        "flex flex-col desktop:flex-row desktop:gap-4xl"
      )}
    >
      <DocsBar />
      <aside className="overflow-y-auto max-desktop:hidden noscript:max-desktop:block noscript:max-desktop:max-h-80 noscript:max-desktop:border-b noscript:max-desktop:border-secondary noscript:max-desktop:py-xl desktop:sticky desktop:top-0 desktop:h-svh desktop:w-56 desktop:shrink-0 desktop:border-r desktop:border-secondary desktop:py-7xl desktop:pr-xl">
        <DocsNav />
      </aside>
      <div className="group/docs isolate min-w-0 flex-1">
        {children}
        <DocsPager />
      </div>
    </div>
  )
}
