import type { Metadata } from "next"

import Link from "next/link"

import { COMPONENTS, type ComponentEntry } from "@/lib/generated/components"

export const metadata: Metadata = { title: "Components" }

const GROUPS = [
  { id: "components", title: "Components" },
  { id: "charts", title: "Charts" },
  { id: "ai", title: "AI Elements" },
] as const satisfies readonly { id: ComponentEntry["group"]; title: string }[]

// Danh sách A-Z lấy từ bảng mapping (pnpm mapping:build), cùng cụm với sidebar. Component chưa có trang ghi "Coming soon".
export default function ComponentsPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Components</h1>
        <p className="max-w-(--paragraph-max-width) text-lg text-tertiary">
          {COMPONENTS.filter((c) => c.hasPage).length} trên {COMPONENTS.length}{" "}
          component đã có trang, xếp theo cụm như sidebar. Không nhớ tên thì gõ
          việc cần làm vào ô tìm ở đầu trang, ví dụ “chọn ngày” hay “biểu đồ
          phễu”.
        </p>
      </header>
      {GROUPS.map((group) => (
        <section
          key={group.id}
          aria-labelledby={group.id}
          className="flex flex-col gap-xl"
        >
          <h2 id={group.id} className="scroll-mt-xl text-lg font-semibold">
            {group.title}
          </h2>
          <ul className="grid grid-cols-1 gap-x-3xl gap-y-sm tablet:grid-cols-2 desktop:grid-cols-3">
            {COMPONENTS.filter((c) => c.group === group.id).map((c) => (
              <li
                key={c.slug}
                className="flex items-center justify-between gap-md"
              >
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
        </section>
      ))}
    </div>
  )
}
