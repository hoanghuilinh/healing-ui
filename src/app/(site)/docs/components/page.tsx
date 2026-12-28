import Link from "next/link"

import { PageActions } from "@/components/PageActions"
import { COMPONENTS } from "@/lib/generated/components"
import { docMetadata } from "@/lib/page-metadata"
import { DOCS_NAV } from "@/lib/site"

export const metadata = docMetadata("/docs/components")

// Các cụm component của sidebar, bỏ Get Started và Foundations.
const GROUPS = DOCS_NAV.filter((group) =>
  ["Components", "Charts", "AI Elements"].includes(group.title)
)

// Cùng cụm, cùng thứ tự với sidebar (sinh bằng pnpm mapping:build). Component chưa có trang ghi "Coming soon".
export default function ComponentsPage() {
  return (
    <div className="flex flex-col gap-6xl py-7xl print:py-0">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Components</h1>
        <p className="max-w-(--paragraph-max-width) text-lg text-tertiary">
          {COMPONENTS.filter((c) => c.hasPage).length} trên {COMPONENTS.length}{" "}
          component đã có trang, xếp theo cụm như sidebar. Không nhớ tên thì gõ
          việc cần làm vào ô tìm ở đầu trang, ví dụ “chọn ngày” hay “biểu đồ
          phễu”.
        </p>
        <PageActions />
      </header>
      {GROUPS.map((group) => {
        const id = group.title.toLowerCase().replaceAll(" ", "-")
        return (
          <section
            key={id}
            aria-labelledby={id}
            className="flex flex-col gap-xl"
          >
            <h2 id={id} className="scroll-mt-xl text-lg font-semibold">
              {group.title}
            </h2>
            <ul className="grid grid-cols-1 gap-x-3xl gap-y-sm tablet:grid-cols-2 desktop:grid-cols-3">
              {group.items.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-md"
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="text-brand-secondary underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <>
                      <span className="text-quaternary">{item.label}</span>
                      <span className="text-xs text-quaternary">
                        Coming soon
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
