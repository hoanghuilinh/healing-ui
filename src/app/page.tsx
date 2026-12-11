import Link from "next/link"

import { CONTAINER, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site"
import { cn } from "@/registry/healing/lib/utils"

export default function HomePage() {
  return (
    <div className={cn(CONTAINER, "flex flex-col gap-4 py-16")}>
      <h1 className="text-display-sm font-semibold">{SITE_NAME}</h1>
      <p className="max-w-(--paragraph-max-width) text-text-tertiary">
        {SITE_DESCRIPTION}
      </p>
      <p>
        <Link href="/docs" className="underline underline-offset-4">
          Xem tài liệu
        </Link>
      </p>
    </div>
  )
}
