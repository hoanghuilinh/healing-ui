import BarsFilterIcon from "@healing-icons/react/outline/bars-filter"
import ChevronDownIcon from "@healing-icons/react/outline/chevron-down"

import { cn } from "@/registry/healing/lib/utils"
import { Badge } from "@/registry/healing/ui/badge"
import { Button, type ButtonProps } from "@/registry/healing/ui/button"

// Nút mở Filter menu, Filter drawer (Figma Filter dropdown menu, open=false): đang lọc thì nền sậm hơn và có số; tên đọc kèm số
// ("Filters, 3 active").

type FilterTriggerProps = Omit<
  ButtonProps,
  "children" | "size" | "hierarchy" | "tone" | "iconLeading" | "iconTrailing"
> & {
  /** Số điều kiện đang dùng. */
  count: number
  /** Có mũi tên: mở menu ngay dưới nút (Figma showDropdownChevron). */
  chevron?: boolean
  /** Màn hẹp chỉ còn icon và số. */
  compact?: boolean
}

export function FilterTrigger({
  count,
  chevron = false,
  compact = false,
  className,
  ...props
}: FilterTriggerProps) {
  return (
    <Button
      size="sm"
      hierarchy="secondary"
      iconLeading={<BarsFilterIcon />}
      iconTrailing={chevron ? <ChevronDownIcon /> : undefined}
      className={cn(
        "data-popup-open:shadow-focus-ring-shadow-xs-skeuomorphic",
        count > 0 && "bg-secondary",
        compact &&
          (count > 0
            ? "max-tablet:px-md"
            : "max-tablet:w-9 max-tablet:gap-0 max-tablet:px-0"),
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="inline-flex items-center gap-sm">
        <span className={cn(compact && "max-tablet:hidden")}>Filters</span>
        {count > 0 ? (
          <Badge size="sm" type="modern">
            {count}
          </Badge>
        ) : null}
      </span>
      <span className="sr-only">
        Filters{count > 0 ? `, ${count} active` : null}
      </span>
    </Button>
  )
}
