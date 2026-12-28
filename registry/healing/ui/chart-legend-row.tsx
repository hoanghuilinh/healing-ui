"use client"

import * as React from "react"
import ChevronLeftIcon from "@healing-icons/react/outline/chevron-left"
import ChevronRightIcon from "@healing-icons/react/outline/chevron-right"

import { useLabels } from "@/registry/healing/lib/labels"
import { useScrollFocus } from "@/registry/healing/lib/scroll-focus"
import {
  scrollRow,
  showInRow,
  useRowEdges,
} from "@/registry/healing/lib/scroll-row"
import { cn } from "@/registry/healing/lib/utils"
import { ButtonUtility } from "@/registry/healing/ui/button-utility"

const LABELS = {
  list: "Legend",
  back: "Previous legend items",
  next: "Next legend items",
}

/**
 * Chú thích một hàng của ChartLegendList (scrollButtons, Figma Chart legend showSlider): dài hơn khung thì cuộn ngang, hai nút
 * tới lui đứng cuối hàng. Tách riêng vì cần trình duyệt để đo, còn chart-base vẽ được trong Server Component.
 */
function ChartLegendRow({
  className,
  children,
  onFocus,
  ref,
  ...props
}: React.ComponentProps<"ul">) {
  const labels = useLabels("chart-legend-row", LABELS)
  const own = React.useRef<HTMLUListElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])
  const edges = useRowEdges(own, true, children)
  // Mục chỉ có chữ thì hàng nhận Tab để cuộn bằng phím mũi tên; mục là nút thì Tab tới nút là hàng tự cuộn theo.
  const tabIndex = useScrollFocus(own)
  return (
    <div
      data-slot="chart-legend"
      className={cn("flex max-w-full min-w-0 items-center gap-sm", className)}
    >
      <ul
        ref={own}
        data-slot="chart-legend-row"
        aria-label={labels.list}
        tabIndex={tabIndex}
        onFocus={(event) => {
          onFocus?.(event)
          const { currentTarget: row, target: item } = event
          // Mục mới lộ một phần thì trình duyệt không cuộn thêm. Bấm chuột thì đứng yên: mục chạy khỏi con trỏ là hụt cú bấm.
          if (item !== row && item.matches(":focus-visible"))
            showInRow(row, item, "instant")
        }}
        // Lề âm và đệm 4: vòng focus của mục nằm trong khung cuộn nên không bị cắt. Khe từ mép khung tới nút là 2.
        className="-m-xs flex [scrollbar-width:none] gap-xxs overflow-x-auto overscroll-x-contain rounded-xs p-xs outline-none focus-visible:shadow-focus-ring print:flex-wrap print:overflow-visible [&::-webkit-scrollbar]:hidden"
        {...props}
      >
        {children}
      </ul>
      {edges.overflow && (
        <span className="flex shrink-0 print:hidden">
          {([-1, 1] as const).map((way) => (
            <ButtonUtility
              key={way}
              size="3xs"
              hierarchy="tertiary"
              // Chỉ cho chuột và chạm: bàn phím cuộn ngay trong hàng, khỏi thêm hai lần Tab ở mỗi biểu đồ.
              tabIndex={-1}
              className="rtl:-scale-x-100"
              icon={way < 0 ? <ChevronLeftIcon /> : <ChevronRightIcon />}
              accessibleLabel={way < 0 ? labels.back : labels.next}
              disabled={way < 0 ? edges.start : edges.end}
              onClick={() => scrollRow(own.current!, way)}
            />
          ))}
        </span>
      )}
    </div>
  )
}

export { ChartLegendRow }
