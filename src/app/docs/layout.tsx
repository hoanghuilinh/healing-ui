import { DocsNav } from "@/components/DocsNav"
import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

// Khung docs: mục lục bên trái từ mốc desktop, trên đầu trang ở màn hẹp.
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
      <aside className="border-b border-secondary py-xl desktop:sticky desktop:top-0 desktop:h-svh desktop:w-56 desktop:shrink-0 desktop:overflow-y-auto desktop:border-r desktop:border-b-0 desktop:py-7xl desktop:pr-xl">
        <DocsNav />
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
