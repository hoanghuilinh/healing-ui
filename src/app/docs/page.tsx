import type { Metadata } from "next"

import Link from "next/link"

import { CONTAINER } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export const metadata: Metadata = { title: "Tài liệu" }

export default function DocsPage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-4 py-16")}>
      <h1 className="text-display-sm font-semibold">Tài liệu</h1>
      <p className="max-w-(--paragraph-max-width) text-tertiary">
        Foundations và từng component. Các trang chữ, khoảng cách, bo góc, bóng
        đang làm.
      </p>
      <ul className="flex flex-col gap-sm">
        <li>
          <Link
            href="/docs/colors"
            className="text-brand-secondary underline-offset-4 hover:underline"
          >
            Colors
          </Link>
        </li>
        <li>
          <Link
            href="/docs/gradients"
            className="text-brand-secondary underline-offset-4 hover:underline"
          >
            Gradients
          </Link>
        </li>
        <li>
          <Link
            href="/docs/shadows"
            className="text-brand-secondary underline-offset-4 hover:underline"
          >
            Shadows
          </Link>
        </li>
      </ul>
    </div>
  )
}
