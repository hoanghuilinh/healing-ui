"use client"

import {
  findPage,
  type SidebarNavItem,
} from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { useCurrentPath } from "@/registry/healing/blocks/sidebar-01/components/use-current-path"
import { cn } from "@/registry/healing/lib/utils"

type SamplePageProps = {
  items?: readonly SidebarNavItem[]
  /** Lề hai bên, bề rộng của nội dung. */
  className?: string
}

// Chỗ của nội dung, đổi tên theo mục vừa bấm. Thay bằng trang thật; giữ một thẻ main có id="content" cho Skip link.
export function SamplePage({
  items,
  className = "px-2xl tablet:px-5xl",
}: SamplePageProps) {
  const { title, parent } = findPage(useCurrentPath(), items)
  return (
    <main
      id="content"
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-3xl py-2xl outline-none tablet:py-5xl",
        className
      )}
    >
      <div>
        {parent ? <p className="text-sm text-tertiary">{parent}</p> : null}
        <h1 className="text-display-xs font-semibold text-primary">{title}</h1>
      </div>
      <div aria-hidden className="grid gap-2xl tablet:grid-cols-3">
        <div className="h-32 rounded-xl bg-secondary" />
        <div className="h-32 rounded-xl bg-secondary" />
        <div className="h-32 rounded-xl bg-secondary" />
        <div className="h-96 rounded-xl bg-secondary tablet:col-span-3" />
      </div>
    </main>
  )
}
