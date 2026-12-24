"use client"

import * as React from "react"

import { cn } from "@/registry/healing/lib/utils"

// Figma Wheel picker (14619:3196), Wheel picker column (14619:3135). Bảng ánh xạ: docs/mapping/wheel-picker.md.
// Bộ chọn kiểu bánh xe iOS: 5 hàng cao 32, dải chọn ở giữa. Mỗi cột là spinbutton (APG): mũi tên đổi giá trị,
// PageUp, PageDown nhảy 5, Home, End; cuộn chuột, vuốt dọc, bấm hàng lân cận để chọn. Hàng lân cận chỉ minh hoạ (aria-hidden).

const ROW = 32
const VISIBLE = 2

type WheelPickerOption = string | { value: string; label: string }
type WheelPickerAlign = "left" | "center" | "right"

const norm = (o: WheelPickerOption) => (typeof o === "string" ? { value: o, label: o } : o)

/** Khung: dải chọn bg-tertiary ở giữa, các cột cách 10, căn giữa. Đặt aria-label cho nhóm (ví dụ "Time"). */
function WheelPicker({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="wheel-picker"
      className={cn("relative flex w-full justify-center px-xl py-md select-none", className)}
      {...props}
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 rounded-md bg-tertiary forced-edge" />
      <div className="relative flex gap-lg">{children}</div>
    </div>
  )
}

const ALIGN: Record<WheelPickerAlign, string> = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
}

function Rows({ align, labels, selected }: { align: WheelPickerAlign; labels: (string | null)[]; selected: number }) {
  return labels.map((label, i) => {
    const d = Math.abs(i - selected)
    return (
      <div
        key={i}
        aria-hidden={d > 0 || undefined}
        // Hàng lân cận là trang trí (Figma A11y): chữ vẽ bằng ::before nên không thành nội dung, không bị đo tương phản.
        data-label={d > 0 ? (label ?? "") : undefined}
        className={cn(
          "flex h-8 w-full flex-col justify-center whitespace-nowrap text-primary",
          ALIGN[align],
          d === 0 ? "text-lg font-medium" : cn("text-md before:content-[attr(data-label)] forced-colors:opacity-100", d === 1 ? "opacity-60" : "opacity-30")
        )}
      >
        {d === 0 ? label : null}
      </div>
    )
  })
}

type WheelPickerColumnProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "children"> & {
  /** Danh sách giá trị, chuỗi hoặc { value, label }. */
  options: readonly WheelPickerOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Căn chữ: cột trái right, cột giữa center, cột phải left (theo Figma). Mặc định left. */
  align?: WheelPickerAlign
  /** Tên đọc của cột (bắt buộc): Hour, Minute, Month… */
  "aria-label": string
  disabled?: boolean
}

/** Một cột cuộn (Figma Wheel picker column): role spinbutton. */
function WheelPickerColumn({
  options: rawOptions,
  value: valueProp,
  defaultValue,
  onValueChange,
  align = "left",
  disabled = false,
  className,
  onKeyDown,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ref,
  ...props
}: WheelPickerColumnProps) {
  const options = React.useMemo(() => rawOptions.map(norm), [rawOptions])
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value)
  const value = valueProp ?? inner
  const index = Math.max(0, options.findIndex((o) => o.value === value))
  const drag = React.useRef<{ y: number; start: number } | null>(null)
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])

  const select = (i: number) => {
    const next = options[Math.min(options.length - 1, Math.max(0, i))]
    if (!next || next.value === value) return
    if (valueProp === undefined) setInner(next.value)
    onValueChange?.(next.value)
  }

  const step = React.useRef<(by: number) => void>(null)
  React.useEffect(() => {
    step.current = (by) => select(index + by)
  })
  // Nghe cuộn bằng sự kiện gốc: React nghe kiểu passive nên không giữ được trang đứng yên, bánh xe trôi khỏi con trỏ.
  React.useEffect(() => {
    const el = own.current
    if (!el) return
    let rest = 0
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || !e.deltaY) return
      e.preventDefault()
      rest += e.deltaY
      if (Math.abs(rest) < ROW) return
      // Mỗi lần nhiều nhất một hàng: một nấc chuột là một giá trị, trackpad vẫn trôi liền mạch.
      step.current?.(Math.sign(rest))
      rest %= ROW
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [])

  const labels: (string | null)[] = []
  for (let k = -VISIBLE; k <= VISIBLE; k++) labels.push(options[index + k]?.label ?? null)
  const longest = options.reduce((a, o) => (o.label.length > a.length ? o.label : a), "")

  return (
    <div
      ref={own}
      role="spinbutton"
      tabIndex={disabled ? -1 : 0}
      aria-valuenow={index}
      aria-valuemin={0}
      aria-valuemax={options.length - 1}
      aria-valuetext={options[index]?.label}
      aria-disabled={disabled || undefined}
      data-slot="wheel-picker-column"
      data-align={align}
      className={cn(
        "relative flex cursor-ns-resize touch-none flex-col rounded-md outline-none focus-visible:shadow-focus-ring",
        disabled && "pointer-events-none opacity-50",
        className
      )}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.defaultPrevented) return
        const by: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5 }
        if (e.key in by) select(index + by[e.key])
        else if (e.key === "Home") select(0)
        else if (e.key === "End") select(options.length - 1)
        else return
        e.preventDefault()
      }}
      onPointerDown={(e) => {
        onPointerDown?.(e)
        if (e.defaultPrevented || e.button !== 0) return
        drag.current = { y: e.clientY, start: index }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!drag.current) return
        select(drag.current.start + Math.round((drag.current.y - e.clientY) / ROW))
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e)
        drag.current = null
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e)
        const d = drag.current
        drag.current = null
        // Bấm (không kéo) vào hàng lân cận: chọn hàng đó.
        if (d && Math.abs(d.y - e.clientY) < 4) {
          const rect = e.currentTarget.getBoundingClientRect()
          select(index + Math.floor((e.clientY - rect.top) / ROW) - VISIBLE)
        }
      }}
      {...props}
    >
      <Rows align={align} labels={labels} selected={VISIBLE} />
      {/* Giữ bề ngang theo giá trị dài nhất để cột không nhảy khi đổi giá trị. */}
      <span aria-hidden className="invisible h-0 overflow-hidden text-lg font-medium whitespace-nowrap">
        {longest}
      </span>
    </div>
  )
}

/** Cột nhãn tĩnh (hours, minutes): chữ chỉ ở hàng chọn. */
function WheelPickerLabel({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div aria-hidden data-slot="wheel-picker-label" className={cn("flex flex-col", className)} {...props}>
      <div className="h-16" />
      <div className="flex h-8 items-center text-lg font-medium whitespace-nowrap text-primary">{children}</div>
      <div className="h-16" />
    </div>
  )
}

export { WheelPicker, WheelPickerColumn, WheelPickerLabel }
export type { WheelPickerAlign, WheelPickerColumnProps, WheelPickerOption }
