import Link from "next/link"

import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

// Trang chưa làm ở thanh trên cùng (Blocks, Charts, Typeset, Create: giai đoạn 5).
export function ComingSoon({ title, note }: { title: string; note: string }) {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-md py-7xl")}>
      <h1 className="text-display-sm font-semibold">{title}</h1>
      <p className="max-w-(--paragraph-max-width) text-tertiary">
        Coming soon. {note}
      </p>
      <p>
        <Link
          href="/docs/components"
          className="text-brand-secondary underline-offset-4 hover:underline"
        >
          Xem Components
        </Link>
      </p>
    </div>
  )
}
