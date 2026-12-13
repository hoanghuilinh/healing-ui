import type { Metadata } from "next"

import Link from "next/link"

import { COMPONENTS } from "@/lib/generated/components"

export const metadata: Metadata = { title: "Components" }

// Danh sách A-Z lấy từ bảng mapping (pnpm mapping:build). Component chưa có trang ghi "Coming soon".
export default function ComponentsPage() {
  const list = COMPONENTS.filter((c) => c.group === "components")
  return (
    <div className="flex flex-col gap-3xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Components</h1>
        <p className="max-w-(--paragraph-max-width) text-lg text-tertiary">
          {list.filter((c) => c.hasPage).length} trên {list.length} component
          đã có trang. Thứ tự làm theo phụ thuộc: nền móng (Button, Label,
          Input, Field…) trước.
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-x-3xl gap-y-sm tablet:grid-cols-2 desktop:grid-cols-3">
        {list.map((c) => (
          <li key={c.slug} className="flex items-center justify-between gap-md">
            {c.hasPage ? (
              <Link
                href={`/docs/components/${c.slug}`}
                className="text-brand-secondary underline-offset-4 hover:underline"
              >
                {c.name}
              </Link>
            ) : (
              <>
                <span className="text-quaternary">{c.name}</span>
                <span className="text-xs text-quaternary">Coming soon</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
