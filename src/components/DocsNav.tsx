"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { DOCS_NAV } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

const ROW = "flex items-center justify-between gap-sm rounded-md px-md py-xs text-sm"

// Sidebar docs: Get Started, Foundations, Components (A-Z từ bảng mapping), AI Elements.
// Component chưa có trang: hiện tên mờ kèm nhãn "Coming soon", không phải link (không viết docs tạm, A10).
export function DocsNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Tài liệu" className="flex flex-col gap-xl">
      {DOCS_NAV.map((g) => (
        <div key={g.title} className="flex flex-col gap-xs">
          <h2 className="px-md text-xs font-semibold text-tertiary">
            {g.title}
          </h2>
          <ul className="flex flex-col gap-xxs">
            {g.items.map((i) => {
              if (!i.href)
                return (
                  <li key={i.label} className={cn(ROW, "text-quaternary")}>
                    <span>{i.label}</span>
                    <span className="text-xs">Coming soon</span>
                  </li>
                )
              const active = pathname === i.href
              return (
                <li key={i.href}>
                  <Link
                    href={i.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      ROW,
                      "text-secondary hover:bg-primary-hover hover:text-primary",
                      active && "bg-active font-semibold text-primary"
                    )}
                  >
                    {i.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
