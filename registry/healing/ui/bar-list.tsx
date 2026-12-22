import * as React from "react"
import { ExternalLinkIcon } from "@healing-icons/react"

import { cn } from "@/registry/healing/lib/utils"
import {
  chartText,
  type ChartTextProps,
} from "@/registry/healing/ui/chart-base"

// Bar list theo Figma 17056:315, hàng 17056:448 (docs/mapping/chart.md, Claude tự duyệt theo A13 ngày 23/12/2026).
// Tên prop theo Tremor BarList. Là danh sách thật (ul, li), không có hook nên chạy được trong Server Component.

type BarListItem = {
  /** Khoá React, mặc định lấy name. */
  key?: string
  name: string
  value: number
  /** Icon 16 trước tên (Figma showIcon). */
  icon?: React.ReactNode
  /** Tên thành link thật, bấm được cả hàng. */
  href?: string
  /** "_blank": mở tab mới, có icon mở ngoài (Figma showLinkIcon). */
  target?: React.HTMLAttributeAnchorTarget
  /** Hàng dẫn đầu, thanh đậm hơn một bậc (Figma highlighted). */
  highlighted?: boolean
}

type BarListProps = Omit<React.ComponentProps<"div">, "children"> &
  ChartTextProps & {
    /** Tên danh sách cho trình đọc màn hình, ví dụ "Top sources". */
    label: string
    data: readonly BarListItem[]
    /** descending (mặc định) · ascending · none: giữ thứ tự của data. */
    sortOrder?: "descending" | "ascending" | "none"
    /** Đổi số thành chữ. */
    valueFormatter?: (value: number) => string
    /** Tiêu đề hai cột, ví dụ ["Source", "Views"] (Figma showHeader). */
    header?: readonly [React.ReactNode, React.ReactNode]
    /** Hàng thành nút bấm; nhận mục vừa chọn. Bỏ qua ở mục có href. */
    onValueChange?: (item: BarListItem) => void
  }

const HIT =
  "cursor-pointer truncate rounded-xs text-start outline-none after:absolute after:-inset-x-xs after:inset-y-0 after:rounded-sm focus-visible:after:shadow-focus-ring"

/** Danh sách xếp hạng: mỗi hàng một thanh tỉ lệ so với hàng lớn nhất. */
function BarList({
  label,
  data,
  sortOrder = "descending",
  valueFormatter,
  locale,
  labels,
  header,
  onValueChange,
  className,
  ...props
}: BarListProps) {
  const text = chartText({ locale, labels })
  const format = valueFormatter ?? text.number
  const rows =
    sortOrder === "none"
      ? data
      : [...data].sort((a, b) =>
          sortOrder === "descending" ? b.value - a.value : a.value - b.value
        )
  const max = Math.max(0, ...data.map((item) => item.value))
  return (
    <div
      data-slot="bar-list"
      className={cn(
        // Cột số rộng theo số dài nhất, nên mọi thanh cùng một thang.
        "grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-x-4xl gap-y-sm text-sm",
        className
      )}
      {...props}
    >
      {header && (
        <div
          aria-hidden
          className="col-span-2 flex justify-between text-xs text-quaternary"
        >
          <span>{header[0]}</span>
          <span>{header[1]}</span>
        </div>
      )}
      <ul aria-label={label} className="contents">
        {rows.map((item) => {
          const external = item.target === "_blank"
          const share = max > 0 ? Math.max(item.value, 0) / max : 0
          const clickable = item.href != null || onValueChange != null
          return (
            <li
              key={item.key ?? item.name}
              className={cn(
                "relative col-span-2 grid h-8 grid-cols-subgrid items-center",
                clickable &&
                  "before:absolute before:-inset-x-xs before:inset-y-0 before:rounded-sm before:transition-colors before:duration-100 hover:before:bg-tertiary motion-reduce:before:transition-none"
              )}
            >
              <span className="relative flex h-full min-w-0 items-center">
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-0 start-0 rounded-xs forced-colors:bg-[Highlight]",
                    item.highlighted
                      ? "bg-utility-brand-200"
                      : "bg-brand-secondary"
                  )}
                  // Có giá trị thì thanh luôn thấy được, dù chỉ 2 px.
                  style={{
                    width: `${share * 100}%`,
                    minWidth: share > 0 ? 2 : 0,
                  }}
                />
                <span className="relative flex min-w-0 items-center gap-sm px-md text-primary">
                  {item.icon && (
                    <span
                      aria-hidden
                      className="shrink-0 text-fg-quaternary [&_svg]:size-4"
                    >
                      {item.icon}
                    </span>
                  )}
                  {item.href != null ? (
                    <a
                      href={item.href}
                      target={item.target}
                      rel={external ? "noreferrer" : undefined}
                      className={HIT}
                    >
                      {item.name}
                      {external && (
                        <span className="sr-only"> ({text.labels.newTab})</span>
                      )}
                    </a>
                  ) : onValueChange ? (
                    <button
                      type="button"
                      onClick={() => onValueChange(item)}
                      className={HIT}
                    >
                      {item.name}
                    </button>
                  ) : (
                    <span className="truncate">{item.name}</span>
                  )}
                  {external && (
                    <ExternalLinkIcon
                      aria-hidden
                      className="size-3.5 shrink-0 text-fg-quaternary"
                    />
                  )}
                </span>
              </span>
              <span className="relative text-end font-medium text-primary tabular-nums">
                {format(item.value)}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { BarList }
export type { BarListItem, BarListProps }
