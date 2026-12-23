import Image from "next/image"
import Link from "next/link"

import { SiteSearch } from "@/components/SiteSearch"
import { ThemeToggle } from "@/components/ThemeToggle"
import { BLOCK_GROUPS } from "@/lib/blocks"
import type { SearchItem } from "@/lib/search"
import { CONTAINER, SITE_NAME, TOP_NAV } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

const SEARCH_EXTRA: SearchItem[] = [
  { label: "Charts", href: "/charts", group: "Trang", aliases: ["Chart examples"], keywords: ["biểu đồ mẫu"] },
  { label: "Typeset", href: "/typeset", group: "Trang", aliases: ["Prose", "Markdown"], keywords: ["bài viết", "nội dung dài"] },
  { label: "Create", href: "/create", group: "Trang", aliases: ["Theme builder"], keywords: ["tạo theme", "đổi màu"] },
  ...BLOCK_GROUPS.map((group) => ({
    label: group.title,
    href: `/blocks/${group.slug}`,
    group: "Blocks",
    aliases: [],
    keywords: [],
  })),
]

// Thanh trên cùng theo cấu trúc A12: tên site, Docs, Components, Blocks, Charts, Typeset, Create, Search (Cmd+K).
export function SiteHeader() {
  return (
    <header data-site="" className="border-b border-secondary">
      <div
        className={cn(
          CONTAINER,
          "flex min-h-14 flex-wrap items-center gap-x-3xl gap-y-xs py-md"
        )}
      >
        <Link href="/" className="flex items-center gap-md font-semibold">
          {/* Logo Healing UI (public/logo.svg; favicon: src/app/icon.svg, favicon.ico, apple-icon.png). Chữ bên cạnh là tên, ảnh để alt rỗng. */}
          <Image src="/logo.svg" alt="" width={24} height={24} unoptimized priority />
          {SITE_NAME}
        </Link>
        <nav
          aria-label="Chính"
          className="order-last -m-xs w-full overflow-x-auto p-xs text-sm desktop:order-none desktop:w-auto"
        >
          <ul className="flex items-center gap-xl">
            {TOP_NAV.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  className="whitespace-nowrap text-secondary hover:text-primary"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-md">
          <SiteSearch extra={SEARCH_EXTRA} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
