import { DocsPager } from "@/components/DocsPager"
import { DocsToc, type TocItem } from "@/components/DocsToc"
import { DOC_SECTIONS } from "@/lib/generated/doc-sections"
import { cn } from "@/registry/healing/lib/utils"

type FrameProps = {
  /** Bề rộng tối đa của cột nội dung, với trang chỉ có chữ. */
  className?: string
  children: React.ReactNode
}

/** Khung của một trang docs: nội dung, link sang trang trước và trang kế, các mục của trang ở bên phải khi đủ chỗ. */
export function DocsFrame({
  items,
  className,
  children,
}: FrameProps & { items: readonly TocItem[] }) {
  return (
    <div className="flex gap-4xl print:block">
      <div className="min-w-0 flex-1">
        <article
          className={cn("flex flex-col gap-6xl py-7xl print:py-0", className)}
        >
          {children}
        </article>
        <DocsPager />
      </div>
      <DocsToc items={items} />
    </div>
  )
}

/** Khung của trang viết bằng các Section đặt thẳng trong page.tsx. `path` là đường dẫn của chính trang đó (các mục: pnpm mapping:build). */
export function DocsPage({ path, ...props }: FrameProps & { path: string }) {
  const items = DOC_SECTIONS.filter(({ href }) => href === path)
  return (
    <DocsFrame
      items={items.map(({ id, title, nested }) => ({ id, title, nested }))}
      {...props}
    />
  )
}
