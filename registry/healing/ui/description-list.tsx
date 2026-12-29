"use client"

import * as React from "react"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Description list theo Figma 17013:295 và Description list item 17013:204 (docs/mapping/description-list.md).
// HTML dl: mỗi mục là div chứa dt (nhãn) và dd (giá trị, nút hành động).
// layout horizontal (nhãn cột 160, 200), vertical (nhãn trên giá trị), justified (giá trị căn phải),
// grid (2 cột, mục vertical, không kẻ). Đường kẻ giữa các mục đặt ở danh sách (Figma: showDivider từng mục).

const LABELS = { empty: "Not set" }

type DescriptionListLayout = "horizontal" | "vertical" | "justified" | "grid"
type DescriptionListSize = "sm" | "md"

type ContextValue = { layout: DescriptionListLayout; size: DescriptionListSize; divider: boolean }
const DescriptionListContext = React.createContext<ContextValue>({ layout: "horizontal", size: "sm", divider: true })

type DescriptionListProps = React.ComponentProps<"dl"> & {
  /** horizontal (mặc định) · vertical · justified · grid. */
  layout?: DescriptionListLayout
  /** sm (chữ Text sm, hàng cao 40) · md (Text md, cao 48). Mặc định sm. */
  size?: DescriptionListSize
  /** Đường kẻ border-secondary giữa các mục (grid không có). Mặc định true. */
  divider?: boolean
}

function DescriptionList({
  className,
  layout = "horizontal",
  size = "sm",
  divider = true,
  ...props
}: DescriptionListProps) {
  const value = React.useMemo(() => ({ layout, size, divider: divider && layout !== "grid" }), [layout, size, divider])
  return (
    <DescriptionListContext.Provider value={value}>
      <dl
        data-slot="description-list"
        data-layout={layout}
        data-size={size}
        className={cn(
          "flex w-full min-w-0 flex-col",
          layout === "grid" && "grid grid-cols-1 gap-x-4xl gap-y-xs tablet:grid-cols-2",
          className
        )}
        {...props}
      />
    </DescriptionListContext.Provider>
  )
}

// Bề rộng nhãn theo Figma; danh sách hẹp thì nhãn chiếm nhiều nhất nửa hàng, chừa chỗ cho giá trị.
const LABEL_WIDTH: Record<DescriptionListSize, string> = { sm: "w-[min(10rem,50%)]", md: "w-[min(12.5rem,50%)]" }
const LABEL_MAX: Record<DescriptionListSize, string> = { sm: "max-w-[min(12.5rem,50%)]", md: "max-w-[min(15rem,50%)]" }

type DescriptionListItemProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Nhãn (dt). */
  label: React.ReactNode
  /** Giá trị (dd). Trống thì ghi "Not set" thay vì bỏ trống hoặc dấu gạch (A11y Figma). */
  children?: React.ReactNode
  /** Dòng tổng, kết luận: nhãn và giá trị Semibold text-primary, đường kẻ border-primary. Tối đa một, đặt cuối. */
  emphasis?: boolean
  /** Nút cuối hàng (Copy, Open link): ButtonUtility hierarchy tertiary, size 4xs (list sm) hoặc 3xs (md) như Figma, có accessibleLabel nêu đối tượng. */
  action?: React.ReactNode
}

function DescriptionListItem({ className, label, children, emphasis = false, action, ...props }: DescriptionListItemProps) {
  const labels = useLabels("description-list", LABELS)
  const { layout, size, divider } = React.useContext(DescriptionListContext)
  const vertical = layout === "vertical" || layout === "grid"
  const text = size === "sm" ? "text-sm" : "text-md"
  return (
    <div
      data-slot="description-list-item"
      data-emphasis={emphasis || undefined}
      className={cn(
        "flex min-w-0 print:break-inside-avoid",
        size === "sm" ? "py-lg" : "py-xl",
        vertical ? "flex-col gap-xxs" : "items-start gap-2xl",
        divider && ["border-t first:border-t-0", emphasis ? "border-primary" : "border-secondary"],
        className
      )}
      {...props}
    >
      <dt
        data-slot="description-list-label"
        className={cn(
          text,
          "min-w-0 break-words",
          emphasis ? "font-semibold text-primary" : "font-medium text-tertiary",
          layout === "horizontal" && ["shrink-0", LABEL_WIDTH[size]],
          layout === "justified" && ["shrink-0", LABEL_MAX[size]]
        )}
      >
        {asWritten(label)}
      </dt>
      <dd
        data-slot="description-list-value"
        className={cn(
          text,
          "flex min-w-0 flex-1 items-start gap-2xl text-primary",
          emphasis ? "font-semibold" : "font-normal",
          layout === "justified" && "justify-end text-end"
        )}
      >
        <span className="min-w-0 flex-1 break-words">{asWritten(children ?? labels.empty)}</span>
        {action ? (
          // Khung nút cao bằng một dòng chữ (20, 24) và nằm cuối hàng như Figma: giá trị giãn hết phần còn lại.
          <span
            data-slot="description-list-action"
            className={cn("flex shrink-0 items-center justify-center", size === "sm" ? "h-5" : "h-6")}
          >
            {action}
          </span>
        ) : null}
      </dd>
    </div>
  )
}

export { DescriptionList, DescriptionListItem }
export type { DescriptionListProps, DescriptionListItemProps, DescriptionListLayout, DescriptionListSize }
