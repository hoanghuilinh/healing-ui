"use client"

import * as React from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { FieldSide, onLeave, useFieldGroup, useGroupRef } from "@/registry/healing/lib/field-scope"
import { useFormValue } from "@/registry/healing/lib/form-reset"
import { holdPointer } from "@/registry/healing/lib/hold-pointer"
import { asWritten } from "@/registry/healing/lib/inline-text"
import { useLabels, useLocale } from "@/registry/healing/lib/labels"
import { cn } from "@/registry/healing/lib/utils"

// Figma: Slider (1086:534), núm .Control handle (3287:442783). Bảng ánh xạ: docs/mapping/slider.md.
// Hành vi là Base UI Slider: mỗi núm là một <input type="range"> (role slider), ←→ một bước,
// PageUp/PageDown và Shift + mũi tên 10 bước, Home/End; bấm vào rãnh để nhảy tới vị trí.
// mode single/range của Figma suy ra từ value: số là một núm, mảng hai số là hai núm.

const LABELS = {
  // Đọc sau số của từng núm khi khoảng không có thumbLabels.
  rangeStart: (value: string) => `${value}, range start`,
  rangeEnd: (value: string) => `${value}, range end`,
}

type SliderSize = "sm" | "md"
type SliderTone = "brand" | "neutral" | "overlay"
type SliderThumbStyle = "ring" | "dot"
type SliderValueLabel = "none" | "bottom" | "top-floating"
type SliderOrientation = "horizontal" | "vertical"

const SIZE: Record<
  SliderSize,
  { control: Record<SliderOrientation, string>; track: Record<SliderOrientation, string>; thumb: string; dot: string; tick: string }
> = {
  // sm: rãnh 4, núm 16 (vùng chạm đệm tới 24 bằng lớp before), chấm 6, vạch 2.
  sm: {
    control: { horizontal: "h-4", vertical: "w-4" },
    track: { horizontal: "h-1", vertical: "w-1" },
    thumb: "size-4",
    dot: "size-1.5",
    tick: "size-0.5",
  },
  // md: rãnh 8, núm 24, chấm 10, vạch 4.
  md: {
    control: { horizontal: "h-6", vertical: "w-6" },
    track: { horizontal: "h-2", vertical: "w-2" },
    thumb: "size-6",
    dot: "size-2.5",
    tick: "size-1",
  },
}

// Nhãn giá trị: chữ cách mép núm 8, bong bóng cách 10. Vị trí tính từ mép trong của viền núm nên cộng thêm bề dày viền (--edge).
const LABEL: Record<Exclude<SliderValueLabel, "none">, { look: string; space: string } & Record<SliderOrientation, string>> = {
  bottom: {
    look: "text-md font-medium whitespace-nowrap",
    space: "ms-md",
    horizontal: "top-[calc(100%+var(--edge)+8px)] left-1/2 -translate-x-1/2",
    vertical: "start-[calc(100%+var(--edge)+8px)] top-1/2 -translate-y-1/2",
  },
  "top-floating": {
    look: "px-md py-sm text-xs font-semibold whitespace-nowrap",
    space: "me-lg",
    horizontal: "bottom-[calc(100%+var(--edge)+10px)] left-1/2 -translate-x-1/2",
    vertical: "end-[calc(100%+var(--edge)+10px)] top-1/2 -translate-y-1/2",
  },
}

const TONE: Record<SliderTone, { track: string; indicator: string; tick: string; ring: string; dotThumb: string; dot: string }> = {
  brand: {
    track: "bg-tertiary forced-track",
    indicator: "bg-(--color-fg-brand-primary)",
    tick: "bg-(--color-fg-quaternary)",
    ring: "border-2 border-(--color-slider-handle-border) bg-(--color-slider-handle-bg)",
    dotThumb: "border border-secondary bg-(--color-slider-handle-bg) hover:border-primary data-disabled:hover:border-secondary",
    dot: "bg-(--color-bg-brand-control) forced-colors:bg-[Highlight]",
  },
  neutral: {
    track: "bg-tertiary forced-track",
    indicator: "bg-(--color-bg-inverse-solid) forced-colors:bg-[CanvasText]",
    tick: "bg-(--color-fg-quaternary)",
    ring: "border-2 border-(--color-fg-primary) bg-primary",
    dotThumb: "border border-secondary bg-primary hover:border-primary data-disabled:hover:border-secondary",
    dot: "bg-(--color-bg-inverse-solid) forced-colors:bg-[CanvasText]",
  },
  // overlay: trắng trên ảnh, video; chỉ đặt trên nền tối. Màu cố định, không đổi theo giao diện sáng, tối vì ảnh không đổi.
  overlay: {
    track: "bg-overlay-track forced-track",
    indicator: "bg-(--color-fg-white)",
    tick: "bg-(--color-fg-white)",
    ring: "border-2 border-(--color-fg-white) bg-(--color-fg-white)",
    dotThumb: "border border-(--color-fg-white) bg-(--color-fg-white)",
    dot: "bg-(--color-fg-black) forced-colors:bg-[Canvas]",
  },
}

/** Một số, hoặc một khoảng: value là số thì onValueChange cũng nhận số. */
type SliderValue = number | readonly number[]

type SliderProps<Value extends SliderValue = SliderValue> = Omit<SliderPrimitive.Root.Props<Value>, "className" | "children" | "dir"> & {
  className?: string
  /** sm (rãnh 4, núm 16, mặc định) · md (rãnh 8, núm 24). */
  size?: SliderSize
  /** brand (mặc định) · neutral · overlay (trắng, đặt trên ảnh hoặc video nền tối). */
  tone?: SliderTone
  /** horizontal (mặc định, rộng hết khung) · vertical (giá trị tăng từ dưới lên, cao 160: đổi bằng class h-…). */
  orientation?: SliderOrientation
  /** Hình núm: ring (viền 2, mặc định) · dot (chấm giữa). */
  thumbStyle?: SliderThumbStyle
  /**
   * Nhãn giá trị theo núm: none (mặc định) · bottom (chữ dưới núm) · top-floating (bong bóng trên núm).
   * Thanh dọc: chữ nằm sau núm (bên phải), bong bóng nằm trước núm (bên trái, tay phải đang kéo không che).
   */
  valueLabel?: SliderValueLabel
  /** Vạch chia: true là 5 vạch 0, 25, 50, 75, 100% cho thang có bước; số là số vạch. Vạch nằm dưới đoạn tô. */
  ticks?: boolean | number
  /** Tên từng núm khi có hai núm, ví dụ ["Giá thấp nhất", "Giá cao nhất"]. Không có thì cả hai lấy aria-label hoặc nhãn của Field. */
  thumbLabels?: readonly string[]
  /** Chữ đọc cho từng giá trị, ví dụ (v) => `${v} triệu đồng`. Mặc định là số đã định dạng; khoảng không có thumbLabels thì kèm "range start", "range end". */
  getValueText?: (formattedValue: string, value: number, index: number) => string
  /** Chiều riêng của thanh, khác với trang: "ltr" cho thanh tua, âm lượng trong trang viết từ phải sang trái. */
  dir?: "ltr" | "rtl"
  /** Chữ hiện của nhãn giá trị (valueLabel), ví dụ (f) => `${f} users`. Mặc định là số đã định dạng. */
  formatValueLabel?: (formattedValue: string, value: number, index: number) => React.ReactNode
}

/** Khoảng chưa chọn gì (mảng rỗng) là cả dải. */
const wholeRange = <V extends SliderValue>(value: V | undefined, min: number, max: number) =>
  Array.isArray(value) && !value.length ? ([min, max] as unknown as V) : value

/**
 * Thanh trượt chọn một giá trị hoặc một khoảng trong dải liên tục. Cần nhãn trường thì bọc trong Field
 * (FieldLabel nối tên cho núm). Cần số chính xác: Number input.
 */
function Slider<Value extends SliderValue = SliderValue>({
  size = "sm",
  tone = "brand",
  orientation = "horizontal",
  thumbStyle = "ring",
  valueLabel = "none",
  ticks = false,
  thumbLabels,
  getValueText,
  formatValueLabel,
  value: valueProp,
  defaultValue: defaultProp,
  min = 0,
  max = 100,
  disabled = false,
  format,
  locale: localeProp,
  dir,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": describedBy,
  onValueChange,
  onBlur,
  ref,
  ...props
}: SliderProps<Value>) {
  // Không truyền thì theo LabelsProvider: để trống, server và trình duyệt viết số mỗi nơi một kiểu.
  const sharedLocale = useLocale()
  const locale = localeProp ?? sharedLocale
  const labels = useLabels("slider", LABELS)
  const s = SIZE[size]
  const t = TONE[tone]
  const vertical = orientation === "vertical"
  // max bằng min (mọi món cùng giá, dữ liệu đang tải): không có gì để chọn, nên khoá và núm đứng ở đầu rãnh.
  // Base UI chia cho max - min: để nguyên thì mất núm và cả rãnh bị tô.
  const fixed = max <= min
  const field = useFormValue<Value, HTMLDivElement>(
    ref,
    wholeRange(valueProp, min, max),
    wholeRange(defaultProp, min, max),
    min as Value
  )
  const own = useGroupRef(field.ref)
  const thumbCount = Array.isArray(field.value) ? field.value.length : 1
  // Hai núm: nhãn của Field, hoặc tên tự đặt, gọi tên cả nhóm, không trỏ tới núm nào.
  const range = thumbCount > 1
  useFieldGroup(range)
  const tickCount = ticks === true ? 5 : typeof ticks === "number" ? ticks : 0
  const formatter = React.useMemo(() => new Intl.NumberFormat(locale, format), [locale, format])
  const label = valueLabel === "none" ? null : LABEL[valueLabel]
  const labelOf = (v: number, index: number) => {
    const formatted = formatter.format(v)
    return formatValueLabel ? formatValueLabel(formatted, v, index) : formatted
  }
  // Thanh dọc: chỗ cho nhãn là bề rộng, chừa bằng chính chữ của hai đầu thang.
  const space = vertical && label && (
    <span aria-hidden className={cn("invisible flex h-0 shrink-0 flex-col overflow-hidden", label.look, label.space)}>
      <span>{labelOf(min, 0)}</span>
      <span>{labelOf(max, 0)}</span>
    </span>
  )
  // Base UI tự thêm "start range", "end range" bằng tiếng Anh cho hai núm: có tên núm thì chỉ đọc số, không có thì theo labels.
  const rangeText = (text: string, _value: number, index: number) =>
    thumbLabels?.[index] ? text : index === 0 ? labels.rangeStart(text) : labels.rangeEnd(text)

  const slider = (
    <FieldSide auto="entry">
      <SliderPrimitive.Root
        data-slot="slider"
        dir={dir}
        min={min}
        max={fixed ? min + 1 : max}
        disabled={disabled || fixed}
        format={format}
        locale={locale}
        orientation={orientation}
        aria-label={range ? ariaLabel : undefined}
        aria-labelledby={range ? ariaLabelledBy : undefined}
        aria-describedby={describedBy}
        className={cn(
          // Tương phản cao: khoá thì rãnh, núm, đoạn tô đều GrayText.
          "group/slider forced-colors:data-disabled:[--forced-line:GrayText]",
          vertical ? "flex h-40 w-max" : ["w-full", valueLabel === "bottom" && "pb-8", valueLabel === "top-floating" && "pt-10"],
          className,
        )}
        {...props}
        value={field.value}
        onValueChange={field.change(onValueChange)}
        ref={own}
        onBlur={onLeave(onBlur)}
      >
        {valueLabel === "top-floating" && space}
        <SliderPrimitive.Control
          data-slot="slider-control"
          onPointerDown={holdPointer}
          // Trong Drawer: vuốt ở đây là kéo núm, không phải kéo ngăn. Thiếu dòng này thì núm dừng giữa chừng.
          data-base-ui-swipe-ignore=""
          className={cn(
            "relative flex touch-none select-none data-disabled:cursor-not-allowed",
            vertical ? "h-full shrink-0 justify-center" : "w-full items-center",
            s.control[orientation],
          )}
        >
          <SliderPrimitive.Track
            data-slot="slider-track"
            className={cn("relative rounded-full", vertical ? "h-full" : "w-full", s.track[orientation], t.track)}
          >
            {tickCount > 1 ? (
              <span aria-hidden className={cn("absolute inset-0 flex items-center justify-between", vertical ? "flex-col py-0.5" : "px-0.5")}>
                {Array.from({ length: tickCount }, (_, i) => (
                  <span key={i} data-slot="slider-tick" className={cn("rounded-full", s.tick, t.tick)} />
                ))}
              </span>
            ) : null}
            <SliderPrimitive.Indicator
              data-slot="slider-indicator"
              className={cn("rounded-full group-data-disabled/slider:opacity-50 forced-colors:group-data-disabled/slider:bg-[GrayText]", t.indicator)}
            />
            {Array.from({ length: thumbCount }, (_, i) => (
              <SliderPrimitive.Thumb
                key={i}
                index={i}
                data-slot="slider-thumb"
                aria-label={(range ? thumbLabels?.[i] : undefined) ?? ariaLabel}
                aria-labelledby={range && thumbLabels?.[i] ? undefined : ariaLabelledBy}
                aria-describedby={describedBy}
                getAriaValueText={getValueText ?? (thumbCount === 2 ? rangeText : undefined)}
                className={cn(
                  "relative flex shrink-0 items-center justify-center rounded-full shadow-md outline-none",
                  "cursor-grab data-dragging:cursor-grabbing data-dragging:shadow-lg",
                  "has-focus-visible:shadow-focus-ring-shadow-sm",
                  // Figma isDisabled: chỉ đoạn tô mờ 50%, núm giữ nguyên màu.
                  "data-disabled:cursor-not-allowed forced-colors:data-disabled:border-[GrayText]",
                  // Vùng chạm tối thiểu 24 cho núm sm (WCAG 2.5.8).
                  "before:absolute before:-inset-1 before:rounded-full",
                  s.thumb,
                  thumbStyle === "ring" ? ["[--edge:2px]", t.ring] : ["[--edge:1px]", t.dotThumb],
                  thumbStyle === "dot" && "hover:shadow-lg data-disabled:hover:shadow-md",
                )}
                render={(thumbProps, state) => {
                  const text = labelOf(state.values[i] ?? 0, i)
                  return (
                    <div {...thumbProps}>
                      {thumbProps.children}
                      {thumbStyle === "dot" ? (
                        <span aria-hidden className={cn("rounded-full forced-colors:group-data-disabled/slider:bg-[GrayText]", s.dot, t.dot)} />
                      ) : null}
                      {label ? (
                        <span
                          aria-hidden
                          data-slot="slider-value"
                          className={cn(
                            "pointer-events-none absolute",
                            label.look,
                            label[orientation],
                            valueLabel === "bottom"
                              ? "text-primary"
                              : "rounded-md bg-(--color-bg-primary-alt) text-secondary shadow-lg inset-ring inset-ring-(--color-border-secondary-alt)",
                          )}
                        >
                          {asWritten(text)}
                        </span>
                      ) : null}
                    </div>
                  )
                }}
              />
            ))}
          </SliderPrimitive.Track>
        </SliderPrimitive.Control>
        {valueLabel === "bottom" && space}
      </SliderPrimitive.Root>
    </FieldSide>
  )
  // Base UI đọc con trỏ và phím theo DirectionProvider, không theo dir của thẻ: phải báo cả hai nơi cùng một chiều.
  return dir ? <DirectionProvider direction={dir}>{slider}</DirectionProvider> : slider
}

export { Slider }
export type { SliderOrientation, SliderProps, SliderSize, SliderTone, SliderThumbStyle, SliderValueLabel }
