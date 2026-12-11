import type { Metadata } from "next"

import Link from "next/link"

import { DOCS_NAV } from "@/lib/site"

export const metadata: Metadata = { title: "Tài liệu" }

export default function DocsPage() {
  return (
    <div className="flex flex-col gap-4xl py-7xl">
      <header className="flex flex-col gap-md">
        <h1 className="text-display-sm font-semibold">Tài liệu</h1>
        <p className="max-w-(--paragraph-max-width) text-tertiary">
          Foundations và từng component. Các trang chữ, khoảng cách, bo góc đang
          làm.
        </p>
      </header>
      {DOCS_NAV.map((g) => (
        <section
          key={g.title}
          className="flex flex-col gap-md"
          aria-labelledby={`n-${g.title}`}
        >
          <h2 id={`n-${g.title}`} className="text-lg font-semibold">
            {g.title}
          </h2>
          <ul className="flex flex-col gap-sm">
            {g.items.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  className="text-brand-secondary underline-offset-4 hover:underline"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
