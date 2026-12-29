"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { flushSync } from "react-dom"

import {
  FieldOwner,
  useFieldDisabled,
  useGroupRef,
} from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { holdPointer } from "@/registry/healing/lib/hold-pointer"
import {
  asWritten,
  SHARE_ROW,
  titleWhenCut,
} from "@/registry/healing/lib/inline-text"
import { reducedMotion } from "@/registry/healing/lib/media-query"
import { cn } from "@/registry/healing/lib/utils"

// Figma Wheel picker (14619:3196), Wheel picker column (14619:3135). Bảng ánh xạ: docs/mapping/wheel-picker.md.
// Bộ chọn kiểu bánh xe iOS: 5 hàng cao 32, dải chọn ở giữa. Mỗi cột là spinbutton (APG): mũi tên đổi giá trị,
// PageUp, PageDown nhảy 5, Home, End; cuộn chuột, bấm hàng lân cận; kéo thì cột đi theo tay, buông tay thì trôi theo đà rồi
// dừng đúng hàng. Hàng lân cận chỉ minh hoạ (aria-hidden).

/** Số hàng thấy được ở mỗi phía của hàng chọn. */
const VISIBLE = 2
/** Trượt tới hàng mới khi bấm phím, lăn chuột, bấm hàng lân cận (ms). */
const SLIDE = 180
/** Trôi theo đà sau khi buông tay (ms). */
const COAST = 750
/** Lăn chuột chừng này px là một nấc. */
const NOTCH = 32
/** Nhích dưới chừng này px vẫn tính là bấm. */
const TAP = 4

type Drag = {
  /** Chỗ bắt đầu kéo, mép trên của cột, chiều cao một hàng (px). */
  y: number
  top: number
  row: number
  /** Hàng lúc bắt đầu và hàng đang vẽ. */
  from: number
  at: number
  /** Cột đang trôi thì bị giữ lại. */
  caught: boolean
  moved: boolean
  /** Các điểm vừa đi qua: [thời điểm, y], để tính đà. */
  trail: [number, number][]
}

type WheelPickerOption = string | { value: string; label: string }
type WheelPickerAlign = "left" | "center" | "right"

const norm = (o: WheelPickerOption) =>
  typeof o === "string" ? { value: o, label: o } : o

/**
 * Khung: dải chọn bg-tertiary ở giữa, các cột cách 10, căn giữa. Đặt aria-label cho nhóm (ví dụ "Time"), trong Field thì nhãn và
 * gợi ý của Field là của nhóm. Giá trị nằm ở từng cột: đặt name cho cột để gửi theo form.
 * Bấm hay kéo ở khoảng trống hai bên thì tính cho cột gần nhất: ngón tay không cần chạm đúng chữ.
 */
function WheelPicker({
  className,
  children,
  onPointerDown,
  onBlur,
  ref,
  ...props
}: React.ComponentProps<"div">) {
  const own = useGroupRef(ref)
  return (
    <FieldOwner
      group
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      aria-describedby={props["aria-describedby"]}
      onBlur={onBlur}
    >
      {({ attrs, input, frame }) => (
        <div
          role="group"
          data-slot="wheel-picker"
          // Trong Drawer: kéo bánh xe không kéo theo cả ngăn.
          data-base-ui-swipe-ignore=""
          className={cn(
            "relative flex w-full touch-none justify-center px-xl py-md select-none",
            className
          )}
          onPointerDown={(e) => {
            onPointerDown?.(e)
            const inColumn = (e.target as Element).closest(
              "[data-slot=wheel-picker-column]"
            )
            if (e.defaultPrevented || inColumn) return
            const away = (el: Element) => {
              const { left, right } = el.getBoundingClientRect()
              return Math.max(left - e.clientX, e.clientX - right)
            }
            const [nearest] = [
              ...e.currentTarget.querySelectorAll(
                "[data-slot=wheel-picker-column]:not([aria-disabled])"
              ),
            ].sort((a, b) => away(a) - away(b))
            nearest?.dispatchEvent(
              new PointerEvent("pointerdown", e.nativeEvent)
            )
          }}
          {...mergeProps<"div">(frame, props, attrs)}
          ref={own}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 rounded-md bg-tertiary forced-edge"
          />
          <div className="relative flex min-w-0 gap-lg">{children}</div>
          {input}
        </div>
      )}
    </FieldOwner>
  )
}

const ALIGN: Record<WheelPickerAlign, string> = {
  left: "items-start text-start",
  center: "items-center text-center",
  right: "items-end text-end",
}

/** Hàng chọn rõ 100%, hàng kề 60%, hàng xa 30% (Figma); đang trôi thì đổi dần theo khoảng cách. */
const fade = (distance: number) =>
  Math.max(0, distance < 1 ? 1 - 0.4 * distance : 0.9 - 0.3 * distance).toFixed(
    2
  )

type WheelPickerColumnProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange" | "children"
> & {
  /** Danh sách giá trị, chuỗi hoặc { value, label }. */
  options: readonly WheelPickerOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Căn chữ: cột trái right, cột giữa center, cột phải left (theo Figma). Mặc định left. */
  align?: WheelPickerAlign
  /** Tên đọc của cột (bắt buộc): Hour, Minute, Month… */
  "aria-label": string
  /** Tên khi gửi form (FormData), giá trị là value của cột. */
  name?: string
  disabled?: boolean
}

/** Một cột cuộn (Figma Wheel picker column): role spinbutton. */
function WheelPickerColumn({
  options: rawOptions,
  value: valueProp,
  defaultValue,
  onValueChange,
  align = "left",
  name,
  disabled: disabledProp = false,
  className,
  onKeyDown,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ref,
  ...props
}: WheelPickerColumnProps) {
  const disabled = useFieldDisabled(disabledProp)
  const options = React.useMemo(() => rawOptions.map(norm), [rawOptions])
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value)
  const value = valueProp ?? inner
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  )
  const last = options.length - 1
  const own = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])

  // Chỗ đang vẽ, tính bằng hàng: số lẻ khi đang kéo hoặc đang trôi, null khi đứng yên đúng hàng của value.
  const [moving, setMoving] = React.useState<number | null>(null)
  const at = moving ?? index
  const drag = React.useRef<Drag | null>(null)
  const frame = React.useRef(0)
  React.useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const box = useFormReset(
    own,
    () => {
      // Cột đang trôi hay đang bị kéo cũng dừng: buông tay ra không chọn thêm gì.
      cancelAnimationFrame(frame.current)
      drag.current = null
      setMoving(null)
      if (valueProp === undefined) setInner(defaultValue ?? options[0]?.value)
    },
    valueProp
  )

  const clamp = (i: number) => Math.min(last, Math.max(0, i))
  const select = (i: number) => {
    const next = options[clamp(i)]
    if (!next || next.value === value) return
    if (valueProp === undefined) setInner(next.value)
    onValueChange?.(next.value)
  }
  /** Trượt chậm dần từ `from` tới hàng `to`. Có speed (hàng/ms, đà lúc buông tay) thì đi qua hàng nào chọn hàng đó. */
  const glide = (from: number, to: number, speed?: number) => {
    cancelAnimationFrame(frame.current)
    const gap = to - from
    // Vận tốc đầu của đường cong này là 3 × gap / time: chọn time để nối liền với tốc độ của tay.
    const time = speed
      ? Math.min(COAST, Math.max(SLIDE, (3 * gap) / speed))
      : SLIDE
    const start = performance.now()
    const tick = (now: number) => {
      const left =
        gap * (1 - Math.min(1, Math.max(0, (now - start) / time))) ** 3
      // Vẽ xong ngay trong khung hình này. Để React vẽ sau thì ngón tay chạm vào khoảng giữa gặp chỗ cũ: giữ ở 32, thả ra lùi về 31.
      flushSync(() => {
        setMoving(left === 0 ? null : to - left)
        if (speed !== undefined) latest.current?.select(Math.round(to - left))
      })
      if (left !== 0) frame.current = requestAnimationFrame(tick)
    }
    if (reducedMotion()) return tick(start + time)
    setMoving(from)
    frame.current = requestAnimationFrame(tick)
  }
  const step = (by: number) => {
    const to = clamp(index + by)
    select(to)
    glide(at, to)
  }

  // Khung hình và sự kiện cuộn chạy ngoài lần vẽ của React: luôn gọi bản mới nhất.
  const latest = React.useRef<{ select: typeof select; step: typeof step }>(
    null
  )
  React.useEffect(() => {
    latest.current = { select, step }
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
      if (Math.abs(rest) < NOTCH) return
      // Mỗi lần nhiều nhất một hàng: một nấc chuột là một giá trị, trackpad vẫn trôi liền mạch.
      latest.current?.step(Math.sign(rest))
      rest %= NOTCH
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [])

  const release = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    if (!d.moved) {
      // Chạm vào cột đang trôi là giữ nó lại; chạm lúc đứng yên là chọn hàng ở chỗ chạm.
      if (d.caught) glide(d.at, clamp(Math.round(d.at)), 0)
      else step(Math.floor((e.clientY - d.top) / d.row) - VISIBLE)
      return
    }
    // Đà: tốc độ trong 100 ms cuối. Giữ yên tay rồi mới buông thì không có đà.
    const [from] = d.trail.filter(([time]) => e.timeStamp - time < 100)
    const speed =
      from && e.timeStamp > from[0] && !reducedMotion()
        ? (from[1] - e.clientY) / d.row / (e.timeStamp - from[0])
        : 0
    glide(d.at, clamp(Math.round(d.at + (speed * COAST) / 3)), speed)
  }

  const near = Math.round(at)
  const extra = moving === null ? 0 : 1
  const rows = Array.from(
    { length: 2 * (VISIBLE + extra) + 1 },
    (_, k) => near - VISIBLE - extra + k
  )
  const longest = options.reduce(
    (a, o) => (o.label.length > a.length ? o.label : a),
    ""
  )

  return (
    <div
      ref={box}
      role="spinbutton"
      tabIndex={disabled ? -1 : 0}
      aria-valuenow={index}
      aria-valuemin={0}
      aria-valuemax={last}
      aria-valuetext={options[index]?.label}
      aria-disabled={disabled || undefined}
      data-slot="wheel-picker-column"
      data-align={align}
      className={cn(
        // -mx, px: viền focus cách chữ 4 px, bề ngang cột trên hàng vẫn đúng bằng chữ.
        "relative -mx-xs flex cursor-ns-resize touch-none flex-col rounded-md px-xs outline-none focus-visible:shadow-focus-ring",
        // Giá trị dài hơn khung: chỉ cột dài co lại (có dấu ba chấm), cột ngắn giữ nguyên.
        SHARE_ROW,
        disabled && "pointer-events-none opacity-50",
        className
      )}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.defaultPrevented) return
        const by: Record<string, number> = {
          ArrowUp: -1,
          ArrowDown: 1,
          PageUp: -5,
          PageDown: 5,
          Home: -last,
          End: last,
        }
        const move = by[e.key]
        if (move === undefined) return
        step(move)
        e.preventDefault()
      }}
      onPointerDown={(e) => {
        onPointerDown?.(e)
        if (e.defaultPrevented || e.button !== 0) return
        cancelAnimationFrame(frame.current)
        const { top, height } = e.currentTarget.getBoundingClientRect()
        drag.current = {
          y: e.clientY,
          top,
          row: height / (2 * VISIBLE + 1),
          from: at,
          at,
          caught: moving !== null,
          moved: false,
          trail: [],
        }
        holdPointer(e)
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        const d = drag.current
        if (!d) return
        if (!d.moved) {
          const by = e.clientY - d.y
          if (Math.abs(by) < TAP) return
          d.moved = true
          d.y += Math.sign(by) * TAP
        }
        d.trail = [...d.trail.slice(-19), [e.timeStamp, e.clientY]]
        const to = d.from + (d.y - e.clientY) / d.row
        // Kéo quá đầu hoặc cuối danh sách: đi chậm lại, nhiều nhất một hàng.
        const over = to - clamp(to)
        d.at = clamp(to) + Math.sign(over) * Math.min(1, Math.abs(over) / 3)
        setMoving(d.at)
        select(Math.round(to))
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e)
        const d = drag.current
        drag.current = null
        if (d) glide(d.at, clamp(Math.round(d.at)), 0)
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e)
        release(e)
      }}
      {...props}
    >
      <div className={cn("h-40", moving !== null && "overflow-hidden")}>
        <div
          style={
            moving === null
              ? undefined
              : { transform: `translateY(${(near - at - extra) * 2}rem)` }
          }
        >
          {rows.map((i) => (
            <div
              key={i}
              aria-hidden={i !== near || undefined}
              // Hàng lân cận là trang trí (Figma A11y): chữ vẽ bằng ::before nên không thành nội dung, không bị đo tương phản.
              // Mỗi giá trị đọc theo chiều của chính nó: "+07:00" không thành "07:00+" ở trang viết từ phải sang trái.
              data-label={i === near ? undefined : (options[i]?.label ?? "")}
              style={
                { "--fade": fade(Math.abs(i - at)) } as React.CSSProperties
              }
              className={cn(
                "flex h-8 w-full min-w-0 flex-col justify-center whitespace-nowrap text-primary opacity-(--fade) forced-colors:opacity-100",
                ALIGN[align],
                i === near
                  ? "text-lg font-medium"
                  : "text-md before:max-w-full before:truncate before:content-[attr(data-label)] before:[unicode-bidi:plaintext]"
              )}
            >
              {i === near ? (
                // dir="auto" chứ không phải plaintext: cột hẹp thì Safari đặt dấu ba chấm theo dir, plaintext làm mất phần đầu chữ.
                <span
                  dir="auto"
                  className="max-w-full truncate"
                  onPointerEnter={titleWhenCut}
                >
                  {options[i]?.label}
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      {/* Giữ bề ngang theo giá trị dài nhất để cột không nhảy khi đổi giá trị. */}
      <span
        aria-hidden
        className="invisible h-0 overflow-hidden text-lg font-medium whitespace-nowrap"
      >
        {longest}
      </span>
      {name ? (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      ) : null}
    </div>
  )
}

/** Cột nhãn tĩnh (hours, minutes): chữ chỉ ở hàng chọn. */
function WheelPickerLabel({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="wheel-picker-label"
      className={cn("flex flex-col", className)}
      {...props}
    >
      <div className="h-16" />
      <div className="flex h-8 items-center text-lg font-medium whitespace-nowrap text-primary">
        {asWritten(children)}
      </div>
      <div className="h-16" />
    </div>
  )
}

export { WheelPicker, WheelPickerColumn, WheelPickerLabel }
export type { WheelPickerAlign, WheelPickerColumnProps, WheelPickerOption }
