import type { Metadata } from "next"

import { BlockDisplay } from "@/components/BlockDisplay"
import { BLOCK_CATEGORIES, BLOCKS } from "@/lib/blocks"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata: Metadata = { title: "Blocks" }

// Blocks (CLAUDE.md A10 giai đoạn 5, A12 cấu trúc như shadcn): khối giao diện ghép từ nhiều component, sao chép
// hoặc cài bằng shadcn CLI. Nhóm theo loại; mỗi block có xem trước theo bề ngang màn hình và mã.
export default function BlocksPage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-6xl py-6xl")}>
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Blocks</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Khối giao diện dựng sẵn từ component Healing UI theo thiết kế Figma: trang đăng nhập, đăng ký, bảng điều khiển. Sao chép
          mã hoặc cài bằng shadcn CLI rồi đổi nội dung.
        </p>
      </header>
      {BLOCK_CATEGORIES.map((cat) => {
        const items = BLOCKS.filter((b) => b.category === cat.slug)
        return (
          <section key={cat.slug} aria-labelledby={`cat-${cat.slug}`} className="flex flex-col gap-4xl">
            <h2 id={`cat-${cat.slug}`} className="text-xl font-semibold">
              {cat.title}
            </h2>
            {items.map((b) => (
              <BlockDisplay key={b.name} block={b} />
            ))}
          </section>
        )
      })}
    </div>
  )
}
