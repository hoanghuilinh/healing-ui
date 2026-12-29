"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import ArrowLeftIcon from "@healing-icons/react/outline/arrow-left"
import ArrowRightIcon from "@healing-icons/react/outline/arrow-right"

import { DOCS_NAV } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

const PAGES = DOCS_NAV.flatMap(({ items }) =>
  items.flatMap(({ href, label }) => (href ? [{ href, label }] : []))
)

const ROW =
  "inline-flex min-h-11 items-center gap-md rounded-sm font-semibold text-secondary outline-none hover:text-primary focus-visible:shadow-focus-ring [&_svg]:size-5 rtl:[&_svg]:-scale-x-100"

/** Cuối trang docs: sang trang trước, trang kế theo đúng thứ tự mục lục. */
export function DocsPager() {
  const pathname = usePathname()
  const at = PAGES.findIndex(({ href }) => href === pathname)
  if (at < 0) return null
  const previous = PAGES[at - 1]
  const next = PAGES[at + 1]
  return (
    <nav
      aria-label="Trang trước, trang kế"
      // Trang component có cột "Trên trang này" ở bên phải: dừng ở mép phần nội dung.
      className="flex flex-wrap justify-between gap-x-3xl gap-y-md border-t border-secondary pt-3xl pb-7xl text-sm min-[80rem]:group-has-data-page-toc/docs:me-52 print:hidden"
    >
      {previous && (
        <Link href={previous.href} rel="prev" className={ROW}>
          <ArrowLeftIcon aria-hidden="true" />
          <span className="sr-only">Trang trước: </span>
          {previous.label}
        </Link>
      )}
      {next && (
        <Link href={next.href} rel="next" className={cn(ROW, "ms-auto")}>
          <span className="sr-only">Trang kế: </span>
          {next.label}
          <ArrowRightIcon aria-hidden="true" />
        </Link>
      )}
    </nav>
  )
}
