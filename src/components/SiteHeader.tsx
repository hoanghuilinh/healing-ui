import Link from "next/link"

import { ThemeToggle } from "@/components/ThemeToggle"
import { CONTAINER, SITE_NAME } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className={cn(CONTAINER, "flex h-14 items-center justify-between")}>
        <Link href="/" className="font-semibold">
          {SITE_NAME}
        </Link>
        <nav aria-label="Chính" className="text-sm flex items-center gap-4">
          <Link href="/docs" className="hover:underline">
            Tài liệu
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
