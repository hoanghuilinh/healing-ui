"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { asWritten } from "@/registry/healing/lib/inline-text"
import { flowKey, usePortalDir } from "@/registry/healing/lib/rtl"
import { cn } from "@/registry/healing/lib/utils"
import {
  ChartTooltipFrame,
  type ChartTooltipRow,
} from "@/registry/healing/ui/chart-base"

// Phần tương tác của biểu đồ dựng bằng HTML, SVG (docs/mapping/chart.md):
// tooltip theo con trỏ hoặc theo hình, một điểm dừng Tab rồi phím mũi tên qua từng hình, đọc số liệu cho trình đọc màn hình.
// Hình chỉ cần thuộc tính data-mark="mã". Nội dung tooltip là dữ liệu thuần (không phải hàm), nên biểu đồ bọc ngoài
// vẫn là Server Component. Hình đang trỏ có data-active (pointer | key), khung có data-marking.

type ChartMark = {
  /** Trùng data-mark của hình. Không có khoảng trắng. */
  id: string
  heading?: React.ReactNode
  rows?: readonly ChartTooltipRow[]
}

type ChartMarksProps = Omit<React.ComponentProps<"div">, "role"> & {
  /** Tên đọc của biểu đồ. */
  label: string
  /** Các hình trỏ được, theo thứ tự phím mũi tên. Rỗng thì khung chỉ là hình, không nhận focus. */
  marks: readonly ChartMark[]
  /** Lưới (heatmap): số hình phải bước khi bấm mũi tên phải và mũi tên xuống. Mặc định đều là 1. Xếp theo hàng: right 1, down số cột. */
  step?: { right: number; down: number }
  /** panel (mặc định): khung bảng theo con trỏ, như biểu đồ Recharts · inverse: nhãn tối nằm trên hình, cho thanh nhỏ. */
  tooltip?: "panel" | "inverse"
}

type Active = {
  id: string
  element: Element
  /** key: phím mũi tên · pointer: chuột, bút · touch: chạm. */
  by: "key" | "pointer" | "touch"
  x?: number
  y?: number
}

/** So thẳng giá trị, không ghép vào selector: mã lấy từ tên người dùng đặt, có thể có dấu nháy, xuống dòng. */
const find = (root: Element | null, id: string) =>
  Array.from(root?.querySelectorAll("[data-mark]") ?? []).find(
    (element) => element.getAttribute("data-mark") === id
  ) ?? null

/** Hình đang thấy được: không bị ẩn theo bề rộng khung, không bị khung cắt. */
function shown(root: Element | null, mark: ChartMark) {
  const box = find(root, mark.id)?.getBoundingClientRect()
  const frame = root?.getBoundingClientRect()
  if (!box || !frame || !(box.width || box.height)) return false
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  return (
    x >= frame.left && x <= frame.right && y >= frame.top && y <= frame.bottom
  )
}

/** Khung tương tác quanh các hình có data-mark. */
function ChartMarks({
  label,
  marks,
  step = { right: 1, down: 1 },
  tooltip = "panel",
  className,
  children,
  onPointerMove,
  onPointerDown,
  onPointerLeave,
  onPointerCancel,
  onFocus,
  onBlur,
  onKeyDown,
  ref,
  ...props
}: ChartMarksProps) {
  const dir = usePortalDir()
  const root = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => root.current!, [])
  const [active, setActive] = React.useState<Active | null>(null)
  const mark = active && marks.find((item) => item.id === active.id)
  const by = active?.by
  const id = mark?.id

  // Đánh dấu hình đang trỏ (và hình đi cùng: data-with) bằng thuộc tính, để không vẽ lại cả biểu đồ.
  React.useEffect(() => {
    if (id == null || !root.current) return
    const elements = Array.from(
      root.current.querySelectorAll("[data-mark], [data-with]")
    ).filter(
      (element) =>
        element.getAttribute("data-mark") === id ||
        element.getAttribute("data-with")?.split(" ").includes(id)
    )
    for (const element of elements)
      element.setAttribute("data-active", by === "key" ? "key" : "pointer")
    // Khung đổi cỡ thì hình đang trỏ có thể đã dời chỗ hoặc bị ẩn.
    const close = () => setActive(null)
    // Esc đóng tooltip dù focus ở đâu (WCAG 1.4.13), không đóng Dialog chứa biểu đồ.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      event.stopPropagation()
      close()
    }
    window.addEventListener("resize", close)
    window.addEventListener("keydown", escape, true)
    return () => {
      window.removeEventListener("resize", close)
      window.removeEventListener("keydown", escape, true)
      for (const element of elements) element.removeAttribute("data-active")
    }
  }, [id, by])

  const follow = tooltip === "panel" && by === "pointer"
  const anchor = React.useMemo(
    () =>
      active && follow
        ? {
            getBoundingClientRect: () => new DOMRect(active.x, active.y, 0, 0),
          }
        : active?.element,
    [active, follow]
  )

  if (!marks.length)
    return (
      <div ref={root} className={cn("relative", className)} {...props}>
        {children}
      </div>
    )

  const point = (event: React.PointerEvent) => {
    const element =
      event.target instanceof Element && event.target.closest("[data-mark]")
    const touch = event.pointerType === "touch"
    if (element)
      setActive({
        id: element.getAttribute("data-mark") ?? "",
        element,
        by: touch ? "touch" : "pointer",
        x: event.clientX,
        y: event.clientY,
      })
    else if (active) setActive(null)
  }

  const show = (target: ChartMark | undefined) => {
    const element = target && find(root.current, target.id)
    if (!element) return
    element.scrollIntoView?.({ block: "nearest", inline: "nearest" })
    setActive({ id: target.id, element, by: "key" })
  }

  const move = (event: React.KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const by = {
      ArrowRight: step.right,
      ArrowLeft: -step.right,
      ArrowDown: step.down,
      ArrowUp: -step.down,
    }[flowKey(event)]
    if (by == null && event.key !== "Home" && event.key !== "End") return
    event.preventDefault()
    const list = marks.filter((item) => shown(root.current, item))
    const index = mark ? list.indexOf(mark) : -1
    if (event.key === "End") show(list[list.length - 1])
    else if (by == null || index < 0) show(list[0])
    else {
      const next = index + by
      // Lưới xếp theo hàng: hết hàng thì dừng, không nhảy sang hàng sau.
      const row = (i: number) => Math.floor(i / step.down)
      const ends = Math.abs(by) === 1 && step.right === 1 && step.down > 1
      if (!ends || row(index) === row(next)) show(list[next])
    }
  }

  return (
    <div
      ref={root}
      data-slot="chart-marks"
      data-marking={mark ? "" : undefined}
      role="application"
      aria-label={label}
      tabIndex={0}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        if (event.pointerType !== "touch") point(event)
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        point(event)
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        if (event.pointerType !== "touch" && by !== "key") setActive(null)
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event)
        setActive(null)
      }}
      onFocus={(event) => {
        onFocus?.(event)
        if (event.currentTarget.matches(":focus-visible"))
          show(mark ?? marks.find((item) => shown(root.current, item)))
      }}
      onBlur={(event) => {
        onBlur?.(event)
        setActive(null)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (!event.defaultPrevented) move(event)
      }}
      className={cn(
        "relative rounded-sm outline-none focus-visible:shadow-focus-ring print:break-inside-avoid",
        // Hình SVG tự vẽ viền riêng: outline của chúng là khung chữ nhật.
        "[&_:is(span,div)[data-mark][data-active=key]]:outline-2 [&_:is(span,div)[data-mark][data-active=key]]:outline-offset-1 [&_:is(span,div)[data-mark][data-active=key]]:outline-(--color-fg-primary) [&_:is(span,div)[data-mark][data-active=key]]:outline-solid",
        className
      )}
      {...props}
    >
      {/* Số liệu đã có ở bảng ẩn và vùng đọc bên dưới: phần hình không đọc lặp lại. */}
      <div aria-hidden className="contents">
        {children}
      </div>
      <span aria-live="polite" aria-atomic className="sr-only">
        {by === "key" && mark && (
          <>
            {mark.heading}
            {mark.rows?.map((row, i) => (
              <React.Fragment key={i}>
                , {row.label} {row.value}
              </React.Fragment>
            ))}
          </>
        )}
      </span>
      {mark && (
        <TooltipPrimitive.Root open disableHoverablePopup>
          <TooltipPrimitive.Portal dir={dir}>
            <TooltipPrimitive.Positioner
              anchor={anchor}
              side={follow ? "right" : "top"}
              align={follow ? "start" : "center"}
              sideOffset={follow ? 16 : 8}
              alignOffset={follow ? 16 : 0}
              collisionPadding={8}
              className="pointer-events-none isolate z-50 print:hidden"
            >
              <TooltipPrimitive.Popup aria-hidden>
                {tooltip === "panel" ? (
                  <ChartTooltipFrame
                    heading={mark.heading}
                    rows={mark.rows ?? []}
                  />
                ) : (
                  <div
                    data-slot="chart-tooltip"
                    className="max-w-80 rounded-md bg-inverse-solid px-xl py-md text-xs font-semibold text-primary-on-inverse shadow-lg"
                  >
                    {asWritten(mark.heading)}
                  </div>
                )}
              </TooltipPrimitive.Popup>
            </TooltipPrimitive.Positioner>
          </TooltipPrimitive.Portal>
        </TooltipPrimitive.Root>
      )}
    </div>
  )
}

export { ChartMarks }
export type { ChartMark, ChartMarksProps }
