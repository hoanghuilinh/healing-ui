"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { DOCS_NAV } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

const LINK =
  "block rounded-md px-md py-xs text-sm text-secondary hover:bg-primary-hover hover:text-primary"

export function DocsNav() {
  const pathname = usePathname()
  const item = (href: string, label: string) => {
    const active = pathname === href
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          className={cn(LINK, active && "bg-active font-semibold text-primary")}
        >
          {label}
        </Link>
      </li>
    )
  }
  return (
    <nav aria-label="Tài liệu" className="flex flex-col gap-xl">
      <ul className="flex flex-col gap-xxs">{item("/docs", "Tổng quan")}</ul>
      {DOCS_NAV.map((g) => (
        <div key={g.title} className="flex flex-col gap-xs">
          <p className="px-md text-xs font-semibold text-tertiary">{g.title}</p>
          <ul className="flex flex-col gap-xxs">
            {g.items.map((i) => item(i.href, i.label))}
          </ul>
        </div>
      ))}
    </nav>
  )
}
