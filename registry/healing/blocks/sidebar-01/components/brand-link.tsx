import AsteriskIcon from "@healing-icons/react/outline/asterisk"

import { HOME_PATH } from "@/registry/healing/blocks/sidebar-01/components/nav-items"
import { cn } from "@/registry/healing/lib/utils"

type BrandLinkProps = {
  /** Chỉ còn dấu logo (Figma Logomark 24), tên vẫn được đọc: đầu trang điện thoại, cột icon. */
  compact?: boolean
  className?: string
}

// Logo và tên sản phẩm (Figma Logo md), bấm về trang đầu. Thay ô vuông bằng logo thật.
export function BrandLink({ compact = false, className }: BrandLinkProps) {
  return (
    <a
      href={HOME_PATH}
      className={cn(
        "flex w-fit items-center gap-sm rounded-sm outline-none focus-visible:shadow-focus-ring",
        className
      )}
    >
      <span
        aria-hidden
        className="flex size-6 shrink-0 items-center justify-center rounded-sm bg-brand-solid text-fg-white"
      >
        <AsteriskIcon className="size-4" />
      </span>
      <span
        className={cn(
          "text-md font-semibold text-primary",
          compact && "sr-only"
        )}
      >
        Healing UI
      </span>
    </a>
  )
}
