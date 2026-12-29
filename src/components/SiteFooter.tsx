import Link from "next/link"

import { CONTAINER, FIGMA_URL, REPO_URL, SITE_NAME } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

const LINKS = [
  { href: "/docs/changelog", label: "Changelog", page: true },
  { href: REPO_URL, label: "GitHub" },
  { href: FIGMA_URL, label: "Figma" },
  { href: `${REPO_URL}/issues`, label: "Báo lỗi, góp ý" },
  { href: "/llms.txt", label: "llms.txt" },
]
const LINK =
  "underline-offset-4 hover:text-secondary hover:underline focus-visible:rounded-xs focus-visible:shadow-focus-ring focus-visible:outline-none"

/** Chân trang: giấy phép, có gì mới và các nơi nằm ngoài website. Mục còn lại của website đã có ở thanh trên. */
export function SiteFooter() {
  return (
    <footer data-site="" className="border-t border-secondary print:hidden">
      <div
        className={cn(
          CONTAINER,
          "flex flex-wrap items-center justify-between gap-x-5xl gap-y-lg py-4xl text-sm text-tertiary"
        )}
      >
        <p>
          {SITE_NAME}, mã nguồn mở theo giấy phép{" "}
          <a
            href={`${REPO_URL}/blob/main/LICENSE`}
            className={cn(LINK, "underline")}
          >
            MIT
          </a>
          .
        </p>
        <nav aria-label="Chân trang">
          <ul className="flex flex-wrap gap-x-2xl gap-y-md">
            {LINKS.map(({ href, label, page }) => {
              const Tag = page ? Link : "a"
              return (
                <li key={label}>
                  <Tag href={href} className={LINK}>
                    {label}
                  </Tag>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
