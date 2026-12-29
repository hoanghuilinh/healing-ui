"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { plainDigits } from "@/registry/healing/lib/digits"
import { FieldSide, onLeave, useFieldDisabled, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormReset } from "@/registry/healing/lib/form-reset"
import { holdPointer } from "@/registry/healing/lib/hold-pointer"
import { asWritten, titleWhenCut } from "@/registry/healing/lib/inline-text"
import { useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Slider field theo Figma Slider field (18752:600): ô nhập có thanh tô theo giá trị, nhãn trái, số phải.
// Kéo (hoặc ← →) để đổi; bấm vào số hoặc Enter để gõ số (Figma state=typing), Enter hoặc rời ô để lưu, Esc để huỷ.
// Bảng ánh xạ: docs/mapping/slider-field.md.

type SliderFieldSize = "xs" | "sm" | "md" | "lg"
type SliderFieldTone = "neutral" | "brand"

/** Cao 32, 36, 40, 44; đệm ngang 8 (xs), 12; chữ Text sm (xs, sm), Text md (md, lg). */
// Máy cảm ứng: số đang gõ là 16 px (typography.css) nên nhãn và số cũng 16.
const SIZE: Record<SliderFieldSize, string> = {
  xs: "h-8 px-md text-sm pointer-coarse:text-md",
  sm: "h-9 px-xl text-sm pointer-coarse:text-md",
  md: "h-10 px-xl text-md",
  lg: "h-11 px-xl text-md",
}

/** Màu thanh tô: mặc định, hover, đang kéo. */
const TONE: Record<SliderFieldTone, string> = {
  neutral:
    "bg-tertiary group-hover/slider-field:bg-tertiary-hover group-data-dragging/slider-field:bg-tertiary-pressed",
  brand:
    "bg-brand-primary group-hover/slider-field:bg-brand-secondary group-data-disabled/slider-field:group-hover/slider-field:bg-brand-primary group-data-dragging/slider-field:bg-brand-primary-pressed",
}

type SliderFieldProps = Omit<
  React.ComponentProps<typeof SliderPrimitive.Root>,
  "value" | "defaultValue" | "onValueChange" | "children" | "className"
> & {
  className?: string
  /** Tên trường, hiện bên trái và là tên của thanh trượt cho trình đọc. */
  label: React.ReactNode
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** xs 32 (mặc định) · sm 36 · md 40 · lg 44, cao như Input cùng size. */
  size?: SliderFieldSize
  /** neutral (mặc định, thanh tô bg-tertiary) · brand. */
  tone?: SliderFieldTone
  /** Định dạng số hiện bên phải và đọc cho trình đọc, ví dụ { style: "unit", unit: "percent" }. */
  format?: Intl.NumberFormatOptions
  /** Cách viết số. Mặc định theo LabelsProvider, không có thì "en-US". */
  locale?: Intl.LocalesArgument
}

function clampStep(v: number, min: number, max: number, step: number) {
  const stepped = Math.round((v - min) / step) * step + min
  const decimals = (String(step).split(".")[1] ?? "").length
  return Math.min(max, Math.max(min, Number(stepped.toFixed(decimals))))
}

// Base UI nghe touchstart thẳng trên khung trượt, không qua React: phải chặn ngay tại phần tử, nếu không chạm vào số để gõ, hay
// chạm lại vào ô đang gõ, thì giá trị nhảy theo ngón tay (Esc cũng không trả lại số cũ).
function keepTouch(el: HTMLElement | null) {
  const stop = (e: TouchEvent) => e.stopPropagation()
  el?.addEventListener("touchstart", stop, { passive: true })
  return () => el?.removeEventListener("touchstart", stop)
}

function SliderField({
  label,
  value: valueProp,
  defaultValue,
  onValueChange,
  size = "xs",
  tone = "neutral",
  min = 0,
  max = 100,
  step = 1,
  format,
  locale: localeProp,
  disabled: disabledProp,
  className,
  onBlur,
  ref,
  ...props
}: SliderFieldProps) {
  // max bằng min thì không có gì để chọn: khoá, thanh tô ở 0 (Base UI chia cho max - min, để nguyên thì tô kín cả ô).
  const fixed = max <= min
  const disabled = useFieldDisabled(disabledProp) || fixed
  const sharedLocale = useLocale()
  const locale = localeProp ?? sharedLocale
  const [inner, setInner] = React.useState(defaultValue ?? min)
  const value = valueProp ?? inner
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const own = useGroupRef(
    useFormReset(ref, () => {
      setInner(defaultValue ?? min)
      setDraft(String(valueProp ?? defaultValue ?? min))
    }, valueProp)
  )
  const labelId = React.useId()
  const thumbRef = React.useRef<HTMLInputElement>(null)
  const formatter = React.useMemo(() => new Intl.NumberFormat(locale, format), [locale, format])

  const commit = (v: number) => {
    if (valueProp === undefined) setInner(v)
    onValueChange?.(v)
  }

  const startEditing = () => {
    if (disabled) return
    setDraft(String(value))
    setEditing(true)
  }

  const finishEditing = (save: boolean) => {
    if (save) {
      // Chấp nhận dấu phẩy thập phân và bỏ ký tự không phải số (%, px...).
      const n = Number.parseFloat(plainDigits(draft).replace(",", ".").replace(/[^\d.-]/g, ""))
      if (Number.isFinite(n)) commit(clampStep(n, min, max, step))
    }
    setEditing(false)
  }

  return (
    <FieldSide auto="entry">
      <SliderPrimitive.Root
        data-slot="slider-field"
        data-size={size}
        data-tone={tone}
        data-editing={editing || undefined}
        // Chữ mờ 50% khi tắt (WCAG miễn tương phản cho thành phần bị tắt); aria-disabled cho trình đọc và axe biết.
        aria-disabled={disabled || undefined}
        value={value}
        onValueChange={commit}
        min={min}
        max={fixed ? min + 1 : max}
        step={step}
        format={format}
        locale={locale}
        disabled={disabled}
        className={cn("group/slider-field w-full data-disabled:opacity-50 data-disabled:hover-off", className)}
        {...props}
        ref={own}
        onBlur={onLeave(onBlur)}
      >
        <SliderPrimitive.Control
          data-slot="slider-field-control"
          onPointerDown={holdPointer}
          // Trong Drawer: vuốt ở đây là kéo núm, không phải kéo ngăn. Thiếu dòng này thì núm dừng giữa chừng.
          data-base-ui-swipe-ignore=""
          className={cn(
            "relative isolate flex w-full touch-none items-center gap-md overflow-hidden rounded-md bg-primary shadow-xs select-none",
            "cursor-ew-resize data-disabled:cursor-not-allowed",
            // Viền vẽ ở lớp ::after nằm trên thanh tô (như khung Border của Figma).
            "after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:inset-ring after:inset-ring-(--color-border-control)",
            "hover:after:inset-ring-(--color-border-control-hover) data-dragging:after:inset-ring-(--color-border-control-hover)",
            "has-[input[type=range]:focus-visible]:shadow-focus-ring-shadow-xs",
            // Đang gõ: viền brand 2 px và vòng focus (Figma state=typing), ẩn thanh tô.
            "group-data-editing/slider-field:cursor-text group-data-editing/slider-field:shadow-focus-ring-shadow-xs",
            "group-data-editing/slider-field:after:inset-ring-2 group-data-editing/slider-field:after:inset-ring-(--color-border-brand)",
            SIZE[size]
          )}
        >
          <SliderPrimitive.Track
            data-slot="slider-field-track"
            // Base UI gắn style position:relative lên Track, nên cần absolute! để thanh tô phủ cả ô và không chiếm chỗ trong flex.
            className="absolute! inset-0 -z-10 group-data-editing/slider-field:hidden"
          >
            <SliderPrimitive.Indicator data-slot="slider-field-indicator" className={cn("h-full! forced-colors:border-e-2 forced-colors:border-[Highlight]", TONE[tone])} />
            <SliderPrimitive.Thumb
              data-slot="slider-field-thumb"
              inputRef={thumbRef}
              aria-labelledby={labelId}
              className="h-full w-px opacity-0"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  startEditing()
                }
              }}
            />
          </SliderPrimitive.Track>
          <span id={labelId} data-slot="slider-field-label" className="min-w-0 flex-1 truncate text-secondary" onPointerEnter={titleWhenCut}>
            {asWritten(label)}
          </span>
          {editing ? (
            <input
              ref={keepTouch}
              data-slot="slider-field-input"
              autoFocus
              aria-labelledby={labelId}
              inputMode="decimal"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onFocus={(e) => e.target.select()}
              onBlur={() => finishEditing(true)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== "Escape") return
                e.preventDefault()
                if (e.key === "Escape") {
                  // Esc chỉ huỷ sửa, không đóng hộp thoại đang chứa ô này: hộp thoại nghe phím ở cả React lẫn document.
                  e.stopPropagation()
                  e.nativeEvent.stopImmediatePropagation()
                }
                // Thanh kéo hiện lại rồi mới nhận focus được: focus về thanh kéo, không rơi về đầu trang.
                flushSync(() => finishEditing(e.key === "Enter"))
                thumbRef.current?.focus()
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className="w-16 min-w-0 bg-transparent text-end font-medium text-primary tabular-nums outline-none rtl:text-left pointer-coarse:w-18"
            />
          ) : (
            // Bấm vào số để gõ (Figma: bấm để gõ số chính xác); chặn pointerdown để giá trị không nhảy theo chỗ bấm.
            <span
              ref={keepTouch}
              data-slot="slider-field-value"
              onPointerDown={(e) => e.stopPropagation()}
              // Con số không nhận focus: để yên thì vừa nhấn, focus đã rơi khỏi thanh kéo, form tưởng người dùng rời ô.
              onMouseDown={(e) => e.preventDefault()}
              onClick={startEditing}
              className="shrink-0 cursor-text font-medium text-primary tabular-nums group-data-disabled/slider-field:cursor-not-allowed"
            >
              {asWritten(formatter.format(value))}
            </span>
          )}
        </SliderPrimitive.Control>
      </SliderPrimitive.Root>
    </FieldSide>
  )
}

export { SliderField }
export type { SliderFieldProps, SliderFieldSize, SliderFieldTone }
