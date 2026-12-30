import Link from "next/link"

import { BlockHashRedirect } from "@/components/BlockHashRedirect"
import { BLOCK_CATEGORIES, BLOCK_GROUPS, BLOCKS } from "@/lib/blocks"
import { pageMetadata } from "@/lib/page-metadata"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata = pageMetadata(
  "/blocks",
  "Blocks",
  `${BLOCKS.length} khối giao diện dựng sẵn từ component Healing UI: đăng nhập, dashboard, bảng dữ liệu, chat, bảng giá, blog. Xem ở ba cỡ màn hình, cài bằng một lệnh.`
)

// Mục lục Blocks (CLAUDE.md A10 giai đoạn 5, A12): chọn nhóm rồi sang /blocks/<nhóm> xem từng block.
// Không xếp mọi block vào một trang: 460 khung xem làm trang quá nặng.
export default function BlocksPage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-6xl py-6xl")}>
      <link rel="alternate" type="text/markdown" href="/blocks.md" />
      <BlockHashRedirect groups={BLOCK_GROUPS.map(({ slug }) => slug)} />
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Blocks</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          {BLOCKS.length} khối giao diện dựng sẵn từ component Healing UI theo
          thiết kế Figma. Chọn một nhóm để xem trước ở ba cỡ màn hình, rồi sao
          chép mã hoặc cài bằng shadcn CLI.
        </p>
      </header>
      {BLOCK_CATEGORIES.map((category) => (
        <section
          key={category.slug}
          aria-labelledby={`cat-${category.slug}`}
          className="flex flex-col gap-xl"
        >
          <h2 id={`cat-${category.slug}`} className="text-xl font-semibold">
            {category.title}
          </h2>
          <ul className="grid gap-xl tablet:grid-cols-2 desktop:grid-cols-4">
            {BLOCK_GROUPS.filter(
              (group) => group.category === category.slug
            ).map((group) => (
              <li key={group.slug}>
                <Link
                  href={`/blocks/${group.slug}`}
                  className="flex items-baseline justify-between gap-md rounded-xl bg-primary p-2xl inset-ring inset-ring-(--color-border-secondary) outline-none hover:bg-primary-hover focus-visible:shadow-focus-ring"
                >
                  <span className="text-md font-semibold text-primary">
                    {group.title}
                  </span>
                  <span className="shrink-0 text-sm text-tertiary tabular-nums">
                    {group.blocks.length} <span className="sr-only">block</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
