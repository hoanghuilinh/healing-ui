import Image from "next/image"
import Link from "next/link"

import { SiteSearch } from "@/components/SiteSearch"
import { ThemeToggle } from "@/components/ThemeToggle"
import { BLOCK_GROUPS } from "@/lib/blocks"
import type { SearchItem } from "@/lib/search"
import { CONTAINER, REPO_URL, SITE_NAME, TOP_NAV } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"
import { SOCIAL_LOGO_MONO } from "@/registry/healing/ui/social-logos"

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
    <header data-site="" className="border-b border-secondary print:hidden">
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
          // Màn hẹp: hàng này cuộn ngang tới sát mép màn hình, nên từ 375 px là đủ chỗ cho cả sáu link.
          className="-m-xs overflow-x-auto p-xs text-sm max-desktop:order-last max-desktop:-mx-(--container-padding) max-desktop:w-[calc(100%+2*var(--container-padding))] max-desktop:px-(--container-padding)"
        >
          <ul className="flex items-center gap-lg tablet:gap-xl">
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
        <div className="ms-auto flex items-center gap-md">
          <SiteSearch extra={SEARCH_EXTRA} />
          <a
            href={REPO_URL}
            aria-label="Mã nguồn trên GitHub"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            {/* Vẽ thẳng đường nét ở máy chủ: SocialLogo là component phía trình duyệt, kéo theo logo của mọi hãng. */}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4.5">
              {SOCIAL_LOGO_MONO.github.map((path) => (
                <path key={path.d} d={path.d} fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              ))}
            </svg>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
